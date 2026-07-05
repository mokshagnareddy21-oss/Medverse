import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Activity } from 'lucide-react'
import { useAuth } from '../context/AuthContext.jsx'

const roles = ['patient', 'doctor', 'staff', 'pharmacy', 'laboratory', 'admin']

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('patient')
  const [error, setError] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    if (!email || !password) {
      setError('Enter your email and password to continue.')
      return
    }
    try {
      await login(email, password, role)
      navigate(`/dashboard/${role}`)
    } catch (err) {
      setError('Could not sign in. Check your credentials and try again.')
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-clinical px-6">
      <div className="w-full max-w-md rounded-2xl border border-ink/5 bg-white p-8 shadow-card">
        <Link to="/" className="flex items-center gap-2 font-display text-lg font-semibold">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal text-white">
            <Activity size={16} />
          </span>
          MediVerse AI
        </Link>
        <h1 className="mt-6 font-display text-2xl font-semibold text-ink">Sign in</h1>
        <p className="mt-1 text-sm text-ink/50">Access your role-based dashboard.</p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-ink/50">I am a</label>
            <select
              value={role}
              onChange={e => setRole(e.target.value)}
              className="w-full rounded-xl border border-ink/10 px-4 py-2.5 text-sm capitalize focus-ring"
            >
              {roles.map(r => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-ink/50">Email</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-ink/10 px-4 py-2.5 text-sm focus-ring"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-ink/50">Password</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-xl border border-ink/10 px-4 py-2.5 text-sm focus-ring"
            />
          </div>

          {error && <p className="text-sm text-alert">{error}</p>}

          <button type="submit" className="w-full rounded-xl bg-teal py-2.5 text-sm font-semibold text-white transition hover:bg-teal-dark focus-ring">
            Sign in
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-ink/50">
          New here? <Link to="/register" className="font-medium text-teal-dark">Create an account</Link>
        </p>
      </div>
    </div>
  )
}
