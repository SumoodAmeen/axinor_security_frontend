import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import courses from '../../assets/courses.svg';

export default function HeroSection() {
    return (
        <section className="relative min-h-screen bg-black overflow-hidden">
            {/* Background Image with Overlay */}
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: `url(${courses})`,
                    opacity: '0.4'
                }}
            />

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/50" />

            {/* Content Container */}
            <div className="relative z-10">
                {/* Hero Content */}
                <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center">
                    {/* Badge */}
                    <div className="mb-8">
                        <div className="inline-flex items-center gap-3 px-4 py-2 border border-white/30 rounded-full">
                            <span className="text-white text-[12px] md:text-[12px] tracking-wide">
                                Axinor Certified Ethical Hacker
                            </span>
                        </div>
                    </div>

                    {/* Main Heading */}
                    <h1 className="text-4xl md:text-[40px] lg:text-[40px] font-bold text-white mb-6 max-w-4xl leading-tight">
                        Ethical Hacking &<br />
                        <span className="text-[#EB0000]">Penetration</span> Testing
                    </h1>

                    {/* Info Cards */}
                    <div className="flex flex-wrap justify-center gap-4 md:gap-6 mb-10 mt-8">
                        {/* 10 Modules */}
                        <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl px-6 py-4">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                                <rect width="7" height="7" x="3" y="3" rx="1" />
                                <rect width="7" height="7" x="14" y="3" rx="1" />
                                <rect width="7" height="7" x="14" y="14" rx="1" />
                                <rect width="7" height="7" x="3" y="14" rx="1" />
                            </svg>
                            <span className="text-white font-medium">10 Modules</span>
                        </div>

                        {/* 2 Months */}
                        <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl px-6 py-4">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                                <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
                                <line x1="16" x2="16" y1="2" y2="6" />
                                <line x1="8" x2="8" y1="2" y2="6" />
                                <line x1="3" x2="21" y1="10" y2="10" />
                            </svg>
                            <span className="text-white font-medium">2 Months</span>
                        </div>

                        {/* Online/Offline */}
                        <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl px-6 py-4">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                                <circle cx="12" cy="12" r="10" />
                                <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                                <path d="M2 12h20" />
                            </svg>
                            <span className="text-white font-medium">Online / Offline</span>
                        </div>
                    </div>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 mt-4">
                        <button className="bg-white text-black px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition">
                            Enroll Now
                        </button>
                        <button className="bg-transparent text-white px-8 py-3 rounded-xl font-semibold border border-white/30 hover:bg-white/10 transition">
                            Know More
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
