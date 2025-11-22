import React from 'react';
import Background from '../assets/Tunnel.webp';
import CardImg from '../assets/courses_card_img.webp';

// Contact section re-styled to match the provided mock (cards + contact form)
export default function ContactStyled() {
    return (
        <section id="contact" className="relative py-20 bg-[#101010]">
            {/* BACKGROUND COLOR (bottom layer) */}
            <div className="absolute inset-0 bg-[#1C1C1C]" />

            {/* Background image (above the color) */}
            <div
                className="absolute inset-0 bg-center bg-no-repeat bg-cover"
                style={{ backgroundImage: `url(${Background})` }}
                aria-hidden="true"
            />

            {/* dark overlay for contrast (optional, make semitransparent) */}
            <div className="absolute inset-0 bg-black/15" />

            {/* Gradient overlay for smooth transition at top and bottom */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background: 'linear-gradient(to bottom, #101010 0%, transparent 10%, transparent 90%, #101010 100%)',
                    zIndex: 5
                }}
            />

            <div className="relative z-10 max-w-7xl mx-auto px-6">
                {/* small pill */}
                <div className="flex justify-center mb-8">
                    <div className="inline-flex items-center">
                        <div className="w-48 h-[2px] mr-4" style={{ background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.6))' }} />

                        <div className="text-[12px] px-1 py-1 rounded-[10px] w-[95px] h-[26px] border-[2px] border-white/20 text-white/90 flex items-center justify-center">
                            Our Courses
                        </div>


                        <div className="w-48 h-[2px] ml-4" style={{ background: 'linear-gradient(to left, transparent, rgba(255,255,255,0.6))' }} />
                    </div>
                </div>

                {/* Heading */}
                <h2 className="text-center text-white font-extrabold text-3xl md:text-[38px] font-mono leading-tight md:leading-[50px] mb-6">
                    Training Designed for the Next
                    <br className="hidden md:block" />
                    <span className="text-[#EB0000]">Generation of Cyber Experts</span>
                </h2>

                <p className="text-center text-[18px] text-gray-300 max-w-2xl mx-auto mb-12 leading-[26px]">
                    A complete learning journey built to transform curious learners into confident cybersecurity professionals ready to secure the digital future.
                </p>

                {/* Cards grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[420px_420px] gap-6 mb-12 justify-center justify-items-center">
                    {[0, 1].map((i) => (
                        <div
                            key={i}
                            className="bg-[#242323] backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden shadow-2xl h-[529px] max-w-[420px]"
                        >
                            <div className="p-3">
                                {/* image */}
                                <div className="rounded-md overflow-hidden mb-6 border border-white/10">
                                    <img src={CardImg} alt="course" className="w-full md:w-[400px] h-auto md:h-[296px] object-cover" />
                                </div>

                                <div className="flex items-start justify-between gap-4">
                                    <div className="flex-1 space-y-3">
                                        <h3 className="text-white text-[20px] w-full md:w-[254px] font-semibold text-lg">Ethical Hacking & Penetration Testing</h3>
                                        <div className="w-full md:w-[400px] h-[0.5px] bg-[#F5F5F5] mt-2 mb-2"></div>
                                        <p className="text-gray-400 text-[18px] mt-2">Level: Intermediate–Advanced</p>
                                    </div>

                                    <div className="text-gray-400 text-[14px] text-right">Duration: 5 Months</div>
                                </div>

                                <div className="h-px bg-white/6 my-4" />

                                <div className="flex items-center justify-between">
                                    <button className="px-4 py-2 w-[175px] h-[40px] rounded-xl border border-white/20 justify-center text-white text-[16px] hover:bg-white/5 transition">
                                        Explore Course
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
