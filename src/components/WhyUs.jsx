import React, { useEffect, useRef, useState } from 'react';
import Vector1 from '../assets/vector1.webp';
import Vector2 from '../assets/vector2.webp';
import Vector3 from '../assets/vector3.webp';
import Vector4 from '../assets/vector4.webp';

export default function WhyUs() {
    const [hoveredCard, setHoveredCard] = useState(null);

    // grid density
    const rows = 12;
    const cols = 30;
    const total = rows * cols;
    const cells = Array.from({ length: total }, (_, i) => i);
    const dotsRef = useRef(null);

    useEffect(() => {
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                dotsRef.current?.classList.add('sync-start');
            });
        });
        return () => dotsRef.current?.classList.remove('sync-start');
    }, []);

    const cards = [
        { description: 'Real-World Training Environment', image: Vector1 },
        { description: 'Globally Recognized Certifications', image: Vector2 },
        { description: 'Expert Mentorship & Career Guidance', image: Vector3 },
        { description: 'Industry-Driven Curriculum', image: Vector4 }
    ];

    return (
        <section id="why-us" className="relative bg-black text-white overflow-hidden py-20">
            {/* dotted background (behind everything) */}
            <div
                ref={dotsRef}
                className="dots-grid absolute inset-0 pointer-events-none"
                aria-hidden="true"
                style={{
                    display: 'grid',
                    gridTemplateRows: `repeat(${rows}, 1fr)`,
                    gridTemplateColumns: `repeat(${cols}, 1fr)`,
                    zIndex: 0, // numeric z-index so it stays at back
                }}
            >
                {cells.map((idx) => (
                    <span key={idx} className="dot" />
                ))}
            </div>

            {/* subtle overlay to darken behind cards (so dots are faint) */}
            <div
                className="absolute inset-0 pointer-events-none"
                aria-hidden="true"
                style={{ background: 'rgba(0,0,0,0.6)', zIndex: 5 }}
            />

            <div className="relative" style={{ zIndex: 10 }}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Header */}
                    <div className="flex justify-center">
                        <div className="inline-flex items-center mb-6">
                            <div className="h-px bg-white/10 w-24 mr-4" />
                            <div className="text-[12px] px-1 py-1 rounded-full border border-white/10 text-white/80 w-[67px] h-[26px] flex items-center justify-center">
                                Why Us
                            </div>

                            <div className="h-px bg-white/10 w-24 ml-4" />
                        </div>
                    </div>

                    <h2 className="text-3xl md:text-[38px] font-extrabold text-center leading-tight tracking-tight font-mono mb-2 line-height-[50px]">
                        <span className="block">Building <span className="text-[#EB0000]">Your Career</span> on</span>
                    </h2>
                    <h2 className="text-3xl md:text-[38px] font-extrabold text-center leading-tight tracking-tight font-mono mb-12 line-height-[50px]">
                        <span className="block">a Foundation of Security</span>
                    </h2>

                    {/* Cards grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {cards.map((card, index) => (
                            <div
                                key={index}
                                onMouseEnter={() => setHoveredCard(index)}
                                onMouseLeave={() => setHoveredCard(null)}
                                className="relative"
                            >
                                <div
                                    className=" border border-red-900/20 p-4 rounded-xl h-64 flex flex-col items-start justify-end text-left shadow-2xl transition-transform duration-500"
                                    style={{ backgroundColor: '#1C1C1C' }}
                                >
                                    {/* --- Render the imported image here --- */}
                                    <img
                                        src={card.image}
                                        alt={card.title}
                                        className="absolute top-4 left-4 w-[104px] h-[104px] object-contain opacity-60 pointer-events-none"
                                    />

                                    <p className="text-[#5F5F5F] text-[18px] text-sm line-height-[26px]">{card.description}</p>

                                    {/* faint red glow border on hover */}
                                    <div
                                        className="absolute inset-0 rounded-xl pointer-events-none"
                                        style={{
                                            boxShadow: hoveredCard === index ? '0 10px 40px rgba(139, 0, 0, 0.6), inset 0 0 0 2px rgba(139, 0, 0, 0.6)' : 'none',
                                        }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* styles */}
            <style>{`
        .dot {
          width: 2.8px;
          height: 2.8px;
          border-radius: 9999px;
          background-color: #650101;
          opacity: 0.28;
          transform: scale(0.95);
          animation-name: syncPulse;
          animation-duration: 1.9s;
          animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
          animation-iteration-count: infinite;
          animation-delay: 0s !important;
          animation-fill-mode: both;
          animation-play-state: paused;
          display: block;
        }

        .sync-start .dot {
          animation-play-state: running !important;
          animation-delay: 0s !important;
        }

        @keyframes syncPulse {
          0% {
            opacity: 0.28;
            transform: scale(0.9);
          }
          45% {
            opacity: 1;
            transform: scale(1.18);
          }
          55% {
            opacity: 1;
            transform: scale(1.18);
          }
          100% {
            opacity: 0.28;
            transform: scale(0.95);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .dot { animation: none !important; opacity: 0.6; transform: none; box-shadow: none; }
        }
      `}</style>
        </section>
    );
}
