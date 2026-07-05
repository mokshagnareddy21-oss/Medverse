import React, { useState } from 'react'
import { LayoutGrid, Users, BarChart3, Siren } from 'lucide-react'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import DashboardShell from '../../components/DashboardShell.jsx'
import StatCard from '../../components/StatCard.jsx'
import { admins, analytics, emergencyQueue, bedStatus } from '../../data/mockData.js'

const navItems = [
  { key: 'overview', label: 'Overview', icon: LayoutGrid },
  { key: 'people', label: 'Doctors & Staff', icon: Users },
  { key: 'analytics', label: 'Hospital Analytics', icon: BarChart3 },
  { key: 'emergency', label: 'Emergency Cases', icon: Siren }
]

export default function AdminDashboard() {
  const [tab, setTab] = useState('overview')

  return (
    <DashboardShell title="Admin Console" subtitle="Hospital-wide oversight" navItems={navItems} active={tab} onNavClick={setTab}>
      {tab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            <StatCard label="Doctors" value={admins.doctors} />
            <StatCard label="Staff" value={admins.staff} />
            <StatCard label="Patients" value={admins.patients} />
            <StatCard label="Revenue" value={admins.revenue} accent="amber" />
            <StatCard label="Emergency cases" value={admins.emergencyCases} accent="alert" />
            <StatCard label="Beds available" value={admins.bedAvailability} />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {bedStatus.map((b, i) => {
              const pct = Math.round((b.occupied / b.total) * 100)
              return (
                <div key={i} className="rounded-2xl border border-ink/5 bg-white p-4 shadow-card">
                  <div className="flex justify-between text-sm"><span className="font-medium">{b.ward}</span><span className="text-ink/50">{b.occupied}/{b.total}</span></div>
                  <div className="mt-2 h-2 w-full rounded-full bg-ink/5">
                    <div className={`h-2 rounded-full ${pct > 85 ? 'bg-alert' : 'bg-teal'}`} style={{ width: `${pct}%` }} />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {tab === 'people' && (
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-ink/5 bg-white p-5 shadow-card">
            <p className="font-display font-semibold">Doctor performance</p>
            <ul className="mt-3 space-y-2 text-sm">
              {analytics.doctorPerformance.map((d, i) => (
                <li key={i} className="flex justify-between border-b border-ink/5 pb-2 last:border-0">
                  <span>{d.name}</span><span className="text-ink/50">{d.consultations} consults · ★ {d.rating}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-ink/5 bg-white p-5 shadow-card">
            <p className="font-display font-semibold">Patient satisfaction</p>
            <p className="mt-3 font-mono text-4xl font-semibold text-teal-dark">{analytics.satisfaction} / 5</p>
            <p className="mt-1 text-sm text-ink/50">Based on post-consultation surveys</p>
          </div>
        </div>
      )}

      {tab === 'analytics' && (
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-ink/5 bg-white p-5 shadow-card">
            <p className="font-display font-semibold">Daily patients</p>
            <div className="mt-4 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={analytics.dailyPatients}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#0B1F2A0D" />
                  <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="patients" fill="#0E7C86" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="rounded-2xl border border-ink/5 bg-white p-5 shadow-card">
            <p className="font-display font-semibold">Revenue (₹ lakhs / month)</p>
            <div className="mt-4 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={analytics.revenue}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#0B1F2A0D" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Line type="monotone" dataKey="amount" stroke="#E8A33D" strokeWidth={2} dot={{ r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {tab === 'emergency' && (
        <div className="space-y-3">
          {emergencyQueue.map(e => (
            <div key={e.id} className="flex items-center justify-between rounded-2xl border-2 border-alert bg-alert-light/50 p-4">
              <div>
                <p className="font-semibold text-alert">{e.name} · {e.symptom}</p>
                <p className="text-xs text-ink/50">ETA {e.eta} · Priority {e.priority}</p>
              </div>
              <span className="rounded-full bg-alert px-3 py-1 text-xs font-semibold text-white">Live</span>
            </div>
          ))}
        </div>
      )}
    </DashboardShell>
  )
}
