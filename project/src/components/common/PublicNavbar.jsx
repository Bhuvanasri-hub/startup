import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { FaBars, FaTimes } from 'react-icons/fa'
import { useAuth } from '../../context/AuthContext.jsx'

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Features', path: '/features' },
  { name: 'Pricing', path: '/pricing' },
  { name: 'Blog', path: '/blog' },
  { name: 'FAQ', path: '/faq' },
]

export default function PublicNavbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { user } = useAuth()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
  }, [location.pathname])

  const isActive = (path) => (path === '/' ? location.pathname === '/' : location.pathname.startsWith(path))

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1030,
        transition: 'all 0.3s ease',
        background: scrolled ? 'rgba(255,255,255,0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px) saturate(180%)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(0,0,0,0.06)' : '1px solid transparent',
      }}
    >
      <div className="container">
        <div className="d-flex align-items-center justify-content-between" style={{ height: '72px' }}>
          <Link to="/" className="d-flex align-items-center gap-2" style={{ textDecoration: 'none' }}>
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
                fontSize: '1.1rem',
                boxShadow: 'var(--shadow-primary)',
              }}
            >
              C
            </div>
            <span style={{ fontFamily: 'Poppins', fontWeight: 600, fontSize: '1.25rem', color: 'var(--color-darker)' }}>
              CareerForge<span className="text-primary">AI</span>
            </span>
          </Link>

          <div className="d-none d-lg-flex align-items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="px-3 py-2"
                style={{
                  textDecoration: 'none',
                  fontWeight: 500,
                  fontSize: '0.95rem',
                  color: isActive(link.path) ? 'var(--color-primary)' : 'var(--color-dark)',
                  borderRadius: 'var(--radius-md)',
                  transition: 'color 0.2s',
                }}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="d-none d-lg-flex align-items-center gap-2">
            {user ? (
              <Link to="/dashboard" className="btn-forge btn-forge-primary btn-forge-sm">
                Dashboard
              </Link>
            ) : (
              <>
                <Link to="/login" className="btn-forge btn-forge-outline btn-forge-sm">
                  Log In
                </Link>
                <Link to="/register" className="btn-forge btn-forge-primary btn-forge-sm">
                  Get Started
                </Link>
              </>
            )}
          </div>

          <button
            className="d-lg-none"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            style={{ fontSize: '1.5rem', color: 'var(--color-dark)', background: 'none', border: 'none' }}
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div
          className="d-lg-none"
          style={{
            background: 'rgba(255,255,255,0.98)',
            backdropFilter: 'blur(20px)',
            borderBottom: '1px solid var(--gray-200)',
            padding: '1rem 0',
          }}
        >
          <div className="container">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="d-block py-3"
                style={{
                  textDecoration: 'none',
                  fontWeight: 500,
                  color: isActive(link.path) ? 'var(--color-primary)' : 'var(--color-dark)',
                  borderBottom: '1px solid var(--gray-100)',
                }}
              >
                {link.name}
              </Link>
            ))}
            <div className="d-flex gap-2 mt-3">
              {user ? (
                <Link to="/dashboard" className="btn-forge btn-forge-primary flex-grow-1">
                  Dashboard
                </Link>
              ) : (
                <>
                  <Link to="/login" className="btn-forge btn-forge-outline flex-grow-1">
                    Log In
                  </Link>
                  <Link to="/register" className="btn-forge btn-forge-primary flex-grow-1">
                    Get Started
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
