import React from 'react'
import { vitalsStrip } from '../data/mockData.js'

// Signature element: a hospital-monitor-style live ticker that reappears
// (in a condensed form) across dashboards to keep a consistent visual thread.
export default function VitalsStrip({ compact = false }) {
  const items = [...vitalsStrip, ...vitalsStrip]

  return (
    <div className={`overflow-hidden border-y border-teal/20 bg-ink ${compact ? 'py-2' : 'py-3'}`}>
      <div className="flex w-max animate-scroll-x gap-10 font-mono text-xs text-mint">
        {items.map((v, i) => (
          <div key={i} className="flex shrink-0 items-center gap-2 whitespace-nowrap">
            <span className="h-1.5 w-1.5 rounded-full bg-teal-light" />
            <span className="uppercase tracking-wide text-mint/60">{v.label}</span>
            <span className="font-semibold text-white">{v.value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
