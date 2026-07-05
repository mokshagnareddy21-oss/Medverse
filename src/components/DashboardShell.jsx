import React from 'react'
import { Activity, LogOut } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import VitalsStrip from './VitalsStrip.jsx'

export default function DashboardShell({ title, subtitle, navItems = [], active, onNavClick, children }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-clinical">
      <div className="flex">
        <aside className="sticky top-0 hidden h-screen w-60 flex-col border-r border-ink/5 bg-white px-4 py-6 md:flex">
          <div className="mb-8 flex items-center gap-2 px-2 font-display text-base font-semibold">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal text-white">
              <Activity size={16} />
            </span>
            MediVerse
          </div>
          <nav className="flex-1 space-y-1">
            {navItems.map(item => (
              <button
                key={item.key}
                onClick={() => onNavClick?.(item.key)}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm font-medium transition focus-ring ${
                  active === item.key ? 'bg-teal/10 text-teal-dark' : 'text-ink/60 hover:bg-ink/5'
                }`}
              >
                {item.icon && <item.icon size={16} />}
                {item.label}
              </button>
            ))}
          </nav>
          <button
            onClick={() => { logout(); navigate('/') }}
            className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-ink/50 hover:text-alert focus-ring"
          >
            <LogOut size={16} /> Logout
          </button>
        </aside>

        <main className="flex-1">
          <header className="flex items-center justify-between border-b border-ink/5 bg-white px-6 py-4">
            <div>
              <h1 className="font-display text-xl font-semibold text-ink">{title}</h1>
              {subtitle && <p className="text-sm text-ink/50">{subtitle}</p>}
            </div>
            <div className="text-right text-sm">
              <p className="font-medium text-ink">{user?.name}</p>
              <p className="text-xs uppercase tracking-wide text-teal-dark">{user?.role}</p>
            </div>
          </header>
          <VitalsStrip compact />
          <div className="p-6">{children}</div>
        </main>
      </div>
    </div>
  )
}
