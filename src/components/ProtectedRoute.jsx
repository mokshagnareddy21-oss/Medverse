import React from 'react'
import { Navigate, useParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

// Wraps /dashboard/:role and redirects unauthenticated or mismatched-role users.
export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth()
  const { role } = useParams()

  if (loading) return null
  if (!user) return <Navigate to="/login" replace />
  if (user.role !== role) return <Navigate to={`/dashboard/${user.role}`} replace />

  return children
}
