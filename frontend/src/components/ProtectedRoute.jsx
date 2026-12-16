import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

// Security guard: nobody logged in -> login page (and we remember where they wanted to go).
// Logged in with the wrong role (e.g. a student opening /admin) -> home.
export default function ProtectedRoute({ role, children }) {
  const { user } = useAuth()
  const loc = useLocation()
  if (!user) return <Navigate to={role === 'admin' ? '/admin-login' : '/login'} replace state={{ from: loc.pathname + loc.search }} />
  if (role && user.role !== role) return <Navigate to="/" replace />
  return children
}
