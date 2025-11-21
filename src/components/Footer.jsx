import React from "react";
import { MapPin, Phone, Mail, Instagram, Linkedin, Facebook } from "lucide-react";
import logo from '../assets/security_logo.svg'

export default function Footer() {
  return (
    <footer className="bg-[#0C0C0C] pt-16 pb-8 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">

        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

          {/* Left — Logo + Description */}
          <div>
            {/* Logo (dummy) — replace src with your real logo */}
            <img
              src={logo}
              alt="Axinor Logo"
              className="h-[40px] w-auto md:h-[50px] md:w-[185px] mb-6 object-contain opacity-90"
            />

            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              At Axinor Security, we combine expert-led training with real-world
              security solutions to build skilled cyber professionals and
              strengthen the defenses of organizations across industries.
            </p>
          </div>

          {/* Middle — Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick links</h3>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li><a href="#home" className="hover:text-red-500 transition">Home</a></li>
              <li><a href="#courses" className="hover:text-red-500 transition">Courses</a></li>
              <li><a href="#services" className="hover:text-red-500 transition">Services</a></li>
              <li><a href="#about" className="hover:text-red-500 transition">About Us</a></li>
            </ul>
          </div>

          {/* Right — Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>

            <ul className="space-y-4 text-gray-400 text-sm">
              <li className="flex items-center gap-3">
                <MapPin size={18} className="text-red-500" />
                Kozhikode, Kerala
              </li>

              <li className="flex items-center gap-3">
                <Phone size={18} className="text-red-500" />
                +91 987543322
              </li>

              <li className="flex items-center gap-3">
                <Mail size={18} className="text-red-500" />
                Axinor@gmail
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/5 mt-12 pt-6" />

        {/* Bottom Row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">

          {/* Social Icons */}
          <div className="flex items-center gap-6 text-gray-400">
            <Instagram size={20} className="hover:text-white transition cursor-pointer" />
            <Linkedin size={20} className="hover:text-white transition cursor-pointer" />
            <Facebook size={20} className="hover:text-white transition cursor-pointer" />
          </div>

          {/* Copyright */}
          <p className="text-gray-500 text-sm text-center">
            © {new Date().getFullYear()} Axinor Technologies. All rights reserved.
          </p>

          {/* Terms / Privacy */}
          <div className="text-gray-500 text-sm flex gap-4">
            <a href="#" className="hover:text-white transition">Terms & Condition</a>
            <span>/</span>
            <a href="#" className="hover:text-white transition">Privacy Policy</a>
          </div>

        </div>
      </div>
    </footer>
  );
}
