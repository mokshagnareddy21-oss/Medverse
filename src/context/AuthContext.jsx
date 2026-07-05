import React, { createContext, useContext, useEffect, useState } from 'react'

const AuthContext = createContext(null)

// Wire this up to your Node/Express + JWT backend.
// Expected shape of a successful /api/auth/login response:
// { token: "jwt...", user: { id, name, role, email } }
const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(localStorage.getItem('mv_token'))
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const stored = localStorage.getItem('mv_user')
    if (stored) setUser(JSON.parse(stored))
    setLoading(false)
  }, [])

  async function login(email, password, role) {
    // --- Replace with a real call to your backend ---
    // const res = await fetch(`${API_BASE}/auth/login`, {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ email, password, role })
    // })
    // const data = await res.json()

    // Mock login so the UI is fully clickable without a backend yet.
    const mockUser = {
      id: 'demo-' + role,
      name: email.split('@')[0] || 'Demo User',
      email,
      role
    }
    const mockToken = 'demo.jwt.token'

    setUser(mockUser)
    setToken(mockToken)
    localStorage.setItem('mv_user', JSON.stringify(mockUser))
    localStorage.setItem('mv_token', mockToken)
    return mockUser
  }

  function logout() {
    setUser(null)
    setToken(null)
    localStorage.removeItem('mv_user')
    localStorage.removeItem('mv_token')
  }

  return (
    <AuthContext.Provider value={{ user, token, loading, login, logout, API_BASE }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
