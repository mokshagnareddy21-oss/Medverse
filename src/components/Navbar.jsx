import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Activity, Menu, X, LogOut } from 'lucide-react'
import { useAuth } from '../context/AuthContext.jsx'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const links = [
    { to: '/#services', label: 'Services' },
    { to: '/#departments', label: 'Departments' },
    { to: '/#about', label: 'About' },
    { to: '/#contact', label: 'Contact' }
  ]

  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-clinical/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2 font-display text-lg font-semibold tracking-tight text-ink">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal text-white">
            <Activity size={18} />
          </span>
          MediVerse <span className="text-teal">AI</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map(l => (
            <a key={l.label} href={l.to} className="text-sm font-medium text-ink/70 transition hover:text-ink">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <>
              <button
                onClick={() => navigate(`/dashboard/${user.role}`)}
                className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-white transition hover:bg-ink-light focus-ring"
              >
                My Dashboard
              </button>
              <button
                onClick={() => { logout(); navigate('/') }}
                className="flex items-center gap-1 text-sm font-medium text-ink/60 hover:text-alert focus-ring"
              >
                <LogOut size={16} /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm font-medium text-ink/70 hover:text-ink focus-ring">
                Login
              </Link>
              <Link
                to="/register"
                className="rounded-full bg-teal px-4 py-2 text-sm font-medium text-white shadow-card transition hover:bg-teal-dark focus-ring"
              >
                Register
              </Link>
            </>
          )}
        </div>

        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="border-t border-black/5 bg-clinical px-6 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {links.map(l => (
              <a key={l.label} href={l.to} className="text-sm font-medium text-ink/70">{l.label}</a>
            ))}
            <div className="mt-2 flex gap-3">
              {user ? (
                <button onClick={() => navigate(`/dashboard/${user.role}`)} className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-white">
                  My Dashboard
                </button>
              ) : (
                <>
                  <Link to="/login" className="rounded-full border border-ink/15 px-4 py-2 text-sm font-medium">Login</Link>
                  <Link to="/register" className="rounded-full bg-teal px-4 py-2 text-sm font-medium text-white">Register</Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
