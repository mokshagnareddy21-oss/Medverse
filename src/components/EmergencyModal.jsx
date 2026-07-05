import React, { useEffect, useState } from 'react'
import { PhoneCall, MapPin, BellRing, X } from 'lucide-react'

// Fires the Emergency AI Agent flow described in the brief:
// notify doctor dashboard, trigger buzzer, show red alert card, queue patient.
export default function EmergencyModal({ onClose, symptom }) {
  const [notified, setNotified] = useState(false)

  useEffect(() => {
    // Simulates: Notify Doctor Dashboard + Activate Emergency Buzzer + Queue patient.
    // Replace with a socket/API call, e.g. socket.emit('emergency:new', payload)
    const t = setTimeout(() => setNotified(true), 900)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl border-2 border-alert bg-white p-6 shadow-2xl">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <span className="pulse-ring flex h-10 w-10 items-center justify-center rounded-full bg-alert text-white">
              <BellRing size={20} />
            </span>
            <div>
              <h3 className="font-display text-lg font-semibold text-alert">Emergency Alert</h3>
              <p className="text-xs text-ink/60">Priority routing activated</p>
            </div>
          </div>
          <button onClick={onClose} className="text-ink/40 hover:text-ink focus-ring" aria-label="Close">
            <X size={20} />
          </button>
        </div>

        {symptom && (
          <p className="mt-4 rounded-lg bg-alert-light px-3 py-2 text-sm text-ink/80">
            Reported: <span className="font-medium">{symptom}</span>
          </p>
        )}

        <div className="mt-4 space-y-2">
          <a href="tel:108" className="flex items-center gap-3 rounded-xl border border-ink/10 px-4 py-3 transition hover:border-alert hover:bg-alert-light">
            <PhoneCall className="text-alert" size={18} />
            <div>
              <p className="text-sm font-semibold">Call 108</p>
              <p className="text-xs text-ink/60">National ambulance helpline</p>
            </div>
          </a>
          <a href="tel:+914012345678" className="flex items-center gap-3 rounded-xl border border-ink/10 px-4 py-3 transition hover:border-alert hover:bg-alert-light">
            <PhoneCall className="text-alert" size={18} />
            <div>
              <p className="text-sm font-semibold">Hospital Emergency Helpline</p>
              <p className="text-xs text-ink/60">+91 40 1234 5678 · 24x7</p>
            </div>
          </a>
          <div className="flex items-center gap-3 rounded-xl border border-ink/10 px-4 py-3">
            <MapPin className="text-alert" size={18} />
            <div>
              <p className="text-sm font-semibold">Nearest Hospital</p>
              <p className="text-xs text-ink/60">MediVerse Central — 2.4 km away</p>
            </div>
          </div>
        </div>

        <div className={`mt-4 rounded-xl px-4 py-3 text-sm transition ${notified ? 'bg-teal/10 text-teal-dark' : 'bg-ink/5 text-ink/50'}`}>
          {notified
            ? '✓ Doctor dashboard notified · Emergency buzzer activated · Added to Emergency Queue'
            : 'Notifying doctor dashboard and activating emergency buzzer…'}
        </div>

        <p className="mt-3 text-center text-xs text-ink/40">
          If this is life-threatening, call 108 immediately rather than waiting for a response here.
        </p>
      </div>
    </div>
  )
}
