import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Logo from '../assets/sec_log.png';

// Standalone Navbar component (save as src/components/Navbar.jsx)
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("home");

  const linkClasses = (name) =>
    `transition px-3.5 py-1.5 rounded-xl font-light
     ${active === name ? "bg-[#383838] text-white px-1 py-2.5 rounded-xl" : "text-white"}`;

  return (
    <nav className="fixed w-full bg-transparent z-50 py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Left Logo */}
        <div className="flex items-center gap-2">
          <img src={Logo} alt="Axinor Logo" className="w-10 h-10" />
        </div>

        {/* Center Menu */}
        <div className="hidden md:flex items-center space-x-2 bg-[#252525] backdrop-blur-md px-2 py-1 rounded-xl border border-white/10 shadow-lg">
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
        <button className="group bg-white text-black px-5 py-3 rounded-xl border border-white/20 shadow-lg transition flex items-center justify-center gap-2">
          Get Started

          <span className="bg-black p-2 rounded-md flex items-center justify-center 
        transition-transform duration-300 group-hover:rotate-45">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4 text-white"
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