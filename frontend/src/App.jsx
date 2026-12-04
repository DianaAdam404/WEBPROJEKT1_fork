import './App.css'
import TermekLista from './components/TermekLista'
import LoginForm from './components/LoginForm'
import RegForm from './components/RegForm'
import UserForm from './components/UserForm'
import Home from './components/Home'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import MultiForm from './components/MultiForm'
import AdminPage from './components/AdminPage'
import TestForm from './components/TestForm'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './contexts/ThemeContext'
import { CartProvider } from './contexts/CartContext'
import UserProfile from './components/UserProfile'

function App() {
  return (
    <ThemeProvider>
      <CartProvider>
        <Router>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<LoginForm />} />
            <Route path="/register" element={<RegForm />} />
            <Route path="/user" element={<UserForm />} />
            <Route path="/profile" element={<UserProfile />} />
            <Route path="/multi-form" element={<MultiForm />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/test" element={<TestForm />} />
          </Routes>
          <Footer />
        </Router>
      </CartProvider>
    </ThemeProvider>
  )
}

export default App
