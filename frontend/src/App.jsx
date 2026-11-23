import './App.css'
import LoginForm from './components/LoginForm'
import RegForm from './components/RegForm'
import UserForm from './components/UserForm'
import Home from './components/Home'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import MultiForm from './components/MultiForm'
import AdminPage from './components/AdminPage'
import Profile from './components/Profile'
import './components/UserAuth.css'
import { AuthProvider } from './context/AuthContext'
import { useAuth } from './context/useAuth'
import { BrowserRouter as Router, Navigate, Route, Routes } from 'react-router-dom'

function ProtectedRoute({ children }) {
  const { accessToken, loading } = useAuth()
  if (loading) return <p className="page-message">Munkamenet ellenőrzése...</p>
  return accessToken ? children : <Navigate to="/login" replace />
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="site">
          <Navbar />
          <main className="site-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<LoginForm />} />
              <Route path="/register" element={<RegForm />} />
              <Route path="/profil" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
              <Route path="/user" element={<UserForm />} />
              <Route path="/multi-form" element={<MultiForm />} />
              <Route path="/admin" element={<AdminPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </AuthProvider>
    </Router>
  )
}

export default App
