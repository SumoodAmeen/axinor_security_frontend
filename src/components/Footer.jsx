import React from "react";
import logo from '../assets/security_logo.svg';
import InstagramIcon from '../assets/instagram.svg';
import LinkedinIcon from '../assets/linkedin.svg';
import FacebookIcon from '../assets/facebook.svg';
import CallIcon from '../assets/call.svg';
import MailIcon from '../assets/mail.svg';
import LocationIcon from '../assets/location.svg';

export default function Footer() {
  return (
    <footer className="bg-[#0C0C0C] pt-16 pb-8 border-t border-white/5 -mt-10 relative z-0">
      <div className="max-w-[1400px] mx-auto px-4">

        {/* Top Section */}
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-12">

          {/* LEFT — Logo + Description */}
          <div>
            <img
              src={logo}
              alt="Axinor Logo"
              className="h-[40px] w-auto md:h-[50px] md:w-[185px] mb-6 object-contain"
            />

            <p className="text-gray-400 md:text-[16px] text-[14px] leading-relaxed max-w-[573px]">
              At Axinor Security, we combine expert led training with real world
              security solutions to build skilled cyber professionals and
              strengthen the defenses of organizations across industries.
            </p>
          </div>

          {/* RIGHT — Quick Links + Contact (2-column grid) */}
          <div className="grid grid-cols-2 gap-0 md:gap-12 justify-self-start md:justify-self-end">


            {/* Quick Links */}
            <div>
              <p className="text-white font-medium mb-4">Quick links</p>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li><a href="#home" className="hover:text-red-500 transition">Home</a></li>
                <li><a href="#courses" className="hover:text-red-500 transition">Courses</a></li>
                <li><a href="#services" className="hover:text-red-500 transition">Services</a></li>
                <li><a href="#about" className="hover:text-red-500 transition">About Us</a></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <p className="text-white font-medium mb-4">Contact</p>

              <ul className="space-y-4 text-gray-400 text-sm">
                <li className="flex items-start gap-2 md:gap-3">
                  <img src={LocationIcon} alt="Location" className="w-[15px] h-[15px] brightness-0 invert flex-shrink-0 mt-0.5" />
                  <span className="break-words">HiLITE Business Park - Tower 2, 7th floor (MPM-X205), Poovangal, Kozhikode, Pantheerankavu, Kerala 673014</span>
                </li>
                <li className="flex items-start gap-2 md:gap-3">
                  <img src={CallIcon} alt="Phone" className="w-[15px] h-[15px] brightness-0 invert mt-0.5" />
                  <span className="flex flex-col leading-tight">
                    <span>+91 9074862605</span>
                    <span>+91 7559845972</span>
                  </span>
                </li>
                <li className="flex items-center gap-2 md:gap-3">
                  <img src={MailIcon} alt="Mail" className="w-[15px] h-[15px] brightness-0 invert" />
                  sec@axinorsecurity.com
                </li>
              </ul>
            </div>

          </div>

        </div>


        {/* Divider */}
        <div className="border-t border-white/5 mt-12 pt-6 w-full" />

        {/* Bottom Row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">

          {/* Social Icons */}
          <div className="flex items-center gap-6 text-gray-400">
            <a href="https://www.instagram.com/axinorsec?igsh=dDFnMzJ2cjd6NHgz" target="_blank" className="hover:opacity-80 transition">
              <img src={InstagramIcon} alt="Instagram" className="w-6 h-6" />
            </a>
            <a href="https://www.linkedin.com/company/axinor-security/" target="_blank" className="hover:opacity-80 transition">
              <img src={LinkedinIcon} alt="LinkedIn" className="w-6 h-6" />
            </a>
          </div>



          {/* Copyright */}
          <p className="text-gray-500  flex text-sm">
            © {new Date().getFullYear()} Axinor Technologies. All rights reserved.
          </p>

          {/* Terms / Privacy */}
          <div className="text-gray-500 text-sm gap-4  text-center">
            <a href="#" className="hover:text-white transition">Terms & Conditions</a>
            <span>/</span>
            <a href="#" className="hover:text-white transition">Privacy Policy</a>
          </div>

        </div>
      </div>
    </footer>
  );
}
