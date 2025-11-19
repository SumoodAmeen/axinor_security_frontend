import React from 'react';
import Background from '../assets/Tunnel.png';
import CardImg from '../assets/courses_card_img.png';

// Contact section re-styled to match the provided mock (cards + contact form)
export default function ContactStyled() {
    return (
        <section id="contact" className="relative py-20">
            {/* BACKGROUND COLOR (bottom layer) */}
            <div className="absolute inset-0 bg-[#1C1C1C]" />

            {/* Background image (above the color) */}
            <div
                className="absolute inset-0 bg-center bg-no-repeat bg-cover"
                style={{ backgroundImage: `url(${Background})` }}
                aria-hidden="true"
            />

            {/* dark overlay for contrast (optional, make semitransparent) */}
            <div className="absolute inset-0 bg-black/30" />

            <div className="relative z-10 max-w-7xl mx-auto px-6">
                {/* small pill */}
                <div className="flex justify-center mb-8">
                    <div className="inline-flex items-center">
                        <div className="h-px bg-white/10 w-24 mr-4" />

                        <div className="text-sm px-4 py-1 rounded-xl border border-white/20 text-white/90">
                            Our Courses
                        </div>

                        <div className="h-px bg-white/10 w-24 ml-4" />
                    </div>
                </div>

                {/* Heading */}
                <h2 className="text-center text-white font-extrabold text-3xl md:text-5xl lg:text-6xl font-mono leading-tight mb-6">
                    Training Designed for the Next
                    <br />
                    <span className="text-[#EB0000]">Generation of Cyber Experts</span>
                </h2>

                <p className="text-center text-gray-300 max-w-3xl mx-auto mb-12">
                    A complete learning journey built to transform curious learners into confident cybersecurity professionals ready to secure the digital future.
                </p>

                {/* Cards grid */}
                <div className="grid grid-cols-1 md:grid-cols-[420px_420px] gap-6 mb-12 justify-center justify-items-center">
                    {[0, 1].map((i) => (
                        <div
                            key={i}
                            className="bg-[#242323] backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden shadow-2xl h-[529px] max-w-[420px]"
                        >
                            <div className="p-6">
                                {/* image */}
                                <div className="rounded-md overflow-hidden mb-6 border border-white/10">
                                    <img src={CardImg} alt="course" className="w-full h-[296px] object-cover" />
                                </div>

                                <div className="flex items-start justify-between gap-4">
                                    <div className="flex-1">
                                        <h3 className="text-white font-semibold text-lg">Ethical Hacking & Penetration Testing</h3>
                                        <p className="text-gray-400 text-sm mt-2">Level: Intermediate–Advanced</p>
                                    </div>

                                    <div className="text-gray-400 text-sm text-right">Duration: 5 Months</div>
                                </div>

                                <div className="h-px bg-white/6 my-4" />

                                <div className="flex items-center justify-between">
                                    <button className="px-4 py-2 rounded-xl border border-white/20 text-white text-sm hover:bg-white/5 transition">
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
