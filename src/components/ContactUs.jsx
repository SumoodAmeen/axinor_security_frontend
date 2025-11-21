import React from 'react';

/**
 * Contact section styled to match the reference:
 * - background image (user-uploaded) used as subtle texture
 * - gradient overlay from black -> deep red
 * - centered pill, big heading, small description and centered CTA
 * - rounded bottom corners
 *
 * NOTE: The background image uses the local path you uploaded:
 * '/mnt/data/Screenshot 2025-11-19 100912.png'
 * Your build/deploy process should serve that path (or replace with proper public URL).
 */

export default function Contact() {
    return (
        <section
            id="contact"
            className="relative overflow-hidden rounded-b-3xl"
            aria-label="Contact"
        >


            {/* gradient overlay (red glow from bottom) */}
            <div
                className="absolute inset-0"
                style={{
                    background: 'linear-gradient(180deg, #000000 0%, #7f0000 100%)',
                    zIndex: 1,
                }}
            />

            {/* content */}
            <div className="relative z-10 max-w-4xl mx-auto px-6 py-20 text-center">
                {/* pill */}
                <div className="flex justify-center mb-6">
                    <div className="inline-flex items-center">
                        <div className="h-px bg-white/10 w-24 mr-4" />

                        <div className="text-[12px] px-4 py-1 w-[69px] h-[26px] rounded-full border border-white/10 text-white/80 flex items-center justify-center">
                            Contact
                        </div>


                        <div className="h-px bg-white/10 w-24 ml-4" />
                    </div>
                </div>

                {/* heading */}
                <h2 className="text-3xl md:text-[38px] font-mono font-extrabold leading-tight text-white mb-6">
                    <span>Get in Touch</span>
                    {' '}
                    <span className="text-[#EB0000]">With Us</span>
                </h2>

                {/* short description */}
                <p className="max-w-md mx-auto text-gray-300 text-[16px] mb-8">
                    Have questions about a course or need help securing your organization? Reach out, our team will guide
                    you.
                </p>

                {/* CTA (centered). arrow inside circle rotates on hover */}
                <div className="flex justify-center">
                    <button
                        className="group inline-flex items-center justify-between w-full md:w-[179px] h-[40px] bg-white text-black px-1 py-3 rounded-xl text-[18px] shadow-lg border border-white/10 hover:shadow-xl transition"
                        aria-label="Get Started"
                    >
                        <span className="font-medium px-3">Get Started</span>

                        {/* arrow inside circle */}
                        <span className="w-[37px] h-[34px] rounded-xl border border-black/10 bg-black flex items-center justify-center transition-transform duration-300">
                            <svg
                                className="w-4 h-4 transform transition-transform duration-300 group-hover:rotate-45 text-white"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M5 12h14" />
                                <path d="M12 5l7 7-7 7" />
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
