import React from 'react'
import Testimonials from '../components/Testimonials'
import ContactUs from '../components/ContactUs'
import Courses from '../components/ContactFolder/Courses'
import CourseOverview from '../components/ContactFolder/CourseOverview'

const CoursesPage = () => {
    return (
        <>
            <Courses />
            <CourseOverview />
            <Testimonials />
            <ContactUs />
        </>
    )
}

export default CoursesPage
