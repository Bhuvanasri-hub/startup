import { useState, useEffect } from 'react'
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom'
import { FaHome, FaUser, FaBrain, FaFileAlt, FaComments, FaChartLine, FaRoad, FaBook, FaCode, FaAward, FaBell, FaCog, FaBars, FaTimes, FaSignOutAlt, FaSearch, FaChevronDown, FaSun, FaMoon, FaRocket } from 'react-icons/fa'
import { useAuth } from '../context/AuthContext.jsx'
import { useTheme } from '../context/ThemeContext.jsx'
import { getNotifications } from '../services/api.js'
import { Avatar } from '../components/common/UI.jsx'
import { formatRelativeTime, getInitials } from '../utils/helpers.js'
import toast from 'react-hot-toast'

const navItems = [
  { name: 'Dashboard', path: '/dashboard', icon: <FaHome /> },
  { name: 'AI Mentor', path: '/dashboard/ai-mentor', icon: <FaBrain /> },
  { name: 'Resume Analyzer', path: '/dashboard/resume-analyzer', icon: <FaFileAlt /> },
  { name: 'Interview Coach', path: '/dashboard/interview-coach', icon: <FaComments /> },
  { name: 'Skill Gap Analysis', path: '/dashboard/skill-gap', icon: <FaChartLine /> },
  { name: 'Career Roadmap', path: '/dashboard/roadmap', icon: <FaRoad /> },
  { name: 'Courses', path: '/dashboard/courses', icon: <FaBook /> },
  { name: 'Projects', path: '/dashboard/projects', icon: <FaCode /> },
  { name: 'Certificates', path: '/dashboard/certificates', icon: <FaAward /> },
  { name: 'Notifications', path: '/dashboard/notifications', icon: <FaBell /> },
]

