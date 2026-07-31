import { Link } from 'react-router-dom'
import { FaTwitter, FaLinkedin, FaGithub, FaInstagram, FaYoutube } from 'react-icons/fa'

const footerSections = [
  {
    title: 'Product',
    links: [
      { name: 'Features', path: '/features' },
      { name: 'Pricing', path: '/pricing' },
      { name: 'AI Mentor', path: '/dashboard/ai-mentor' },
      { name: 'Resume Builder', path: '/dashboard/resume-analyzer' },
    ],
  },
  {
    title: 'Company',
    links: [
      { name: 'About', path: '/about' },
      { name: 'Careers', path: '/careers' },
      { name: 'Blog', path: '/blog' },
      { name: 'Contact', path: '/contact' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { name: 'FAQ', path: '/faq' },
      { name: 'Privacy Policy', path: '/privacy' },
      { name: 'Terms', path: '/terms' },
      { name: 'Sitemap', path: '/sitemap' },
    ],
  },
]

const socials = [
  { icon: <FaTwitter />, href: '#', label: 'Twitter' },
  { icon: <FaLinkedin />, href: '#', label: 'LinkedIn' },
  { icon: <FaGithub />, href: '#', label: 'GitHub' },
  { icon: <FaInstagram />, href: '#', label: 'Instagram' },
  { icon: <FaYoutube />, href: '#', label: 'YouTube' },
]

export default function PublicFooter() {
  return (
    <footer style={{ background: 'var(--color-darker)', color: 'var(--gray-300)', paddingTop: '4rem' }}>
      <div className="container">
        <div className="row g-4 pb-5">
          <div className="col-lg-4">
            <Link to="/" className="d-flex align-items-center gap-2 mb-3" style={{ textDecoration: 'none' }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  background: 'var(--gradient-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontWeight: 700,
                }}
              >
                C
              </div>
              <span style={{ fontFamily: 'Poppins', fontWeight: 600, fontSize: '1.25rem', color: 'white' }}>
                CareerForge<span style={{ color: 'var(--color-primary-light)' }}>AI</span>
              </span>
            </Link>
            <p style={{ maxWidth: 320, lineHeight: 1.7, fontSize: '0.9rem' }}>
              Forge Your Future with AI. The all-in-one AI-powered career development platform for engineering students.
            </p>
            <div className="d-flex gap-2 mt-3">
              {socials.map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  aria-label={s.label}
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 10,
                    background: 'rgba(255,255,255,0.08)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--gray-300)',
                    transition: 'all 0.2s',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'var(--color-primary)'
                    e.currentTarget.style.color = 'white'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.08)'
                    e.currentTarget.style.color = 'var(--gray-300)'
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {footerSections.map((section) => (
            <div className="col-6 col-lg-2" key={section.title}>
              <h6 style={{ color: 'white', fontWeight: 600, marginBottom: '1rem' }}>{section.title}</h6>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {section.links.map((link) => (
                  <li key={link.path} style={{ marginBottom: '0.6rem' }}>
                    <Link
                      to={link.path}
                      style={{ color: 'var(--gray-400)', textDecoration: 'none', fontSize: '0.875rem', transition: 'color 0.2s' }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = 'white')}
                      onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--gray-400)')}
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-lg-2">
            <h6 style={{ color: 'white', fontWeight: 600, marginBottom: '1rem' }}>Newsletter</h6>
            <p style={{ fontSize: '0.875rem', color: 'var(--gray-400)', marginBottom: '1rem' }}>
              Get career tips weekly
            </p>
            <form onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email"
                className="forge-input"
                style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', marginBottom: '0.5rem', padding: '0.5rem 0.75rem', fontSize: '0.875rem' }}
              />
              <button className="btn-forge btn-forge-primary btn-forge-sm w-100">Subscribe</button>
            </form>
          </div>
        </div>

        <div
          className="d-flex flex-column flex-md-row justify-content-between align-items-center"
          style={{ borderTop: '1px solid rgba(255,255,255,0.08)', padding: '1.5rem 0' }}
        >
          <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--gray-500)' }}>
            © 2026 CareerForge AI. All rights reserved.
          </p>
          <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--gray-500)' }}>
            Forge Your Future with AI.
          </p>
        </div>
      </div>
    </footer>
  )
}
