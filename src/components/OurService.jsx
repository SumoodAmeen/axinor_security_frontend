import React, { useState } from 'react';
import IdleImg from '../assets/services_img.webp';
import Img1 from '../assets/services_img.webp';
import Img2 from '../assets/services_img.webp';
import Img3 from '../assets/services_img.webp';
import Img4 from '../assets/services_img.webp';
import Img5 from '../assets/services_img.webp';

// Redesigned OurServices component with dynamic right-side image per active item
export default function OurServices() {
  const [activeService, setActiveService] = useState(null); // null = idle

  const services = [
    {
      id: 1,
      title: 'Cybersecurity Training & Certification',
      desc: 'Hands-on programs designed to build strong foundational and advanced cybersecurity skills.',
      img: Img1,
    },
    {
      id: 2,
      title: 'Vulnerability Assessment & Penetration Testing',
      desc: 'Identify, analyze, and remediate security weaknesses before attackers exploit them.',
      img: Img2,
    },
    {
      id: 3,
      title: 'Security Operations & Threat Monitoring',
      desc: '24/7 proactive monitoring, alerting, and incident response for business protection.',
      img: Img3,
    },
    {
      id: 4,
      title: 'Cloud Security & Compliance Consulting',
      desc: 'Secure cloud infrastructures with regulatory compliance and modern security frameworks.',
      img: Img4,
    },
    {
      id: 5,
      title: 'Security Awareness & Corporate Workshops',
      desc: 'Educating teams to prevent breaches and build cyber-smart organizations.',
      img: Img5,
    },
  ];

  const currentImg = activeService == null ? IdleImg : services[activeService].img;

  return (
    <section id="services" className="relative py-24 bg-[#101010] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        {/* Small pill */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center">

            <div className="w-48 h-[2px] mr-4" style={{ background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.6))' }} />

            <div className="px-1 py-1 text-[12px] rounded-[10px] border-[2px] w-[97px] h-[26px] border-white/20 text-white/80 flex items-center justify-center">
              Our Services
            </div>


            <div className="w-48 h-[2px] ml-4" style={{ background: 'linear-gradient(to left, transparent, rgba(255,255,255,0.6))' }} />

          </div>
        </div>


        {/* Heading */}
        <h2 className="text-center text-white font-extrabold text-3xl md:text-[38px] font-mono leading-tight mb-4">
          Comprehensive <span className="text-[#EB0000]">Cybersecurity Solutions</span>
        </h2>
        <h2 className="text-center text-white font-extrabold text-3xl md:text-[38px] font-mono leading-tight mb-10">
          <span className="text-[#EB0000]">for Individuals</span> and Businesses
        </h2>

        <p className="text-center text-[18px] text-gray-400 max-w-[740px] mx-auto mb-16">
          In today's connected world, security is more than a need it's a responsibility. Our services are
          designed to strengthen individuals and organizations against evolving cyber threats.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-[60%_40%] gap-10 items-start">
          {/* Left List */}
          <div className="space-y-4 w-[100%] -ml-16">
            {services.map((s, idx) => (
              <div key={s.id}>
                <button
                  onClick={() => setActiveService(activeService === idx ? null : idx)}
                  className="w-full flex justify-between text-left py-6 px-4 bg-transparent hover:bg-white/2 transition rounded-md"
                  aria-expanded={activeService === idx}
                >
                  <div>
                    <div className="text-white text-[25px] font-[500]">{s.id}. {s.title}</div>
                    {activeService === idx && (
                      <div className="text-gray-400 text-sm mt-2">
                        {s.desc}
                      </div>
                    )}
                  </div>
                  <div className="text-white/80 text-[28px] ml-4">{activeService === idx ? '−' : '+'}</div>
                </button>
                <div className="h-px bg-[#8F8686] h-[1px] w-[97%] my-2" />
              </div>
            ))}
          </div>

          {/* Right Image - changes based on activeService, fades on change */}
          <div className="flex items-center justify-center">
            <div className="flex items-center justify-center">
              <img
                src={currentImg}
                alt="service"
                className="w-full max-w-md lg:w-[480px] h-auto max-h-[600px] md:h-[900px] object-contain ml-0 md:ml-12"
              />
            </div>
          </div>
        </div>
      </div>

      <style>{`
        /* small tweaks */
        .transition-opacity { transition: opacity 0.45s ease; }
      `}</style>
    </section>
  );
}
