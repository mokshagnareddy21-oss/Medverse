import React from 'react'

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-ink/5 bg-ink px-6 py-12 text-white">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
        <div id="about">
          <p className="font-display text-lg font-semibold">MediVerse AI</p>
          <p className="mt-2 max-w-sm text-sm text-white/60">
            An AI-assisted hospital ecosystem connecting patients, doctors, pharmacy and lab
            teams around one continuous care record.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold text-white/80">Contact</p>
          <ul className="mt-2 space-y-1 text-sm text-white/60">
            <li>Emergency Helpline: +91 40 1234 5678</li>
            <li>Ambulance: 108</li>
            <li>support@mediverse.ai</li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-white/80">Hours</p>
          <p className="mt-2 text-sm text-white/60">OPD: 8:00 AM – 8:00 PM · Emergency: 24×7</p>
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-7xl text-xs text-white/30">
        © 2026 MediVerse AI. Informational suggestions only — always consult a licensed doctor.
      </p>
    </footer>
  )
}
