import React from 'react'

export default function StatCard({ icon: Icon, label, value, accent = 'teal' }) {
  const accents = {
    teal: 'bg-teal/10 text-teal-dark',
    amber: 'bg-amber/15 text-amber',
    alert: 'bg-alert-light text-alert'
  }
  return (
    <div className="rounded-2xl border border-ink/5 bg-white p-4 shadow-card">
      <div className={`mb-3 flex h-9 w-9 items-center justify-center rounded-lg ${accents[accent]}`}>
        {Icon && <Icon size={18} />}
      </div>
      <p className="font-mono text-2xl font-semibold text-ink">{value}</p>
      <p className="text-xs text-ink/50">{label}</p>
    </div>
  )
}
