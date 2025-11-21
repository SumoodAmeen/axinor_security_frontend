import React from 'react';
import cardBgImage from '../assets/Group_228.webp';

export default function Membership() {
    return (
        <section id="membership" className="relative py-24 bg-[#101010]">
            {/* optional hidden reference image (useful during dev) */}
            <img src={cardBgImage} alt="reference" className="sr-only" />

            {/* radial glow behind cards */}
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                <div
                    style={{
                        width: '100%',
                        maxWidth: 820,
                        height: 600,
                        background: 'radial-gradient(circle at 50% 60%, rgba(255, 0, 0, 0.2), rgba(0,0,0,0) 45%)',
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

                        <div className="text-[12px] px-4 py-1 rounded-xl w-[98px] h-[26px] border border-white/10 text-white/80">
                            Membership
                        </div>

                        <div className="h-px bg-white/10 w-24 ml-4" />
                    </div>
                </div>

                <h2 className="text-center text-white font-extrabold text-3xl md:text-[38px] font-mono leading-tight mb-4">
                    Unlock Exclusive <span className="text-[#EB0000]">Cybersecurity</span> Benefits
                </h2>

                <p className="text-center text-[18px] text-gray-400 max-w-2xl mx-auto mb-12">
                    Gain access to exclusive resources, community updates, real-time alerts, and member-only cybersecurity insights.
                </p>

                {/* Card stack container (centered) */}
                <div className="relative flex items-center justify-center">

                    {/* Background stacked cards image (dummy) - positioned behind the main card */}
                    <img
                        src={cardBgImage}
                        alt="stacked-cards-bg"
                        className="pointer-events-none absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-40 blur-sm"
                        style={{
                            width: '100%',
                            maxWidth: 950,
                            maxWidth: '120%',
                            zIndex: 0,
                            transform: 'translate(-50%, -50%) rotate(-6deg) scale(1.02)'
                        }}
                    />

                    {/* OUTER FRAME: creates the thin black border/padding seen in the design */}
                    <div className="p-[14px] bg-[#0a0a0a] rounded-2xl w-full max-w-[450px] h-auto min-h-[564px]" style={{ zIndex: 10 }}>

                        {/* INNER CARD: gradient panel that sits inside the padded frame */}
                        <div
                            className="relative rounded-xl px-4 overflow-hidden"
                            style={{
                                height: '100%',
                                boxSizing: 'border-box',
                                background: 'transparent',
                            }}
                        >
                            {/* You can optionally place a background image INSIDE the card (e.g. subtle texture) */}
                            <img
                                src={cardBgImage}
                                alt="card-bg"
                                className="absolute inset-0 w-full h-full object-cover -z-20 opacity-6"
                                style={{
                                    filter: 'blur(2px) brightness(0.7)',
                                }}
                            />

                            {/* Gradient background that starts at the inner (top-left) corner */}
                            <div
                                className="absolute inset-0 -z-10"
                                style={{
                                    background: 'linear-gradient(135deg, rgba(235, 11, 11, 0.91) 0%, rgba(0,0,0,0.85) 45%)',
                                }}
                            />

                            {/* subtle inner highlight in the top-left corner to match the screenshot */}
                            <div
                                className="absolute top-0 left-0 pointer-events-none"
                                style={{
                                    width: 160,
                                    height: 160,
                                    transform: 'translate(-28px,-28px)',
                                    background:
                                        'radial-gradient(closest-side, rgba(255,60,60,0.12), rgba(255,60,60,0.04) 30%, transparent 60%)',
                                    borderRadius: '50%',
                                }}
                            />

                            {/* Content */}
                            {/* Content Wrapper — spacing ONLY for content */}
                            <div className="flex flex-col space-y-10 relative z-10">

                                {/* Title */}
                                <div className="text-[#F5F5F5] py-4 text-[20px]">
                                    Axinor Security Membership
                                </div>

                                {/* Price */}
                                <div className="flex items-baseline justify-between">
                                    <div className="flex items-baseline gap-2">
                                        <div className="text-[64px] font-bold text-white leading-none">₹ 350</div>
                                        <div className="text-sm text-white/70">/ month</div>
                                    </div>
                                </div>

                                {/* Divider */}
                                <div className="w-full h-[1px] bg-white/10" />

                                {/* Features */}
                                <ul className="space-y-6 text-gray-200 text-sm">
                                    <li className="flex items-start gap-3">
                                        <span className="flex items-center justify-center w-6 h-6 rounded-full bg-white/10 text-white text-[14px]">✓</span>
                                        <span>Access to private WhatsApp community</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <span className="flex items-center justify-center w-6 h-6 rounded-full bg-white/10 text-white text-[14px]">✓</span>
                                        <span>Weekly cybersecurity tips & threat alerts</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <span className="flex items-center justify-center w-6 h-6 rounded-full bg-white/10 text-white text-[14px]">✓</span>
                                        <span>Free study materials and cheat sheets</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <span className="flex items-center justify-center w-6 h-6 rounded-full bg-white/10 text-white text-[14px]">✓</span>
                                        <span>Priority enrollment for new courses</span>
                                    </li>
                                </ul>

                                {/* Button */}
                                <div>
                                    <button className="flex items-center justify-between bg-white text-black px-4 py-1 rounded-xl w-[179px] h-[40px] text-[18px] hover:bg-gray-100 transition">
                                        <span>Get Started</span>
                                        <span className="w-8 h-8 flex items-center justify-center rounded-xl border border-black/10 bg-black">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
                                            </svg>
                                        </span>
                                    </button>
                                </div>

                            </div>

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
