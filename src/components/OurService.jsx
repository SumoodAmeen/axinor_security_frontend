import React, { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import CyberTrainingImg from "../assets/Cybersecurity Training & Certification.png";
import VulnerabilityTestingImg from "../assets/Vulnerability Assessment & Penetration Testing.png";
import SecurityOpsImg from "../assets/Security Operations & Threat Monitoring.png";
import CloudSecurityImg from "../assets/Cloud Security & Data Protection - Cybersecurity in Cloud Computing Stock Photo _ Adobe Stock 2.png";
import SecurityAwarenessImg from "../assets/Security Awareness & Corporate Workshops.png";

// Redesigned OurServices component with dynamic right-side image per active item
export default function OurServices() {
  const [activeService, setActiveService] = useState(null); // null = idle

  const services = [
    {
      id: 1,
      title: 'Cybersecurity Training & Certification',
      desc: 'Gain in-depth cybersecurity skills through structured training programs designed to meet industry standards. Our certification pathways equip you with the knowledge, tools, and hands-on experience needed to excel in real-world security environments and stand out to employers.',
      img: CyberTrainingImg,
    },
    {
      id: 2,
      title: 'Vulnerability Assessment & Penetration Testing',
      desc: 'We conduct thorough vulnerability assessments and controlled penetration testing to identify security gaps across your systems, applications, and network. Our detailed reports provide clear, actionable insights to help you strengthen your security posture and prevent real-world cyber threats.',
      img: VulnerabilityTestingImg,
    },
    {
      id: 3,
      title: 'Security Operations & Threat Monitoring',
      desc: 'We provide continuous security operations and real-time threat monitoring to safeguard your digital infrastructure. Our team proactively detects, analyzes, and responds to suspicious activities, ensuring rapid incident mitigation and uninterrupted protection for your business.',
      img: SecurityOpsImg,
    },
    {
      id: 4,
      title: 'Cloud Security & Compliance Consulting',
      desc: 'We help businesses secure their cloud environments with tailored security controls, risk assessments, and compliance guidance. Our experts ensure your cloud infrastructure aligns with industry standards and regulatory requirements, reducing vulnerabilities and strengthening operational resilience.',
      img: CloudSecurityImg,
    },
    {
      id: 5,
      title: 'Security Awareness & Corporate Workshops',
      desc: 'We deliver interactive security awareness programs and corporate workshops designed to educate teams on modern cyber threats, safe practices, and incident response. Our sessions empower your staff to become the first line of defense against cyberattacks.',
      img: SecurityAwarenessImg,
    },
  ];

  const currentImg = activeService == null ? null : services[activeService].img;

  return (
    <section id="services" className="relative py-16 md:py-24 bg-[#101010] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        {/* Small pill */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center">

            <div className="w-24 md:w-24 h-[2px] mr-4" style={{ background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.6))' }} />

            <div className="px-1 py-1 text-[12px] rounded-[10px] border-[2px] w-[97px] h-[26px] border-white/40 text-white/80 flex items-center justify-center">
              Our Services
            </div>


            <div className="w-24 md:w-24 h-[2px] ml-4" style={{ background: 'linear-gradient(to left, transparent, rgba(255,255,255,0.6))' }} />

          </div>
        </div>


        {/* Heading */}
        <h2 className="text-center text-white text-[22px] md:text-[38px] font-heading leading-[1.2] mb-4 w-[360px] md:w-[996px] relative left-1/2 -translate-x-1/2 md:left-0 md:translate-x-0 md:mx-auto">
          Comprehensive <span className="text-[#EB0000]">Cybersecurity Solutions for Individuals</span> and Businesses
        </h2>

        <p className="text-center text-[14px] md:text-[18px] font-light text-gray-300 w-[364px] md:w-[740px] mb-16 leading-relaxed relative left-1/2 -translate-x-1/2 md:left-0 md:translate-x-0 md:mx-auto">
          In today's connected world, security is more than a need it's a responsibility. Our services are
          designed to strengthen individuals and organizations against evolving cyber threats.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-[60%_40%] gap-10 items-start">
          {/* Left List */}
          <div className="space-y-2 md:space-y-4 w-[360px] md:w-[100%] md:-ml-16 relative left-1/2 -translate-x-1/2 md:left-0 md:translate-x-0">
            {services.map((s, idx) => (
              <div key={s.id}>
                <button
                  onClick={() => setActiveService(activeService === idx ? null : idx)}
                  className="w-full flex justify-between text-left py-3 px-0 md:py-6 md:px-4 bg-transparent hover:bg-white/2 transition rounded-md"
                  aria-expanded={activeService === idx}
                >
                  <div className="flex-1">
                    <div className="text-white text-[15px] md:text-[25px] font-[400] leading-snug md:leading-normal">{s.id}. {s.title}</div>
                    {activeService === idx && (
                      <>
                        <div className="text-gray-400 text-[14px] md:text-sm mt-2">
                          {s.desc}
                        </div>
                        {/* Mobile image - shown inside accordion when expanded */}
                        <div className="mt-4 md:hidden flex justify-center">
                          <div className="w-[90%] min-h-[220px] aspect-square bg-gradient-to-br from-white/5 via-transparent to-white/5 rounded-3xl border border-white/10 p-4">
                            <img
                              src={s.img}
                              alt={s.title}
                              className="w-full h-full object-contain"
                            />
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                  <div className="text-white/80 text-[20px] md:text-[28px] ml-2 md:ml-4">{activeService === idx ? '−' : '+'}</div>
                </button>
                <div className="h-px bg-[#8F8686] h-[1px] w-[97%] my-1 md:my-2" />
              </div>
            ))}

            {activeService === null && (
              <div className="mt-6 md:hidden flex justify-center">
                <div className="w-[90%] aspect-square bg-gradient-to-br from-white/5 via-transparent to-white/5 rounded-3xl border border-white/10 p-6 flex flex-col items-center justify-center gap-4">
                  <div className="w-28 h-28 flex items-center justify-center rounded-2xl bg-white/5 border border-white/10">
                    <ShieldCheck className="w-14 h-14 text-white" />
                  </div>
                  <p className="text-center text-white/70 text-sm">
                    Axinor unifies training, operations, cloud controls, and awareness to secure every layer.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Right media - hidden on mobile, visible on desktop */}
          <div className="hidden lg:flex items-center justify-center">
            <div className="flex flex-col items-center justify-center gap-4 w-[520px] h-[520px] bg-gradient-to-br from-white/5 via-white/0 to-white/5 rounded-[40px] border border-white/10 p-8">
              {currentImg ? (
                <img
                  src={currentImg}
                  alt="service"
                  className="w-full h-full object-contain"
                />
              ) : (
                <>
                  <div className="w-40 h-40 flex items-center justify-center rounded-full bg-white/5 border border-white/10">
                    <ShieldCheck className="w-20 h-20 text-white" />
                  </div>
                  <p className="text-center text-white/70 text-lg w-3/4">
                    Explore how Axinor layers training, monitoring, cloud hardening, and awareness to protect every touchpoint.
                  </p>
                </>
              )}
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
