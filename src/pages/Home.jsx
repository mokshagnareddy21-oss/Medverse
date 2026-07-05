import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Siren, CalendarClock, Stethoscope, FlaskConical, Pill, ShieldCheck } from 'lucide-react'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import VitalsStrip from '../components/VitalsStrip.jsx'
import Chatbot from '../components/Chatbot.jsx'
import EmergencyModal from '../components/EmergencyModal.jsx'
import { departments } from '../data/mockData.js'

const services = [
  { icon: Stethoscope, title: 'AI Symptom Triage', desc: 'Describe how you feel, get routed to the right specialist in seconds.' },
  { icon: CalendarClock, title: 'Smart Appointments', desc: 'Book, reschedule or cancel with live doctor availability.' },
  { icon: FlaskConical, title: 'Connected Lab Reports', desc: 'Reports land in your record automatically, explained in plain language.' },
  { icon: Pill, title: 'Pharmacy & Reminders', desc: 'Medicine tracking, refill alerts and missed-dose nudges.' },
  { icon: Siren, title: 'Emergency Fast-Track', desc: 'One tap notifies the doctor on duty and queues you immediately.' },
  { icon: ShieldCheck, title: 'Secure by Design', desc: 'JWT auth, role-based access and full audit trails.' }
]

export default function Home() {
  const [showEmergency, setShowEmergency] = useState(false)

  return (
    <div className="min-h-screen bg-clinical">
      <Navbar />

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-6 pb-16 pt-16 md:pt-24">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-4 inline-block rounded-full bg-teal/10 px-3 py-1 font-mono text-xs uppercase tracking-widest text-teal-dark">
              AI-Powered Hospital Ecosystem
            </p>
            <h1 className="font-display text-4xl font-semibold leading-tight text-ink md:text-5xl">
              One record. One system.
              <span className="text-teal"> Every part of your care, connected.</span>
            </h1>
            <p className="mt-5 max-w-lg text-ink/60">
              MediVerse AI links patients, doctors, pharmacy and lab teams around a single
              intelligent workflow — from the first symptom to full recovery.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/register" className="rounded-full bg-teal px-6 py-3 text-sm font-semibold text-white shadow-card transition hover:bg-teal-dark focus-ring">
                Get Started
              </Link>
              <button
                onClick={() => setShowEmergency(true)}
                className="pulse-ring flex items-center gap-2 rounded-full bg-alert px-6 py-3 text-sm font-semibold text-white transition hover:bg-alert/90 focus-ring"
              >
                <Siren size={16} /> Emergency
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-ink/5 bg-white p-6 shadow-card">
            <p className="font-mono text-xs uppercase tracking-widest text-teal-dark">Live at MediVerse Central</p>
            <div className="mt-4 grid grid-cols-2 gap-4">
              <div className="rounded-xl bg-mint/50 p-4">
                <p className="font-mono text-2xl font-semibold text-ink">27</p>
                <p className="text-xs text-ink/50">Doctors on duty</p>
              </div>
              <div className="rounded-xl bg-amber/10 p-4">
                <p className="font-mono text-2xl font-semibold text-ink">11 min</p>
                <p className="text-xs text-ink/50">Avg. wait time</p>
              </div>
              <div className="rounded-xl bg-teal/10 p-4">
                <p className="font-mono text-2xl font-semibold text-ink">48/120</p>
                <p className="text-xs text-ink/50">Beds available</p>
              </div>
              <div className="rounded-xl bg-alert-light p-4">
                <p className="font-mono text-2xl font-semibold text-alert">3</p>
                <p className="text-xs text-ink/50">Active emergencies</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <VitalsStrip />

      {/* Services */}
      <section id="services" className="mx-auto max-w-7xl px-6 py-20">
        <h2 className="font-display text-2xl font-semibold text-ink">What MediVerse AI handles for you</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(s => (
            <div key={s.title} className="rounded-2xl border border-ink/5 bg-white p-5 shadow-card transition hover:-translate-y-0.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal/10 text-teal-dark">
                <s.icon size={20} />
              </span>
              <h3 className="mt-4 font-display text-base font-semibold text-ink">{s.title}</h3>
              <p className="mt-1 text-sm text-ink/60">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Departments */}
      <section id="departments" className="bg-mint/30 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="font-display text-2xl font-semibold text-ink">Departments</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {departments.map(d => (
              <div key={d.name} className="rounded-xl border border-ink/5 bg-white p-4">
                <p className="font-display font-semibold text-ink">{d.name}</p>
                <p className="mt-1 text-sm text-ink/60">{d.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <Chatbot />
      {showEmergency && <EmergencyModal onClose={() => setShowEmergency(false)} />}
    </div>
  )
}
