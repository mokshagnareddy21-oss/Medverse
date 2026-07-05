import React, { useState } from 'react'
import { Users, CalendarClock, Bell, FlaskConical, ClipboardList, BedDouble } from 'lucide-react'
import DashboardShell from '../../components/DashboardShell.jsx'
import { staffQueue, bedStatus, labQueue } from '../../data/mockData.js'

const navItems = [
  { key: 'queue', label: 'Patient Queue', icon: Users },
  { key: 'appointments', label: 'Appointments', icon: CalendarClock },
  { key: 'reminders', label: 'Reminder Scheduling', icon: Bell },
  { key: 'labs', label: 'Lab Sample Tracking', icon: FlaskConical },
  { key: 'followups', label: 'Follow-up Tasks', icon: ClipboardList },
  { key: 'beds', label: 'Bed Management', icon: BedDouble }
]

export default function StaffDashboard() {
  const [tab, setTab] = useState('queue')

  return (
    <DashboardShell title="Staff Operations" subtitle="Front desk & ward coordination" navItems={navItems} active={tab} onNavClick={setTab}>
      {tab === 'queue' && (
        <div className="rounded-2xl border border-ink/5 bg-white shadow-card">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-ink/5 text-xs uppercase tracking-wide text-ink/40">
              <tr><th className="px-5 py-3">Token</th><th className="px-5 py-3">Patient</th><th className="px-5 py-3">Department</th><th className="px-5 py-3">Waiting</th></tr>
            </thead>
            <tbody>
              {staffQueue.map((q, i) => (
                <tr key={i} className="border-b border-ink/5 last:border-0">
                  <td className="px-5 py-3 font-mono">{q.token}</td>
                  <td className="px-5 py-3 font-medium">{q.name}</td>
                  <td className="px-5 py-3 text-ink/60">{q.dept}</td>
                  <td className="px-5 py-3 text-ink/60">{q.waiting}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'appointments' && (
        <div className="rounded-2xl border border-ink/5 bg-white p-5 shadow-card">
          <p className="font-display font-semibold">Appointment management</p>
          <p className="mt-1 text-sm text-ink/60">Manage bookings, reassign slots, and confirm doctor availability across departments.</p>
          <button className="mt-4 rounded-full bg-teal px-5 py-2 text-sm font-semibold text-white">+ New appointment</button>
        </div>
      )}

      {tab === 'reminders' && (
        <div className="rounded-2xl border border-ink/5 bg-white p-5 shadow-card">
          <p className="font-display font-semibold">Medicine reminder scheduling</p>
          <p className="mt-1 text-sm text-ink/60">Set or adjust reminder cadences for patients under staff-managed follow-up.</p>
        </div>
      )}

      {tab === 'labs' && (
        <div className="rounded-2xl border border-ink/5 bg-white shadow-card">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-ink/5 text-xs uppercase tracking-wide text-ink/40">
              <tr><th className="px-5 py-3">Patient</th><th className="px-5 py-3">Test</th><th className="px-5 py-3">Sample</th><th className="px-5 py-3">Report</th></tr>
            </thead>
            <tbody>
              {labQueue.map((l, i) => (
                <tr key={i} className="border-b border-ink/5 last:border-0">
                  <td className="px-5 py-3 font-medium">{l.patient}</td>
                  <td className="px-5 py-3 text-ink/60">{l.test}</td>
                  <td className="px-5 py-3 text-ink/60">{l.sampleStatus}</td>
                  <td className="px-5 py-3 text-ink/60">{l.reportStatus}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'followups' && (
        <div className="rounded-2xl border border-ink/5 bg-white p-5 shadow-card">
          <p className="font-display font-semibold">Follow-up tasks assigned to staff</p>
          <p className="mt-1 text-sm text-ink/60">Ananya Rao — weekly progress check due 2026-07-08. Doctor still receives a weekly summary reminder.</p>
        </div>
      )}

      {tab === 'beds' && (
        <div className="grid gap-4 sm:grid-cols-2">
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
      )}
    </DashboardShell>
  )
}
