import React, { useState } from 'react'
import { Upload, ListChecks, History } from 'lucide-react'
import DashboardShell from '../../components/DashboardShell.jsx'
import { labQueue } from '../../data/mockData.js'

const navItems = [
  { key: 'queue', label: 'Sample Queue', icon: ListChecks },
  { key: 'upload', label: 'Upload Report', icon: Upload },
  { key: 'history', label: 'Report History', icon: History }
]

const reportTypes = ['Blood Report', 'X-Ray', 'MRI', 'CT Scan', 'ECG']

export default function LabDashboard() {
  const [tab, setTab] = useState('queue')

  return (
    <DashboardShell title="Laboratory" subtitle="Reports, samples & diagnostics" navItems={navItems} active={tab} onNavClick={setTab}>
      {tab === 'queue' && (
        <div className="rounded-2xl border border-ink/5 bg-white shadow-card">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-ink/5 text-xs uppercase tracking-wide text-ink/40">
              <tr><th className="px-5 py-3">Patient</th><th className="px-5 py-3">Test</th><th className="px-5 py-3">Sample</th><th className="px-5 py-3">Report</th></tr>
            </thead>
            <tbody>
              {labQueue.map((l, i) => (
                <tr key={i} className="border-b border-ink/5 last:border-0">
                  <td className="px-5 py-3 font-medium">{l.patient}</td>
                  <td className="px-5 py-3">{l.test}</td>
                  <td className="px-5 py-3 text-ink/60">{l.sampleStatus}</td>
                  <td className="px-5 py-3 text-ink/60">{l.reportStatus}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'upload' && (
        <div className="rounded-2xl border border-ink/5 bg-white p-6 shadow-card">
          <p className="font-display font-semibold">Upload a report</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <select className="rounded-xl border border-ink/10 px-4 py-2.5 text-sm focus-ring">
              {reportTypes.map(r => <option key={r}>{r}</option>)}
            </select>
            <input placeholder="Patient name or ID" className="rounded-xl border border-ink/10 px-4 py-2.5 text-sm focus-ring" />
          </div>
          <div className="mt-4 flex items-center justify-center rounded-xl border-2 border-dashed border-ink/10 p-10 text-sm text-ink/40">
            Drag & drop file, or click to browse
          </div>
          <button className="mt-4 rounded-full bg-teal px-5 py-2.5 text-sm font-semibold text-white">
            Save & notify doctor + patient
          </button>
          <p className="mt-2 text-xs text-ink/40">On save, the report is attached to the patient's record automatically and both dashboards are notified.</p>
        </div>
      )}

      {tab === 'history' && (
        <div className="rounded-2xl border border-ink/5 bg-white p-5 shadow-card">
          <p className="font-display font-semibold">Full report history</p>
          <p className="mt-1 text-sm text-ink/60">Complete audit trail of every report generated, with visibility to doctor and patient.</p>
        </div>
      )}
    </DashboardShell>
  )
}
