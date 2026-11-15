import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

export async function POST(request: Request) {
  let data: Record<string, unknown>;
  try {
    const body = await request.text();
    if (body.length > 12_000) return NextResponse.json({ error: 'Message is too long.' }, { status: 413 });
    data = JSON.parse(body) as Record<string, unknown>;
    if (!data || Array.isArray(data) || typeof data !== 'object') throw new Error('Invalid body');
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }

  // Honeypot: silently accept spam so automated senders receive no signal.
  if (clean(data.website)) return NextResponse.json({ ok: true });

  const name = clean(data.name);
  const email = clean(data.email);
  const message = clean(data.message);
  if (name.length < 2 || name.length > 100 || !emailPattern.test(email) || email.length > 254 || message.length < 10 || message.length > 5000) {
    return NextResponse.json({ error: 'Check your name, email and message, then try again.' }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    return NextResponse.json({ error: 'The form is not configured yet.' }, { status: 503 });
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `Portfolio enquiry from ${name.replace(/[\r\n]/g, ' ')}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      }),
      cache: 'no-store',
      signal: AbortSignal.timeout(9000),
    });
    if (!response.ok) {
      console.error('Contact delivery failed', response.status);
      return NextResponse.json({ error: 'Message could not be delivered.' }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Contact delivery error', error);
    return NextResponse.json({ error: 'The email service is currently unavailable.' }, { status: 502 });
  }
}
