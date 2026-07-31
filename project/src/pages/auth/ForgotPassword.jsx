import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaEnvelope, FaArrowLeft } from 'react-icons/fa'
import toast from 'react-hot-toast'
import { useAuth } from '../../context/AuthContext.jsx'
import { validateEmail } from '../../utils/helpers.js'

export default function ForgotPassword() {
  const { resetPassword } = useAuth()
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (ev) => {
    ev.preventDefault()
    setError('')
    if (!validateEmail(email)) {
      setError('Enter a valid email')
      return
    }
    setLoading(true)
    try {
      await resetPassword(email)
      setSent(true)
      toast.success('Reset link sent to your email')
    } catch (err) {
      toast.error(err.message || 'Failed to send reset link')
    } finally {
      setLoading(false)
    }
  }

  if (sent) {
    return (
      <div className="text-center">
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: '50%',
            background: 'rgba(16,185,129,0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1.5rem',
          }}
        >
          <FaEnvelope style={{ color: 'var(--color-secondary)', fontSize: '1.5rem' }} />
        </div>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.5rem' }}>Check your email</h2>
        <p className="text-muted mb-4">
          We've sent a password reset link to <strong>{email}</strong>. Follow the link to reset your password.
        </p>
        <Link to="/login" className="btn-forge btn-forge-outline">
          <FaArrowLeft style={{ marginRight: '0.5rem' }} /> Back to login
        </Link>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-4">
        <h2 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '0.5rem' }}>Forgot password?</h2>
        <p className="text-muted">Enter your email and we'll send you a reset link</p>
      </div>

      <form onSubmit={handleSubmit} noValidate>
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
            />
          </div>
          {error && <p style={{ color: 'var(--error)', fontSize: '0.8rem', marginTop: '0.25rem' }}>{error}</p>}
        </div>

        <button type="submit" className="btn-forge btn-forge-primary w-100" disabled={loading}>
          {loading ? 'Sending...' : 'Send Reset Link'}
        </button>
      </form>

      <p className="text-center mt-4 mb-0" style={{ fontSize: '0.95rem' }}>
        Remember your password? <Link to="/login" style={{ fontWeight: 600 }}>Log in</Link>
      </p>
    </div>
  )
}
