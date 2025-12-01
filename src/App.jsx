import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import FloatingSocialButton from './components/FloatingSocialButton'
import ScrollToTop from './components/ScrollToTop'
import LandingPage from './pages/LandingPage'
import ContactPage from './pages/ContactPage'
import CoursesPage from './pages/CoursesPage'
import CoursesAdvanced from './pages/CoursesAdvanced'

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
          <Route path="/courses" element={<Navigate to="/courses/junior" replace />} />
          <Route path="/courses/junior" element={<CoursesPage />} />
          <Route path="/courses/advanced" element={<CoursesAdvanced />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  )
}

export default App