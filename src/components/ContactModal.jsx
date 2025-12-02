import React, { useEffect } from 'react';
import { X, ArrowRight } from 'lucide-react';

export default function ContactModal({ isOpen, onClose }) {
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[200] flex items-center justify-center px-1">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            />

            {/* Modal Container */}
            <div className="relative w-full max-w-[600px] bg-[#1C1C1C] rounded-[24px] shadow-2xl border border-white/10 overflow-hidden flex flex-col max-h-[100vh]">

                {/* Header */}
                <div className="p-6 md:p-8 pb-0">
                    <div className="flex justify-between items-start mb-2">
                        <h2 className="text-[24px] md:text-[28px] font-heading font-bold text-[#EB0000] tracking-wide">
                            Send Us a Message
                        </h2>
                        <button
                            onClick={onClose}
                            className="text-gray-400 hover:text-white transition p-1"
                        >
                            <X size={24} />
                        </button>
                    </div>
                    <p className="text-gray-400 text-[14px] md:text-[16px]">
                        Fill out the form and our team will get back to you shortly.
                    </p>
                    <div className="h-px bg-white/10 w-full mt-6" />
                </div>

                {/* Scrollable Content */}
                <div className="p-6 md:p-8 overflow-y-auto custom-scrollbar">
                    <form className="space-y-3">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            {/* Full Name */}
                            <div className="space-y-2">
                                <label className="text-gray-300 text-[14px] font-light tracking-wide">Full Name</label>
                                <input
                                    type="text"
                                    className="w-full bg-[#2A2A2A] border border-white/5 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-red-600 transition placeholder-gray-600"
                                />
                            </div>

                            {/* Phone Number */}
                            <div className="space-y-2">
                                <label className="text-gray-300 text-[14px] font-light tracking-wide">Phone Number</label>
                                <input
                                    type="tel"
                                    className="w-full bg-[#2A2A2A] border border-white/5 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-red-600 transition placeholder-gray-600"
                                />
                            </div>
                        </div>

                        {/* Email */}
                        <div className="space-y-2">
                            <label className="text-gray-300 text-[14px] font-light tracking-wide">E-mail</label>
                            <input
                                type="email"
                                className="w-full bg-[#2A2A2A] border border-white/5 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-red-600 transition placeholder-gray-600"
                            />
                        </div>

                        {/* Inquiry Type */}
                        <div className="space-y-1">
                            <label className="text-gray-300 text-[14px] font-light tracking-wide">Select Inquiry Type</label>
                            <div className="relative">
                                <select
                                    className="w-full bg-[#1B1B1B] border border-white/8 rounded-xl px-4 py-3 pr-14 text-white text-sm uppercase tracking-wider appearance-none focus:outline-none focus:border-white/40 transition cursor-pointer"
                                >
                                    <option>General Inquiry</option>
                                    <option>Course Details</option>
                                    <option>Membership</option>
                                </select>
                                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                                    <span className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-200">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Message */}
                        <div className="space-y-2">
                            <label className="text-gray-300 text-[14px] font-light tracking-wide">Message</label>
                            <textarea
                                rows="4"
                                className="w-full bg-[#2A2A2A] border border-white/5 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-red-600 transition resize-none placeholder-gray-600"
                            ></textarea>
                        </div>

                        {/* Submit Button */}
                        <div className="pt-2 flex justify-end">
                            <button
                                type="submit"
                                className="group flex items-center gap-3 bg-white text-black px-1 py-1 pl-4 rounded-xl font-medium hover:bg-gray-200 transition text-sm"
                            >
                                <span>Submit</span>
                                <span className="bg-black text-white p-2 rounded-lg flex items-center justify-center">
                                    <ArrowRight
                                        size={16}
                                        className="group-hover:-rotate-45 transition-transform duration-300"
                                    />
                                </span>
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
