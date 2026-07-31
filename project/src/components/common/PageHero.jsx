export default function PageHero({ eyebrow, title, subtitle, children }) {
  return (
    <section
      style={{
        position: 'relative',
        padding: '5rem 0 3rem',
        background: 'var(--gradient-hero-soft)',
        overflow: 'hidden',
      }}
    >
      <div style={{ position: 'absolute', top: '-10%', right: '-5%', width: 400, height: 400, borderRadius: '50%', background: 'rgba(37,99,235,0.05)', filter: 'blur(80px)' }} />
      <div className="container" style={{ position: 'relative' }}>
        <div className="text-center" style={{ maxWidth: 720, margin: '0 auto' }}>
          {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
          <h1 style={{ fontSize: '2.75rem', fontWeight: 700, marginBottom: '1rem', lineHeight: 1.2 }}>{title}</h1>
          {subtitle && <p style={{ fontSize: '1.15rem', color: 'var(--gray-600)', lineHeight: 1.7, margin: '0 auto 1.5rem', maxWidth: 600 }}>{subtitle}</p>}
          {children}
        </div>
      </div>
    </section>
  )
}
