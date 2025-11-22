import React, { useState } from 'react';
import Avatar1 from '../assets/avatar1.png';
import Avatar2 from '../assets/avatar1.png';
import Avatar3 from '../assets/avatar1.png';

// Testimonials Section (save as src/components/Testimonials.jsx)
export default function Testimonials() {
  const testimonials = [
    {
      name: 'Ananya R',
      role: 'Security Analyst at Wipro',
      content:
        'The hands-on labs and real-world simulations were the best part. I went from zero experience to landing a job as a Junior Security Analyst within three months of completing the Ethical Hacking course.',
      avatar: Avatar1,
    },
    {
      name: 'Rahul K',
      role: 'Penetration Tester',
      content:
        'The instructors were phenomenal and the exercises mirrored real incidents. I learned practical techniques that I use daily at work.',
      avatar: Avatar2,
    },
    {
      name: 'Maya S',
      role: 'SOC Engineer',
      content:
        'Axinor gave me the confidence and practical skills to contribute meaningfully to my security team. The mentorship was invaluable.',
      avatar: Avatar3,
    },
  ];

  const [index, setIndex] = useState(0);

  const next = () => setIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="testimonials" className="py-24 bg-[#101010] relative overflow-hidden">

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[35%_65%] gap-12 items-start">

          {/* Left: Heading */}
          <div className="pt-6 lg:-ml-[70px]">
            <div className="mb-6">
              <div className="flex items-center justify-center px-1 w-[97px] h-[26px] py-1 border-[2px] border-white/20 rounded-[10px] text-white/80 text-[12px]">
                Testimonials
              </div>
            </div>


            <h2 className="font-mono text-3xl md:text-[38px] font-extrabold text-white leading-tight">
              <span className="block"><span className="text-[#EB0000]">Success</span> That</span>
              <span className="block">Speaks for</span>
              <span className="block">Itself.</span>
            </h2>
          </div>

          {/* Right: Testimonial content */}
          <div className="pt-6">

            <div className="relative rounded-2xl p-10">


              <div className="relative">
                {/* Navigation */}
                <div className="flex items-center gap-6 mb-12">
                  <button onClick={prev} className="w-[34px] h-[30px] rounded-md border border-white/20 flex items-center justify-center text-white/90 hover:bg-white/10 transition-colors">🡠</button>
                  <div className="text-white/80">{index + 1}/{testimonials.length}</div>
                  <button onClick={next} className="w-[34px] h-[30px] rounded-md border border-white/30 flex items-center justify-center text-white/90 hover:bg-white/10 transition-colors">🡢</button>
                </div>

                {/* Avatar */}
                <div className="relative w-fit">
                  <div className="absolute -left-16 -top-2 text-6xl text-white select-none">❝</div>
                  <img
                    src={testimonials[index].avatar}
                    alt={testimonials[index].name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-white/10 mb-6"
                  />
                </div>

                {/* Text content */}
                <div>
                  <p className="text-white text-[20px] leading-relaxed">
                    {testimonials[index].content}
                  </p>

                  <div className="mt-6 text-gray-400">
                    — <span className="text-gray-400 font-semibold">{testimonials[index].name}</span>, {testimonials[index].role}
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div >
      </div >

      <style>{`
        @media (min-width: 1024px) {
          section#testimonials h2 { letter-spacing: -0.02em; }
        }
      `}</style>
    </section >
  );
}
