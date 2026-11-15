import { ImageResponse } from 'next/og';

/**
 * Social sharing artwork for https://www.sukhad.online.
 * ImageResponse uses Satori, which requires any <div> with multiple
 * children to declare its CSS display property explicitly.
 */
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        width: '100%',
        height: '100%',
        padding: 72,
        backgroundColor: '#080d19',
        backgroundImage: 'radial-gradient(circle at 84% 22%, #193b65 0%, transparent 50%)',
        color: '#eef4ff',
        fontFamily: 'sans-serif',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 29, letterSpacing: '-1px' }}>
        <div
          style={{
            display: 'flex',
            border: '2px solid #67d9ff',
            color: '#67d9ff',
            padding: '12px 17px',
            borderRadius: 12,
            fontWeight: 800,
            fontFamily: 'monospace',
          }}
        >
          &gt;_
        </div>
        <span>SUKHAD SAHAY</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            fontSize: 95,
            fontWeight: 750,
            lineHeight: 0.96,
            letterSpacing: '-6px',
          }}
        >
          <div style={{ display: 'flex' }}>Building things</div>
          <div style={{ display: 'flex', gap: 20 }}>
            <span>that</span>
            <span style={{ color: '#67d9ff' }}>work.</span>
          </div>
        </div>
        <div style={{ display: 'flex', fontSize: 27, color: '#a5b8d6' }}>
          Full-stack development · Automation · Infrastructure
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 20, color: '#a5b8d6' }}>
        <span>SELECTED WORK &amp; EXPERTISE</span>
        <span>WWW.SUKHAD.ONLINE ↗</span>
      </div>
    </div>,
    size,
  );
}
