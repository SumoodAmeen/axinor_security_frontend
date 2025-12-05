import React from 'react';
import { useNavigate } from 'react-router-dom';
import Background from '../assets/Tunnel.webp';
import CardImg from '../assets/courses_card_img.webp';

// Contact section re-styled to match the provided mock (cards + contact form)
export default function ContactStyled() {
    const navigate = useNavigate();

    // Course data array
    const courses = [
        {
            id: 1,
            title: 'Axinor Junior Cyber Defender',
            shortCode: 'AJCD',
            level: 'Beginner',
            duration: '1 Month',
            image: CardImg,
            path: '/courses/junior'
        },
        {
            id: 2,
            title: 'Axinor Offensive Cyber Defender',
            shortCode: 'AOCD',
            level: 'Advanced',
            duration: '3 Months',
            image: CardImg,
            path: '/courses/advanced'
        }
    ];

    return (
        <section id="courses" className="relative py-16 md:py-20 bg-[#101010]">
            {/* BACKGROUND COLOR (bottom layer) */}
            <div className="absolute inset-0 bg-[#1C1C1C]" />

            {/* Background image (above the color) */}
            <div
                className="absolute inset-0 bg-center bg-no-repeat bg-cover"
                style={{ backgroundImage: `url(${Background})` }}
                aria-hidden="true"
            />

            {/* dark overlay for contrast (optional, make semitransparent) */}
            <div className="absolute inset-0 bg-black/15" />

            {/* Gradient overlay for smooth transition at top and bottom */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background: 'linear-gradient(to bottom, #101010 0%, transparent 10%, transparent 90%, #101010 100%)',
                    zIndex: 5
                }}
            />

            <div className="relative z-10 max-w-7xl mx-auto px-6">
                {/* small pill */}
                <div className="flex justify-center mb-8">
                    <div className="inline-flex items-center">
                        <div className="w-24 md:w-24 h-[2px] mr-4" style={{ background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.6))' }} />

                        <div className="text-[12px] px-1 py-1 rounded-[10px] w-[95px] h-[26px] border-[2px] border-white/40 text-white/90 flex items-center justify-center">
                            Our Courses
                        </div>


                        <div className="w-24 md:w-24 h-[2px] ml-4" style={{ background: 'linear-gradient(to left, transparent, rgba(255,255,255,0.6))' }} />
                    </div>
                </div>

                {/* Heading */}
                <h2 className="text-center text-white text-[22px] md:text-[40px] font-heading leading-tight md:leading-[50px] mb-4 md:mb-6 w-full md:w-[900px] mx-auto">
                    Training Designed for the Next Generation of
                    <span className="text-[#EB0000]"> Cyber Experts</span>
                </h2>

                <p className="text-center text-[14px] md:text-[18px] font-light text-gray-300 w-[377px] md:w-[717px] mb-8 md:mb-12 leading-[22px] md:leading-[26px] md:px-0 relative left-1/2 -translate-x-1/2 md:left-0 md:translate-x-0 md:mx-auto">
                    A complete learning journey built to transform curious learners into confident cybersecurity professionals ready to secure the digital future.
                </p>

                {/* Cards grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[420px_420px] gap-6 mb-12 justify-center justify-items-center">
                    {courses.map((course) => {
                        const words = course.title.split(' ');
                        const firstLine = words.slice(0, 2).join(' ');
                        const secondLine = words.slice(2).join(' ');

                        return (

                            <div
                                key={course.id}
                                className="bg-[#242323] backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden shadow-2xl h-[389.49px] md:h-[529px] w-[310px] md:w-[420px]"
                            >
                                <div className="p-3">
                                    {/* image */}
                                    <div
                                        className="relative rounded-[18px] overflow-hidden mb-4 md:mb-6 border border-white/15 h-[217.94px] md:h-[296px]"
                                        style={{
                                            background:
                                                'radial-gradient(circle at 25% 65%, rgba(231,34,34,0.95), transparent 60%), radial-gradient(circle at 80% 15%, rgba(122,0,0,0.9), transparent 65%), linear-gradient(135deg, #b40000 0%, #050505 100%)',
                                        }}
                                    >
                                        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-black/20 to-black/40" />
                                        <div className="absolute inset-0 flex flex-col items-center justify-center text-center gap-1.5">
                                            <span className="text-white/95 text-[38px] md:text-[58px] font-heading font-bold tracking-[0.22em] drop-shadow-[0_8px_30px_rgba(0,0,0,0.7)]">
                                                {course.shortCode}
                                            </span>
                                            <div className="text-white/78 text-[9px] md:text-[13px] font-heading tracking-[0.08em] leading-tight uppercase text-center">
                                                <div>{firstLine}</div>
                                                {secondLine && <div>{secondLine}</div>}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-start justify-between gap-0 md:gap-0">
                                        <div className="flex-1 space-y-1 md:space-y-3">
                                            <h4 className="text-white w-[190px] text-[14px] md:text-[20px] leading-[20px] md:leading-normal md:w-[254px]">
                                                {course.title}
                                            </h4>
                                            <div className="w-full md:w-[400px] h-[0.5px] bg-[#F5F5F5]/30 opacity-70 mt-1 mb-1 md:mt-2 md:mb-2"></div>
                                            <p className="text-gray-400 text-[13.27px] md:text-[18px] mt-1 md:mt-2 whitespace-nowrap">
                                                Level: {course.level}
                                            </p>
                                        </div>

                                        <div className="text-gray-400 text-[11px] md:text-[14px] text-right whitespace-nowrap w-auto -ml-[30px] md:-ml-[160px]">
                                            Duration: {course.duration}
                                        </div>
                                    </div>

                                    <div className="h-px bg-white/6 my-3 md:my-4" />

                                    <div className="flex items-center justify-between">
                                        <button
                                            onClick={() => navigate(course.path || '/courses')}
                                            className="px-3 md:px-4 py-2 w-[130px] md:w-[175px] h-[36px] md:h-[40px] rounded-xl border border-white/60 justify-center text-white text-[13px] md:text-[16px] hover:bg-white hover:text-black hover:border-black transition"
                                        >
                                            Explore Course
                                        </button>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

            </div>
        </section>
    );
}
