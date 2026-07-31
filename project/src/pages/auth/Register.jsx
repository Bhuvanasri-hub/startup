import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FaUser, FaEnvelope, FaLock, FaEye, FaEyeSlash } from 'react-icons/fa'
import toast from 'react-hot-toast'
import { useAuth } from '../../context/AuthContext.jsx'
import { validateEmail, validatePassword } from '../../utils/helpers.js'

export default function Register() {
  const { signUp } = useAuth()
  const navigate = useNavigate()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    if (!fullName || fullName.trim().length < 2) e.fullName = 'Enter your full name'
    if (!validateEmail(email)) e.email = 'Enter a valid email'
    if (!validatePassword(password)) e.password = 'Password must be at least 6 characters'
    if (password !== confirmPassword) e.confirmPassword = 'Passwords do not match'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async (ev) => {
    ev.preventDefault()
    if (!validate()) return
    setLoading(true)
    try {
      await signUp(email, password, fullName)
      toast.success('Account created! Welcome to CareerForge AI.')
      navigate('/dashboard')
    } catch (err) {
      toast.error(err.message || 'Failed to create account')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <div className="mb-4">
        <h2 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '0.5rem' }}>Create your account</h2>
        <p className="text-muted">Start your AI-powered career journey today</p>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="mb-3">
          <label className="forge-label">Full Name</label>
          <div style={{ position: 'relative' }}>
            <FaUser style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--gray-400)' }} />
            <input
              type="text"
              className="forge-input"
              style={{ paddingLeft: '2.5rem' }}
              placeholder="John Doe"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              aria-invalid={!!errors.fullName}
            />
          </div>
          {errors.fullName && <p style={{ color: 'var(--error)', fontSize: '0.8rem', marginTop: '0.25rem' }}>{errors.fullName}</p>}
        </div>

        <div className="mb-3">
          <label className="forge-label">Email Address</label>
          <div style={{ position: 'relative' }}>
            <FaEnvelope style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--gray-400)' }} />
            <input
              type="email"
              className="forge-input"
              style={{ paddingLeft: '2.5rem' }}
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={!!errors.email}
            />
          </div>
          {errors.email && <p style={{ color: 'var(--error)', fontSize: '0.8rem', marginTop: '0.25rem' }}>{errors.email}</p>}
        </div>

        <div className="mb-3">
          <label className="forge-label">Password</label>
          <div style={{ position: 'relative' }}>
            <FaLock style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--gray-400)' }} />
            <input
              type={showPassword ? 'text' : 'password'}
              className="forge-input"
              style={{ paddingLeft: '2.5rem', paddingRight: '2.5rem' }}
              placeholder="At least 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              aria-invalid={!!errors.password}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--gray-400)', cursor: 'pointer' }}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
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
              placeholder="Re-enter your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              aria-invalid={!!errors.confirmPassword}
            />
          </div>
          {errors.confirmPassword && <p style={{ color: 'var(--error)', fontSize: '0.8rem', marginTop: '0.25rem' }}>{errors.confirmPassword}</p>}
        </div>

        <button type="submit" className="btn-forge btn-forge-primary w-100" disabled={loading} style={{ marginTop: '0.5rem' }}>
          {loading ? 'Creating account...' : 'Create Free Account'}
        </button>
      </form>

      <p className="text-center mt-4 mb-0" style={{ fontSize: '0.95rem' }}>
        Already have an account? <Link to="/login" style={{ fontWeight: 600 }}>Log in</Link>
      </p>
    </div>
  )
}
