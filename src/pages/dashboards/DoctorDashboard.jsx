import React, { useState } from 'react'
import { Users, Siren, Mic, Bot } from 'lucide-react'
import DashboardShell from '../../components/DashboardShell.jsx'
import StatCard from '../../components/StatCard.jsx'
import { doctorPatients, emergencyQueue, patientRecord } from '../../data/mockData.js'

const navItems = [
  { key: 'patients', label: 'My Patients', icon: Users },
  { key: 'emergency', label: 'Emergency Alerts', icon: Siren },
  { key: 'voice', label: 'Voice Consultation', icon: Mic },
  { key: 'assistant', label: 'AI Assistant', icon: Bot }
]

export default function DoctorDashboard() {
  const [tab, setTab] = useState('patients')
  const [selected, setSelected] = useState(null)

  return (
    <DashboardShell title="Doctor Console" subtitle="Dr. Mehta · General Physician" navItems={navItems} active={tab} onNavClick={setTab}>
      {tab === 'patients' && (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-1 space-y-3">
            {doctorPatients.map(p => (
              <button
                key={p.id}
                onClick={() => setSelected(p)}
                className={`w-full rounded-2xl border p-4 text-left shadow-card transition ${selected?.id === p.id ? 'border-teal bg-teal/5' : 'border-ink/5 bg-white'}`}
              >
                <p className="font-medium">{p.name} <span className="text-xs text-ink/40">· {p.age}y</span></p>
                <p className="text-sm text-ink/60">{p.complaint}</p>
                <p className="mt-1 text-xs text-ink/40">Last visit {p.lastVisit}</p>
                <span className="mt-2 inline-block rounded-full bg-teal/10 px-2 py-0.5 text-xs text-teal-dark">{p.status}</span>
              </button>
            ))}
          </div>

          <div className="lg:col-span-2">
            {selected ? (
              <div className="space-y-4 rounded-2xl border border-ink/5 bg-white p-5 shadow-card">
                <div>
                  <p className="font-display text-lg font-semibold">{selected.name}</p>
                  <p className="text-sm text-ink/50">{selected.age} years · Complaint: {selected.complaint}</p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-ink/40">Medical history & timeline</p>
                    <ul className="mt-2 space-y-1 text-sm text-ink/70">
                      {patientRecord.timeline.map((t, i) => <li key={i}>• {t.date}: {t.event}</li>)}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-ink/40">Lab reports</p>
                    <ul className="mt-2 space-y-1 text-sm text-ink/70">
                      {patientRecord.labReports.map((r, i) => <li key={i}>• {r.type} — {r.status}</li>)}
                    </ul>
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-ink/40">Doctor notes & prescriptions</p>
                  <textarea
                    className="mt-2 w-full rounded-xl border border-ink/10 p-3 text-sm focus-ring"
                    rows={3}
                    placeholder="Add consultation notes…"
                  />
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button className="rounded-full bg-teal px-4 py-2 text-xs font-semibold text-white">Save note</button>
                    <button className="rounded-full border border-ink/10 px-4 py-2 text-xs font-medium">Add prescription</button>
                    <button className="rounded-full border border-ink/10 px-4 py-2 text-xs font-medium">Update health progress</button>
                  </div>
                </div>

                <div className="rounded-xl bg-mint/40 p-3 text-sm">
                  <p className="font-medium">Follow-up handling</p>
                  <div className="mt-2 flex gap-2">
                    <button className="rounded-full bg-white px-3 py-1 text-xs font-medium shadow-sm">I'll handle it (every 2–4 days)</button>
                    <button className="rounded-full bg-white px-3 py-1 text-xs font-medium shadow-sm">Assign to Staff (weekly review)</button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex h-full items-center justify-center rounded-2xl border border-dashed border-ink/10 p-10 text-center text-sm text-ink/40">
                Select a patient to view their full record.
              </div>
            )}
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
              <button className="rounded-full bg-alert px-4 py-2 text-xs font-semibold text-white">Attend now</button>
            </div>
          ))}
        </div>
      )}

      {tab === 'voice' && (
        <div className="rounded-2xl border border-ink/5 bg-white p-6 shadow-card">
          <p className="font-display font-semibold">Voice Consultation Agent</p>
          <p className="mt-1 text-sm text-ink/60">
            Patient speaks Telugu → transcribed & translated to English for you. Your English replies
            are translated back to Telugu for the patient in real time.
          </p>
          <div className="mt-4 flex items-center justify-center rounded-xl bg-ink py-10">
            <button className="pulse-ring flex h-16 w-16 items-center justify-center rounded-full bg-teal text-white">
              <Mic size={24} />
            </button>
          </div>
          <p className="mt-3 text-center text-xs text-ink/40">Tap to start a translated voice session (wire up your speech-to-text + translation API here).</p>
        </div>
      )}

      {tab === 'assistant' && (
        <div className="rounded-2xl border border-ink/5 bg-white p-6 shadow-card">
          <p className="font-display font-semibold">AI Assistant</p>
          <p className="mt-1 text-sm text-ink/60">Ask for a quick summary of a patient's history, drug interaction checks, or draft a discharge note.</p>
          <textarea className="mt-4 w-full rounded-xl border border-ink/10 p-3 text-sm focus-ring" rows={3} placeholder="e.g. Summarize Ananya Rao's last 3 visits" />
          <button className="mt-3 rounded-full bg-teal px-5 py-2 text-sm font-semibold text-white">Ask AI</button>
        </div>
      )}
    </DashboardShell>
  )
}
