import React, { useState } from 'react';
import IdleImg from '../assets/services_img.png';
import Img1 from '../assets/services_img.png';
import Img2 from '../assets/services_img.png';
import Img3 from '../assets/services_img.png';
import Img4 from '../assets/services_img.png';
import Img5 from '../assets/services_img.png';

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

            <div className="h-px bg-white/10 w-24 mr-4" />

            <div className="text-sm px-4 py-1 rounded-full border border-white/20 text-white/80">
              Our Services
            </div>

            <div className="h-px bg-white/10 w-24 ml-4" />

          </div>
        </div>


        {/* Heading */}
        <h2 className="text-center text-white font-extrabold text-3xl md:text-5xl lg:text-6xl font-mono leading-tight mb-4">
          Comprehensive <span className="text-[#EB0000]">Cybersecurity Solutions</span>
        </h2>
        <h2 className="text-center text-white font-extrabold text-3xl md:text-5xl lg:text-6xl font-mono leading-tight mb-10">
          for <span className="text-[#EB0000]">Individuals</span> and Businesses
        </h2>

        <p className="text-center text-gray-400 max-w-3xl mx-auto mb-16">
          In today's connected world, security is more than a need — it's a responsibility. Our services are
          designed to strengthen individuals and organizations against evolving cyber threats.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Left List */}
          <div className="space-y-6">
            {services.map((s, idx) => (
              <div key={s.id}>
                <button
                  onClick={() => setActiveService(activeService === idx ? null : idx)}
                  className="w-full flex items-center justify-between text-left py-6 px-4 bg-transparent hover:bg-white/2 transition rounded-md"
                  aria-expanded={activeService === idx}
                >
                  <div>
                    <div className="text-white text-lg md:text-xl font-medium">{s.id}. {s.title}</div>
                    <div className="text-gray-400 text-sm mt-2 hidden md:block">
                      {activeService === idx ? s.desc : (s.desc.length > 80 ? s.desc.slice(0, 80) + '...' : s.desc)}
                    </div>
                  </div>
                  <div className="text-white text-2xl ml-4">{activeService === idx ? '−' : '+'}</div>
                </button>
                <div className="h-px bg-white/20 w-full my-2" />
              </div>
            ))}
          </div>

          {/* Right Image - changes based on activeService, fades on change */}
          <div className="flex items-center justify-center">
            <div className="flex items-center justify-center">
              <img
                src={currentImg}
                alt="service"
                className="w-80 lg:w-[428px] h-[764px] md:h-[764px] object-contain"
              />
              {/* subtle overlay to match site feel */}
              <div className="absolute inset-0 bg-black/20 rounded-md pointer-events-none" />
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
