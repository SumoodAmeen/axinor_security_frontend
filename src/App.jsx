import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import WhyUs from './components/WhyUs'
import OurCourses from './components/OurCourses'
import OurService from './components/OurService'
import Membership from './components/Membership'
import AboutUs from './components/AboutUs'
import Testimonials from './components/Testimonials'
import ContactUs from './components/ContactUs'
import Footer from './components/Footer'
import FloatingSocialButton from './components/FloatingSocialButton'

const App = () => {
  return (
    <div>
      <FloatingSocialButton />
      <Navbar />
      <Hero />
      <WhyUs />
      <OurCourses />
      <OurService />
      <Membership />
      <AboutUs />
      <Testimonials />
      <ContactUs />
      <Footer />
    </div>
  )
}

export default App