# MediVerse AI — Frontend

React.js frontend for the MediVerse AI hospital ecosystem: home page, AI
chatbot (normal consultation + emergency), and six role-based dashboards
(Patient, Doctor, Staff, Pharmacy, Laboratory, Admin).

This is the **UI layer only**. It runs standalone on mock data so you can
demo it immediately, and has clearly marked hooks for wiring up your real
Node/Express + MongoDB backend and n8n automations.

## Run it

```bash
npm install
npm run dev
```

Open the printed local URL. Log in with any email/password and pick a role
on the login screen — auth is mocked client-side (`src/context/AuthContext.jsx`)
so every dashboard is reachable without a backend running yet.

## Project structure

```
src/
  components/       Navbar, Chatbot, EmergencyModal, DashboardShell, StatCard, ProtectedRoute, VitalsStrip, Footer
  context/          AuthContext.jsx — mock JWT session, swap for real login API
  data/mockData.js  All sample records + the symptom→specialist and emergency-detection stand-ins
  pages/            Home, Login, Register
  pages/dashboards/ PatientDashboard, DoctorDashboard, StaffDashboard, PharmacyDashboard, LabDashboard, AdminDashboard
```

## Where to connect your real backend

| Frontend location | Replace with |
|---|---|
| `AuthContext.login()` | `POST /api/auth/login` → JWT + user (role) |
| `Chatbot.jsx handleSend()` | `POST /api/ai/chat` (OpenAI/Gemini) for symptom understanding + FAQ answers |
| `mockData.recommendSpecialist()` | Your Doctor Recommendation Agent endpoint |
| `mockData.isPotentialEmergency()` | Your Emergency AI Agent's symptom classifier |
| `EmergencyModal.jsx` `useEffect` | Fire the event your backend/n8n listens on, e.g. `POST /api/emergency` or a socket emit — this is what should trigger the **n8n Emergency Workflow** (notify doctor, notify staff, create case, SMS/email, log) |
| Appointment buttons (Patient/Staff dashboards) | `POST /api/appointments` → triggers the **n8n Appointment Workflow** (availability check, confirmation, reminder scheduling) |
| Doctor's "Add prescription" | `POST /api/prescriptions` → triggers the **n8n Medicine Reminder Workflow** |
| Follow-up handling buttons (Doctor dashboard) | `POST /api/followups` with `{ assignedTo: 'doctor' | 'staff' }` → triggers the **n8n Follow-up Workflow** |
| Lab "Save & notify" button | `POST /api/lab-reports` (multipart upload) → triggers the **n8n Lab Report Workflow** |
| Pharmacy inventory table | `GET /api/inventory` — low-stock/expiry badges here should reflect whatever the **n8n Inventory Workflow** flags |

Because n8n owns the actual automation/orchestration (not the UI), the
frontend's job is just to call your Express API and reflect state back —
the API layer is what should call out to n8n webhooks or vice versa.

## Notes

- Tailwind design tokens (colors, fonts) live in `tailwind.config.js` — a
  navy/teal clinical palette with a mono face for data-heavy panels (vitals,
  batch numbers, timestamps), distinct from a generic dashboard template.
- `VitalsStrip` is the one recurring signature element (a live-monitor-style
  ticker) reused in a compact form across every dashboard header.
- All patient-facing AI output includes the "informational, not a diagnosis"
  disclaimer per the brief.
- Voice consultation and AI assistant panels are UI shells with clear
  integration comments — plug in your speech-to-text/translation and LLM
  calls there.
