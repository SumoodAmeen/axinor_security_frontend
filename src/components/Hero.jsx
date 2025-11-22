import React, { useEffect, useRef } from 'react';
import HeroImage from '../assets/hero_cover.webp';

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

      {/* Dots grid (full-width) placed above black background but under the image */}
      <div
        ref={containerRef}
        className="dots-grid absolute inset-0 pointer-events-none"
        style={{
          zIndex: 5,
          display: 'grid',
          gridTemplateRows: `repeat(${rows}, 1fr)`,
          gridTemplateColumns: `repeat(${cols}, 1fr)`,
          width: '100%',
          height: '100%',
          placeItems: 'center',
          clipPath: 'inset(0 0 20% 0)'
        }}
      >
        {/* NO inline animationDelay and no delay variable */}
        {cells.map((idx) => (
          <span key={idx} className="dot" />
        ))}
      </div>

      {/* Background image (on top of dots) */}
      <div
        className="absolute inset-0 bg-bottom bg-no-repeat bg-cover py-40 md:py-[405px]"
        style={{ zIndex: 10, backgroundImage: `url(${HeroImage})` }}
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

        <h1 className="mx-auto text-white font-extrabold text-3xl md:text-[50px] line-height-[40px] md:line-height-[70px] md:text-5xl lg:text-6xl leading-tight tracking-tight font-mono">
          <span className="block">Where Cybersecurity Skills</span>
          <span className="block">
            Meet <span className="text-[#EB0000]">Real World Defense!</span>
          </span>
        </h1>

        <p className="mt-8 text-white max-w-full md:max-w-[731px] line-height-[30px] mx-auto text-lg md:text-xl leading-relaxed text-[16px] md:text-[18px] font-[400]">
          Cybercrime never sleeps and neither do we. Join a new wave of professionals trained to predict, prevent,
          and outsmart online threats through real-world projects and expert mentorship.
        </p>

        <div className="mt-12 flex flex-col md:flex-row items-center justify-center gap-6">
          <button className="flex items-center justify-center px-8 py-3 rounded-xl border border-white text-[18px] text-white text-lg font-medium hover:bg-white/5 transition w-full md:w-[179px] h-[45px]">
            Get Started
          </button>


          <button className="flex items-center justify-center px-8 py-3 rounded-xl bg-white text-black text-[18px] font-medium shadow-md hover:translate-y-[-2px] transition-transform w-full md:w-[240px] h-[45px]">
            Explore Our Courses
          </button>
        </div>
      </div>

      {/* Local styles for dots */}
      <style>{`
        .dot {
          width: 2.8px;
          height: 2.8px;
          border-radius: 9999px;
          background-color: #EB0000;
          transform: scale(0.95);
          opacity: 0.15;

          /* Define animation but keep it paused until we start it in JS */
          animation-name: pulseRed;
          animation-duration: 1.8s;
          animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
          animation-iteration-count: infinite;
          animation-delay: 0s !important;   /* Force zero delay */
          animation-fill-mode: both;
          animation-play-state: paused;     /* start paused */
          will-change: transform, opacity;
          display: block;
        }

        /* When container has .sync-start, run all animations at once */
        .sync-start .dot {
          animation-play-state: running !important;
          animation-delay: 0s !important;
        }

        @keyframes pulseRed {
          0% {
            opacity: 0.15;
            transform: scale(0.9);
          }
          45% {
            opacity: 1;
            transform: scale(1.22);
          }
          55% {
            opacity: 1;
            transform: scale(1.22);
          }
          100% {
            opacity: 0.15;
            transform: scale(0.95);
          }
        }

        @media (min-width: 1280px) {
          .dot { width: 2.8px; height: 2.8px; }
        }

        @media (prefers-reduced-motion: reduce) {
          .dot {
            animation: none !important;
            opacity: 0.6;
            transform: none;
            box-shadow: none;
          }
        }
      `}</style>
    </section>
  );
}
