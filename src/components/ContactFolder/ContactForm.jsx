import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import WarningIcon from '../../assets/warning.svg';

export default function ContactForm() {
    const [formData, setFormData] = useState({
        fullName: '',
        phoneNumber: '',
        email: '',
        inquiryType: 'General Inquiry',
        message: ''
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        const nextValue = name === 'phoneNumber' ? value.replace(/[^0-9]/g, '') : value;
        setFormData(prev => ({
            ...prev,
            [name]: nextValue
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Format the message for WhatsApp
        const message = `*New Contact Form Submission*%0A%0A` +
            `*Full Name:* ${formData.fullName}%0A` +
            `*Phone Number:* ${formData.phoneNumber}%0A` +
            `*Email:* ${formData.email}%0A` +
            `*Inquiry Type:* ${formData.inquiryType}%0A` +
            `*Message:* ${formData.message}`;

        // WhatsApp API URL
        const whatsappURL = `https://wa.me/919074862605?text=${message}`;

        // Open WhatsApp in a new tab
        window.open(whatsappURL, '_blank');

        // Reset the form
        setFormData({
            fullName: '',
            phoneNumber: '',
            email: '',
            inquiryType: 'General Inquiry',
            message: ''
        });
    };

    return (
        <section id="contact-form" className="bg-[#101010] py-20 flex justify-center items-center min-h-screen px-4">
            {/* Main Container */}
            <div className="w-full max-w-[95%] md:w-[1300px] md:h-[844px] bg-[#1C1C1C] space-y-5 md:space-y-0 rounded-[20px] md:rounded-[30px] px-4 md:px-6 py-4 md:py-4 md:pt-10 flex flex-col md:flex-row gap-12 items-start shadow-2xl border border-white/5">

                {/* Map Section - Left Side - Hidden on Mobile */}
                <div className="hidden md:flex flex-col shrink-0 space-y-2">
                    <h2 className="text-[24px] font-heading font-bold text-white mb-6 pl-2">
                        Visit Our Office
                    </h2>

                    <div className="relative w-[513px] h-[709px] rounded-[20px] overflow-hidden bg-[#111] border border-white/10 shadow-lg">
                        {/* Map Iframe with Grayscale Filter */}
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3913.1849123458846!2d75.83147697592398!3d11.247803850320459!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba65b5c94b8f995%3A0x4357529d9b0a5170!2sHiLITE%20Business%20Park%2C%20near%20Tower%202%2C%20Poovangal%2C%20Pantheeramkavu%2C%20Kerala%20673014!5e0!3m2!1sen!2sin!4v1764588251156!5m2!1sen!2sin"
                            width="100%"
                            height="100%"
                            style={{ border: 0, filter: 'grayscale(100%) invert(90%) contrast(120%)' }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Office Location"
                        ></iframe>
                        {/* Custom Directions Button Overlay */}
                        <div className="absolute top-6 left-6 bg-white text-black px-4 py-2 rounded-lg flex items-center gap-2 shadow-lg cursor-pointer hover:bg-gray-100 transition z-10">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
                            <span className="text-sm font-medium">Directions</span>
                        </div>
                    </div>
                </div>

                {/* Form Section - Right Side */}
                <div className="flex flex-col flex-grow pt-2">
                    <h2 className="text-[20px] md:text-[24px] font-heading font-bold text-[#EB0000] mb-3 md:mb-4">
                        Send Us a Message
                    </h2>
                    <p className="text-[#F5F5F5] text-[14px] md:text-[16px] mb-6 md:mb-8">
                        Fill out the form and our team will get back to you shortly.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-3 md:space-y-8 w-full">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-5">
                            {/* Full Name */}
                            <div className="space-y-2">
                                <label className="text-[#F5F5F5] text-[14px] md:text-[16px] tracking-wider font-light">Full Name</label>
                                <input
                                    type="text"
                                    name="fullName"
                                    value={formData.fullName}
                                    onChange={handleInputChange}
                                    className="w-full bg-[#F5F5F5]/10 border border-white/5 rounded-lg px-3 md:px-4 py-2 md:py-3 text-white text-sm md:text-base focus:outline-none focus:border-red-600 transition placeholder-gray-600"
                                    required
                                />
                            </div>

                            {/* Phone Number */}
                            <div className="space-y-2">
                                <label className="text-[#F5F5F5] text-[14px] md:text-[16px] tracking-wider font-light">Phone Number</label>
                                <input
                                    type="tel"
                                    name="phoneNumber"
                                    value={formData.phoneNumber}
                                    onChange={handleInputChange}
                                    className="w-full bg-[#F5F5F5]/10 border border-white/5 rounded-lg px-3 md:px-4 py-2 md:py-3 text-white text-sm md:text-base focus:outline-none focus:border-red-600 transition placeholder-gray-600"
                                    inputMode="numeric"
                                    pattern="[0-9]*"
                                    maxLength="15"
                                    required
                                />
                            </div>
                        </div>

                        {/* Email */}
                        <div className="space-y-2">
                            <label className="text-[#F5F5F5] text-[14px] md:text-[16px] tracking-wider font-light">E-mail</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleInputChange}
                                className="w-full bg-[#F5F5F5]/10 border border-white/5 rounded-lg px-3 md:px-4 py-2 md:py-3 text-white text-sm md:text-base focus:outline-none focus:border-red-600 transition placeholder-gray-600"
                                required
                            />
                        </div>

                        {/* Inquiry Type */}
                        <div className="space-y-2">
                            <label className="text-[#F5F5F5] text-[14px] md:text-[16px] tracking-wider font-light">Select Inquiry Type</label>
                            <div className="relative">
                                <select
                                    name="inquiryType"
                                    value={formData.inquiryType}
                                    onChange={handleInputChange}
                                    className="dark-select w-full bg-[#F5F5F5]/10 border border-white/5 rounded-lg px-3 md:px-4 py-2 md:py-3 pr-10 text-white text-sm md:text-base focus:outline-none focus:border-red-600 transition cursor-pointer appearance-none"
                                >
                                    <option>General Inquiry</option>
                                    <option>Course Details</option>
                                    <option>Membership</option>
                                    <option>Support</option>
                                </select>
                                <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 md:w-5 md:h-5 text-gray-100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                                </div>
                            </div>
                        </div>

                        {/* Message */}
                        <div className="space-y-2">
                            <label className="text-[#F5F5F5] text-[14px] md:text-[16px] tracking-wider font-light">Message</label>
                            <textarea
                                rows="3"
                                name="message"
                                value={formData.message}
                                onChange={handleInputChange}
                                placeholder="Type any message"
                                className="w-full md:w-full md:h-[130px] bg-[#F5F5F5]/10 border border-white/5 rounded-lg px-3 md:px-4 py-2 md:py-3 text-white text-sm md:text-base focus:outline-none focus:border-red-600 transition resize-none placeholder-gray-600 md:rows-4"
                                required
                            ></textarea>
                        </div>

                        {/* Submit Button */}
                        <div className="pt-2">
                            <button
                                type="submit"
                                className="group flex items-center gap-4 bg-white text-black px-1 py-2 rounded-xl font-medium hover:bg-gray-100 w-[144px] h-[40px] transition text-base"
                            >
                                <span className="px-3">Submit</span>
                                <span className="bg-black text-white p-1 rounded-lg w-[37px] h-[34px] flex items-center justify-center">
                                    <ArrowUpRight
                                        size={18}
                                        className="group-hover:rotate-45 transition-transform duration-300"
                                    />
                                </span>
                            </button>
                        </div>

                        {/* Privacy Note */}
                        <div className="flex items-center gap-2 text-xs text-gray-500 mt-2">
                            <img src={WarningIcon} alt="Warning" className="w-4 h-4" />
                            We respect your privacy. Your information is never shared.
                        </div>
                    </form>
                </div>

                {/* Mobile Map Section - Shown only on mobile, below the form */}
                <div className="md:hidden w-full">
                    <h2 className="text-[20px] font-heading font-bold text-white mb-4">
                        Visit Our Office
                    </h2>
                    <div className="relative w-full aspect-square rounded-[20px] overflow-hidden bg-[#111] border border-white/10 shadow-lg">
                        {/* Map Iframe with Grayscale Filter */}
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3913.1849123458846!2d75.83147697592398!3d11.247803850320459!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba65b5c94b8f995%3A0x4357529d9b0a5170!2sHiLITE%20Business%20Park%2C%20near%20Tower%202%2C%20Poovangal%2C%20Pantheeramkavu%2C%20Kerala%20673014!5e0!3m2!1sen!2sin!4v1764588251156!5m2!1sen!2sin"
                            width="100%"
                            height="100%"
                            style={{ border: 0, filter: 'grayscale(100%) invert(90%) contrast(120%)' }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Office Location Mobile"
                        ></iframe>
                        {/* Custom Directions Button Overlay */}
                        <div className="absolute top-4 left-4 bg-white text-black px-3 py-2 rounded-lg flex items-center gap-2 shadow-lg cursor-pointer hover:bg-gray-100 transition z-10">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
                            <span className="text-sm font-medium">Directions</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
