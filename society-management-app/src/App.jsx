"use client"

import { createBrowserRouter, RouterProvider, Routes, Route, Navigate } from "react-router-dom"
import { AuthProvider } from "./contexts/AuthContext"
import { useAuth } from "./contexts/AuthContext"
import Layout from "./components/Layout"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Dashboard from "./pages/Dashboard"
import Profile from "./pages/Profile"
import Flats from "./pages/Flats"
import MaintenanceBills from "./pages/MaintenanceBills"
import Complaints from "./pages/Complaints"
import Notices from "./pages/Notices"
import Visitors from "./pages/Visitors"
import UserManagement from "./pages/UserManagement"
import Homepage from "./pages/Homepage"

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return user ? children : <Navigate to="/login" />
}

function AppRoutes() {
  const { user } = useAuth()

  return (
    <Routes>
      <Route path="/login" element={!user ? <Login /> : <Navigate to="/dashboard" />} />
      <Route path="/register" element={!user ? <Register /> : <Navigate to="/dashboard" />} />
      <Route path="/" element={!user ? <Homepage /> : <Navigate to="/dashboard" />} />

      <Route
        path="/*"
        element={
          <ProtectedRoute>
            <Layout>
              <Routes>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/flats" element={<Flats />} />
                <Route path="/maintenance" element={<MaintenanceBills />} />
                <Route path="/complaints" element={<Complaints />} />
                <Route path="/notices" element={<Notices />} />
                <Route path="/visitors" element={<Visitors />} />
                <Route path="/users" element={<UserManagement />} />
              </Routes>
            </Layout>
          </ProtectedRoute>
        }
      />
    </Routes>
  )
}

function App() {
  return (
    <AuthProvider>
      <RouterProvider 
        router={createBrowserRouter([
          {
            path: "*",
            element: <AppRoutes />
          }
        ], {
          future: {
            v7_startTransition: true
          }
        })} 
      />
    </AuthProvider>
  )
}

export default App
