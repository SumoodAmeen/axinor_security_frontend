import React from 'react';
import NodesImage from '../../assets/nodes.svg';
import CallIcon from '../../assets/call.svg';
import MailIcon from '../../assets/mail.svg';
import LocationIcon from '../../assets/location.svg';

export default function ContactUsSection() {
    return (
        <section className="relative bg-[#101010] min-h-screen flex flex-col items-center justify-center py-20 overflow-hidden">
            {/* Background Nodes - Left Side */}
            <div className="absolute top-0 left-0 h-full w-[80%] md:w-[40%] pointer-events-none overflow-hidden">
                <img
                    src={NodesImage}
                    alt="Nodes"
                    className="nodes-image w-full h-full object-cover opacity-70 md:opacity-70"
                    style={{
                        maskImage: 'linear-gradient(to right, black 0%, transparent 100%)',
                        WebkitMaskImage: 'linear-gradient(to right, black 0%, transparent 100%)'
                    }}
                />
            </div>

            {/* Red Gradient - Top Left */}
            <div
                className="absolute top-0 left-0 w-[300px] h-[300px] md:w-[150px] md:h-[700px] pointer-events-none"
                style={{
                    background: 'radial-gradient(circle at top left, rgba(255, 0, 0, 0.59), transparent 70%)',
                    filter: 'blur(80px)',
                }}
            />

            {/* Content Container */}
            <div className="relative z-10 max-w-[1400px] mx-auto px-6 pt-20 w-full text-center">

                {/* Pill */}
                <div className="flex justify-center mb-8">
                    <div className="inline-flex items-center">
                        <div className="w-24 md:w-24 h-[2px] bg-gradient-to-r from-transparent to-white/40 mr-4" />
                        <div className="px-4 py-1 rounded-xl border-[2px] border-white/40 text-white/80 text-[9.23px] md:text-[12px] tracking-wide">
                            Contact Us
                        </div>
                        <div className="w-24 md:w-24 h-[2px] bg-gradient-to-l from-transparent to-white/40 ml-4" />
                    </div>
                </div>

                {/* Heading */}
                <h1 className="text-[30px] md:text-[50px] font-heading font-bold text-white mb-6 leading-tight">
                    Connect with Our <br className="hidden md:block" />
                    <span className="text-[#EB0000]">Cybersecurity</span> Team
                </h1>

                {/* Description */}
                <p className="text-[#F5F5F5] text-[12px] md:text-[18px] max-w-[550px] mx-auto mb-16 leading-relaxed">
                    Whether you're looking to join a course or strengthen your
                    organization's security, our team is ready to assist you.
                </p>

                {/* Cards Grid */}
                <div className="flex flex-col md:flex-row justify-center gap-6 flex-wrap">
                    {/* Call Us Card */}
                    <div className="bg-[#242323]/60 border-[0.8px] border-red-900/30 rounded-2xl p-6 text-left hover:border-red-900/30 transition-colors group w-full md:w-[420px] md:h-[239px] flex flex-col">
                        <div className="flex items-center gap-3 mb-6">
                            <img src={CallIcon} alt="Call" className="w-5 h-5 md:w-6 md:h-6" />
                            <p className="text-gray-400 text-[14px] md:text-[18px] font-sans">Call Us At</p>
                        </div>
                        <div className="text-white text-[16px] md:text-[20px] font-light mb-1">+91 9074862605</div>
                        {/* <div className="text-white text-[16px] md:text-[20px] font-light mb-8">+91 98754 33212</div> */}

                        <div className="flex items-center justify-between text-[12px] md:text-[16px] text-[#F5F5F5] mt-auto">
                            <span>Available On :</span>
                            <span className="bg-[#393939] px-2 py-1 md:px-3 md:py-1 rounded-xl text-[12px] md:text-base">Mon-Sat, 9 AM to 6 PM.</span>
                        </div>
                    </div>

                    {/* Mail Us Card */}
                    <div className="bg-[#242323]/60 border-[0.8px] border-red-900/30 rounded-2xl p-6 text-left hover:border-red-900/30 transition-colors group w-full md:w-[420px] md:h-[239px] flex flex-col">
                        <div className="flex items-center gap-3 mb-6">
                            <img src={MailIcon} alt="Mail" className="w-5 h-5 md:w-6 md:h-6" />
                            <p className="text-gray-400 text-[14px] md:text-[18px] font-sans">Mail Us At</p>
                        </div>
                        <div className="text-white text-[16px] md:text-[20px] mb-8">sec@axinorsecurity.com</div>

                        <div className="text-[12px] md:text-[15px] text-[#F5F5F5] mt-auto pt-8">
                            For admissions, support, and general inquiries.
                        </div>
                    </div>

                    {/* Find Us Card */}
                    <div className="bg-[#242323]/60 border-[0.8px] border-red-900/30 rounded-2xl p-6 text-left hover:border-red-900/30 transition-colors group w-full md:w-[420px] md:h-[239px] flex flex-col">
                        <div className="flex items-center gap-3 mb-6">
                            <img src={LocationIcon} alt="Location" className="w-5 h-5 md:w-6 md:h-6" />
                            <p className="text-gray-400 text-[14px] md:text-[18px] font-sans">Find Us At</p>
                        </div>
                        <div className="text-white text-[16px] md:text-[20px] mb-5">
                            Hilite Business Park , 7 th Floor ,<br /> Tower 2
                            <br />
                            Kozhikode , Kerala , India
                        </div>

                        <div className="flex items-center justify-between text-[12px] md:text-[16px] text-[#F5F5F5] mt-auto">
                            <span>Open On :</span>
                            <span className="bg-[#393939] px-2 py-1 md:px-3 md:py-1 rounded-xl text-[12px] md:text-base text-gray-300">Mon-Sat, 9 AM to 6 PM.</span>
                        </div>
                    </div>
                </div>
            </div>
            {/* Local styles for blinking nodes */}
            <style>{`
                .nodes-image {
                    animation: blinkNodes 2.5s ease-in-out infinite;
                }

                @keyframes blinkNodes {
                    0%, 100% {
                        opacity: 0.5;
                        filter: brightness(1.2);
                    }
                    50% {
                        opacity: 0.8;
                        filter: brightness(1.8) drop-shadow(0 0 15px rgba(255, 0, 0, 0.9)) drop-shadow(0 0 25px rgba(235, 0, 0, 0.6));
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .nodes-image {
                        animation: none !important;
                        opacity: 0.4;
                    }
                }
            `}</style>
        </section>
    );
}
