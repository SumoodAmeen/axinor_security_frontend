import React, { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import ContactUsSection from '../components/ContactFolder/ContactUsSection'
import ContactForm from '../components/ContactFolder/ContactForm'
import ContactUs from '../components/ContactUs'

const ContactPage = () => {
    const location = useLocation();

    useEffect(() => {
        if (location.state?.scrollToForm) {
            const element = document.getElementById('contact-form');
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        } else {
            window.scrollTo(0, 0);
        }
    }, [location]);

    return (
        <>
            <ContactUsSection />
            <ContactForm />
            <ContactUs />
        </>
    )
}

export default ContactPage
