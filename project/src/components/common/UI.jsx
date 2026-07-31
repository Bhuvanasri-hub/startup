import { Link } from 'react-router-dom'

export function Spinner({ size = 'md', label }) {
  const sizes = { sm: 'forge-spinner-sm', md: '', lg: 'forge-spinner-lg' }
  return (
    <div className="d-flex flex-column align-items-center justify-content-center gap-3 py-5">
      <div className={`forge-spinner ${sizes[size]}`} role="status" aria-label="Loading" />
      {label && <p className="text-muted mb-0">{label}</p>}
    </div>
  )
}

export function Button({ children, variant = 'primary', size, to, href, onClick, type = 'button', disabled, className = '', ...rest }) {
  const variants = {
    primary: 'btn-forge-primary',
    secondary: 'btn-forge-secondary',
    outline: 'btn-forge-outline',
    white: 'btn-forge-white',
  }
  const sizes = { sm: 'btn-forge-sm', lg: 'btn-forge-lg' }
  const cls = `btn-forge ${variants[variant] || ''} ${sizes[size] || ''} ${className}`
  if (to) return <Link to={to} className={cls} onClick={onClick} {...rest}>{children}</Link>
  if (href) return <a href={href} className={cls} onClick={onClick} {...rest}>{children}</a>
  return (
    <button type={type} className={cls} onClick={onClick} disabled={disabled} {...rest}>
      {children}
    </button>
  )
}

export function Card({ children, className = '', glass = false, hover = true, ...rest }) {
  return (
    <div className={`${glass ? 'forge-card-glass' : 'forge-card'} ${hover ? '' : ''} ${className}`} {...rest}>
      {children}
    </div>
  )
}

export function Badge({ children, variant = 'primary', className = '' }) {
  const variants = {
    primary: 'forge-badge-primary',
    secondary: 'forge-badge-secondary',
    accent: 'forge-badge-accent',
    success: 'forge-badge-success',
    warning: 'forge-badge-warning',
    error: 'forge-badge-error',
  }
  return <span className={`forge-badge ${variants[variant]} ${className}`}>{children}</span>
}

export function ProgressBar({ value, max = 100, color = 'var(--color-primary)', height = '8px', showLabel = false }) {
  const pct = Math.min((value / max) * 100, 100)
  return (
    <div>
      {showLabel && (
        <div className="d-flex justify-content-between mb-1">
          <span className="text-muted" style={{ fontSize: '0.75rem' }}>{Math.round(pct)}%</span>
        </div>
      )}
      <div style={{ background: 'var(--gray-200)', borderRadius: 'var(--radius-full)', height, overflow: 'hidden' }}>
        <div
          style={{
            width: `${pct}%`,
            height: '100%',
            background: color,
            borderRadius: 'var(--radius-full)',
            transition: 'width 0.6s ease',
          }}
        />
      </div>
    </div>
  )
}

export function SectionHeading({ eyebrow, title, subtitle, center = true, className = '' }) {
  return (
    <div className={`${center ? 'text-center' : ''} ${className}`}>
      {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  )
}

export function EmptyState({ icon, title, message, action }) {
  return (
    <div className="text-center py-5">
      {icon && <div className="mb-3" style={{ fontSize: '3rem', color: 'var(--gray-300)' }}>{icon}</div>}
      <h4 className="mb-2">{title}</h4>
      <p className="text-muted mb-4">{message}</p>
      {action}
    </div>
  )
}

export function Avatar({ src, name, size = 40 }) {
  const initials = (name || 'U')
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
  if (src) {
    return <img src={src} alt={name} width={size} height={size} style={{ borderRadius: '50%', objectFit: 'cover' }} />
  }
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        background: 'var(--gradient-primary)',
        color: 'white',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: 600,
        fontSize: size > 40 ? '1rem' : '0.875rem',
        flexShrink: 0,
      }}
    >
      {initials}
    </div>
  )
}

export function ErrorBoundaryFallback({ error, resetErrorBoundary }) {
  return (
    <div className="text-center py-5">
      <h3>Something went wrong</h3>
      <p className="text-muted">{error?.message || 'An unexpected error occurred.'}</p>
      <button className="btn-forge btn-forge-primary" onClick={resetErrorBoundary}>Try Again</button>
    </div>
  )
}
