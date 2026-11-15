import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="not-found">
      <span className="eyebrow">ERROR / 404</span>
      <h1>Wrong turn, <span>right place.</span></h1>
      <p>This route doesn&apos;t exist. There&apos;s still plenty to explore.</p>
      <Link className="button button-primary" href="/">Back to homepage <span aria-hidden="true">↗</span></Link>
    </main>
  );
}
