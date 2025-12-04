import React, { useState } from 'react';
import { Download, Plus } from 'lucide-react';
import WarningIcon from '../../assets/warning.svg';
import { ArrowUpRight } from 'lucide-react';

export default function CourseOverview() {
    const [expandedModule, setExpandedModule] = useState(null);
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phoneNumber: '',
        course: 'Axinor Junior Cyber Defender'
    });

    const modules = [
        {
            id: 1,
            title: 'Cyber Security Introduction & Fundamentals',
            topics: [
                'What Is Cyber Security?',
                'Understanding Hacking (Types of Hackers)',
                'What Is Malware?',
                'Common Cyber Threats',
                'CIA Triad',
                'Cyber Ethics & Legal Boundaries'
            ]
        },
        {
            id: 2,
            title: 'Computer & Operating System Fundamentals',
            topics: [
                'Computer Components',
                'Software Types',
                'Operating System Basics',
                'System Security Concepts'
            ]
        },
        {
            id: 3,
            title: 'Networking Fundamentals',
            topics: [
                'Network Basics',
                'OSI & TCP/IP Models',
                'Key Terms',
                'TCP 3-Way Handshake',
                'Network Devices',
                'Network Security'
            ]
        },
        {
            id: 4,
            title: 'Safe Lab Setup (Virtualization)',
            topics: [
                'Why Virtualization Matters',
                'Virtualization Tools',
                'VM Types for Security',
                'Networking Modes',
                'Safe Lab Rules'
            ]
        },
        {
            id: 5,
            title: 'Introduction to Linux for Security',
            topics: [
                'Why Linux',
                'Linux File System',
                'Essential Terminal Commands',
                'Processes & Services',
                'Networking in Linux',
                'Package Management',
                'Permissions & Ownership',
                'Shell Scripting Basics'
            ]
        },
        {
            id: 6,
            title: 'Web & Internet Security Basics',
            topics: [
                'How the Internet Works',
                'Web Protocols',
                'Web Technologies',
                'Web App Architecture',
                'Web Attack Concepts',
                'Browser Security',
                'Safe Browsing Practices',
            ]
        },
        {
            id: 7,
            title: 'Web & Internet Security Basics',
            topics: [
                'Network Scanning (Nmap)',
                'Packet Capture (Wireshark, Tcpdump)',
                'Vulnerability Scanners',
                'Web Testing Tools',
                'Password & Hash Tools',
                'Exploitation Frameworks',
                'Enumeration Tools',
                'OSINT Tools',
                'Log Analysis',
                'File Forensics'
            ]
        },
        {
            id: 8,
            title: 'Wireless Hacking & Pentesting',
            topics: [
                'Wireless Fundamentals',
                'Wi-Fi Security Standards',
                'Wireless Attack Concepts',
                'Aircrack-ng Suite',
                'hcxtools',
                'Wifite',
                'Bettercap',
                'MDK4 Attacks',
                'Wi-Fi Attack Labs',
                'Wireless Defense Techniques'
            ]
        },
        {
            id: 9,
            title: 'Building Security Automation Tools with AI',
            topics: [
                'Why Automate',
                'Automation Building Blocks',
                'Workflow Design',
                'Example Projects',
                'Script Safeguards'
            ]
        },
        {
            id: 10,
            title: 'Capture the Flag (CTF) Readiness',
            topics: [
                'Why CTFs Matter',
                'CTF Categories',
                'CTF Toolkit',
                'Workflow & Time Management',
                'Writing & Sharing Write-ups'
            ]
        },
    ];

    const toggleModule = (moduleId) => {
        setExpandedModule(expandedModule === moduleId ? null : moduleId);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        const nextValue = name === 'phoneNumber' ? value.replace(/[^0-9]/g, '') : value;
        setFormData(prev => ({
            ...prev,
            [name]: nextValue
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Format the message for WhatsApp
        const message = `*New Course Enrollment - AJCD*%0A%0A` +
            `*Full Name:* ${formData.fullName}%0A` +
            `*Email:* ${formData.email}%0A` +
            `*Phone Number:* ${formData.phoneNumber}%0A` +
            `*Course:* ${formData.course}`;

        // WhatsApp API URL
        const whatsappURL = `https://wa.me/917559845972?text=${message}`;

        // Open WhatsApp in a new tab
        window.open(whatsappURL, '_blank');

        // Optionally reset the form
        setFormData({
            fullName: '',
            email: '',
            phoneNumber: '',
            course: 'Axinor Junior Cyber Defender'
        });
    };


    return (
        <section id="course-overview-ajcd" className="bg-[#101010] text-white py-8 md:py-16 lg:py-24 px-4 md:px-6 lg:px-[70px] relative" >
            {/* Gradient overlay for smooth transition */}
            <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-black/40 to-[#101010] pointer-events-none" />

            <div className="w-full relative z-10">
                <div className="flex flex-col lg:flex-row justify-between gap-8 md:gap-12 w-full">
                    {/* Left Side - Course Overview & Syllabus */}
                    <div className="space-y-6 md:space-y-8 w-full lg:w-auto">
                        {/* Course Overview */}
                        <div>
                            <h2 className="text-[16px] md:text-3xl lg:text-[25px] font-bold mb-3 md:mb-6">
                                Course <span className="text-[#EB0000]">Overview</span>
                            </h2>
                            <p className="text-gray-400 text-[10px] md:text-[18px] lg:text-[18px] w-full md:w-[605px] leading-relaxed">
                                This program trains you to identify, analyze, and exploit vulnerabilities in real systems using professional tools and ethical methodologies. It blends hands-on labs, real industry case studies, and guided simulations to build practical hacking and security testing skills used by SOC teams and penetration testers.
                            </p>
                        </div>

                        {/* Syllabus */}
                        <div>
                            <div className="flex items-center justify-between mb-4 md:mb-6">
                                <h3 className="text-[16px] md:text-2xl lg:text-[25px] font-bold">Syllabus</h3>
                            </div>

                            {/* Module List */}
                            <div className="space-y-3 md:space-y-[25px]">
                                {modules.map((module) => (
                                    <div
                                        key={module.id}
                                        className="rounded-lg overflow-hidden transition-all duration-300"
                                    >
                                        {/* Module Header */}
                                        <button
                                            onClick={() => toggleModule(module.id)}
                                            className="w-full md:w-[670px] h-[50px] md:h-[80px] flex items-center justify-between p-3 md:p-4 lg:p-5 bg-[#1C1C1C] rounded-lg hover:bg-[#252525] transition-colors"
                                        >
                                            <div className="text-left">
                                                <span className="text-[10px] md:text-[14px] text-gray-500 block mb-0.5 md:mb-1">
                                                    Module {module.id}
                                                </span>
                                                <span className="text-[12px] md:text-[18px] lg:text-base font-medium text-white">
                                                    {module.title}
                                                </span>
                                            </div>
                                            <Plus
                                                size={16}
                                                className={`md:w-5 md:h-5 text-[#EB0000] transition-transform duration-300 flex-shrink-0 ${expandedModule === module.id ? 'rotate-45' : ''
                                                    }`}
                                            />
                                        </button>

                                        {/* Module Content (Expandable) */}
                                        <div
                                            className={`overflow-hidden transition-all duration-300 ${expandedModule === module.id ? 'max-h-96' : 'max-h-0'
                                                }`}
                                        >
                                            <div className="p-3 md:p-4 lg:p-5 bg-black border-t border-gray-800">
                                                <ul className="space-y-1.5 md:space-y-2">
                                                    {module.topics.map((topic, index) => (
                                                        <li
                                                            key={index}
                                                            className="text-[10px] md:text-sm text-gray-400 flex items-start gap-2"
                                                        >
                                                            <span className="text-[#EB0000] mt-0.5 md:mt-1">•</span>
                                                            <span>{topic}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Side - Enroll Now Form */}
                    <div className="lg:sticky lg:top-24 w-full md:w-[551px] lg:w-[551px] md:h-[665px] lg:mt-[60px]">
                        <div className="bg-[#1C1C1C] rounded-xl md:rounded-2xl p-4 md:p-6 lg:p-8">
                            <h3 className="text-[16px] md:text-2xl lg:text-[24px] font-bold mb-2 text-[#EB0000]">
                                Enroll Now
                            </h3>
                            <p className="text-[#F5F5F5] text-[10px] md:text-[16px] mb-4 md:mb-8">
                                Fill out the form and our team will get back to you shortly.
                            </p>

                            <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
                                {/* Full Name */}
                                <div>
                                    <label
                                        htmlFor="fullName"
                                        className="block text-[12px] md:text-[16px] text-[#F5F5F5] mb-1 md:mb-2"
                                    >
                                        Full Name
                                    </label>
                                    <input
                                        type="text"
                                        id="fullName"
                                        name="fullName"
                                        value={formData.fullName}
                                        onChange={handleInputChange}
                                        className="w-full md:w-[491px] h-[40px] md:h-[50px] bg-[#F5F5F5]/10 border border-gray-800 rounded-lg px-3 md:px-4 py-2 md:py-3 text-white text-[12px] md:text-base placeholder-gray-600 focus:outline-none focus:border-[#EB0000] transition-colors"
                                        placeholder=""
                                        required
                                    />
                                </div>

                                {/* Email */}
                                <div>
                                    <label
                                        htmlFor="email"
                                        className="block text-[12px] md:text-[16px] text-[#F5F5F5] mb-1 md:mb-2"
                                    >
                                        E-mail
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        className="w-full md:w-[491px] h-[40px] md:h-[50px] bg-[#F5F5F5]/10 border border-gray-800 rounded-lg px-3 md:px-4 py-2 md:py-3 text-white text-[12px] md:text-base placeholder-gray-600 focus:outline-none focus:border-[#EB0000] transition-colors"
                                        placeholder=""
                                        required
                                    />
                                </div>

                                {/* Phone Number */}
                                <div>
                                    <label
                                        htmlFor="phoneNumber"
                                        className="block text-[12px] md:text-[16px] text-[#F5F5F5] mb-1 md:mb-2"
                                    >
                                        Phone Number
                                    </label>
                                <input
                                    type="tel"
                                    id="phoneNumber"
                                    name="phoneNumber"
                                    value={formData.phoneNumber}
                                    onChange={handleInputChange}
                                    className="w-full md:w-[491px] h-[40px] md:h-[50px] bg-[#F5F5F5]/10 border border-gray-800 rounded-lg px-3 md:px-4 py-2 md:py-3 text-white text-[12px] md:text-base placeholder-gray-600 focus:outline-none focus:border-[#EB0000] transition-colors"
                                    placeholder=""
                                    inputMode="numeric"
                                    pattern="[0-9]*"
                                    maxLength="15"
                                    required
                                />

                                </div>

                                {/* Course */}
                                <div>
                                    <label
                                        htmlFor="course"
                                        className="block text-[12px] md:text-[16px] text-[#F5F5F5] mb-1 md:mb-2"
                                    >
                                        Course
                                    </label>
                                    <input
                                        type="text"
                                        id="course"
                                        name="course"
                                        value={formData.course}
                                        onChange={handleInputChange}
                                        className="w-full md:w-[491px] h-[40px] md:h-[50px] bg-[#F5F5F5]/10 border border-gray-800 rounded-lg px-3 md:px-4 py-2 md:py-3 text-white text-[12px] md:text-base placeholder-[#EB0000] focus:outline-none focus:border-[#EB0000] transition-colors"
                                        placeholder="Axinor Junior Cyber Defender"
                                        required
                                    />
                                </div>

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    className="group flex items-center gap-4 bg-white text-black px-1 py-2 rounded-xl font-medium hover:bg-gray-100 w-[144px] h-[40px] transition text-base"
                                >
                                    <span className="px-3">Submit</span>
                                    <span className="bg-black text-white p-1 rounded-lg w-[37px] h-[34px] flex items-center justify-center">
                                        <ArrowUpRight
                                            size={18}
                                            className="group-hover:rotate-45 transition-transform duration-300"
                                        />
                                    </span>
                                </button>
                            </form>
                        </div>
                        <div className="flex items-center gap-2 text-[10px] md:text-[16px] text-[#F5F5F5] mt-3 md:mt-6">
                            <img src={WarningIcon} alt="Warning" className="w-3 h-3 md:w-4 md:h-4" />
                            We respect your privacy. Your information is never shared.
                        </div>
                    </div>
                </div>
            </div>
        </section >
    );
}
