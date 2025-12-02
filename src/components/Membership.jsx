import React from 'react';
import cardBgImage from '../assets/Group_228.webp';
import pointIcon from '../assets/point.svg';

export default function Membership() {
    return (
        <section id="membership" className="relative py-16 md:py-24 bg-[#101010]">
            {/* optional hidden reference image (useful during dev) */}
            <img src={cardBgImage} alt="reference" className="sr-only" />

            {/* Red Background Glow - matching AboutUs section */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full md:w-[1200px] h-[550px] opacity-40 blur-[90px]"
                    style={{
                        background: "radial-gradient(circle, rgba(255, 0, 0, 0.98), transparent 80%)",
                    }}
                />

                {/* Optional subtle grid lines */}
                <div
                    className="absolute inset-0 opacity-[0.15]"
                    style={{
                        backgroundImage:
                            "linear-gradient(rgba(255,0,0,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,0,0,0.15) 1px, transparent 1px)",
                        backgroundSize: "60px 60px",
                    }}
                />
            </div>

            <div className="relative z-10 max-w-6xl mx-auto px-6">
                <div className="flex justify-center mb-6">
                    <div className="inline-flex items-center">
                        <div className="w-24 md:w-24 md:h-[2px] h-[2px] mr-4" style={{ background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.6))' }} />

                        <div className="text-[12px] px-1 py-1 rounded-[10px] border-[2px] w-[98px] h-[26px] border-white/40 text-white/80 flex items-center justify-center">
                            Membership
                        </div>

                        <div className="w-24 md:w-24 md:h-[2px] h-[2px] ml-4" style={{ background: 'linear-gradient(to left, transparent, rgba(255,255,255,0.6))' }} />
                    </div>
                </div>

                <h2 className="text-center text-white text-[22px] md:text-[38px] font-heading leading-tight mb-4 w-[360px] md:w-auto relative left-1/2 -translate-x-1/2 md:left-0 md:translate-x-0 md:mx-auto">
                    Unlock Exclusive <span className="text-[#EB0000]">Cybersecurity</span> Benefits
                </h2>

                <p className="text-center text-[14px] md:text-[18px] font-light text-gray-300 w-[364px] md:w-[750px] mb-8 md:mb-12 leading-relaxed relative left-1/2 -translate-x-1/2 md:left-0 md:translate-x-0 md:mx-auto">
                    Gain access to exclusive resources, community updates, real-time alerts, and member-only cybersecurity insights.
                </p>

                {/* Card stack container (centered) */}
                <div className="relative flex items-center justify-center">

                    {/* Background stacked cards image (dummy) - positioned behind the main card */}
                    <img
                        src={cardBgImage}
                        alt="stacked-cards-bg"
                        className="pointer-events-none absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 hidden md:block"
                        style={{
                            width: '100%',
                            maxWidth: 900,
                            zIndex: 0,
                            transform: 'translate(-50%, -50%) scale(1.02)'
                        }}
                    />

                    {/* OUTER FRAME: creates the thin black border/padding seen in the design */}
                    <div className="p-[5px] md:p-[8px] bg-[#101010] rounded-2xl border border-[#F5F5F5]/30 w-[309.49px] md:w-[450px] h-[427.49px] md:min-h-[590px]" style={{ zIndex: 10 }}>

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
                                className="absolute inset-0 w-full h-full object-cover -z-20"
                                style={{
                                    filter: 'blur(20px) brightness(0.7)',
                                    opacity: 0.15,
                                }}
                            />

                            {/* Gradient background that starts at the inner (top-left) corner */}
                            <div
                                className="absolute inset-0 -z-10"
                                style={{
                                    background: 'linear-gradient(145deg, rgba(255, 0, 0, 1) 0%, rgba(16, 16, 16) 50%)',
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
                            <div className="flex flex-col gap-6 md:gap-10 relative z-10 px-2 md:px-3 py-3 md:py-4">


                                {/* Title */}
                                <div className="text-[#F5F5F5] py-1 md:py-4 text-[13.74px] md:text-[20px]">
                                    Axinor Security Hub Membership
                                </div>

                                {/* Price */}
                                <div className="flex items-baseline justify-between">
                                    <div className="flex items-baseline gap-1 md:gap-2">
                                        <div className="text-[43.97px] md:text-[64px] text-white/90 font-semibold leading-none">₹ 200</div>
                                        <div className="text-[10px] md:text-sm text-white/70">/ month</div>
                                    </div>
                                </div>

                                {/* Divider */}
                                <div className="w-full h-[1px] bg-white/10" />

                                {/* Features */}
                                <ul className="space-y-3 md:space-y-4 text-gray-200 text-[10px] md:text-sm">
                                    <li className="flex items-start gap-2 md:gap-3">
                                        <img src={pointIcon} alt="check" className="w-4 h-4 md:w-4 md:h-4 flex-shrink-0" />
                                        <span>Access to private WhatsApp community</span>
                                    </li>
                                    <li className="flex items-start gap-2 md:gap-3">
                                        <img src={pointIcon} alt="check" className="w-4 h-4 md:w-4 md:h-4 flex-shrink-0" />
                                        <span>Weekly cybersecurity tips & threat alerts</span>
                                    </li>
                                    <li className="flex items-start gap-2 md:gap-3">
                                        <img src={pointIcon} alt="check" className="w-4 h-4 md:w-4 md:h-4 flex-shrink-0" />
                                        <span>Free study materials and cheat sheets</span>
                                    </li>
                                    <li className="flex items-start gap-2 md:gap-3">
                                        <img src={pointIcon} alt="check" className="w-4 h-4 md:w-4 md:h-4 flex-shrink-0" />
                                        <span>Priority enrollment and discounts for courses</span>
                                    </li>
                                    <li className="flex items-start gap-2 md:gap-3">
                                        <img src={pointIcon} alt="check" className="w-4 h-4 md:w-4 md:h-4 flex-shrink-0" />
                                        <span>Free Access to Offline Events</span>
                                    </li>
                                    <li className="flex items-start gap-2 md:gap-3">
                                        <img src={pointIcon} alt="check" className="w-4 h-4 md:w-4 md:h-4 flex-shrink-0" />
                                        <span>Weekly Live CTF's</span>
                                    </li>
                                </ul>

                                {/* Button */}
                                <div>
                                    <button
                                        onClick={() => {
                                            const message = `Hi! I'm interested in the *Axinor Security Hub Membership* (₹200/month).%0A%0ACould you please provide more details?`;
                                            const whatsappURL = `https://wa.me/917559845972?text=${message}`;
                                            window.open(whatsappURL, '_blank');
                                        }}
                                        className="group flex items-center justify-between bg-white text-black px-1 py-[2px] md:py-[3px] rounded-[8px] md:rounded-[9px] w-[122.98px] md:w-[179px] h-[27.48px] md:h-[40px] text-[13px] md:text-[18px] hover:bg-gray-100 transition"
                                    >
                                        <span className="px-1 md:px-2">Get Started</span>
                                        <span className="w-6 h-6 md:w-8 md:h-8 flex items-center justify-center rounded-[7px] md:rounded-[9px] border border-black/10 bg-black">
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                className="w-3 h-3 md:w-4 md:h-4 text-white transition-transform duration-300 group-hover:rotate-45"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                                strokeWidth="2"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    d="M7 17L17 7M7 7h10v10"
                                                />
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
