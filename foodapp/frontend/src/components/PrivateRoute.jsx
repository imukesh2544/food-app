// components/PrivateRoute.jsx - Redirect to /auth if not logged in
import { Navigate } from 'react-router-dom'
import { useAuth }  from '../context/AuthContext'

export default function PrivateRoute({ children }) {
  const { user } = useAuth()
  return user ? children : <Navigate to="/auth" replace />
}
