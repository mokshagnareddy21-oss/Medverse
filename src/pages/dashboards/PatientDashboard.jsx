import React, { useState } from 'react'
import { LayoutGrid, Clock, FlaskConical, CalendarClock, Pill, Wallet, Siren } from 'lucide-react'
import DashboardShell from '../../components/DashboardShell.jsx'
import StatCard from '../../components/StatCard.jsx'
import { patientRecord } from '../../data/mockData.js'

const navItems = [
  { key: 'overview', label: 'Overview', icon: LayoutGrid },
  { key: 'timeline', label: 'Medical Timeline', icon: Clock },
  { key: 'labs', label: 'Lab Reports', icon: FlaskConical },
  { key: 'appointments', label: 'Appointments', icon: CalendarClock },
  { key: 'meds', label: 'Prescriptions & Reminders', icon: Pill },
  { key: 'billing', label: 'Billing & Insurance', icon: Wallet }
]

export default function PatientDashboard() {
  const [tab, setTab] = useState('overview')
  const p = patientRecord

  return (
    <DashboardShell title="My Health" subtitle={`Welcome back, ${p.name}`} navItems={navItems} active={tab} onNavClick={setTab}>
      {tab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            <StatCard label="Follow-up status" value={p.followUp.assignedTo} icon={Clock} />
            <StatCard label="Next check-in" value={p.followUp.nextCheck} icon={CalendarClock} />
            <StatCard label="Active prescriptions" value={p.prescriptions.length} icon={Pill} accent="amber" />
            <StatCard label="Lab reports on file" value={p.labReports.length} icon={FlaskConical} />
          </div>

          <div className="rounded-2xl border border-alert-light bg-alert-light/40 p-4">
            <p className="flex items-center gap-2 font-semibold text-alert"><Siren size={16} /> Emergency contacts</p>
            <p className="mt-1 text-sm text-ink/70">Ambulance 108 · Hospital Helpline +91 40 1234 5678</p>
          </div>

          <div className="rounded-2xl border border-ink/5 bg-white p-5 shadow-card">
            <p className="font-display font-semibold text-ink">Recovery timeline</p>
            <p className="mt-1 text-sm text-ink/60">
              Doctor notes: recovering well since the last visit. Cadence for follow-up: {p.followUp.cadence}.
            </p>
          </div>
        </div>
      )}

      {tab === 'timeline' && (
        <div className="rounded-2xl border border-ink/5 bg-white p-5 shadow-card">
          <p className="font-display font-semibold text-ink">Medical timeline</p>
          <ol className="mt-4 space-y-4 border-l border-ink/10 pl-5">
            {p.timeline.map((t, i) => (
              <li key={i} className="relative">
                <span className="absolute -left-[27px] mt-1 h-2.5 w-2.5 rounded-full bg-teal" />
                <p className="font-mono text-xs text-ink/40">{t.date}</p>
                <p className="text-sm text-ink/80">{t.event}</p>
              </li>
            ))}
          </ol>
        </div>
      )}

      {tab === 'labs' && (
        <div className="rounded-2xl border border-ink/5 bg-white shadow-card">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-ink/5 text-xs uppercase tracking-wide text-ink/40">
              <tr><th className="px-5 py-3">Report</th><th className="px-5 py-3">Date</th><th className="px-5 py-3">Status</th></tr>
            </thead>
            <tbody>
              {p.labReports.map((r, i) => (
                <tr key={i} className="border-b border-ink/5 last:border-0">
                  <td className="px-5 py-3 font-medium">{r.type}</td>
                  <td className="px-5 py-3 text-ink/60">{r.date}</td>
                  <td className="px-5 py-3"><span className="rounded-full bg-teal/10 px-2 py-1 text-xs text-teal-dark">{r.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="px-5 py-3 text-xs text-ink/40">AI explanations are simplified summaries — your doctor provides the official interpretation.</p>
        </div>
      )}

      {tab === 'appointments' && (
        <div className="space-y-3">
          {p.appointments.map((a, i) => (
            <div key={i} className="flex items-center justify-between rounded-2xl border border-ink/5 bg-white p-4 shadow-card">
              <div>
                <p className="font-medium">{a.doctor} · {a.dept}</p>
                <p className="text-sm text-ink/50">{a.date} at {a.time}</p>
              </div>
              <div className="flex gap-2">
                <span className="rounded-full bg-teal/10 px-3 py-1 text-xs font-medium text-teal-dark">{a.status}</span>
                <button className="rounded-full border border-ink/10 px-3 py-1 text-xs font-medium">Reschedule</button>
                <button className="rounded-full border border-alert/30 px-3 py-1 text-xs font-medium text-alert">Cancel</button>
              </div>
            </div>
          ))}
          <button className="rounded-full bg-teal px-5 py-2.5 text-sm font-semibold text-white">+ Book new appointment</button>
        </div>
      )}

      {tab === 'meds' && (
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-ink/5 bg-white p-5 shadow-card">
            <p className="font-display font-semibold">Current prescriptions</p>
            <ul className="mt-3 space-y-2 text-sm">
              {p.prescriptions.map((m, i) => (
                <li key={i} className="flex justify-between border-b border-ink/5 pb-2 last:border-0">
                  <span>{m.medicine}</span><span className="text-ink/50">{m.dosage} · {m.days}d</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-ink/5 bg-white p-5 shadow-card">
            <p className="font-display font-semibold">Today's reminders</p>
            <ul className="mt-3 space-y-2 text-sm">
              {p.reminders.map((r, i) => (
                <li key={i} className="flex items-center justify-between border-b border-ink/5 pb-2 last:border-0">
                  <span>{r.medicine} — {r.time}</span>
                  <span className={`rounded-full px-2 py-1 text-xs ${r.taken ? 'bg-teal/10 text-teal-dark' : 'bg-amber/15 text-amber'}`}>
                    {r.taken ? 'Taken' : 'Pending'}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {tab === 'billing' && (
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-ink/5 bg-white p-5 shadow-card">
            <p className="font-display font-semibold">Billing summary</p>
            <p className="mt-2 text-sm text-ink/60">Outstanding balance: ₹0 · Last invoice settled on 2026-06-15</p>
          </div>
          <div className="rounded-2xl border border-ink/5 bg-white p-5 shadow-card">
            <p className="font-display font-semibold">Insurance</p>
            <p className="mt-2 text-sm text-ink/60">Provider: StarHealth · Policy #SH-88213 · Cashless: Active</p>
          </div>
        </div>
      )}
    </DashboardShell>
  )
}
