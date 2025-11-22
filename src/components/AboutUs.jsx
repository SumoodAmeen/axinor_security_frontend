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
                        className={`inline-block transition-colors duration-200 ease-linear ${isWhite ? "text-white" : "text-gray-300"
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
        <section id="about" className="relative py-24 bg-[#101010] text-center">

            {/* Red Background Glow */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full md:w-[1200px] h-[700px] opacity-40 blur-[90px]"
                    style={{
                        background: "radial-gradient(circle, rgba(255,0,0,0.45), transparent 70%)",
                    }}
                />

                {/* Optional subtle grid lines (exact look from your screenshot) */}
                <div
                    className="absolute inset-0 opacity-[0.15]"
                    style={{
                        backgroundImage:
                            "linear-gradient(rgba(255,0,0,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,0,0,0.15) 1px, transparent 1px)",
                        backgroundSize: "60px 60px",
                    }}
                />
            </div>

            {/* Small pill with gradient lines */}
            <div className="flex justify-center mb-6">
                <div className="inline-flex items-center">
                    <div className="w-48 h-[2px] mr-4" style={{ background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.6))' }} />

                    <div className="text-[12px] w-[77px] h-[26px] px-1 py-1 rounded-[10px] border-[2px] border-white/20 text-white/80 flex items-center justify-center">
                        About Us
                    </div>

                    <div className="w-48 h-[2px] ml-4" style={{ background: 'linear-gradient(to left, transparent, rgba(255,255,255,0.6))' }} />
                </div>
            </div>

            {/* Heading */}
            <h2 className="text-white font-extrabold text-4xl md:text-[38px] font-mono leading-tight mb-4">
                Empowering the <span className="text-[#EB0000]">Next Generation</span>
            </h2>
            <h2 className="text-white font-extrabold text-4xl md:text-[38px] font-mono leading-tight mb-10">
                of Cyber Defenders
            </h2>

            {/* Animated Description */}
            <AnimatedParagraph text={paragraphText} className="text-[18px] md:text-[24px] w-full md:w-[900px] leading-[30px] md:leading-[40px] px-4" />

            {/* Stats */}
            <div className="relative z-10 max-w-5xl mx-auto px-6 w-full md:w-[1080px] h-auto md:h-[179px]">
                <div className="bg-[#F5F5F5]/10 rounded-xl p-6 flex flex-col md:flex-row items-center justify-between text-center backdrop-blur-sm gap-8 md:gap-0">
                    <div className="flex-1">
                        <div className="text-[65px] font-bold text-white">7+</div>
                        <div className="text-[16px] text-gray-300 mt-2">Experience In Cyber Security</div>
                    </div>

                    {/* separator */}
                    <div className="w-full h-px md:w-px md:h-28 bg-white mx-4 hidden md:block" />

                    <div className="flex-1">
                        <div className="text-[65px] font-bold text-white">7+</div>
                        <div className="text-[16px] text-gray-300 mt-2">Expert Instructors</div>
                    </div>

                    <div className="w-full h-px md:w-px md:h-28 bg-white mx-4 hidden md:block" />

                    <div className="flex-1">
                        <div className="text-[65px] font-bold text-white">7+</div>
                        <div className="text-[16px] text-gray-300 mt-2">Courses Offered</div>
                    </div>
                </div>
            </div>
        </section>
    );
}