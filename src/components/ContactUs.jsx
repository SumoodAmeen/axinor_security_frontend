import React from 'react';
import { useNavigate } from 'react-router-dom';

/**
 * Contact section styled to match the reference:
 * - gradient overlay from black -> deep red
 * - centered pill with gradient lines, big heading, small description and centered CTA
 * - rounded bottom corners
 * - Mobile: centered layout with adjusted text sizes
 * - Desktop: unchanged original layout
 */

export default function Contact() {
    const navigate = useNavigate();
    return (
        <section
            id="contact"
            className="relative overflow-hidden rounded-b-[40px] z-10"
            aria-label="Contact"
        >
            {/* gradient overlay (red glow from bottom) */}
            <div
                className="absolute inset-0"
                style={{
                    background: 'linear-gradient(180deg, #101010 0%, #7f0000 100%)',
                    zIndex: 1,
                }}
            />

            {/* content */}
            <div className="relative z-10 max-w-4xl mx-auto px-6 py-16 md:py-20 text-center">
                {/* pill with gradient lines */}
                <div className="flex justify-center mb-6">
                    <div className="inline-flex items-center">
                        <div className="w-24 md:w-24 h-[2px] mr-4" style={{ background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.6))' }} />

                        <div className="text-[12px] px-1 py-1 w-[69px] h-[26px] rounded-[10px] border-[2px] border-white/40 text-white/80 flex items-center justify-center">
                            Contact
                        </div>

                        <div className="w-24 md:w-24 h-[2px] ml-4" style={{ background: 'linear-gradient(to left, transparent, rgba(255,255,255,0.6))' }} />
                    </div>
                </div>

                {/* heading */}
                <h2 className="text-[22px] md:text-[38px] font-heading leading-tight text-white mb-6">
                    <span>Get in Touch</span>
                    {' '}
                    <span className="text-[#EB0000]">With Us</span>
                </h2>

                {/* short description */}
                <p className="w-[336px] md:w-[501px] mx-auto font-light text-gray-300 text-[14px] md:text-[16px] mb-8 leading-relaxed">
                    Have questions about a course or need help securing your organization? Reach out to our team and we'll guide you.
                </p>

                {/* CTA (centered). arrow inside circle rotates on hover */}
                <div className="flex justify-center">
                    <button
                        onClick={() => navigate('/contact', { state: { scrollToForm: true } })}
                        className="group inline-flex items-center justify-between w-auto md:w-[179px] h-[36px] md:h-[40px] bg-white text-black px-1 py-2 md:py-3 rounded-xl text-[16px] md:text-[18px] shadow-lg border border-white/10 hover:shadow-xl transition"
                        aria-label="Get Started"
                    >
                        <span className="font-medium px-2 md:px-3">Get Started</span>

                        {/* arrow inside circle */}
                        <span className="w-[32px] h-[30px] md:w-[37px] md:h-[34px] rounded-xl border border-black/10 bg-black flex items-center justify-center">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="w-3.5 h-3.5 md:w-5 md:h-5 text-white transition-transform duration-300 group-hover:rotate-45"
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

            {/* bottom rounded dark border shadow to emphasize rounded corners */}
            <div
                aria-hidden="true"
                className="absolute bottom-0 left-0 right-0 h-10"
                style={{
                    background:
                        'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.45) 100%)',
                    zIndex: 5,
                    borderBottomLeftRadius: '1rem',
                    borderBottomRightRadius: '1rem',
                }}
            />
        </section>
    );
}

