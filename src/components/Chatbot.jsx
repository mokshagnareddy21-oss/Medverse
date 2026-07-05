import React, { useState, useRef, useEffect } from 'react'
import { MessageCircle, X, Send, Siren, Stethoscope } from 'lucide-react'
import { recommendSpecialist, isPotentialEmergency } from '../data/mockData.js'
import EmergencyModal from './EmergencyModal.jsx'

const WELCOME = "Welcome to MediVerse AI. I can help you understand your symptoms, suggest the right specialist, or answer hospital questions. How can I help today?"

export default function Chatbot() {
  const [open, setOpen] = useState(false)
  const [stage, setStage] = useState('menu') // menu | consultation
  const [messages, setMessages] = useState([{ from: 'bot', text: WELCOME }])
  const [input, setInput] = useState('')
  const [showEmergency, setShowEmergency] = useState(false)
  const [lastSymptom, setLastSymptom] = useState('')
  const scrollRef = useRef(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, open])

  function pushBot(text) {
    setMessages(m => [...m, { from: 'bot', text }])
  }
  function pushUser(text) {
    setMessages(m => [...m, { from: 'user', text }])
  }

  function startConsultation() {
    setStage('consultation')
    pushBot('Go ahead, describe your symptoms in your own words (e.g. "I have chest tightness and shortness of breath").')
  }

  function startEmergency() {
    pushUser('Emergency')
    setShowEmergency(true)
    setLastSymptom('')
  }

  // Stands in for a call to your /api/ai/chat endpoint (OpenAI/Gemini).
  function handleSend(e) {
    e.preventDefault()
    const text = input.trim()
    if (!text) return
    pushUser(text)
    setInput('')

    if (isPotentialEmergency(text)) {
      pushBot('This sounds like it could be a medical emergency. Opening the emergency flow now.')
      setLastSymptom(text)
      setShowEmergency(true)
      return
    }

    const specialist = recommendSpecialist(text)
    setTimeout(() => {
      pushBot(
        `Based on what you've described, a ${specialist} would be the right fit. ` +
        `This is an informational suggestion, not a diagnosis — please consult the doctor for confirmation. ` +
        `Would you like me to check availability and book an appointment with our ${specialist} team?`
      )
    }, 400)
  }

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-teal text-white shadow-card transition hover:bg-teal-dark focus-ring"
        aria-label="Open AI assistant"
      >
        {open ? <X size={22} /> : <MessageCircle size={22} />}
      </button>

      {open && (
        <div className="fixed bottom-24 right-6 z-40 flex h-[520px] w-[360px] max-w-[90vw] flex-col overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-2xl">
          <div className="flex items-center gap-2 bg-ink px-4 py-3 text-white">
            <Stethoscope size={18} className="text-teal-light" />
            <div>
              <p className="font-display text-sm font-semibold">MediVerse AI Assistant</p>
              <p className="text-[11px] text-white/50">Customer Support Agent</p>
            </div>
          </div>

          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {messages.map((m, i) => (
              <div key={i} className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm ${
                m.from === 'bot' ? 'bg-mint/60 text-ink' : 'ml-auto bg-teal text-white'
              }`}>
                {m.text}
              </div>
            ))}

            {stage === 'menu' && (
              <div className="flex flex-col gap-2 pt-1">
                <button
                  onClick={startConsultation}
                  className="rounded-xl border border-teal/30 bg-white px-3 py-2 text-left text-sm font-medium text-teal-dark transition hover:bg-teal/10 focus-ring"
                >
                  Normal Consultation
                </button>
                <button
                  onClick={startEmergency}
                  className="flex items-center justify-center gap-2 rounded-xl bg-alert px-3 py-2 text-sm font-semibold text-white transition hover:bg-alert/90 focus-ring"
                >
                  <Siren size={16} /> Emergency
                </button>
              </div>
            )}
          </div>

          {stage === 'consultation' && (
            <form onSubmit={handleSend} className="flex items-center gap-2 border-t border-ink/10 p-3">
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Describe your symptoms…"
                className="flex-1 rounded-full border border-ink/10 px-4 py-2 text-sm focus-ring"
              />
              <button type="submit" className="flex h-9 w-9 items-center justify-center rounded-full bg-teal text-white focus-ring" aria-label="Send">
                <Send size={16} />
              </button>
            </form>
          )}
        </div>
      )}

      {showEmergency && <EmergencyModal symptom={lastSymptom} onClose={() => setShowEmergency(false)} />}
    </>
  )
}
