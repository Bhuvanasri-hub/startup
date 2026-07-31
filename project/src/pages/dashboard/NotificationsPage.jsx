import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FaBell, FaCheckCircle, FaCircle, FaTrashAlt, FaInfoCircle, FaLightbulb, FaExclamationTriangle } from 'react-icons/fa'
import { Card, Button, Badge, Spinner, EmptyState } from '../../components/common/UI.jsx'
import { getNotifications, markNotificationRead } from '../../services/api.js'
import { useAuth } from '../../context/AuthContext.jsx'
import { formatRelativeTime } from '../../utils/helpers.js'

const typeIcons = {
  info: <FaInfoCircle />,
  success: <FaCheckCircle />,
  warning: <FaExclamationTriangle />,
  recommendation: <FaLightbulb />,
}

const typeColors = {
  info: 'var(--color-primary)',
  success: 'var(--color-secondary)',
  warning: 'var(--color-accent)',
  recommendation: 'var(--color-primary)',
}

export default function NotificationsPage() {
  const { user } = useAuth()
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    if (user) {
      getNotifications(user.id).then(setNotifications).catch(() => {}).finally(() => setLoading(false))
    }
  }, [user])

  const handleMarkRead = async (id) => {
    try {
      await markNotificationRead(id)
      setNotifications((n) => n.map((item) => item.id === id ? { ...item, is_read: true } : item))
    } catch { /* ignore */ }
  }

  const handleMarkAllRead = async () => {
    for (const n of notifications.filter((n) => !n.is_read)) {
      await handleMarkRead(n.id)
    }
  }

  const filtered = filter === 'unread' ? notifications.filter((n) => !n.is_read) : notifications
  const unreadCount = notifications.filter((n) => !n.is_read).length

  if (loading) return <Spinner size="lg" label="Loading notifications..." />

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div className="d-flex align-items-center gap-3">
          <div style={{ width: 48, height: 48, borderRadius: 'var(--radius-lg)', background: 'var(--gradient-primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem' }}>
            <FaBell />
          </div>
          <div>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 700, margin: 0 }}>Notifications</h1>
            <p style={{ color: 'var(--gray-500)', margin: 0, fontSize: '0.9rem' }}>{unreadCount > 0 ? `${unreadCount} unread notifications` : 'All caught up!'}</p>
          </div>
        </div>
        {unreadCount > 0 && <Button variant="outline" size="sm" onClick={handleMarkAllRead}><FaCheckCircle /> Mark All Read</Button>}
      </div>

      {/* Filter */}
      <div className="d-flex gap-2 mb-4">
        <button onClick={() => setFilter('all')} className="btn-forge btn-forge-sm" style={{ background: filter === 'all' ? 'var(--gradient-primary)' : 'var(--color-surface)', color: filter === 'all' ? 'white' : 'var(--gray-600)', border: filter === 'all' ? 'none' : '1px solid var(--gray-200)' }}>
          All ({notifications.length})
        </button>
        <button onClick={() => setFilter('unread')} className="btn-forge btn-forge-sm" style={{ background: filter === 'unread' ? 'var(--gradient-primary)' : 'var(--color-surface)', color: filter === 'unread' ? 'white' : 'var(--gray-600)', border: filter === 'unread' ? 'none' : '1px solid var(--gray-200)' }}>
          Unread ({unreadCount})
        </button>
      </div>

      {filtered.length === 0 ? (
        <Card className="text-center" style={{ padding: '3rem' }}>
          <EmptyState
            icon={<FaBell />}
            title={filter === 'unread' ? 'No unread notifications' : 'No notifications yet'}
            message={filter === 'unread' ? 'You have read all your notifications.' : 'You will see notifications here as you use the platform.'}
          />
        </Card>
      ) : (
        <div className="d-flex flex-column gap-2">
          {filtered.map((n) => (
            <Card key={n.id} style={{ padding: '1.25rem', border: n.is_read ? '1px solid var(--gray-100)' : '1px solid rgba(37,99,235,0.2)', background: n.is_read ? 'var(--color-surface)' : 'rgba(37,99,235,0.02)' }}>
              <div className="d-flex align-items-start gap-3">
                <div style={{ width: 40, height: 40, borderRadius: 'var(--radius-lg)', background: `${typeColors[n.type] || 'var(--color-primary)'}15`, color: typeColors[n.type] || 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem', flexShrink: 0 }}>
                  {typeIcons[n.type] || <FaBell />}
                </div>
                <div style={{ flex: 1 }}>
                  <div className="d-flex align-items-center gap-2 mb-1">
                    <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{n.title}</span>
                    {!n.is_read && <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--color-primary)' }} />}
                  </div>
                  <p style={{ color: 'var(--gray-600)', fontSize: '0.85rem', marginBottom: '0.5rem', margin: 0 }}>{n.message}</p>
                  <div className="d-flex align-items-center gap-3">
                    <span style={{ fontSize: '0.75rem', color: 'var(--gray-400)' }}>{formatRelativeTime(n.created_at)}</span>
                    {n.action_url && <Link to={n.action_url} style={{ fontSize: '0.8rem', fontWeight: 600 }}>View →</Link>}
                    {!n.is_read && <button onClick={() => handleMarkRead(n.id)} style={{ fontSize: '0.8rem', color: 'var(--color-primary)', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 600 }}>Mark as read</button>}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
