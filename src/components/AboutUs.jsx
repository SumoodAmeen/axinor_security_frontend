import React, { useEffect, useRef, useState } from "react";

/**
 * AnimatedParagraph
 *
 * - Splits the provided text into tokens (words and whitespace preserved).
 * - On scroll:
 *     - If user scrolls UP while the paragraph is in view, tokens from start -> end turn white.
 *     - If user scrolls DOWN while the paragraph is in view, the white state is removed from end -> start.
 * - Keeps your requested sizing: 24px font-size, 40px line-height.
 */
function AnimatedParagraph({ text, className = "" }) {
  const containerRef = useRef(null);
  const lastScrollRef = useRef(typeof window !== "undefined" ? window.scrollY || 0 : 0);
  const rafRef = useRef(null);

  // tokens: keep words and whitespace as separate tokens so spacing remains intact
  const tokens = useRef(
    text
      .split(/(\s+)/) // keep separators as tokens
      .map((t, i) => ({ id: i, text: t }))
  );

  const [activeIndex, setActiveIndex] = useState(0); // how many tokens from start are white

  useEffect(() => {
    function clamp(v, a = 0, b = 1) {
      return Math.min(b, Math.max(a, v));
    }

    function computeProgress(rect) {
      const vh = window.innerHeight;
      // progress 0..1 as element moves through viewport (tunable)
      const raw = (vh - rect.top) / (vh + rect.height);
      return clamp(raw, 0, 1);
    }

    function onScroll() {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        const curY = window.scrollY || window.pageYOffset;
        const dir = curY < lastScrollRef.current ? "up" : "down";
        lastScrollRef.current = curY;

        const el = containerRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();

        // if paragraph not visible at all, skip
        if (rect.bottom < 0 || rect.top > window.innerHeight) {
          return;
        }

        const prog = computeProgress(rect); // 0..1
        const total = tokens.current.length;
        const k = Math.round(prog * total);

        if (dir === "up") {
          // white from start -> end
          setActiveIndex(k);
        } else {
          // scrolling down: revert from end -> start
          setActiveIndex(Math.max(0, total - k));
        }
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    // trigger once to set initial state
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <p
      ref={containerRef}
      className={`text-gray-300 max-w-6xl mx-auto mb-16 ${className}`}
      aria-label="animated paragraph"
      style={{ fontSize: 24, lineHeight: "40px" }} // exact px sizing you requested
    >
      {tokens.current.map((tok, i) => {
        const isSpace = /^\s+$/.test(tok.text);
        const isWhite = !isSpace && i < activeIndex;

        // render spaces as non-breaking to preserve spacing
        const html = tok.text.replace(/ /g, "&nbsp;");

        return (
          <span
            key={tok.id}
            className={`inline-block transition-colors duration-200 ease-linear ${
              isWhite ? "text-white" : "text-gray-300"
            }`}
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      })}
    </p>
  );
}

/**
 * AboutUs (full component)
 */
export default function AboutUs() {
  const paragraphText = `At Axinor Security, we're redefining cybersecurity training by bridging the gap between knowledge and
real-world experience. Our platform simulates the challenges cyber professionals encounter daily,
transforming aspiring defenders into industry-ready experts. With immersive hands-on labs, expert-led
instruction, and cutting-edge curriculum, we equip you with the skills to tackle threats head-on and
build a thriving career in cybersecurity.`;

  return (
    <section id="about" className="py-24 bg-[#101010] text-center">
      {/* Small pill */}
      <div className="flex justify-center mb-6">
        <div className="inline-flex items-center">
          <div className="h-px bg-white/10 w-24 mr-4" />

          <div className="text-sm px-4 py-1 rounded-full border border-white/10 text-white/80">
            About Us
          </div>

          <div className="h-px bg-white/10 w-24 ml-4" />
        </div>
      </div>

      {/* Heading */}
      <h2 className="text-white font-extrabold text-3xl md:text-5xl lg:text-6xl font-mono leading-tight mb-4">
        Empowering the <span className="text-[#EB0000]">Next Generation</span>
      </h2>
      <h2 className="text-white font-extrabold text-3xl md:text-5xl lg:text-6xl font-mono leading-tight mb-10">
        of Cyber Defenders
      </h2>

      {/* Animated Description */}
      <AnimatedParagraph text={paragraphText} className="text-[24px] leading-[40px]" />

      {/* Stats */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 w-[1080px] h-[179px]">
        <div className="bg-[#F5F5F5]/10 rounded-xl p-6 flex items-center justify-between text-center backdrop-blur-sm">
          <div className="flex-1 py-6">
            <div className="text-5xl md:text-6xl font-bold text-white">7+</div>
            <div className="text-sm text-gray-300 mt-2">Experience In Cyber Security</div>
          </div>

          {/* separator */}
          <div className="w-px bg-white/6 mx-4 h-24 hidden md:block" />

          <div className="flex-1 py-6">
            <div className="text-5xl md:text-6xl font-bold text-white">7+</div>
            <div className="text-sm text-gray-300 mt-2">Expert Instructors</div>
          </div>

          <div className="w-px bg-white/6 mx-4 h-24 hidden md:block" />

          <div className="flex-1 py-6">
            <div className="text-5xl md:text-6xl font-bold text-white">7+</div>
            <div className="text-sm text-gray-300 mt-2">Courses Offered</div>
          </div>
        </div>
      </div>
    </section>
  );
}
