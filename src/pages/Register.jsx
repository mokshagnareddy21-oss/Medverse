import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Activity } from 'lucide-react'
import { useAuth } from '../context/AuthContext.jsx'

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'patient' })
  const { login } = useAuth()
  const navigate = useNavigate()

  function update(field, value) {
    setForm(f => ({ ...f, [field]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    // Replace with POST /api/auth/register on your Express backend, then auto-login.
    await login(form.email, form.password, form.role)
    navigate(`/dashboard/${form.role}`)
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-clinical px-6 py-12">
      <div className="w-full max-w-md rounded-2xl border border-ink/5 bg-white p-8 shadow-card">
        <Link to="/" className="flex items-center gap-2 font-display text-lg font-semibold">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal text-white">
            <Activity size={16} />
          </span>
          MediVerse AI
        </Link>
        <h1 className="mt-6 font-display text-2xl font-semibold text-ink">Create your account</h1>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-ink/50">Full name</label>
            <input required value={form.name} onChange={e => update('name', e.target.value)} className="w-full rounded-xl border border-ink/10 px-4 py-2.5 text-sm focus-ring" />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-ink/50">Role</label>
            <select value={form.role} onChange={e => update('role', e.target.value)} className="w-full rounded-xl border border-ink/10 px-4 py-2.5 text-sm capitalize focus-ring">
              {['patient', 'doctor', 'staff', 'pharmacy', 'laboratory', 'admin'].map(r => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-ink/50">Email</label>
            <input required type="email" value={form.email} onChange={e => update('email', e.target.value)} className="w-full rounded-xl border border-ink/10 px-4 py-2.5 text-sm focus-ring" />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-ink/50">Password</label>
            <input required type="password" value={form.password} onChange={e => update('password', e.target.value)} className="w-full rounded-xl border border-ink/10 px-4 py-2.5 text-sm focus-ring" />
          </div>
          <button type="submit" className="w-full rounded-xl bg-teal py-2.5 text-sm font-semibold text-white transition hover:bg-teal-dark focus-ring">
            Create account
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-ink/50">
          Already registered? <Link to="/login" className="font-medium text-teal-dark">Sign in</Link>
        </p>
      </div>
    </div>
  )
}
