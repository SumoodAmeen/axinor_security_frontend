import React, { useEffect, useRef } from 'react';
import HeroImage from '../assets/hero_cover1.svg';

export default function Hero() {
  const rows = 14;
  const cols = 24;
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
      className="relative min-h-screen flex items-center justify-center text-center pt-16 overflow-hidden"
    >
      {/* Black background behind the dots */}
      <div className="absolute inset-0" style={{ zIndex: 0, background: 'black' }} aria-hidden="true" />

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
          placeItems: 'center'
        }}
      >
        {/* NO inline animationDelay and no delay variable */}
        {cells.map((idx) => (
          <span key={idx} className="dot" />
        ))}
      </div>

      {/* Background image (on top of dots) */}
      <div
        className="absolute inset-0 bg-center bg-no-repeat bg-cover"
        style={{ zIndex: 10, backgroundImage: `url(${HeroImage})` }}
        aria-hidden="true"
      />

      {/* Content container (above everything) */}
      <div className="relative z-20 max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-center mb-6">
          <div className="h-px bg-white/30 w-28 mr-4" />
          <div className="inline-block px-4 py-1 border border-white/30 rounded-xl text-white/90 text-sm">
            Hack For Good
          </div>
          <div className="h-px bg-white/30 w-28 ml-4" />
        </div>

        <h1 className="mx-auto text-white font-extrabold text-3xl md:text-5xl lg:text-6xl leading-tight tracking-tight font-mono">
          <span className="block">Where Cybersecurity Skills</span>
          <span className="block">
            Meet <span className="text-[#EB0000]">Real World Defense!</span>
          </span>
        </h1>

        <p className="mt-8 text-gray-300 max-w-3xl mx-auto text-lg md:text-xl leading-relaxed">
          Cybercrime never sleeps and neither do we. Join a new wave of professionals trained to predict, prevent,
          and outsmart online threats through real-world projects and expert mentorship.
        </p>

        <div className="mt-12 flex items-center justify-center gap-6">
          <button className="px-8 py-3 rounded-xl border border-white text-white text-lg font-medium hover:bg-white/5 transition">
            Get Started
          </button>

          <button className="px-8 py-3 rounded-xl bg-white text-black text-lg font-medium shadow-md hover:translate-y-[-2px] transition-transform">
            Explore Our Courses
          </button>
        </div>
      </div>

      {/* Optional right arrow control */}
      <div className="absolute right-6 top-1/2 -translate-y-1/2 z-20">
        <button className="w-10 h-10 bg-white/90 rounded-md flex items-center justify-center shadow-md">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </button>
      </div>

      {/* Local styles for dots */}
      <style>{`
        .dot {
          width: 2.8px;
          height: 2.8px;
          border-radius: 9999px;
          background: rgba(235, 0, 0, 0.18);
          box-shadow: 0 0 0 0 rgba(235, 0, 0, 0.06);
          transform: scale(0.95);

          /* Define animation but keep it paused until we start it in JS */
          animation-name: pulseRed;
          animation-duration: 1.8s;
          animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
          animation-iteration-count: infinite;
          animation-delay: 0s !important;   /* Force zero delay */
          animation-fill-mode: both;
          animation-play-state: paused;     /* start paused */
          will-change: transform, opacity, box-shadow, background-color;
          display: block;
        }

        /* When container has .sync-start, run all animations at once */
        .sync-start .dot {
          animation-play-state: running !important;
          animation-delay: 0s !important;
        }

        @keyframes pulseRed {
          0% {
            opacity: 0.35;
            transform: scale(0.9);
            background: rgba(235,0,0,0.14);
            box-shadow: 0 0 0 0 rgba(235,0,0,0.05);
          }
          45% {
            opacity: 1;
            transform: scale(1.22);
            background: rgba(235,0,0,1);
            box-shadow: 0 0 20px 8px rgba(235,0,0,0.22);
          }
          55% {
            opacity: 1;
            transform: scale(1.22);
            background: rgba(235,0,0,1);
            box-shadow: 0 0 20px 8px rgba(235,0,0,0.22);
          }
          100% {
            opacity: 0.35;
            transform: scale(0.95);
            background: rgba(235,0,0,0.14);
            box-shadow: 0 0 0 0 rgba(235,0,0,0.05);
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
