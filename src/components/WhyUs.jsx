import React, { useEffect, useRef, useState } from 'react';
import Vector1 from '../assets/vector1.png';
import Vector2 from '../assets/vector2.png';
import Vector3 from '../assets/vector3.png';
import Vector4 from '../assets/vector4.png';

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
        { title: 'Hands-On Training', description: 'Real-world scenarios and practical labs', image: Vector1 },
        { title: 'Expert Instructors', description: 'Learn from industry professionals', image: Vector2 },
        { title: 'Cutting Edge Curriculum', description: 'Latest security tools and techniques', image: Vector3 },
        { title: 'Industry Recognized Certification', description: 'Globally accepted credentials', image: Vector4 }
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
                            <div className="text-xs px-3 py-1 rounded-full border border-white/10 text-white/80">Why Us</div>
                            <div className="h-px bg-white/10 w-24 ml-4" />
                        </div>
                    </div>

                    <h2 className="text-3xl md:text-5xl font-extrabold text-center leading-tight tracking-tight font-mono mb-2">
                        <span className="block">Building <span className="text-[#EB0000]">Your Career</span> on</span>
                    </h2>
                    <h2 className="text-3xl md:text-5xl font-extrabold text-center leading-tight tracking-tight font-mono mb-12">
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
                                    className=" border border-red-900/20 p-8 rounded-xl h-64 flex flex-col items-start justify-end text-left shadow-2xl transition-transform duration-500"
                                    style={{ backgroundColor: '#1C1C1C' }}
                                >
                                    {/* --- Render the imported image here --- */}
                                    <img
                                        src={card.image}
                                        alt={card.title}
                                        className="absolute top-4 left-4 w-12 h-12 object-contain opacity-60 pointer-events-none"
                                    />

                                    <h3 className="text-xl font-semibold text-white mb-2">{card.title}</h3>
                                    <p className="text-gray-400 text-sm">{card.description}</p>

                                    {/* faint red glow border on hover */}
                                    <div
                                        className="absolute inset-0 rounded-xl pointer-events-none"
                                        style={{
                                            boxShadow: hoveredCard === index ? '0 8px 30px rgba(235,0,0,0.08), inset 0 0 0 1px rgba(235,0,0,0.06)' : 'none',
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
          background: rgba(235, 0, 0, 0.09);
          box-shadow: 0 0 0 0 rgba(235,0,0,0.02);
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
            background: rgba(235,0,0,0.06);
            box-shadow: 0 0 0 0 rgba(235,0,0,0.01);
          }
          45% {
            opacity: 1;
            transform: scale(1.18);
            background: rgba(101, 1, 1, 1);
            box-shadow: 0 0 18px 6px rgba(235,0,0,0.12);
          }
          55% {
            opacity: 1;
            transform: scale(1.18);
            background: rgba(101, 1, 1, 1);
            box-shadow: 0 0 18px 6px rgba(235,0,0,0.12);
          }
          100% {
            opacity: 0.28;
            transform: scale(0.95);
            background: rgba(235,0,0,0.06);
            box-shadow: 0 0 0 0 rgba(235,0,0,0.01);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .dot { animation: none !important; opacity: 0.6; transform: none; box-shadow: none; }
        }
      `}</style>
        </section>
    );
}
