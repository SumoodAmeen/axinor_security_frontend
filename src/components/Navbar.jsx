import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Logo from '../assets/security_logo.svg';

// Standalone Navbar component (save as src/components/Navbar.jsx)
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("home");

  const linkClasses = (name) =>
    `transition px-2 py-1 rounded-xl font-light
   ${active === name ? "bg-[#383838] text-white" : "text-white/80"}`;

  return (
    <nav className="fixed top-0 w-full bg-transparent z-[100] pt-6 pb-4">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-[70px] flex items-center justify-between">
        {/* Left Logo */}
        <div className="flex items-center gap-2">
          <img src={Logo} alt="Axinor Logo" className="h-10 w-auto md:h-12" />
        </div>

        {/* Center Menu */}
        <div className="hidden md:flex items-center text-[16px] space-x-2 bg-[#252525] backdrop-blur-md px-2 py-1 rounded-xl border border-white/10 shadow-lg w-[448px] h-[48px]">
          <a
            href="#home"
            onClick={() => setActive("home")}
            className={linkClasses("home")}
          >
            Home
          </a>

          <a
            href="#courses"
            onClick={() => setActive("courses")}
            className={linkClasses("courses")}
          >
            Courses
          </a>

          <a
            href="#services"
            onClick={() => setActive("services")}
            className={linkClasses("services")}
          >
            Services
          </a>

          <a
            href="#about"
            onClick={() => setActive("about")}
            className={linkClasses("about")}
          >
            About Us
          </a>

          <a
            href="#contact"
            onClick={() => setActive("contact")}
            className={linkClasses("contact")}
          >
            Contact
          </a>
        </div>

        {/* Right Button */}
        <button className="hidden md:flex group bg-white text-black text-[16px] font-medium px-1 py-1 rounded-xl shadow-lg 
        transition items-center justify-between gap-3 w-auto min-w-[160px] h-[44px]">

          <span className="flex-1 text-left pl-4">
            Get Started
          </span>

          <span className="bg-black rounded-lg flex items-center justify-center 
        transition-transform duration-300 w-[36px] h-[36px]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4 text-white transition-transform duration-300 group-hover:rotate-45"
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

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-black !bg-black hover:shadow-[0_0_10px_white] backdrop-blur-md border-t border-white/10 py-4 space-y-2 text-center">
          <a href="#home" className="block text-gray-300 hover:text-white">Home</a>
          <a href="#courses" className="block text-gray-300 hover:text-white">Courses</a>
          <a href="#services" className="block text-gray-300 hover:text-white">Services</a>
          <a href="#about" className="block text-gray-300 hover:text-white">About Us</a>
          <a href="#contact" className="block text-gray-300 hover:text-white">Contact</a>
          <button className="bg-white text-black w-40 mx-auto py-3 rounded-xl border border-white/20 shadow-lg hover:-rotate-12 transition-transform duration-300 mt-3">
            Get Started
          </button>
        </div>
      )}
    </nav>
  );
}