import React from 'react'
import { Routes, Route, useParams, Navigate } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import PatientDashboard from './pages/dashboards/PatientDashboard.jsx'
import DoctorDashboard from './pages/dashboards/DoctorDashboard.jsx'
import StaffDashboard from './pages/dashboards/StaffDashboard.jsx'
import PharmacyDashboard from './pages/dashboards/PharmacyDashboard.jsx'
import LabDashboard from './pages/dashboards/LabDashboard.jsx'
import AdminDashboard from './pages/dashboards/AdminDashboard.jsx'

const dashboardByRole = {
  patient: PatientDashboard,
  doctor: DoctorDashboard,
  staff: StaffDashboard,
  pharmacy: PharmacyDashboard,
  laboratory: LabDashboard,
  admin: AdminDashboard
}

// Renders the dashboard that matches the :role param, or bounces to home
// if someone hand-types an unknown role in the URL.
function RoleDashboard() {
  const { role } = useParams()
  const Component = dashboardByRole[role]
  if (!Component) return <Navigate to="/" replace />
  return <Component />
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/dashboard/:role"
        element={
          <ProtectedRoute>
            <RoleDashboard />
          </ProtectedRoute>
        }
      />
    </Routes>
  )
}
