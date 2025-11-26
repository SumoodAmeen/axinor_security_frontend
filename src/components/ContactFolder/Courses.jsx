import React from 'react';
import courses from '../../assets/courses.svg';
import ModuleIcon from '../../assets/module.svg';
import CalendarIcon from '../../assets/calendar.svg';
import GlobeIcon from '../../assets/golbe.svg';

export default function HeroSection() {
    return (
        <section className="relative min-h-screen bg-[#1C1C1C] overflow-hidden">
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
                    {/* Badge - Different text for mobile and desktop */}
                    <div className="mb-8 md:mb-10">
                        {/* Mobile Badge - EHPT */}
                        <div className="inline-flex md:hidden items-center gap-3 px-5 py-2 border border-white/30 rounded-full">
                            <span className="text-white text-[11px] tracking-widest font-medium">
                                EHPT
                            </span>
                        </div>
                        {/* Desktop Badge - Full Text */}
                        <div className="flex justify-center mb-6">
                            <div className="inline-flex items-center">
                                <div className="w-24 md:w-24 md:h-[2px] h-[2px] mr-4" style={{ background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.6))' }} />

                                <div className="text-[12px] px-1 py-1 w-[206px] h-[26px] rounded-[10px] border-[2px] border-white/20 text-white/80 flex items-center justify-center">
                                    Axinor Security Ethical Hacker
                                </div>

                                <div className="w-24 md:w-24 md:h-[2px] h-[2px] ml-4" style={{ background: 'linear-gradient(to left, transparent, rgba(255,255,255,0.6))' }} />
                            </div>
                        </div>
                    </div>

                    {/* Main Heading */}
                    <h1 className="text-[32px] md:text-[40px] lg:text-[40px] font-bold text-white mb-8 md:mb-10 max-w-4xl leading-tight">
                        Ethical Hacking &<br />
                        <span className="text-[#EB0000]">Penetration</span> Testing
                    </h1>

                    {/* Info Cards - Mobile: Vertical Stack in Single Container, Desktop: Horizontal */}
                    {/* Mobile View - Single Container with Dividers */}
                    <div className="md:hidden w-full max-w-md mb-10">
                        <div className="bg-white/5 backdrop-blur-sm border border-white/20 rounded-[20px] border-[0.8px] border-[#424141] overflow-hidden">
                            {/* 10 Modules */}
                            <div className="flex flex-col items-center justify-center py-5 px-6">
                                <img src={ModuleIcon} alt="Modules" className="w-7 h-7 mb-3" />
                                <span className="text-[#F5F5F5] font-light text-[20px]">10 Modules</span>
                            </div>

                            {/* Divider */}
                            <div className="h-px bg-white/20" />

                            {/* 2 Months */}
                            <div className="flex flex-col items-center justify-center py-5 px-6">
                                <img src={CalendarIcon} alt="Duration" className="w-7 h-7 mb-3" />
                                <span className="text-[#F5F5F5] font-medium text-[20px]">2 Months</span>
                            </div>

                            {/* Divider */}
                            <div className="h-px bg-white/20" />

                            {/* Online/Offline */}
                            <div className="flex flex-col items-center justify-center py-5 px-6">
                                <img src={GlobeIcon} alt="Mode" className="w-7 h-7 mb-3" />
                                <span className="text-[#F5F5F5] font-medium text-[20px]">Online / Offline</span>
                            </div>
                        </div>
                    </div>

                    {/* Desktop View - Single Container with Dividers */}
                    <div className="hidden md:flex justify-center mb-10">
                        <div className="flex items-center justify-between w-[900px] h-[105px] bg-white/5 border-[0.8px] border-[#424141] backdrop-blur-sm rounded-xl px-12">

                            {/* 10 Modules */}
                            <div className="flex items-center gap-3">
                                <img src={ModuleIcon} alt="Modules" className="w-6 h-6" />
                                <span className="text-white font-light text-[20px]">10 Modules</span>
                            </div>

                            {/* Divider */}
                            <div className="h-16 w-px bg-white/20"></div>

                            {/* 2 Months */}
                            <div className="flex items-center gap-3">
                                <img src={CalendarIcon} alt="Duration" className="w-6 h-6" />
                                <span className="text-white font-light text-[20px]">2 Months</span>
                            </div>

                            {/* Divider */}
                            <div className="h-16 w-px bg-white/20"></div>

                            {/* Online / Offline */}
                            <div className="flex items-center gap-3">
                                <img src={GlobeIcon} alt="Mode" className="w-6 h-6" />
                                <span className="text-white font-light text-[20px]">Online / Offline</span>
                            </div>

                        </div>
                    </div>


                    {/* CTA Buttons - Vertical on Mobile, Horizontal on Desktop */}
                    <div className="flex flex-col md:flex-row gap-4 mt-4 w-full md:w-auto max-w-md md:max-w-none">
                        <button className="bg-white w-[206px] h-[45px] text-black px-[58px] py-[7px] rounded-xl font-light hover:bg-gray-100 transition text-[15px]">
                            Enroll Now
                        </button>
                        <button className="bg-transparent w-[162px] h-[45px] text-white px-[34px] py-[8px] rounded-xl font-light border border-white/30 hover:bg-white/10 transition text-[15px]">
                            Know More
                        </button>
                    </div>
                </div>
            </div>

            {/* Gradient overlay at bottom for smooth transition */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent to-black/1 pointer-events-none z-20" />
        </section>
    );
}
