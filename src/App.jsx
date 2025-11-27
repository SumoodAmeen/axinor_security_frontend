import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import FloatingSocialButton from './components/FloatingSocialButton'
import ScrollToTop from './components/ScrollToTop'
import LandingPage from './pages/LandingPage'
import ContactPage from './pages/ContactPage'
import CoursesPage from './pages/CoursesPage'

const App = () => {
  return (
    <Router>
      <ScrollToTop />
      <div>
        <FloatingSocialButton />
        <Navbar />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/courses" element={<CoursesPage />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  )
}

export default App