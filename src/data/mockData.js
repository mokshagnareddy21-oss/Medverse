export const specialists = [
  'General Physician',
  'Cardiologist',
  'Neurologist',
  'Orthopedic',
  'Dermatologist',
  'Pediatrician',
  'ENT',
  'Gynecologist'
]

export const vitalsStrip = [
  { label: 'Patients today', value: '312' },
  { label: 'Avg wait time', value: '11 min' },
  { label: 'Beds available', value: '48 / 120' },
  { label: 'Emergency cases', value: '3 active' },
  { label: 'Doctors on duty', value: '27' },
  { label: 'Lab reports pending', value: '19' }
]

export const departments = [
  { name: 'Cardiology', desc: 'Heart & vascular care, ECG, cath lab' },
  { name: 'Neurology', desc: 'Brain, spine & nervous system' },
  { name: 'Orthopedics', desc: 'Bones, joints & sports injuries' },
  { name: 'Pediatrics', desc: 'Newborn to adolescent care' },
  { name: 'Dermatology', desc: 'Skin, hair & nail conditions' },
  { name: 'ENT', desc: 'Ear, nose & throat' }
]

export const patientRecord = {
  name: 'Ananya Rao',
  age: 34,
  bloodGroup: 'B+',
  timeline: [
    { date: '2026-06-01', event: 'Consulted Dr. Mehta — fever, joint pain' },
    { date: '2026-06-03', event: 'Blood test uploaded by Lab' },
    { date: '2026-06-05', event: 'Prescription updated — course of antibiotics' },
    { date: '2026-06-12', event: 'Follow-up: recovering well' }
  ],
  prescriptions: [
    { medicine: 'Paracetamol 500mg', dosage: '1-0-1', days: 5 },
    { medicine: 'Azithromycin 250mg', dosage: '1-0-0', days: 3 }
  ],
  labReports: [
    { type: 'Blood Test (CBC)', date: '2026-06-03', status: 'Reviewed' },
    { type: 'Chest X-Ray', date: '2026-05-20', status: 'Reviewed' }
  ],
  appointments: [
    { doctor: 'Dr. Mehta', dept: 'General Physician', date: '2026-07-10', time: '10:30 AM', status: 'Upcoming' }
  ],
  reminders: [
    { medicine: 'Azithromycin 250mg', time: '9:00 AM', taken: true },
    { medicine: 'Azithromycin 250mg', time: '9:00 PM', taken: false }
  ],
  followUp: { assignedTo: 'Doctor', nextCheck: '2026-07-08', cadence: 'Every 2-4 days' }
}

export const doctorPatients = [
  { id: 'P-1042', name: 'Ananya Rao', age: 34, complaint: 'Fever, joint pain', lastVisit: '2026-06-12', status: 'Recovering' },
  { id: 'P-1043', name: 'Ravi Teja', age: 45, complaint: 'Chest tightness', lastVisit: '2026-07-01', status: 'Needs review' },
  { id: 'P-1044', name: 'Sneha Iyer', age: 28, complaint: 'Migraine', lastVisit: '2026-06-28', status: 'Stable' }
]

export const emergencyQueue = [
  { id: 'E-901', name: 'Kiran Kumar', symptom: 'Severe chest pain', eta: '4 min', priority: 'Critical' },
  { id: 'E-902', name: 'Divya Sharma', symptom: 'Breathing difficulty', eta: '9 min', priority: 'High' }
]

export const staffQueue = [
  { token: 'A-21', name: 'Manoj Kumar', dept: 'General Physician', waiting: '8 min' },
  { token: 'A-22', name: 'Lakshmi P', dept: 'Dermatology', waiting: '14 min' },
  { token: 'A-23', name: 'Suresh Babu', dept: 'ENT', waiting: '20 min' }
]

export const bedStatus = [
  { ward: 'General Ward', total: 60, occupied: 42 },
  { ward: 'ICU', total: 20, occupied: 17 },
  { ward: 'Pediatric Ward', total: 25, occupied: 10 },
  { ward: 'Maternity Ward', total: 15, occupied: 9 }
]

