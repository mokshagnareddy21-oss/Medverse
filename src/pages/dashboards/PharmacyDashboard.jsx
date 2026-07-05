import React, { useState } from 'react'
import { Boxes, ClipboardList, PackageCheck, Bell, TrendingUp } from 'lucide-react'
import DashboardShell from '../../components/DashboardShell.jsx'
import StatCard from '../../components/StatCard.jsx'
import { pharmacyInventory, prescriptionRequests } from '../../data/mockData.js'

const navItems = [
  { key: 'inventory', label: 'Medicine Inventory', icon: Boxes },
  { key: 'requests', label: 'Prescription Requests', icon: ClipboardList },
  { key: 'dispense', label: 'Dispensing', icon: PackageCheck },
  { key: 'reminders', label: 'Reminder Scheduling', icon: Bell },
  { key: 'predict', label: 'AI Stock Prediction', icon: TrendingUp }
]

export default function PharmacyDashboard() {
  const [tab, setTab] = useState('inventory')
  const lowStock = pharmacyInventory.filter(m => m.low).length

  return (
    <DashboardShell title="Pharmacy" subtitle="Inventory & dispensing" navItems={navItems} active={tab} onNavClick={setTab}>
      {tab === 'inventory' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            <StatCard label="SKUs tracked" value={pharmacyInventory.length} icon={Boxes} />
            <StatCard label="Low stock alerts" value={lowStock} icon={Bell} accent="alert" />
            <StatCard label="Pending requests" value={prescriptionRequests.filter(r => r.status === 'Pending').length} icon={ClipboardList} accent="amber" />
            <StatCard label="Expiring < 60 days" value="2" icon={TrendingUp} accent="amber" />
          </div>
          <div className="overflow-x-auto rounded-2xl border border-ink/5 bg-white shadow-card">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="border-b border-ink/5 text-xs uppercase tracking-wide text-ink/40">
                <tr>
                  <th className="px-5 py-3">Medicine</th><th className="px-5 py-3">Units</th><th className="px-5 py-3">Strips</th>
                  <th className="px-5 py-3">Expiry</th><th className="px-5 py-3">Batch</th><th className="px-5 py-3">Supplier</th><th className="px-5 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {pharmacyInventory.map((m, i) => (
                  <tr key={i} className="border-b border-ink/5 last:border-0">
                    <td className="px-5 py-3 font-medium">{m.name}</td>
                    <td className="px-5 py-3">{m.units}</td>
                    <td className="px-5 py-3">{m.strips}</td>
                    <td className="px-5 py-3 text-ink/60">{m.expiry}</td>
                    <td className="px-5 py-3 font-mono text-xs text-ink/50">{m.batch}</td>
                    <td className="px-5 py-3 text-ink/60">{m.supplier}</td>
                    <td className="px-5 py-3">
                      {m.low
                        ? <span className="rounded-full bg-alert-light px-2 py-1 text-xs text-alert">Low stock</span>
                        : <span className="rounded-full bg-teal/10 px-2 py-1 text-xs text-teal-dark">In stock</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'requests' && (
        <div className="rounded-2xl border border-ink/5 bg-white shadow-card">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-ink/5 text-xs uppercase tracking-wide text-ink/40">
              <tr><th className="px-5 py-3">Patient</th><th className="px-5 py-3">Medicine</th><th className="px-5 py-3">Qty</th><th className="px-5 py-3">Status</th></tr>
            </thead>
            <tbody>
              {prescriptionRequests.map((r, i) => (
                <tr key={i} className="border-b border-ink/5 last:border-0">
                  <td className="px-5 py-3 font-medium">{r.patient}</td>
                  <td className="px-5 py-3">{r.medicine}</td>
                  <td className="px-5 py-3">{r.qty}</td>
                  <td className="px-5 py-3">
                    <span className={`rounded-full px-2 py-1 text-xs ${r.status === 'Pending' ? 'bg-amber/15 text-amber' : 'bg-teal/10 text-teal-dark'}`}>{r.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'dispense' && (
        <div className="rounded-2xl border border-ink/5 bg-white p-5 shadow-card">
          <p className="font-display font-semibold">Dispense medicine</p>
          <p className="mt-1 text-sm text-ink/60">Scan or select a prescription request to mark it dispensed and deduct stock automatically.</p>
        </div>
      )}

      {tab === 'reminders' && (
        <div className="rounded-2xl border border-ink/5 bg-white p-5 shadow-card">
          <p className="font-display font-semibold">Medicine reminder scheduling</p>
          <p className="mt-1 text-sm text-ink/60">Reminders, completion tracking, missed-dose alerts and refill nudges are generated by the Pharmacy AI Agent.</p>
        </div>
      )}

      {tab === 'predict' && (
        <div className="rounded-2xl border border-ink/5 bg-white p-5 shadow-card">
          <p className="font-display font-semibold">AI stock prediction</p>
          <p className="mt-1 text-sm text-ink/60">Forecasts reorder points from consumption trends. Wire this to your backend's /api/ai/stock-forecast endpoint.</p>
        </div>
      )}
    </DashboardShell>
  )
}
