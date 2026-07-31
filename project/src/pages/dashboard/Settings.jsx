import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaCog, FaSun, FaMoon, FaLock, FaBell, FaShieldAlt, FaTrashAlt, FaLink, FaCheck, FaEye, FaEyeSlash, FaExclamationTriangle } from 'react-icons/fa'
import { Card, Button, Badge, Spinner } from '../../components/common/UI.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { useTheme } from '../../context/ThemeContext.jsx'
import { supabase } from '../../supabase/client.js'
import toast from 'react-hot-toast'

const settingsTabs = [
  { id: 'theme', label: 'Theme', icon: <FaSun /> },
  { id: 'password', label: 'Password', icon: <FaLock /> },
  { id: 'notifications', label: 'Notifications', icon: <FaBell /> },
  { id: 'privacy', label: 'Privacy', icon: <FaShieldAlt /> },
  { id: 'connected', label: 'Connected Accounts', icon: <FaLink /> },
  { id: 'delete', label: 'Delete Account', icon: <FaTrashAlt /> },
]

export default function Settings() {
  const { user, updatePassword, signOut } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('theme')
  const [passwords, setPasswords] = useState({ current: '', new: '', confirm: '' })
  const [showPasswords, setShowPasswords] = useState(false)
  const [savingPassword, setSavingPassword] = useState(false)
  const [notifPrefs, setNotifPrefs] = useState({ email: true, push: true, weekly: true, product: false })
  const [deleteConfirm, setDeleteConfirm] = useState(false)
  const [deleting, setDeleting] = useState(false)

  const handlePasswordChange = async (e) => {
    e.preventDefault()
    if (passwords.new !== passwords.confirm) {
      toast.error('New passwords do not match')
      return
    }
    if (passwords.new.length < 6) {
      toast.error('Password must be at least 6 characters')
      return
    }
    setSavingPassword(true)
    try {
      await updatePassword(passwords.new)
      setPasswords({ current: '', new: '', confirm: '' })
      toast.success('Password updated successfully!')
    } catch (err) {
      toast.error(err.message || 'Failed to update password')
    } finally {
      setSavingPassword(false)
    }
  }

  const handleDeleteAccount = async () => {
    if (!deleteConfirm) {
      setDeleteConfirm(true)
      return
    }
    setDeleting(true)
    try {
      const { error } = await supabase.auth.admin.deleteUser(user.id)
      if (error) throw error
      await signOut()
      toast.success('Account deleted')
      navigate('/')
    } catch {
      toast.error('Account deletion requires admin access. Please contact support.')
      setDeleteConfirm(false)
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div>
      <div className="mb-4">
        <h1 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.25rem' }}>Settings</h1>
        <p style={{ color: 'var(--gray-500)', margin: 0, fontSize: '0.9rem' }}>Manage your account preferences and security</p>
      </div>

      <div className="row g-4">
        {/* Sidebar */}
        <div className="col-lg-3">
          <div className="d-flex flex-row flex-lg-column gap-2 overflow-auto">
            {settingsTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="btn-forge btn-forge-sm text-start"
                style={{
                  background: activeTab === tab.id ? 'var(--gradient-primary)' : 'var(--color-surface)',
                  color: activeTab === tab.id ? 'white' : 'var(--gray-600)',
                  border: activeTab === tab.id ? 'none' : '1px solid var(--gray-200)',
                  whiteSpace: 'nowrap',
                  flex: '1 0 auto',
                  justifyContent: 'flex-start',
                }}
              >
                {tab.icon} {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="col-lg-9">
          {activeTab === 'theme' && (
            <Card>
              <h4 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1.5rem' }}>Appearance</h4>
              <p style={{ color: 'var(--gray-600)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>Choose how CareerForge AI looks to you.</p>
              <div className="row g-3">
                <div className="col-6">
                  <button onClick={() => theme !== 'light' && toggleTheme()} style={{ width: '100%', padding: '1.5rem', borderRadius: 'var(--radius-xl)', border: theme === 'light' ? '2px solid var(--color-primary)' : '2px solid var(--gray-200)', background: theme === 'light' ? 'rgba(37,99,235,0.05)' : 'var(--color-surface)', cursor: 'pointer', textAlign: 'center' }}>
                    <FaSun style={{ fontSize: '1.5rem', color: 'var(--color-accent)', marginBottom: '0.5rem' }} />
                    <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Light</div>
                    {theme === 'light' && <Badge variant="primary" className="mt-2"><FaCheck /> Active</Badge>}
                  </button>
                </div>
                <div className="col-6">
                  <button onClick={() => theme !== 'dark' && toggleTheme()} style={{ width: '100%', padding: '1.5rem', borderRadius: 'var(--radius-xl)', border: theme === 'dark' ? '2px solid var(--color-primary)' : '2px solid var(--gray-200)', background: theme === 'dark' ? 'rgba(37,99,235,0.05)' : 'var(--color-surface)', cursor: 'pointer', textAlign: 'center' }}>
                    <FaMoon style={{ fontSize: '1.5rem', color: 'var(--color-primary)', marginBottom: '0.5rem' }} />
                    <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Dark</div>
                    {theme === 'dark' && <Badge variant="primary" className="mt-2"><FaCheck /> Active</Badge>}
                  </button>
                </div>
              </div>
            </Card>
          )}

          {activeTab === 'password' && (
            <Card>
              <h4 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1.5rem' }}>Change Password</h4>
              <form onSubmit={handlePasswordChange}>
                <div className="mb-3">
                  <label className="forge-label">New Password</label>
                  <div style={{ position: 'relative' }}>
                    <input type={showPasswords ? 'text' : 'password'} className="forge-input" style={{ paddingRight: '2.5rem' }} value={passwords.new} onChange={(e) => setPasswords({ ...passwords, new: e.target.value })} placeholder="At least 6 characters" />
                    <button type="button" onClick={() => setShowPasswords(!showPasswords)} style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--gray-400)', cursor: 'pointer' }}>
                      {showPasswords ? <FaEyeSlash /> : <FaEye />}
                    </button>
                  </div>
                </div>
                <div className="mb-3">
                  <label className="forge-label">Confirm New Password</label>
                  <input type={showPasswords ? 'text' : 'password'} className="forge-input" value={passwords.confirm} onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })} placeholder="Re-enter new password" />
                </div>
                <Button type="submit" variant="primary" disabled={savingPassword}>
                  {savingPassword ? 'Updating...' : 'Update Password'}
                </Button>
              </form>
            </Card>
          )}

          {activeTab === 'notifications' && (
            <Card>
              <h4 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1.5rem' }}>Notification Preferences</h4>
              <div className="d-flex flex-column gap-3">
                {[
                  { key: 'email', label: 'Email Notifications', desc: 'Receive notifications via email' },
                  { key: 'push', label: 'Push Notifications', desc: 'Receive in-app push notifications' },
                  { key: 'weekly', label: 'Weekly Progress Report', desc: 'Get a weekly summary of your career progress' },
                  { key: 'product', label: 'Product Updates', desc: 'News about new features and improvements' },
                ].map((item) => (
                  <div key={item.key} className="d-flex justify-content-between align-items-center" style={{ padding: '1rem', background: 'var(--gray-50)', borderRadius: 'var(--radius-lg)' }}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{item.label}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--gray-500)' }}>{item.desc}</div>
                    </div>
                    <label style={{ position: 'relative', display: 'inline-block', width: 44, height: 24, cursor: 'pointer' }}>
                      <input type="checkbox" checked={notifPrefs[item.key]} onChange={(e) => setNotifPrefs({ ...notifPrefs, [item.key]: e.target.checked })} style={{ opacity: 0, width: 0, height: 0 }} />
                      <span style={{ position: 'absolute', inset: 0, background: notifPrefs[item.key] ? 'var(--color-primary)' : 'var(--gray-300)', borderRadius: 'var(--radius-full)', transition: '0.3s' }}>
                        <span style={{ position: 'absolute', top: 3, left: notifPrefs[item.key] ? '23px' : '3px', width: 18, height: 18, background: 'white', borderRadius: '50%', transition: '0.3s' }} />
                      </span>
                    </label>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {activeTab === 'privacy' && (
            <Card>
              <h4 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1.5rem' }}>Privacy Settings</h4>
              <div className="d-flex flex-column gap-3">
                <div className="d-flex justify-content-between align-items-center" style={{ padding: '1rem', background: 'var(--gray-50)', borderRadius: 'var(--radius-lg)' }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Public Profile</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--gray-500)' }}>Allow recruiters to view your profile</div>
                  </div>
                  <Badge variant="success">Enabled</Badge>
                </div>
                <div className="d-flex justify-content-between align-items-center" style={{ padding: '1rem', background: 'var(--gray-50)', borderRadius: 'var(--radius-lg)' }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Show in Recruiter Search</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--gray-500)' }}>Appear in recruiter candidate searches</div>
                  </div>
                  <Badge variant="success">Enabled</Badge>
                </div>
                <div className="d-flex justify-content-between align-items-center" style={{ padding: '1rem', background: 'var(--gray-50)', borderRadius: 'var(--radius-lg)' }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Analytics Tracking</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--gray-500)' }}>Help us improve by sharing usage data</div>
                  </div>
                  <Badge variant="primary">Enabled</Badge>
                </div>
              </div>
            </Card>
          )}

          {activeTab === 'connected' && (
            <Card>
              <h4 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1.5rem' }}>Connected Accounts</h4>
              <div className="d-flex flex-column gap-3">
                <div className="d-flex justify-content-between align-items-center" style={{ padding: '1rem', background: 'var(--gray-50)', borderRadius: 'var(--radius-lg)' }}>
                  <div className="d-flex align-items-center gap-3">
                    <div style={{ width: 40, height: 40, borderRadius: 'var(--radius-md)', background: '#181717', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>G</div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>GitHub</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--gray-500)' }}>Not connected</div>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">Connect</Button>
                </div>
                <div className="d-flex justify-content-between align-items-center" style={{ padding: '1rem', background: 'var(--gray-50)', borderRadius: 'var(--radius-lg)' }}>
                  <div className="d-flex align-items-center gap-3">
                    <div style={{ width: 40, height: 40, borderRadius: 'var(--radius-md)', background: '#0A66C2', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>in</div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>LinkedIn</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--gray-500)' }}>Not connected</div>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">Connect</Button>
                </div>
              </div>
            </Card>
          )}

          {activeTab === 'delete' && (
            <Card style={{ border: '1px solid rgba(239,68,68,0.3)' }}>
              <div className="d-flex align-items-center gap-3 mb-3">
                <div style={{ width: 48, height: 48, borderRadius: 'var(--radius-lg)', background: 'rgba(239,68,68,0.1)', color: 'var(--error)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem' }}>
                  <FaExclamationTriangle />
                </div>
                <div>
                  <h4 style={{ fontSize: '1.1rem', fontWeight: 600, margin: 0, color: 'var(--error)' }}>Delete Account</h4>
                  <p style={{ color: 'var(--gray-600)', fontSize: '0.85rem', margin: 0 }}>This action is permanent and cannot be undone</p>
                </div>
              </div>
              <p style={{ color: 'var(--gray-700)', fontSize: '0.9rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                Deleting your account will permanently remove all your data including your profile, skills, roadmaps, interview history, certificates, and enrolled courses. This action cannot be reversed.
              </p>
              {deleteConfirm && (
                <div style={{ padding: '1rem', background: 'rgba(239,68,68,0.08)', borderRadius: 'var(--radius-lg)', marginBottom: '1rem' }}>
                  <p style={{ color: 'var(--error)', fontSize: '0.85rem', fontWeight: 600, margin: 0 }}>Are you absolutely sure? Click "Delete Permanently" to confirm.</p>
                </div>
              )}
              <div className="d-flex gap-2">
                <Button variant="outline" onClick={() => setDeleteConfirm(false)}>Cancel</Button>
                <button onClick={handleDeleteAccount} disabled={deleting} className="btn-forge" style={{ background: 'var(--error)', color: 'white' }}>
                  {deleting ? 'Deleting...' : deleteConfirm ? 'Delete Permanently' : 'Delete My Account'}
                </button>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
