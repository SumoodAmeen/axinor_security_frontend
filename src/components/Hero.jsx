import React, { useEffect, useRef } from 'react';
import HeroImage from '../assets/hero_cover.webp';
import NodesImage from '../assets/nodes.svg';
import InstagramIcon from '../assets/instagram.svg';
import LinkedinIcon from '../assets/linkedin.svg';
import FacebookIcon from '../assets/facebook.svg';

export default function Hero() {
  const rows = 20;
  const cols = 30;
  const total = rows * cols;
  const cells = Array.from({ length: total }, (_, i) => i);
  const containerRef = useRef(null);

  useEffect(() => {
    // Wait one RAF then add the 'sync-start' class in the next RAF to ensure
    // all DOM is painted then we trigger the animation start in a single frame.
    requestAnimationFrame(() => {
      // extra RAF reduces chance of stagger due to style recalculation
      requestAnimationFrame(() => {
        containerRef.current?.classList.add('sync-start');
      });
    });

    // Optional: cleanup if component unmounts
    return () => {
      containerRef.current?.classList.remove('sync-start');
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

      {/* Background image (on top of dots) */}
      <div
        className="absolute inset-0 bg-bottom bg-no-repeat bg-cover py-40 md:py-[405px]"
        style={{
          zIndex: 10,
          backgroundImage: `url(${HeroImage})`,
          maskImage: 'linear-gradient(to bottom, black 85%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 85%, transparent 100%)'
        }}
        aria-hidden="true"
      />

      {/* Gradient overlay for smooth transition to next section */}
      <div
        className="absolute bottom-0 left-0 w-full h-64 pointer-events-none"
        style={{
          zIndex: 15,
          background: 'linear-gradient(to bottom, transparent, #101010)'
        }}
        aria-hidden="true"
      />

      {/* Content container (above everything) */}
      <div className="relative z-20 max-w-6xl mx-auto px-6 py-32 md:pt-[300px] md:pb-[150px]">
        <div className="flex items-center justify-center mb-6">
          <div className="w-48 h-[2px] mr-4" style={{ background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.6))' }} />
          <div className="inline-flex items-center justify-center px-1 border-[2px] border-white/30 text-[12px] rounded-[10px] text-white/90 w-[111px] h-[26px]">
            Hack For Good
          </div>

          <div className="w-48 h-[2px] ml-4" style={{ background: 'linear-gradient(to left, transparent, rgba(255,255,255,0.6))' }} />
        </div>

        <h1 className="mx-auto text-white text-[58px] leading-[40px] md:leading-[70px] font-heading">
          <span className="block">Where Cybersecurity Skills</span>
          <span className="block">
            Meet <span className="text-[#EB0000]">Real World Defense!</span>
          </span>
        </h1>

        <p className="mt-8 text-[#F5F5F5] max-w-full md:max-w-[711px] line-height-[30px] mx-auto text-lg md:text-xl leading-relaxed text-[16px] md:text-[18px] font-light">
          Cybercrime never sleeps and neither do we. Join a new wave of professionals trained to predict, prevent,
          and outsmart online threats through real-world projects and expert mentorship.
        </p>

        <div className="mt-12 flex flex-col md:flex-row items-center justify-center gap-6">
          <button className="flex items-center justify-center px-8 py-3 rounded-xl border border-white text-[18px] text-white text-lg font-medium hover:bg-white/5 transition w-full md:w-[179px] h-[45px]">
            Get Started
          </button>


          <button className="flex items-center justify-center px-1 py-3 rounded-xl bg-white text-black text-[18px] font-medium shadow-md hover:translate-y-[-2px] transition-transform w-full md:w-[240px] h-[45px]">
            Explore Our Courses
          </button>
        </div>

        {/* Social Icons */}
        <div className="mt-10 flex items-center justify-center gap-6">
          <a href="#" className="hover:opacity-80 transition hover:scale-110 duration-300">
            <img src={InstagramIcon} alt="Instagram" className="w-6 h-6 opacity-70 hover:opacity-100" />
          </a>
          <a href="#" className="hover:opacity-80 transition hover:scale-110 duration-300">
            <img src={LinkedinIcon} alt="LinkedIn" className="w-6 h-6 opacity-70 hover:opacity-100" />
          </a>
          <a href="#" className="hover:opacity-80 transition hover:scale-110 duration-300">
            <img src={FacebookIcon} alt="Facebook" className="w-6 h-6 opacity-70 hover:opacity-100" />
          </a>
        </div>
      </div>

      {/* Local styles for nodes */}
      <style>{`
        .nodes-image {
          animation: blinkNodes 2.5s ease-in-out infinite;
        }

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

        @media (prefers-reduced-motion: reduce) {
          .nodes-image {
            animation: none !important;
            opacity: 0.8;
          }
        }
      `}</style>
    </section>
  );
}
