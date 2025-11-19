import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import WhyUs from './components/WhyUs'
import OurCourses from './components/OurCourses'
import OurService from './components/OurService'
import Membership from './components/Membership'
import AboutUs from './components/AboutUs'

const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <WhyUs />
      <OurCourses />
      <OurService />
      <Membership />
      <AboutUs />
    </div>
  )
}

export default App