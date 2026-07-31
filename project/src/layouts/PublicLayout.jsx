import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import PublicNavbar from '../components/common/PublicNavbar.jsx'
import PublicFooter from '../components/common/PublicFooter.jsx'

export default function PublicLayout() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <PublicNavbar />
      <main style={{ flex: 1, paddingTop: '72px' }}>
        <Outlet />
      </main>
      <PublicFooter />
    </div>
  )
}
