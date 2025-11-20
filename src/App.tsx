import { Route, Routes, Navigate } from 'react-router-dom'
import './App.css'
import { InkPage } from './pages/InkPage'
import { LandingPage } from './pages/LandingPage'
import { AuthProvider, useAuth } from './auth/AuthContext'

function ProtectedRoute({ children }: { children: JSX.Element }) {
  const { user, loading } = useAuth()

  if (loading) {
    return null
  }

  if (!user) {
    return <Navigate to="/" replace />
  }

  return children
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route
        path="/ink"
        element={
          <ProtectedRoute>
            <InkPage />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  )
}

export default App
