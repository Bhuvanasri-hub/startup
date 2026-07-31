import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FaLock, FaEye, FaEyeSlash } from 'react-icons/fa'
import toast from 'react-hot-toast'
import { useAuth } from '../../context/AuthContext.jsx'
import { validatePassword } from '../../utils/helpers.js'

export default function ResetPassword() {
  const { updatePassword, user } = useAuth()
  const navigate = useNavigate()
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})

  const handleSubmit = async (ev) => {
    ev.preventDefault()
    const e = {}
    if (!validatePassword(password)) e.password = 'Password must be at least 6 characters'
    if (password !== confirmPassword) e.confirmPassword = 'Passwords do not match'
    setErrors(e)
    if (Object.keys(e).length > 0) return

    setLoading(true)
    try {
      await updatePassword(password)
      toast.success('Password updated successfully')
      navigate('/dashboard')
    } catch (err) {
      toast.error(err.message || 'Failed to update password')
    } finally {
      setLoading(false)
    }
  }

  if (!user) {
    return (
      <div className="text-center">
        <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.5rem' }}>Reset your password</h2>
        <p className="text-muted mb-4">
          Click the link in your email to access this page, then set a new password.
        </p>
        <Link to="/forgot-password" className="btn-forge btn-forge-primary">
          Request a new link
        </Link>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-4">
        <h2 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '0.5rem' }}>Set a new password</h2>
        <p className="text-muted">Choose a strong password for your account</p>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="mb-3">
          <label className="forge-label">New Password</label>
          <div style={{ position: 'relative' }}>
            <FaLock style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--gray-400)' }} />
            <input
              type={showPassword ? 'text' : 'password'}
              className="forge-input"
              style={{ paddingLeft: '2.5rem', paddingRight: '2.5rem' }}
              placeholder="At least 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--gray-400)', cursor: 'pointer' }}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>
          {errors.password && <p style={{ color: 'var(--error)', fontSize: '0.8rem', marginTop: '0.25rem' }}>{errors.password}</p>}
        </div>

        <div className="mb-3">
          <label className="forge-label">Confirm Password</label>
          <div style={{ position: 'relative' }}>
            <FaLock style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--gray-400)' }} />
            <input
              type={showPassword ? 'text' : 'password'}
              className="forge-input"
              style={{ paddingLeft: '2.5rem' }}
              placeholder="Re-enter new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>
          {errors.confirmPassword && <p style={{ color: 'var(--error)', fontSize: '0.8rem', marginTop: '0.25rem' }}>{errors.confirmPassword}</p>}
        </div>

        <button type="submit" className="btn-forge btn-forge-primary w-100" disabled={loading}>
          {loading ? 'Updating...' : 'Update Password'}
        </button>
      </form>
    </div>
  )
}