export default function DashboardLayout() {
  const { user, profile, signOut } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const location = useLocation()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const [notifications, setNotifications] = useState([])

  useEffect(() => {
    if (user) {
      getNotifications(user.id).then(setNotifications).catch(() => {})
    }
  }, [user])

  useEffect(() => {
    setSidebarOpen(false)
    setNotifOpen(false)
    setUserMenuOpen(false)
  }, [location.pathname])

  const handleSignOut = async () => {
    try {
      await signOut()
      toast.success('Logged out successfully')
      navigate('/')
    } catch {
      toast.error('Failed to log out')
    }
  }

  const unreadCount = notifications.filter((n) => !n.is_read).length
  const isActive = (path) => location.pathname === path

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--color-background)' }}>
      {/* Sidebar */}
      <aside
        style={{
          width: 280,
          background: 'var(--color-surface)',
          borderRight: '1px solid var(--gray-200)',
          position: 'fixed',
          top: 0,
          bottom: 0,
          left: 0,
          zIndex: 1040,
          transform: sidebarOpen ? 'translateX(0)' : 'translateX(-100%)',
          transition: 'transform 0.3s ease',
          display: 'flex',
          flexDirection: 'column',
        }}
        className="d-lg-flex"
      >
        {/* Logo */}
        <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--gray-200)' }}>
          <Link to="/" className="d-flex align-items-center gap-2" style={{ textDecoration: 'none' }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: 'var(--gradient-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: '1.1rem', boxShadow: 'var(--shadow-primary)' }}>
              C
            </div>
            <span style={{ fontFamily: 'Poppins', fontWeight: 600, fontSize: '1.15rem', color: 'var(--color-darker)' }}>
              CareerForge<span className="text-primary">AI</span>
            </span>
          </Link>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, overflowY: 'auto', padding: '1rem' }}>
          <div style={{ fontSize: '0.7rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--gray-400)', padding: '0.5rem 0.75rem', marginBottom: '0.5rem' }}>
            Main Menu
          </div>
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '0.7rem 0.9rem',
                borderRadius: 'var(--radius-lg)',
                textDecoration: 'none',
                fontWeight: 500,
                fontSize: '0.9rem',
                marginBottom: '0.25rem',
                background: isActive(item.path) ? 'var(--gradient-primary)' : 'transparent',
                color: isActive(item.path) ? 'white' : 'var(--gray-600)',
                transition: 'all 0.2s',
                position: 'relative',
              }}
              onMouseEnter={(e) => { if (!isActive(item.path)) e.currentTarget.style.background = 'var(--gray-100)' }}
              onMouseLeave={(e) => { if (!isActive(item.path)) e.currentTarget.style.background = 'transparent' }}
            >
              <span style={{ fontSize: '1rem', width: 20, textAlign: 'center' }}>{item.icon}</span>
              {item.name}
              {item.name === 'Notifications' && unreadCount > 0 && (
                <span style={{ marginLeft: 'auto', background: 'var(--error)', color: 'white', fontSize: '0.7rem', fontWeight: 700, padding: '0.1rem 0.4rem', borderRadius: 'var(--radius-full)' }}>
                  {unreadCount}
                </span>
              )}
            </Link>
          ))}

          <div style={{ fontSize: '0.7rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--gray-400)', padding: '0.5rem 0.75rem', marginTop: '1rem', marginBottom: '0.5rem' }}>
            Account
          </div>
          <Link
            to="/dashboard/profile"
            style={{
              display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.7rem 0.9rem', borderRadius: 'var(--radius-lg)',
              textDecoration: 'none', fontWeight: 500, fontSize: '0.9rem', marginBottom: '0.25rem',
              background: isActive('/dashboard/profile') ? 'var(--gradient-primary)' : 'transparent',
              color: isActive('/dashboard/profile') ? 'white' : 'var(--gray-600)',
            }}
          >
            <FaUser style={{ width: 20, textAlign: 'center' }} /> Profile
          </Link>
          <Link
            to="/dashboard/settings"
            style={{
              display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.7rem 0.9rem', borderRadius: 'var(--radius-lg)',
              textDecoration: 'none', fontWeight: 500, fontSize: '0.9rem', marginBottom: '0.25rem',
              background: isActive('/dashboard/settings') ? 'var(--gradient-primary)' : 'transparent',
              color: isActive('/dashboard/settings') ? 'white' : 'var(--gray-600)',
            }}
          >
            <FaCog style={{ width: 20, textAlign: 'center' }} /> Settings
          </Link>
        </nav>

        {/* Upgrade Card */}
        <div style={{ padding: '1rem' }}>
          <div style={{ background: 'var(--gradient-primary)', borderRadius: 'var(--radius-xl)', padding: '1.25rem', color: 'white', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: '-20%', right: '-10%', width: 100, height: 100, borderRadius: '50%', background: 'rgba(255,255,255,0.1)' }} />
            <FaRocket style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }} />
            <h6 style={{ color: 'white', fontWeight: 600, marginBottom: '0.25rem' }}>Upgrade to Premium</h6>
            <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.8)', marginBottom: '0.75rem' }}>Unlock unlimited AI features</p>
            <Link to="/pricing" className="btn-forge btn-forge-white btn-forge-sm w-100">Upgrade</Link>
          </div>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div onClick={() => setSidebarOpen(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', zIndex: 1035 }} className="d-lg-none" />
      )}

      {/* Main Content */}
      <div style={{ flex: 1, marginLeft: 0, display: 'flex', flexDirection: 'column', width: '100%' }} className="ms-lg-0" style={{ marginLeft: 'auto' }}>
        {/* Top Navigation */}
        <header
          style={{
            position: 'sticky',
            top: 0,
            zIndex: 1020,
            background: 'rgba(255,255,255,0.85)',
            backdropFilter: 'blur(20px) saturate(180%)',
            borderBottom: '1px solid var(--gray-200)',
            padding: '0.75rem 1.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
        >
          <div className="d-flex align-items-center gap-3">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="d-lg-none" style={{ background: 'none', border: 'none', fontSize: '1.25rem', color: 'var(--color-dark)' }} aria-label="Toggle sidebar">
              {sidebarOpen ? <FaTimes /> : <FaBars />}
            </button>
            <div className="d-none d-md-flex align-items-center gap-2" style={{ background: 'var(--gray-100)', borderRadius: 'var(--radius-lg)', padding: '0.5rem 1rem', minWidth: 250 }}>
              <FaSearch style={{ color: 'var(--gray-400)', fontSize: '0.85rem' }} />
              <input type="text" placeholder="Search..." style={{ background: 'none', border: 'none', outline: 'none', flex: 1, fontSize: '0.875rem', color: 'var(--color-dark)' }} />
            </div>
          </div>

          <div className="d-flex align-items-center gap-2">
            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              style={{ width: 40, height: 40, borderRadius: 'var(--radius-lg)', background: 'var(--gray-100)', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--gray-600)', cursor: 'pointer', transition: 'all 0.2s' }}
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <FaMoon /> : <FaSun />}
            </button>

            {/* Notifications */}
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => setNotifOpen(!notifOpen)}
                style={{ width: 40, height: 40, borderRadius: 'var(--radius-lg)', background: 'var(--gray-100)', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--gray-600)', cursor: 'pointer', position: 'relative' }}
                aria-label="Notifications"
              >
                <FaBell />
                {unreadCount > 0 && (
                  <span style={{ position: 'absolute', top: 6, right: 6, width: 8, height: 8, background: 'var(--error)', borderRadius: '50%', border: '2px solid var(--color-surface)' }} />
                )}
              </button>
              {notifOpen && (
                <div style={{ position: 'absolute', top: 'calc(100% + 0.5rem)', right: 0, width: 340, background: 'var(--color-surface)', borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-2xl)', border: '1px solid var(--gray-200)', maxHeight: 400, overflowY: 'auto', zIndex: 1050 }} className="animate-scale-in">
                  <div style={{ padding: '1rem 1.25rem', borderBottom: '1px solid var(--gray-100)', fontWeight: 600, fontSize: '0.95rem' }}>
                    Notifications {unreadCount > 0 && <span style={{ color: 'var(--color-primary)', fontSize: '0.8rem' }}>({unreadCount} new)</span>}
                  </div>
                  {notifications.length === 0 ? (
                    <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--gray-400)', fontSize: '0.9rem' }}>No notifications yet</div>
                  ) : (
                    notifications.slice(0, 8).map((n) => (
                      <div key={n.id} style={{ padding: '0.85rem 1.25rem', borderBottom: '1px solid var(--gray-100)', display: 'flex', gap: '0.75rem', background: n.is_read ? 'transparent' : 'rgba(37,99,235,0.03)' }}>
                        <div style={{ width: 8, height: 8, borderRadius: '50%', background: n.is_read ? 'var(--gray-300)' : 'var(--color-primary)', marginTop: 6, flexShrink: 0 }} />
                        <div style={{ flex: 1 }}>
                          <div style={{ fontWeight: 500, fontSize: '0.85rem', marginBottom: '0.15rem' }}>{n.title}</div>
                          <div style={{ fontSize: '0.8rem', color: 'var(--gray-500)', marginBottom: '0.25rem' }}>{n.message}</div>
                          <div style={{ fontSize: '0.7rem', color: 'var(--gray-400)' }}>{formatRelativeTime(n.created_at)}</div>
                        </div>
                      </div>
                    ))
                  )}
                  <Link to="/dashboard/notifications" style={{ display: 'block', padding: '0.85rem', textAlign: 'center', fontWeight: 600, fontSize: '0.85rem', color: 'var(--color-primary)', textDecoration: 'none', borderTop: '1px solid var(--gray-100)' }}>
                    View All
                  </Link>
                </div>
              )}
            </div>

            {/* User Menu */}
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.4rem 0.5rem 0.4rem 0.4rem', borderRadius: 'var(--radius-lg)', background: 'var(--gray-100)', border: 'none', cursor: 'pointer' }}
              >
                <Avatar src={profile?.avatar_url} name={profile?.full_name || user?.email} size={32} />
                <span className="d-none d-md-block" style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--color-dark)' }}>
                  {profile?.full_name?.split(' ')[0] || user?.email?.split('@')[0]}
                </span>
                <FaChevronDown style={{ fontSize: '0.7rem', color: 'var(--gray-400)' }} />
              </button>
              {userMenuOpen && (
                <div style={{ position: 'absolute', top: 'calc(100% + 0.5rem)', right: 0, width: 220, background: 'var(--color-surface)', borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-2xl)', border: '1px solid var(--gray-200)', zIndex: 1050, overflow: 'hidden' }} className="animate-scale-in">
                  <div style={{ padding: '1rem 1.25rem', borderBottom: '1px solid var(--gray-100)' }}>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{profile?.full_name || 'User'}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--gray-500)' }}>{user?.email}</div>
                  </div>
                  <Link to="/dashboard/profile" style={{ display: 'block', padding: '0.75rem 1.25rem', fontSize: '0.875rem', color: 'var(--gray-700)', textDecoration: 'none' }}>My Profile</Link>
                  <Link to="/dashboard/settings" style={{ display: 'block', padding: '0.75rem 1.25rem', fontSize: '0.875rem', color: 'var(--gray-700)', textDecoration: 'none' }}>Settings</Link>
                  <Link to="/pricing" style={{ display: 'block', padding: '0.75rem 1.25rem', fontSize: '0.875rem', color: 'var(--gray-700)', textDecoration: 'none' }}>Upgrade Plan</Link>
                  <button onClick={handleSignOut} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', width: '100%', padding: '0.75rem 1.25rem', fontSize: '0.875rem', color: 'var(--error)', background: 'none', border: 'none', borderTop: '1px solid var(--gray-100)', textAlign: 'left', cursor: 'pointer' }}>
                    <FaSignOutAlt /> Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main style={{ flex: 1, padding: '2rem', maxWidth: 1400, margin: '0 auto', width: '100%' }}>
          <Outlet />
        </main>
      </div>
    </div>
  )
}
