
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from './useAuth'

export default function RequireAuth({ admin = false }) {
  const { member, checking, isAdmin } = useAuth()
  const location = useLocation()

  if (checking) {
    return <p>Kontrollerer login...</p>
  }

  if (!member) {
    return (
      <Navigate
        to="/login"
        state={{ from: location.pathname }}
        replace
      />
    )
  }

  if (admin && !isAdmin) {
    return <p>Du skal være administrator for at tilgå denne side.</p>
  }

  return <Outlet />
}
