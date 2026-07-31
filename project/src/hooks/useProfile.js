import { useAuth } from '../context/AuthContext.jsx'
import { getProfile } from '../services/api.js'
import { useEffect } from 'react'

export function useProfile() {
  const { user, profile, refreshProfile, loading } = useAuth()
  return { user, profile, refreshProfile, loading }
}

export function useNotifications() {
  const { user } = useAuth()
  useEffect(() => {
    // notifications loaded on-demand in components
  }, [user])
  return { user }
}
