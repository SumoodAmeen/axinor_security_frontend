import React from 'react';
import NodesImage from '../../assets/nodes.svg';
import { Phone, Mail, MapPin } from 'lucide-react';

export default function ContactUsSection() {
    return (
        <section className="relative bg-[#101010] min-h-screen flex flex-col items-center justify-center py-20 overflow-hidden">
            {/* Background Nodes - Left Side */}
            <div className="absolute top-0 left-0 h-full w-full md:w-1/2 pointer-events-none overflow-hidden">
                <img
                    src={NodesImage}
                    alt="Nodes"
                    className="w-full h-full object-cover opacity-30 md:opacity-40"
                    style={{
                        maskImage: 'linear-gradient(to right, black 0%, transparent 100%)',
                        WebkitMaskImage: 'linear-gradient(to right, black 0%, transparent 100%)'
                    }}
                />
            </div>

            {/* Red Gradient - Top Left */}
            <div
                className="absolute top-0 left-0 w-[300px] h-[300px] md:w-[600px] md:h-[600px] pointer-events-none"
                style={{
                    background: 'radial-gradient(circle at top left, rgba(220, 38, 38, 0.25), transparent 70%)',
                    filter: 'blur(60px)',
                }}
            />

            {/* Content Container */}
            <div className="relative z-10 max-w-[1400px] mx-auto px-6 w-full text-center">

                {/* Pill */}
                <div className="flex justify-center mb-8">
                    <div className="inline-flex items-center">
                        <div className="w-16 md:w-32 h-[1px] bg-gradient-to-r from-transparent to-white/40 mr-4" />
                        <div className="px-4 py-1 rounded-full border border-white/20 text-white/80 text-[12px] md:text-[12px] tracking-wide">
                            Contact Us
                        </div>
                        <div className="w-16 md:w-32 h-[1px] bg-gradient-to-l from-transparent to-white/40 ml-4" />
                    </div>
                </div>

                {/* Heading */}
                <h1 className="text-3xl md:text-[50px] font-heading font-bold text-white mb-6 leading-tight">
                    Connect with Our <br className="hidden md:block" />
                    <span className="text-[#EB0000]">Cybersecurity</span> Team
                </h1>

                {/* Description */}
                <p className="text-[#F5F5F5] text-sm md:text-[18px] max-w-2xl mx-auto mb-16 leading-relaxed">
                    Whether you're looking to join a course or strengthen your
                    organization's security, our team is ready to assist you.
                </p>

                {/* Cards Grid */}
                <div className="flex flex-col md:flex-row justify-center gap-6 flex-wrap">
                    {/* Call Us Card */}
                    <div className="bg-[#242323] border border-white/5 rounded-2xl p-6 text-left hover:border-red-900/30 transition-colors group w-full md:w-[420px] md:h-[239px] flex flex-col">
                        <div className="flex items-center gap-3 mb-6">
                            <Phone className="w-6 h-6 text-[#EB0000]" />
                            <h3 className="text-gray-400 text-[18px]">Call Us At</h3>
                        </div>
                        <div className="text-white text-[20px] font-light mb-1">+91 98754 33221</div>
                        <div className="text-white text-[20px] font-light mb-8">+91 98754 33212</div>

                        <div className="flex items-center justify-between text-[16px] text-[#F5F5F5] mt-auto">
                            <span>Available On :</span>
                            <span className="bg-[#1A1A1A] px-3 py-1 rounded text-gray-300">Mon-Sat, 9 AM to 6 PM.</span>
                        </div>
                    </div>

                    {/* Mail Us Card */}
                    <div className="bg-[#242323] border border-white/5 rounded-2xl p-6 text-left hover:border-red-900/30 transition-colors group w-full md:w-[420px] md:h-[239px] flex flex-col">
                        <div className="flex items-center gap-3 mb-6">
                            <Mail className="w-6 h-6 text-[#EB0000]" />
                            <h3 className="text-gray-400 text-[18px]">Mail Us At</h3>
                        </div>
                        <div className="text-white text-[20px] mb-8">support@axinorsecurity.com</div>

                        <div className="text-[15px] text-[#F5F5F5] mt-auto pt-8">
                            For admissions, support, and general inquiries.
                        </div>
                    </div>

                    {/* Find Us Card */}
                    <div className="bg-[#242323] border border-white/5 rounded-2xl p-6 text-left hover:border-red-900/30 transition-colors group w-full md:w-[420px] md:h-[239px] flex flex-col">
                        <div className="flex items-center gap-3 mb-6">
                            <MapPin className="w-6 h-6 text-[#EB0000]" />
                            <h3 className="text-gray-400 text-[18px]">Find Us At</h3>
                        </div>
                        <div className="text-white text-[20px] mb-8">
                            7 th Floor , Hilite Business Park ,<br />
                            Tower 2<br />
                            Kozhikode , Kerala , India
                        </div>

                        <div className="flex items-center justify-between text-[16px] text-[#F5F5F5] mt-auto">
                            <span>Open On :</span>
                            <span className="bg-[#1A1A1A] px-3 py-1 rounded text-gray-300">Mon-Sat, 9 AM to 6 PM.</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
