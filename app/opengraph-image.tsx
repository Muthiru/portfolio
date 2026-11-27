import { ImageResponse } from 'next/og';

export const alt = 'Daniel Njama — Full Stack Developer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '88px',
          color: '#f8fafc',
          background: 'linear-gradient(135deg, #101827 0%, #1d3450 100%)',
          fontFamily: 'Arial, sans-serif',
        }}
      >
        <div style={{ color: '#8fb8e8', fontSize: 24, marginBottom: 24 }}>PORTFOLIO</div>
        <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -3 }}>Daniel Njama</div>
        <div style={{ color: '#d3deec', fontSize: 38, marginTop: 18 }}>Full Stack Developer</div>
        <div style={{ display: 'flex', gap: 14, marginTop: 44, fontSize: 22, color: '#c1d0e2' }}>
          <span>Web applications</span><span>·</span><span>SaaS</span><span>·</span><span>AI tools</span>
        </div>
      </div>
    ),
    size,
  );
}
