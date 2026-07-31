import { Outlet, Link } from 'react-router-dom'

export default function AuthLayout() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex' }}>
      {/* Left side — branding */}
      <div
        className="d-none d-lg-flex flex-column justify-content-between"
        style={{
          flex: 1,
          background: 'var(--gradient-hero)',
          padding: '3rem',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: '-20%',
            right: '-10%',
            width: 500,
            height: 500,
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.05)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: '-15%',
            left: '-5%',
            width: 400,
            height: 400,
            borderRadius: '50%',
            background: 'rgba(16,185,129,0.1)',
          }}
        />

        <Link to="/" style={{ textDecoration: 'none', position: 'relative' }}>
          <div className="d-flex align-items-center gap-2">
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 12,
                background: 'rgba(255,255,255,0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontWeight: 700,
                fontSize: '1.25rem',
                backdropFilter: 'blur(10px)',
              }}
            >
              C
            </div>
            <span style={{ fontFamily: 'Poppins', fontWeight: 600, fontSize: '1.5rem', color: 'white' }}>
              CareerForge<span style={{ color: 'var(--color-accent-light)' }}>AI</span>
            </span>
          </div>
        </Link>

        <div style={{ position: 'relative' }}>
          <h1 style={{ color: 'white', fontSize: '2.5rem', fontWeight: 700, lineHeight: 1.2, marginBottom: '1rem' }}>
            Forge Your Future<br />with AI
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.1rem', lineHeight: 1.6, maxWidth: 400 }}>
            Join 50,000+ engineering students advancing their careers with AI-powered guidance, mentorship, and placement preparation.
          </p>
          <div className="d-flex gap-4 mt-4">
            <div>
              <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'white' }}>50K+</div>
              <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)' }}>Students</div>
            </div>
            <div>
              <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'white' }}>1,200+</div>
              <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)' }}>Projects</div>
            </div>
            <div>
              <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'white' }}>94%</div>
              <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)' }}>Success Rate</div>
            </div>
          </div>
        </div>

        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.875rem', position: 'relative' }}>
          © 2026 CareerForge AI. All rights reserved.
        </p>
      </div>

      {/* Right side — form */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2rem',
          background: 'var(--color-background)',
        }}
      >
        <div style={{ width: '100%', maxWidth: 440 }}>
          <Outlet />
        </div>
      </div>
    </div>
  )
}
