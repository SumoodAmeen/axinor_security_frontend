import React from 'react'
import Hero from '../components/Hero'
import WhyUs from '../components/WhyUs'
import OurCourses from '../components/OurCourses'
import OurService from '../components/OurService'
import Membership from '../components/Membership'
import AboutUs from '../components/AboutUs'
import Testimonials from '../components/Testimonials'
import ContactUs from '../components/ContactUs'

const LandingPage = () => {
    return (
        <>
            <Hero />
            <WhyUs />
            <OurCourses />
            <OurService />
            <Membership />
            <AboutUs />
            <Testimonials />
            <ContactUs />
        </>
    )
}

export default LandingPage
