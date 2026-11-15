import { ImageResponse } from 'next/og';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72, background: '#080d19', color: '#eef4ff', fontFamily: 'sans-serif', backgroundImage: 'radial-gradient(circle at 84% 22%, #193b65 0%, transparent 50%)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 29, letterSpacing: '-1px' }}>
        <div style={{ border: '2px solid #67d9ff', color: '#67d9ff', padding: '12px 17px', borderRadius: 12, fontWeight: 800, fontFamily: 'monospace' }}>&gt;_</div>
        SUKHAD SAHAY
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
        <div style={{ fontSize: 95, fontWeight: 750, lineHeight: 0.96, letterSpacing: '-6px' }}>Building things<br />that <span style={{ color: '#67d9ff' }}>work.</span></div>
        <div style={{ fontSize: 27, color: '#a5b8d6' }}>Full-stack development · Automation · Infrastructure</div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 20, color: '#a5b8d6' }}><span>SELECTED WORK & EXPERTISE</span><span>WWW.SUKHAD.ONLINE ↗</span></div>
    </div>,
    size
  );
}
