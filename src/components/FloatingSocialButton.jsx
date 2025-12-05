import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import WhatIcon from '../assets/what.svg';
import PhoneIcon from '../assets/phone.svg';

export default function FloatingSocialButton() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="fixed right-0 top-1/2 -translate-y-1/2 z-50 flex flex-col-reverse items-end gap-2">

            {/* Social Buttons */}
            <div
                className={`flex flex-col transition-all duration-300 ease-in-out ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
                    }`}
            >
                <a
                    href="https://wa.me/+917559845972"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 flex items-center justify-center bg-white shadow-lg border-b border-gray-100"
                >
                    <img src={WhatIcon} alt="WhatsApp" className="w-10 h-10" />
                </a>

                <a
                    href="tel:+917559845972"
                    className="w-10 h-10 flex items-center justify-center bg-white shadow-lg"
                >
                    <img src={PhoneIcon} alt="Phone" className="w-10 h-10" />
                </a>
            </div>

            {/* Toggle Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="bg-white w-10 h-8 flex items-center justify-center shadow-lg"
            >
                <ArrowRight
                    size={20}
                    strokeWidth={1.5}
                    className={`text-black transition-transform duration-300 ${isOpen ? 'rotate-180' : 'rotate-0'
                        }`}
                />
            </button>
        </div>
    );
}
