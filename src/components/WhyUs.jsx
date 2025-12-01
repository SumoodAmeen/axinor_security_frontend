import React, { useState } from 'react';
import Vector1 from '../assets/vector1.webp';
import Vector2 from '../assets/vector2.webp';
import Vector3 from '../assets/vector3.webp';
import Vector4 from '../assets/vector4.webp';

export default function WhyUs() {
    const [hoveredCard, setHoveredCard] = useState(null);

    const cards = [
        { description: 'Real-World Training Environment', image: Vector1 },
        { description: 'Community & Networking Opportunities', image: Vector2 },
        { description: 'Expert Mentorship & Career Guidance', image: Vector3 },
        { description: 'Industry-Driven Curriculum', image: Vector4 }
    ];

    return (
        <section id="why-us" className="relative bg-[#101010] text-white overflow-hidden py-16 md:py-20 pb-20 md:pb-32 border-none">
            {/* Gradient overlay for smooth transition */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background: 'linear-gradient(to bottom, rgba(16,16,16,0) 0%, rgba(16,16,16,1) 20%, rgba(16,16,16,1) 80%, rgba(16,16,16,0) 100%)',
                    zIndex: 1
                }}
            />

            {/* Top gradient to blend with Hero */}
            <div
                className="absolute top-0 left-0 w-full h-32 pointer-events-none"
                style={{
                    zIndex: 2,
                    background: 'linear-gradient(to bottom, #101010, transparent)'
                }}
            />


            <div className="relative" style={{ zIndex: 10 }}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Header */}
                    <div className="flex justify-center">
                        <div className="inline-flex items-center mb-6">
                            <div className="w-24 md:w-24 h-[2px] mr-4" style={{ background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.6))' }} />
                            <div className="text-[9.23px] md:text-[14px] px-1 py-1 rounded-[10px] border-[2px] border-white/40 text-white/80 w-[52px] md:w-[70px] h-[20px] md:h-[26px] flex items-center justify-center">
                                Why Us
                            </div>

                            <div className="w-24 md:w-24 h-[2px] ml-4" style={{ background: 'linear-gradient(to left, transparent, rgba(255,255,255,0.6))' }} />
                        </div>
                    </div>

                    <h3 className="text-[22px] md:text-[38px] text-center leading-tight tracking-tighter font-heading mb-2 line-height-[50px]">
                        <span className="block">Building <span className="text-[#EB0000]">Your Future</span> on</span>
                    </h3>
                    <h3 className="text-[22px] md:text-[38px] text-center leading-tight tracking-tighter font-heading mb-8 md:mb-12 line-height-[50px]">
                        <span className="block">a Foundation of Security</span>
                    </h3>

                    {/* Cards grid */}
                    <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-[18px] md:gap-[120px] justify-items-center">
                        {cards.map((card, index) => (
                            <div
                                key={index}
                                onMouseEnter={() => setHoveredCard(index)}
                                onMouseLeave={() => setHoveredCard(null)}
                                className="relative"
                            >
                                <div
                                    className=" border border-red-900/20 p-3 md:p-4 rounded-xl w-[180px] h-[180px] md:w-[310px] md:h-[310px] flex flex-col items-start justify-end text-left shadow-2xl transition-transform duration-500"
                                    style={{ backgroundColor: '#1C1C1C' }}
                                >
                                    {/* --- Render the imported image here --- */}
                                    <img
                                        src={card.image}
                                        alt={card.title}
                                        className={`absolute top-3 left-3 md:top-4 md:left-4 w-[60.40px] h-[60.40px] md:w-[104px] md:h-[104px] object-contain pointer-events-none transition-all duration-300 ${hoveredCard === index ? 'opacity-100 brightness-200' : 'opacity-60'}`}
                                    />

                                    <p className={`w-[130px] md:w-[209px] text-[12px] md:text-[18px] leading-[18px] md:leading-[26px] font-small transition-colors duration-300 ${hoveredCard === index ? 'text-[#F5F5F5]' : 'text-[#5F5F5F]'}`}>{card.description}</p>

                                    {/* faint red glow border on hover */}
                                    <div
                                        className="absolute inset-0 rounded-xl pointer-events-none"
                                        style={{
                                            boxShadow: hoveredCard === index ? '0 5px 15px rgba(139, 0, 0, 0.6), inset 0 0 0 2px rgba(139, 0, 0, 0.6)' : 'none',
                                        }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
