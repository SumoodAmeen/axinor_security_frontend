import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Logo from '../assets/security_logo.svg';

// Standalone Navbar component (save as src/components/Navbar.jsx)
export default function Navbar() {
    const location = useLocation();
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false);
    const [active, setActive] = useState("home");
    const [scrolled, setScrolled] = useState(false);

    // Helper function to navigate to home page section
    const handleSectionClick = (sectionId, sectionName) => {
        setActive(sectionName);

        const scrollToTarget = () => {
            const targetId = sectionId === 'home' ? 'home' : sectionId;
            const element = document.getElementById(targetId);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            } else if (sectionId === 'home') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        };

        if (location.pathname !== '/') {
            navigate(sectionId === 'home' ? '/#home' : `/#${sectionId}`, { replace: false });
            setTimeout(scrollToTarget, 200);
        } else {
            scrollToTarget();
        }
    };

    // Handle scroll for glass effect on mobile
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 10) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Update active state based on current route
    useEffect(() => {
        const path = location.pathname;
        if (path === '/') {
            // On home page, check for hash
            if (location.hash === '#home') {
                setActive('home');
                setTimeout(() => {
                    const element = document.getElementById('home');
                    if (element) element.scrollIntoView({ behavior: 'smooth' });
                    else window.scrollTo({ top: 0, behavior: 'smooth' });
                }, 100);
            } else if (location.hash === '#courses') {
                setActive('courses');
                setTimeout(() => {
                    const element = document.getElementById('courses');
                    if (element) element.scrollIntoView({ behavior: 'smooth' });
                }, 100);
            } else if (location.hash === '#services') {
                setActive('services');
                setTimeout(() => {
                    const element = document.getElementById('services');
                    if (element) element.scrollIntoView({ behavior: 'smooth' });
                }, 100);
            } else if (location.hash === '#about') {
                setActive('about');
                setTimeout(() => {
                    const element = document.getElementById('about');
                    if (element) element.scrollIntoView({ behavior: 'smooth' });
                }, 100);
            } else {
                setActive('home');
            }
        } else if (path.startsWith('/courses')) {
            setActive('courses');
        } else if (path === '/contact') {
            setActive('contact');
        }
    }, [location]);

    const linkClasses = (name) =>
        `transition px-[8px] py-[3px] rounded-[10px] font-light
   ${active === name ? "bg-[#383838] text-white" : "text-white/80"}`;

    return (
        <nav className={`fixed top-0 w-full z-[100] transition-all duration-0 md:bg-transparent ${isOpen
            ? "bg-[#101010] pt-6 pb-4"
            : scrolled
                ? "bg-[#101010]/70 backdrop-blur-md pt-3 pb-3 shadow-lg"
                : "bg-transparent pt-6 pb-4"
            }`}>
            <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-[70px] flex items-center justify-between">
                {/* Left Logo */}
                <div className="flex items-center gap-2">
                    <a href='/'><img src={Logo} alt="Security Logo" className="h-10 w-auto md:h-12" style={{ imageRendering: '-webkit-optimize-contrast', transform: 'translateZ(0)' }} /></a>
                </div>

                {/* Center Menu */}
                <div className="hidden md:flex items-center text-[16px] space-x-2 bg-[#252525] backdrop-blur-md px-2 py-1 rounded-xl border border-white/10 shadow-lg w-[448px] h-[48px]">
                    <Link
                        to="/"
                        onClick={(event) => {
                            event.preventDefault();
                            handleSectionClick("home", "home");
                        }}
                        className={linkClasses("home")}
                    >
                        Home
                    </Link>

                    <button
                        onClick={() => handleSectionClick("courses", "courses")}
                        className={linkClasses("courses")}
                    >
                        Courses
                    </button>

                    <button
                        onClick={() => handleSectionClick("services", "services")}
                        className={linkClasses("services")}
                    >
                        Services
                    </button>

                    <button
                        onClick={() => handleSectionClick("about", "about")}
                        className={linkClasses("about")}
                    >
                        About Us
                    </button>

                    <Link
                        to="/contact"
                        state={{ scrollToForm: true }}
                        onClick={() => setActive("contact")}
                        className={linkClasses("contact")}
                    >
                        Contact
                    </Link>
                </div>



                {/* Right Button */}
                <button
                    onClick={() => navigate('/contact', { state: { scrollToForm: true } })}

                    aria-label="Get Started"
                    className="hidden md:flex group bg-white text-black text-[16px] font-medium px-1 py-1 rounded-xl shadow-lg 
        transition items-center justify-between gap-3 w-auto min-w-[160px] h-[44px]">

                    <span className="flex-1 text-left pl-4">
                        Get Started
                    </span>

                    <span className="bg-black rounded-lg flex items-center justify-center 
        transition-transform duration-300 w-[36px] h-[36px]">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="w-5 h-5 text-white transition-transform duration-300 group-hover:rotate-45"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M7 17L17 7M7 7h10v10"
                            />
                        </svg>
                    </span>

                </button>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-white"
                    onClick={() => setIsOpen((v) => !v)}
                    aria-label={isOpen ? 'Close menu' : 'Open menu'}
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Full-Screen Menu */}
            {isOpen && (
                <div className="md:hidden fixed inset-0 bg-[#0A0A0A] z-[200] flex flex-col">
                    {/* Top Section - Logo and Close Button */}
                    <div className="flex items-center justify-between px-6 pt-6 pb-8">
                        <img src={Logo} alt="Axinor Logo" className="h-8 w-auto" style={{ imageRendering: '-webkit-optimize-contrast', transform: 'translateZ(0)' }} />
                        <button
                            onClick={() => setIsOpen(false)}
                            className="text-white"
                            aria-label="Close menu"
                        >
                            <X size={24} />
                        </button>
                    </div>

                    {/* Menu Items */}
                    <div className="flex-1 flex flex-col px-6">
                        <Link
                            to="/"
                            onClick={(event) => {
                                event.preventDefault();
                                handleSectionClick("home", "home");
                                setIsOpen(false);
                            }}
                            className="text-white text-[16px] font-light py-4 border-b border-white/10 hover:text-white/80 transition"
                        >
                            Home
                        </Link>
                        <button
                            onClick={() => {
                                handleSectionClick("courses", "courses");
                                setIsOpen(false);
                            }}
                            className="text-white text-[16px] font-light py-4 border-b border-white/10 hover:text-white/80 transition w-full text-left"
                        >
                            Courses
                        </button>
                        <button
                            onClick={() => {
                                handleSectionClick("services", "services");
                                setIsOpen(false);
                            }}
                            className="text-white text-[16px] font-light py-4 border-b border-white/10 hover:text-white/80 transition w-full text-left"
                        >
                            Services
                        </button>
                        <button
                            onClick={() => {
                                handleSectionClick("about", "about");
                                setIsOpen(false);
                            }}
                            className="text-white text-[16px] font-light py-4 border-b border-white/10 hover:text-white/80 transition w-full text-left"
                        >
                            About Us
                        </button>
                        <Link
                            to="/contact"
                            state={{ scrollToForm: true }}
                            onClick={() => {
                                setActive("contact");
                                setIsOpen(false);
                            }}
                            className="text-white text-[16px] font-light py-4 border-b border-white/10 hover:text-white/80 transition"
                        >
                            Contact
                        </Link>


                        {/* Copyright Text */}
                        <div className="mt-8 text-gray-500 text-[12px] font-light">
                            © 2025 Axinor Technologies. All rights reserved.
                        </div>
                    </div>

                    {/* Red Gradient at Bottom */}
                    <div className="h-48 bg-gradient-to-t from-red-900/60 via-red-900/20 to-transparent pointer-events-none" />
                </div>
            )}
        </nav>
    );
}