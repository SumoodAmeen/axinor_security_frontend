import React, { useEffect, useRef, useState } from 'react';
import HeroImage from '../assets/hero_cover.webp';
import NodesImage from '../assets/nodes.svg';
import InstagramIcon from '../assets/instagram.svg';
import LinkedinIcon from '../assets/linkedin.svg';
import FacebookIcon from '../assets/facebook.svg';
import ContactModal from './ContactModal';

export default function Hero() {
  const containerRef = useRef(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const container = containerRef.current;

    // Wait one RAF then add the 'sync-start' class in the next RAF to ensure
    // all DOM is painted then we trigger the animation start in a single frame.
    requestAnimationFrame(() => {
      // extra RAF reduces chance of stagger due to style recalculation
      requestAnimationFrame(() => {
        container?.classList.add('sync-start');
      });
    });

    // Optional: cleanup if component unmounts
    return () => {
      container?.classList.remove('sync-start');
    };
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-[100vh] flex items-center justify-center text-center pt-16 overflow-hidden"
    >
      {/* Black background behind the dots */}
      <div className="absolute inset-0" style={{ zIndex: 0, background: '#101010' }} aria-hidden="true" />

      {/* Nodes background image */}
      <div
        className="nodes-container absolute inset-0 pointer-events-none"
        style={{
          zIndex: 5,
          width: '100%',
          height: '100%',
          clipPath: 'inset(0 0 20% 0)'
        }}
      >
        <img
          src={NodesImage}
          alt="Network nodes"
          className="nodes-image w-full h-full object-contain opacity-80"
          style={{
            //transform: 'translateY(-50px)'  // move UP
            // move RIGHT
            transform: 'translateX(-100px) translateY(-300px)' // move LEFT
          }}
        />
      </div>

      {/* Red gradient glow in top-left corner */}
      <div
        className="absolute top-0 left-0 pointer-events-none"
        style={{
          zIndex: 6,
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle at top left, rgba(235, 0, 0, 0.4) 0%, rgba(235, 0, 0, 0.2) 30%, transparent 60%)',
          opacity: 0.8
        }}
        aria-hidden="true"
      />

      {/* Animated packet overlays */}
      <div className="absolute inset-0 pointer-events-none packet-lines" style={{ zIndex: 8 }} aria-hidden="true">
        <div className="packet-line packet-line--red packet-line--one" />
        <div className="packet-line packet-line--blue packet-line--two" />
        <div className="packet-line packet-line--red packet-line--three" />
        <div className="packet-line packet-line--blue packet-line--four" />
      </div>

      {/* Background image (on top of dots) */}
      <div
        className="absolute inset-0 bg-no-repeat py-40 md:py-[405px]"
        style={{
          zIndex: 10,
          backgroundImage: `url(${HeroImage})`,
          backgroundSize: window.innerWidth < 768 ? 'contain' : 'cover',
          backgroundPosition: window.innerWidth < 768 ? 'center 15%' : 'center 30%',
          maskImage: 'linear-gradient(to bottom, black 70%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 70%, transparent 100%)'
        }}
        aria-hidden="true"
      />

      {/* put this at the end of the section, after your content */}
      <div
        className="absolute top-[35%] left-0 right-0 h-72 md:hidden pointer-events-none"
        style={{ zIndex: 15 }}
        aria-hidden="true"
      >
        <div className="w-full h-full bg-gradient-to-b from-black to-[#101010]" />
      </div>

      {/* Gradient overlay for smooth transition to next section */}
      <div
        className="absolute left-0 w-full pointer-events-none"
        style={{
          zIndex: 15,
          top: window.innerWidth < 768 ? '35%' : 'auto',
          bottom: 0,
          height: window.innerWidth < 768 ? '65%' : '256px',
          background: window.innerWidth < 768
            ? 'linear-gradient(to bottom, transparent 0%, rgba(16,16,16,0.05) 15%, rgba(16,16,16,0.15) 30%, rgba(16,16,16,0.35) 45%, rgba(16,16,16,0.6) 60%, rgba(16,16,16,0.85) 80%, #101010 100%)'
            : 'linear-gradient(to bottom, transparent, #101010)'
        }}
        aria-hidden="true"
      />

      {/* Content container (above everything) */}
      <div className="relative z-20 max-w-6xl mx-auto px-6 py-20 md:pt-[300px] md:pb-[150px]">
        <div className="flex items-center justify-center mb-4 md:mb-6">
          <div className="w-24 md:w-24 h-[1px] md:h-[2px] mr-2 md:mr-4" style={{ background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.6))' }} />
          <div className="inline-flex items-center justify-center px-1 border-[1.5px] md:border-[2px] border-white/30 text-[9.23px] md:text-[12px] rounded-[8px] md:rounded-[10px] text-white/90 w-[85.38px] md:w-[111px] h-[20px] md:h-[26px]">
            Hack For Good
          </div>

          <div className="w-24 md:w-24 h-[1px] md:h-[2px] ml-2 md:ml-4" style={{ background: 'linear-gradient(to left, transparent, rgba(255,255,255,0.6))' }} />
        </div>

        <h1 className="mx-auto w-[362px] md:w-[899px] text-white text-[28px] md:text-[58px] leading-[34px] md:leading-[70px] font-heading">
          <span className="block">Where Cybersecurity</span>
          <span className="block">Skills Meet <span className="text-[#EB0000]">Real</span></span>
          <span className="block">
            <span className="text-[#EB0000]">World Defense!</span>
          </span>
        </h1>

        <p className="mt-6 md:mt-8 text-[#F5F5F5] max-w-full md:w-[731px] w-[353px] mx-auto leading-relaxed text-[16px] md:text-[18px] font-light px-2 md:px-0">
          Cybercrime never sleeps and neither do we. Join a new wave of professionals trained to predict, prevent,
          and outsmart online threats through real-world projects and expert mentorship.
        </p>

        <div className="mt-8 md:mt-12 flex flex-row items-center justify-center gap-3 md:gap-6">
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center justify-center px-3 md:px-8 py-3 rounded-xl border border-white text-[14px] md:text-[18px] text-white font-medium hover:bg-white hover:text-black transition w-[139px] md:w-[179px] h-[40px] md:h-[45px]"
          >
            Get Started
          </button>


          <a
            href="#courses"
            className="flex items-center justify-center px-2 md:px-1 py-3 rounded-xl bg-white text-black text-[14px] md:text-[18px] font-[500] shadow-md hover:translate-y-[-2px] transition-transform w-[186px] md:w-[240px] h-[40px] md:h-[45px]"
          >
            Explore Our Courses
          </a>
        </div>

        {/* Social Icons */}
        <div className="mt-8 md:mt-10 flex items-center justify-center gap-5 md:gap-6">
          <a href="https://www.instagram.com/axinorsec?igsh=dDFnMzJ2cjd6NHgz" className="hover:opacity-90 transition hover:scale-110 duration-300">
            <img src={InstagramIcon} alt="Instagram" className="w-[30px] h-[30px] md:w-7 md:h-7 opacity-90 hover:opacity-100" />
          </a>
          <a href="https://www.linkedin.com/company/axinor-security/" className="hover:opacity-90 transition hover:scale-110 duration-300">
            <img src={LinkedinIcon} alt="LinkedIn" className="w-[30px] h-[30px] md:w-7 md:h-7 opacity-90 hover:opacity-100" />
          </a>
        </div>
      </div>

      {/* Local styles for nodes */}
      <style>{`
        .nodes-image {
          animation: blinkNodes 2.5s ease-in-out infinite;
        }

        .packet-lines {
          position: absolute;
          inset: -10% 0;
          overflow: hidden;
        }

        .packet-line {
          position: absolute;
          left: -20%;
          width: 140%;
          height: 2px;
          background-size: 80px 2px;
          background-repeat: repeat-x;
          opacity: 0.7;
          mix-blend-mode: screen;
          animation: packetDrift 8s linear infinite;
        }

        .packet-line--red {
          background-image: radial-gradient(circle, rgba(235, 0, 0, 0.95) 0%, rgba(235, 0, 0, 0.2) 55%, transparent 70%);
        }

        .packet-line--blue {
          background-image: radial-gradient(circle, rgba(4, 173, 227, 0.9) 0%, rgba(4, 173, 227, 0.15) 55%, transparent 70%);
        }

        .packet-line--one { top: 32%; animation-duration: 7s; }
        .packet-line--two { top: 45%; animation-duration: 9s; animation-direction: reverse; }
        .packet-line--three { top: 58%; animation-duration: 6s; }
        .packet-line--four { top: 70%; animation-duration: 10s; animation-direction: reverse; }

        @keyframes blinkNodes {
          0%, 100% {
            opacity: 0.6;
            filter: brightness(1);
          }
          50% {
            opacity: 1;
            filter: brightness(1.5) drop-shadow(0 0 10px rgba(235, 0, 0, 0.8));
          }
        }

        @keyframes packetDrift {
          from { background-position: 0 0; }
          to { background-position: -80px 0; }
        }

        @media (prefers-reduced-motion: reduce) {
          .nodes-image,
          .packet-line {
            animation: none !important;
          }
          .packet-line {
            opacity: 0.4;
          }
        }
      `}</style>

      {/* Contact Modal */}
      <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
}
