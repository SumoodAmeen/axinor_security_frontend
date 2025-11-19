import React from 'react';

export default function Membership() {
    return (
        <section id="membership" className="relative py-24" style={{ background: '#101010' }}>
            {/* radial glow behind cards */}
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                <div
                    style={{
                        width: 720,
                        height: 520,
                        background: 'radial-gradient(circle at 50% 60%, rgba(235,0,0,0.20), rgba(0,0,0,0) 45%)',
                        filter: 'blur(40px)',
                        transform: 'translateY(20px)',
                        zIndex: 0,
                    }}
                />
            </div>

            <div className="relative z-10 max-w-6xl mx-auto px-6">
                <div className="flex justify-center mb-6">
                    <div className="inline-flex items-center">

                        <div className="h-px bg-white/10 w-24 mr-4" />

                        <div className="text-sm px-4 py-1 rounded-full border border-white/10 text-white/80">
                            Membership
                        </div>

                        <div className="h-px bg-white/10 w-24 ml-4" />

                    </div>
                </div>


                <h2 className="text-center text-white font-extrabold text-3xl md:text-5xl lg:text-6xl font-mono leading-tight mb-4">
                    Unlock Exclusive <span className="text-[#EB0000]">Cybersecurity</span> Benefits
                </h2>

                <p className="text-center text-gray-400 max-w-3xl mx-auto mb-12">
                    Gain access to exclusive resources, community updates, real-time alerts, and member-only cybersecurity insights.
                </p>

                {/* Card stack */}
                <div className="relative flex items-center justify-center">
                    {/* left faint card */}
                    <div
                        className="absolute rounded-xl shadow-2xl"
                        style={{
                            width: '360px',
                            height: '420px',
                            background: 'linear-gradient(180deg, rgba(60,0,0,0.06), rgba(0,0,0,0.06))',
                            transform: 'translateX(-220px) rotate(-8deg)',
                            zIndex: 5,
                            border: '1px solid rgba(255,255,255,0.03)',
                            opacity: 0.35,
                        }}
                        aria-hidden
                    />

                    {/* right faint card */}
                    <div
                        className="absolute rounded-xl shadow-2xl"
                        style={{
                            width: '450px',
                            height: '564px',
                            background: 'linear-gradient(180deg, rgba(60,0,0,0.06), rgba(0,0,0,0.06))',
                            transform: 'translateX(220px) rotate(8deg)',
                            zIndex: 5,
                            border: '1px solid rgba(255,255,255,0.03)',
                            opacity: 0.35,
                        }}
                        aria-hidden
                    />

                    {/* main card */}
                    <div
                        className="relative rounded-xl shadow-2xl overflow-hidden"
                        style={{
                            width: '450px',
                            height: '564px',
                            background: 'linear-gradient(180deg, rgba(200,0,0,0.12), rgba(0,0,0,0.85))',
                            border: '1px solid rgba(255,255,255,0.06)',
                            zIndex: 10,
                            padding: '28px',
                        }}
                    >
                        <div className="text-white/80 mb-6 text-sm">Axinor Security Membership</div>

                        <div className="flex items-baseline justify-between">
                            <div>
                                <div className="text-5xl md:text-6xl font-bold text-white leading-none">₹ 350</div>
                                <div className="text-sm text-white/70 mt-1">/ month</div>
                            </div>

                            <div className="text-white/60 text-sm"> </div>
                        </div>

                        <div className="h-px bg-white/6 my-6" />

                        <ul className="space-y-4 text-gray-200 text-sm">
                            <li className="flex items-start gap-3">
                                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-white/10 text-white text-xs">✓</span>
                                <span>Access to private WhatsApp community</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-white/10 text-white text-xs">✓</span>
                                <span>Weekly cybersecurity tips & threat alerts</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-white/10 text-white text-xs">✓</span>
                                <span>Free study materials and cheat sheets</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-white/10 text-white text-xs">✓</span>
                                <span>Priority enrollment for new courses</span>
                            </li>
                        </ul>

                        <div className="mt-6 flex items-center justify-between gap-4">
                            <button className="flex items-center gap-3 bg-white text-black px-4 py-2 rounded-xl font-medium hover:bg-gray-100 transition">
                                Get Started
                                <span className="w-8 h-8 flex items-center justify-center rounded-xl border border-black/10 bg-[#000000]">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
                                    </svg>
                                </span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* small styles for card edges and responsive tweaks */}
            <style>{`
        @media (max-width: 768px) {
          section#membership .relative[style] { padding: 18px; }
          /* stack faint cards behind more tightly on mobile */
        }
      `}</style>
        </section>
    );
}
