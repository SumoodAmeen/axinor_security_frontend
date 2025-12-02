import React from 'react';
import courses from '../../assets/courses.svg';
import ModuleIcon from '../../assets/module.svg';
import CalendarIcon from '../../assets/calendar.svg';
import GlobeIcon from '../../assets/golbe.svg';
import BrochurePDF from '../../assets/brosures/AOCD.pdf';


export default function HeroSection() {

    const handleDownloadBrochure = () => {
        const link = document.createElement('a');
        link.href = BrochurePDF;
        link.download = 'AOCD.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };
    return (
        <section className="relative min-h-[55vh] md:min-h-screen bg-[#1C1C1C] overflow-hidden">
            {/* Background Image with Overlay */}
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: `url(${courses})`,
                    opacity: '0.9'
                }}
            />


            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/15 md:bg-black/50" />

            {/* Content Container */}
            <div className="relative z-10 pt-20 md:pt-0">
                {/* Hero Content */}
                <div className="flex flex-col items-center justify-center min-h-[55vh] md:min-h-screen px-6 pb-8 md:pb-0 text-center">
                    {/* Badge - Different text for mobile and desktop */}
                    <div className="mb-8 md:mb-10">
                        {/* Desktop Badge - Full Text */}
                        <div className="flex justify-center mb-6">
                            <div className="inline-flex items-center">
                                <div className="w-24 md:w-24 md:h-[2px] h-[2px] mr-4" style={{ background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.6))' }} />

                                <div className="md:text-[12px] text-[9px] px-1 py-1 md:w-[206px] md:h-[26px] w-[156px] h-[20px] rounded-[10px] border-[2px] border-white/40 text-white/80 flex items-center justify-center">
                                    Axinor Security Ethical Hacker
                                </div>

                                <div className="w-24 md:w-24 md:h-[2px] h-[2px] ml-4" style={{ background: 'linear-gradient(to left, transparent, rgba(255,255,255,0.6))' }} />
                            </div>
                        </div>
                    </div>

                    {/* Main Heading */}
                    <h1 className="text-[20px] md:text-[40px] lg:text-[40px] font-bold text-white mb-6 md:mb-10 max-w-4xl leading-tight">
                        Axinor Offensive Cyber <br />
                        <span className="text-[#EB0000]">Defender</span> Testing
                    </h1>

                    {/* Info Cards - Mobile: Horizontal Layout, Desktop: Horizontal */}
                    {/* Mobile View - Horizontal Container with Vertical Dividers */}
                    <div className="md:hidden w-full max-w-[320px] mb-6">
                        <div className="bg-white/5 backdrop-blur-sm border border-white/20 rounded-[15px] border-[0.8px] border-[#424141] overflow-hidden flex items-center justify-between px-2 py-1">
                            {/* 10 Modules */}
                            <div className="flex flex-col items-center justify-center flex-1">
                                <img src={ModuleIcon} alt="Modules" className="w-4 h-4 mb-1.5" />
                                <span className="text-[#F5F5F5] font-light text-[9px] whitespace-nowrap">9 Modules</span>
                            </div>

                            {/* Vertical Divider */}
                            <div className="w-px h-14 bg-white/20" />

                            {/* 2 Months */}
                            <div className="flex flex-col items-center justify-center flex-1">
                                <img src={CalendarIcon} alt="Duration" className="w-4 h-4 mb-1.5" />
                                <span className="text-[#F5F5F5] font-medium text-[9px] whitespace-nowrap">3 Months</span>
                            </div>

                            {/* Vertical Divider */}
                            <div className="w-px h-14 bg-white/20" />

                            {/* Online/Offline */}
                            <div className="flex flex-col items-center justify-center flex-1">
                                <img src={GlobeIcon} alt="Mode" className="w-4 h-4 mb-1.5" />
                                <span className="text-[#F5F5F5] font-medium text-[9px] whitespace-nowrap">Online / Offline</span>
                            </div>
                        </div>
                    </div>

                    {/* Desktop View - Single Container with Dividers */}
                    <div className="hidden md:flex justify-center mb-10">
                        <div className="flex items-center justify-between w-[900px] h-[105px] bg-white/5 border-[0.8px] border-[#424141] backdrop-blur-sm rounded-[20px] px-12">

                            {/* 9 Modules */}
                            <div className="flex items-center gap-3">
                                <img src={ModuleIcon} alt="Modules" className="w-6 h-6" />
                                <span className="text-white font-light text-[20px]">9 Modules</span>
                            </div>

                            {/* Divider */}
                            <div className="h-16 w-px bg-white/20"></div>

                            {/* 2 Months */}
                            <div className="flex items-center gap-3">
                                <img src={CalendarIcon} alt="Duration" className="w-6 h-6" />
                                <span className="text-white font-light text-[20px]">3 Months</span>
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


                    {/* CTA Buttons - Side by Side on Both Mobile and Desktop */}
                    <div className="flex flex-row gap-3 md:gap-4 mt-4 justify-center">
                        <button
                            onClick={() => {
                                const element = document.getElementById('course-overview-aocd');
                                if (element) {
                                    element.scrollIntoView({ behavior: 'smooth' });
                                }
                            }}
                            className="bg-white w-[130px] md:w-[206px] h-[36px] md:h-[45px] text-black px-4 md:px-[20px] py-2 md:py-[7px] rounded-xl font-medium hover:bg-gray-100 transition text-[12px] md:text-[18px]"
                        >
                            Enroll Now
                        </button>
                        <button
                            onClick={handleDownloadBrochure}
                            className="bg-transparent w-[120px] md:w-[200px] h-[36px] md:h-[45px] text-white px-0 md:px-0 py-2 md:py-[8px] rounded-xl font-medium border border-white/30 hover:bg-white/10 transition text-[12px] md:text-[18px]"
                        >
                            Download Syllabus
                        </button>
                    </div>
                </div>
            </div>

            {/* Gradient overlay at bottom for smooth transition */}
            <div className="absolute bottom-0 left-0 right-0 h-32 md:h-32 bg-gradient-to-b from-transparent to-[#101010]/40 md:to-black/1 pointer-events-none z-20" />
        </section>
    );
}