export const pharmacyInventory = [
  { name: 'Paracetamol 500mg', units: 4200, strips: 350, expiry: '2027-03-01', batch: 'PB-2291', supplier: 'ZenPharma', low: false },
  { name: 'Azithromycin 250mg', units: 180, strips: 15, expiry: '2026-08-15', batch: 'AZ-1187', supplier: 'MedLine', low: true },
  { name: 'Insulin Glargine', units: 60, strips: 60, expiry: '2026-07-20', batch: 'IG-4402', supplier: 'CarePlus', low: true },
  { name: 'Amoxicillin 500mg', units: 2600, strips: 220, expiry: '2027-01-10', batch: 'AM-9081', supplier: 'ZenPharma', low: false }
]

export const prescriptionRequests = [
  { patient: 'Ananya Rao', medicine: 'Azithromycin 250mg', qty: 6, status: 'Pending' },
  { patient: 'Ravi Teja', medicine: 'Atorvastatin 10mg', qty: 30, status: 'Dispensed' }
]

export const labQueue = [
  { patient: 'Ravi Teja', test: 'ECG', sampleStatus: 'Collected', reportStatus: 'Pending upload' },
  { patient: 'Sneha Iyer', test: 'MRI - Brain', sampleStatus: 'Scheduled', reportStatus: 'Not started' },
  { patient: 'Ananya Rao', test: 'CBC', sampleStatus: 'Collected', reportStatus: 'Uploaded' }
]

export const analytics = {
  dailyPatients: [
    { day: 'Mon', patients: 240 }, { day: 'Tue', patients: 265 }, { day: 'Wed', patients: 250 },
    { day: 'Thu', patients: 290 }, { day: 'Fri', patients: 312 }, { day: 'Sat', patients: 198 }, { day: 'Sun', patients: 150 }
  ],
  revenue: [
    { month: 'Feb', amount: 42 }, { month: 'Mar', amount: 47 }, { month: 'Apr', amount: 45 },
    { month: 'May', amount: 52 }, { month: 'Jun', amount: 58 }, { month: 'Jul', amount: 34 }
  ],
  satisfaction: 4.6,
  doctorPerformance: [
    { name: 'Dr. Mehta', consultations: 210, rating: 4.8 },
    { name: 'Dr. Kapoor', consultations: 185, rating: 4.5 },
    { name: 'Dr. Nair', consultations: 240, rating: 4.7 }
  ]
}

export const admins = {
  doctors: 58,
  staff: 96,
  patients: 4210,
  revenue: '₹58L this month',
  emergencyCases: 3,
  bedAvailability: '48 / 120'
}

// Very small keyword → specialist mapper standing in for the real AI agent.
// Replace with a call to your backend's /api/ai/recommend-doctor endpoint (OpenAI/Gemini).
export function recommendSpecialist(text) {
  const t = text.toLowerCase()
  const rules = [
    { keys: ['chest', 'heart', 'palpitat'], specialist: 'Cardiologist' },
    { keys: ['headache', 'migraine', 'dizziness', 'numbness'], specialist: 'Neurologist' },
    { keys: ['bone', 'joint', 'fracture', 'back pain'], specialist: 'Orthopedic' },
    { keys: ['skin', 'rash', 'acne'], specialist: 'Dermatologist' },
    { keys: ['child', 'infant', 'baby'], specialist: 'Pediatrician' },
    { keys: ['ear', 'nose', 'throat', 'sinus'], specialist: 'ENT' },
    { keys: ['pregnan', 'menstrual', 'period'], specialist: 'Gynecologist' }
  ]
  const match = rules.find(r => r.keys.some(k => t.includes(k)))
  return match ? match.specialist : 'General Physician'
}

export function isPotentialEmergency(text) {
  const t = text.toLowerCase()
  const redFlags = ['severe chest pain', 'can\'t breathe', 'cannot breathe', 'unconscious', 'heavy bleeding', 'stroke', 'seizure', 'not breathing']
  return redFlags.some(f => t.includes(f))
}
