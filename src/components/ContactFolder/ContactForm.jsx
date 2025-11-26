import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import WarningIcon from '../../assets/warning.svg';

export default function ContactForm() {
    return (
        <section className="bg-[#101010] py-8 md:py-20 flex justify-center items-center min-h-screen px-4 md:px-0">
            {/* Main Container */}
            <div className="w-full max-w-[1300px] md:w-[1300px] md:h-[844px] bg-[#1C1C1C] rounded-[20px] md:rounded-[30px] px-4 md:px-6 py-6 md:py-4 md:pt-10 flex flex-col md:flex-row gap-6 md:gap-12 items-start shadow-2xl border border-white/5">

                {/* Form Section - First on Mobile, Right on Desktop */}
                <div className="flex flex-col w-full md:flex-grow md:pt-2 order-1 md:order-2">
                    <h2 className="text-[18px] md:text-[24px] font-heading font-bold text-[#EB0000] mb-2 md:mb-4">
                        Send Us a Message
                    </h2>
                    <p className="text-[#F5F5F5] text-[10px] md:text-[16px] mb-4 md:mb-8">
                        Fill out the form and our team will get back to you shortly.
                    </p>

                    <form className="space-y-4 md:space-y-8 w-full">
                        <div className="grid grid-cols-1 gap-4 md:gap-5">
                            {/* Full Name */}
                            <div className="space-y-1 md:space-y-2">
                                <label className="text-[#F5F5F5] text-[12px] md:text-[16px] tracking-wider font-light">Full Name</label>
                                <input
                                    type="text"
                                    className="w-full bg-[#1A1A1A] border border-white/5 rounded-lg px-3 py-2 md:px-4 md:py-3 text-white text-[12px] md:text-base focus:outline-none focus:border-red-600 transition placeholder-gray-600"
                                />
                            </div>

                            {/* Phone Number */}
                            <div className="space-y-1 md:space-y-2">
                                <label className="text-[#F5F5F5] text-[12px] md:text-[16px] tracking-wider font-light">Phone Number</label>
                                <input
                                    type="tel"
                                    className="w-full bg-[#1A1A1A] border border-white/5 rounded-lg px-3 py-2 md:px-4 md:py-3 text-white text-[12px] md:text-base focus:outline-none focus:border-red-600 transition placeholder-gray-600"
                                />
                            </div>
                        </div>

                        {/* Email */}
                        <div className="space-y-1 md:space-y-2">
                            <label className="text-[#F5F5F5] text-[12px] md:text-[16px] tracking-wider font-light">E-mail</label>
                            <input
                                type="email"
                                className="w-full bg-[#1A1A1A] border border-white/5 rounded-lg px-3 py-2 md:px-4 md:py-3 text-white text-[12px] md:text-base focus:outline-none focus:border-red-600 transition placeholder-gray-600"
                            />
                        </div>

                        {/* Inquiry Type */}
                        <div className="space-y-1 md:space-y-2">
                            <label className="text-[#F5F5F5] text-[12px] md:text-[16px] tracking-wider font-light">Select Enquiry Type</label>
                            <div className="relative">
                                <select className="w-full bg-[#1A1A1A] border border-white/5 rounded-lg px-3 py-2 md:px-4 md:py-3 text-white text-[12px] md:text-base appearance-none focus:outline-none focus:border-red-600 transition cursor-pointer">
                                    <option>General Inquiry</option>
                                    <option>Course Details</option>
                                    <option>Business Partnership</option>
                                    <option>Support</option>
                                </select>
                                <div className="absolute right-3 md:right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="md:w-4 md:h-4"><path d="m6 9 6 6 6-6" /></svg>
                                </div>
                            </div>
                        </div>

                        {/* Message */}
                        <div className="space-y-1 md:space-y-2">
                            <label className="text-[#F5F5F5] text-[12px] md:text-[16px] tracking-wider font-light">Message</label>
                            <textarea
                                rows="4"
                                placeholder="Type any message"
                                className="w-full bg-[#1A1A1A] border border-white/5 rounded-lg px-3 py-2 md:px-4 md:py-3 text-white text-[12px] md:text-base focus:outline-none focus:border-red-600 transition resize-none placeholder-gray-600"
                            ></textarea>
                        </div>

                        {/* Submit Button */}
                        <div className="pt-1 md:pt-2">
                            <button
                                type="submit"
                                className="group flex items-center gap-2 md:gap-4 bg-white text-black px-1 py-1.5 md:py-2 rounded-xl font-medium hover:bg-gray-100 w-[120px] md:w-[144px] h-[32px] md:h-[40px] transition text-[12px] md:text-base"
                            >
                                <span className="px-2 md:px-3">Submit</span>
                                <span className="bg-black text-white p-1 rounded-lg w-[28px] md:w-[37px] h-[26px] md:h-[34px] flex items-center justify-center">
                                    <ArrowUpRight
                                        size={14}
                                        className="md:w-[18px] md:h-[18px] group-hover:rotate-45 transition-transform duration-300"
                                    />
                                </span>
                            </button>
                        </div>

                        {/* Privacy Note */}
                        <div className="flex items-center gap-2 text-[10px] md:text-xs text-gray-500 mt-1 md:mt-2">
                            <img src={WarningIcon} alt="Warning" className="w-3 h-3 md:w-4 md:h-4" />
                            We respect your privacy. Your information is never shared.
                        </div>
                    </form>
                </div>

                {/* Map Section - Second on Mobile, Left on Desktop */}
                <div className="flex flex-col w-full md:shrink-0 space-y-2 order-2 md:order-1">
                    <h2 className="text-[14px] md:text-[24px] font-heading font-bold text-white mb-2 md:mb-6 pl-0 md:pl-2">
                        Visit Our Office
                    </h2>

                    <div className="relative w-full h-[280px] md:w-[513px] md:h-[709px] rounded-[15px] md:rounded-[20px] overflow-hidden bg-[#111] border border-white/10 shadow-lg">
                        {/* Map Iframe with Grayscale Filter */}
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3912.193636407703!2d75.8333!3d11.2333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba65938563d4747%3A0x32150641ca32ecab!2sKozhikode%2C%20Kerala%2C%20India!5e0!3m2!1sen!2sus!4v1647854321000!5m2!1sen!2sus"
                            width="100%"
                            height="100%"
                            style={{ border: 0, filter: 'grayscale(100%) invert(90%) contrast(120%)' }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Office Location"
                        ></iframe>

                        {/* Custom Directions Button Overlay */}
                        <div className="absolute top-3 left-3 md:top-6 md:left-6 bg-white text-black px-2 py-1 md:px-4 md:py-2 rounded-lg flex items-center gap-1 md:gap-2 shadow-lg cursor-pointer hover:bg-gray-100 transition z-10">
                            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="md:w-4 md:h-4 lucide lucide-map-pin"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
                            <span className="text-[10px] md:text-sm font-medium">Directions</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
