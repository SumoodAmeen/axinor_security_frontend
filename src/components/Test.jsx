import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronRight, ChevronLeft, Phone, MessageCircle, Plus, Minus } from 'lucide-react';

// Navbar Component
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full bg-black/90 backdrop-blur-sm z-50 border-b border-red-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <span className="text-2xl font-bold text-white">AXINOR</span>
          </div>
          
          <div className="hidden md:flex space-x-8">
            <a href="#home" className="text-gray-300 hover:text-red-500 transition">Home</a>
            <a href="#about" className="text-gray-300 hover:text-red-500 transition">About</a>
            <a href="#courses" className="text-gray-300 hover:text-red-500 transition">Courses</a>
            <a href="#contact" className="text-gray-300 hover:text-red-500 transition">Contact</a>
          </div>

          <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-black/95 border-t border-red-900/30">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <a href="#home" className="block px-3 py-2 text-gray-300 hover:text-red-500">Home</a>
            <a href="#about" className="block px-3 py-2 text-gray-300 hover:text-red-500">About</a>
            <a href="#courses" className="block px-3 py-2 text-gray-300 hover:text-red-500">Courses</a>
            <a href="#contact" className="block px-3 py-2 text-gray-300 hover:text-red-500">Contact</a>
          </div>
        </div>
      )}
    </nav>
  );
};

// Hero Component with blinking dots
const Hero = () => {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [dots] = useState(() => 
    Array.from({ length: 50 }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 2
    }))
  );

  return (
    <section id="home" className="relative min-h-screen bg-gradient-to-br from-black via-purple-900/20 to-black overflow-hidden pt-16">
      {/* Blinking Red Dots Background */}
      <div className="absolute inset-0">
        {dots.map((dot, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-red-500 rounded-full animate-pulse"
            style={{
              left: `${dot.x}%`,
              top: `${dot.y}%`,
              animationDelay: `${dot.delay}s`
            }}
          />
        ))}
      </div>

      {/* Floating Contact Button */}
      <div className="fixed right-8 top-1/2 -translate-y-1/2 z-40 flex items-center gap-2">
        {isContactOpen && (
          <div className="flex flex-col gap-3 animate-slideIn">
            <a href="https://wa.me/" className="bg-green-500 p-3 rounded-full hover:scale-110 transition shadow-lg">
              <MessageCircle className="text-white" size={24} />
            </a>
            <a href="tel:" className="bg-red-500 p-3 rounded-full hover:scale-110 transition shadow-lg">
              <Phone className="text-white" size={24} />
            </a>
          </div>
        )}
        <button
          onClick={() => setIsContactOpen(!isContactOpen)}
          className="bg-red-600 p-3 rounded-full hover:bg-red-700 transition shadow-lg"
        >
          <ChevronRight 
            className={`text-white transition-transform duration-300 ${isContactOpen ? 'rotate-180' : ''}`} 
            size={24} 
          />
        </button>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-screen flex items-center">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Where Cybersecurity Skills Meet{' '}
            <span className="text-red-500">Real World Defense!</span>
          </h1>
          <p className="text-gray-300 text-lg mb-8">
            Step up into cyber arena and sharpen your skills on our high-stakes playground where every simulated attack, every broken into virtual bank, every SQL injected teaches you to dominate the real-world of cyber threats!
          </p>
          <button className="group bg-red-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-red-700 transition flex items-center gap-2">
            <span>Get Started</span>
            <ChevronRight className="group-hover:rotate-45 transition-transform duration-300" size={20} />
          </button>
        </div>
      </div>
    </section>
  );
};

// Why Us Component with 3D cards
const WhyUs = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

  const cards = [
    { title: 'Hands-On Training', description: 'Real-world scenarios and practical labs', icon: '💻' },
    { title: 'Expert Instructors', description: 'Learn from industry professionals', icon: '👨‍🏫' },
    { title: 'Cutting Edge Curriculum', description: 'Latest security tools and techniques', icon: '🔒' },
    { title: 'Industry Recognized Certification', description: 'Globally accepted credentials', icon: '🎓' }
  ];

  return (
    <section id="why-us" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Building <span className="text-red-500">Your Career</span> on
        </h2>
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
          a Foundation of Security
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {cards.map((card, index) => (
            <div
              key={index}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
              className="relative cursor-pointer"
              style={{
                transform: hoveredCard === index 
                  ? 'perspective(1000px) rotateY(10deg) rotateX(10deg) scale(1.05)' 
                  : 'perspective(1000px) rotateY(0) rotateX(0) scale(1)',
                transition: 'transform 0.5s ease'
              }}
            >
              <div className="bg-gradient-to-br from-gray-900 to-black border border-red-900/30 p-8 rounded-xl h-64 flex flex-col items-center justify-center text-center shadow-2xl hover:shadow-red-500/20">
                <div className="text-5xl mb-4">{card.icon}</div>
                <h3 className="text-xl font-bold text-white mb-2">{card.title}</h3>
                <p className="text-gray-400 text-sm">{card.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Our Courses Component
const OurCourses = () => {
  const courses = [
    {
      title: 'OCSA',
      subtitle: 'Red Hat Hacking & Penetration Testing',
      price: '₹ 350',
      duration: '3 months',
      description: 'Master offensive security techniques'
    },
    {
      title: 'DCSA',
      subtitle: 'Blue Team Defense & Incident Response',
      price: '₹ 350',
      duration: '3 months',
      description: 'Learn defensive security strategies'
    }
  ];

  return (
    <section id="courses" className="py-20 bg-gradient-to-b from-black to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Training Designed for the Next
        </h2>
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
          Generation of <span className="text-red-500">Cyber Experts</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {courses.map((course, index) => (
            <div key={index} className="bg-gradient-to-br from-red-900 to-red-700 p-8 rounded-xl shadow-2xl hover:scale-105 transition-transform duration-300">
              <h3 className="text-5xl font-bold text-white mb-2">{course.title}</h3>
              <p className="text-white/90 mb-4">{course.subtitle}</p>
              <div className="bg-black/30 p-4 rounded-lg mb-4">
                <p className="text-4xl font-bold text-white">{course.price}</p>
                <p className="text-white/80">{course.duration}</p>
              </div>
              <p className="text-white/90 mb-4">{course.description}</p>
              <button className="w-full bg-white text-red-600 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
                Enroll Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Our Services Component with expandable sections
const OurServices = () => {
  const [activeService, setActiveService] = useState(0);

  const services = [
    {
      title: 'Cybersecurity Training & Certification',
      description: 'Comprehensive training programs covering ethical hacking, penetration testing, and security analysis. Get industry-recognized certifications.',
      image: '🎯'
    },
    {
      title: 'Vulnerability Assessment & Penetration Testing',
      description: 'Professional security testing services to identify and fix vulnerabilities before attackers exploit them.',
      image: '🔍'
    },
    {
      title: 'Security Operations & Threat Monitoring',
      description: '24/7 security monitoring and incident response services to protect your infrastructure.',
      image: '🛡️'
    },
    {
      title: 'Cloud Security Design and Consulting',
      description: 'Expert consultation on securing cloud infrastructure and implementing best practices.',
      image: '☁️'
    },
    {
      title: 'Network Architecture & Corporate Workshops',
      description: 'Custom workshops and network design services for enterprise security.',
      image: '🌐'
    }
  ];

  return (
    <section id="services" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Comprehensive <span className="text-red-500">Cybersecurity Solutions</span>
        </h2>
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
          for <span className="text-red-500">Individuals</span> and <span className="text-red-500">Businesses</span>
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-4">
            {services.map((service, index) => (
              <div key={index} className="border border-red-900/30 rounded-lg overflow-hidden">
                <button
                  onClick={() => setActiveService(activeService === index ? -1 : index)}
                  className="w-full flex justify-between items-center p-6 bg-gray-900 hover:bg-gray-800 transition text-left"
                >
                  <span className="text-white font-semibold">{service.title}</span>
                  {activeService === index ? <Minus className="text-red-500" /> : <Plus className="text-red-500" />}
                </button>
                {activeService === index && (
                  <div className="p-6 bg-black/50 animate-slideDown">
                    <p className="text-gray-300">{service.description}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
          
          <div className="flex items-center justify-center">
            <div className="text-9xl animate-pulse">
              {services[activeService]?.image || '🔒'}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Membership Component
const Membership = () => {
  return (
    <section id="membership" className="py-20 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
          Unlock Exclusive <span className="text-red-500">Cybersecurity</span> Benefits
        </h2>
        
        <div className="max-w-2xl mx-auto bg-gradient-to-br from-red-900 to-black border border-red-500 rounded-2xl p-8 shadow-2xl">
          <div className="bg-red-600 text-white text-center py-4 rounded-lg mb-6">
            <p className="text-sm">MEMBERSHIP PRICE</p>
            <p className="text-5xl font-bold">₹ 350</p>
          </div>
          
          <ul className="space-y-3 mb-8">
            <li className="flex items-center text-gray-300">
              <span className="text-red-500 mr-3">✓</span> Access to all courses and labs
            </li>
            <li className="flex items-center text-gray-300">
              <span className="text-red-500 mr-3">✓</span> Priority support
            </li>
            <li className="flex items-center text-gray-300">
              <span className="text-red-500 mr-3">✓</span> Exclusive community access
            </li>
            <li className="flex items-center text-gray-300">
              <span className="text-red-500 mr-3">✓</span> Career guidance
            </li>
          </ul>
          
          <button className="w-full bg-white text-red-600 py-4 rounded-lg font-bold hover:bg-gray-100 transition">
            Get Membership
          </button>
        </div>
      </div>
    </section>
  );
};

// About Us Component
const AboutUs = () => {
  return (
    <section id="about" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-8">
          Empowering the <span className="text-red-500">Next Generation</span>
        </h2>
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
          of Cyber Defenders
        </h2>
        
        <p className="text-gray-300 text-center max-w-4xl mx-auto mb-16 leading-relaxed">
          At Axinor Security, we're redefining cybersecurity training by bridging the gap between knowledge and real-world experience. Our platform simulates the challenges cyber professionals encounter daily, transforming aspiring defenders into industry-ready experts. With immersive hands-on labs, expert-led instruction, and cutting-edge curriculum, we equip you with the skills to tackle threats head-on and build a thriving career in cybersecurity.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="bg-gray-900 p-8 rounded-xl border border-red-900/30">
            <p className="text-6xl font-bold text-red-500 mb-2">7+</p>
            <p className="text-gray-300">Years of Experience</p>
          </div>
          <div className="bg-gray-900 p-8 rounded-xl border border-red-900/30">
            <p className="text-6xl font-bold text-red-500 mb-2">7+</p>
            <p className="text-gray-300">Expert Instructors</p>
          </div>
          <div className="bg-gray-900 p-8 rounded-xl border border-red-900/30">
            <p className="text-6xl font-bold text-red-500 mb-2">7+</p>
            <p className="text-gray-300">Courses Offered</p>
          </div>
        </div>
      </div>
    </section>
  );
};

// Testimonials Component
const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: 'John Doe',
      role: 'Security Analyst',
      content: 'The training at Axinor completely transformed my career. The hands-on labs are incredibly realistic.',
      image: '👨‍💼'
    },
    {
      name: 'Jane Smith',
      role: 'Penetration Tester',
      content: 'Best cybersecurity training I\'ve ever received. The instructors are world-class professionals.',
      image: '👩‍💼'
    },
    {
      name: 'Mike Johnson',
      role: 'SOC Manager',
      content: 'Axinor\'s curriculum is cutting-edge and prepares you for real-world security challenges.',
      image: '👨‍💻'
    }
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-black to-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
          <span className="text-red-500">Success</span> That Speaks for Itself
        </h2>
        
        <div className="relative">
          <div className="bg-gray-900 border border-red-900/30 rounded-xl p-8 text-center">
            <div className="text-6xl mb-4">{testimonials[currentIndex].image}</div>
            <p className="text-gray-300 text-lg mb-6 italic">"{testimonials[currentIndex].content}"</p>
            <p className="text-white font-bold text-xl">{testimonials[currentIndex].name}</p>
            <p className="text-red-500">{testimonials[currentIndex].role}</p>
          </div>
          
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prevTestimonial}
              className="bg-red-600 p-3 rounded-full hover:bg-red-700 transition"
            >
              <ChevronLeft className="text-white" size={24} />
            </button>
            <button
              onClick={nextTestimonial}
              className="bg-red-600 p-3 rounded-full hover:bg-red-700 transition"
            >
              <ChevronRight className="text-white" size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

// Contact Component
const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="py-20 bg-black">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-8">
          Get In Touch <span className="text-red-500">With Us</span>
        </h2>
        <p className="text-gray-300 mb-12">
          Ready to start your cybersecurity journey? Contact us today!
        </p>
        
        <div className="space-y-6">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full bg-gray-900 border border-red-900/30 rounded-lg px-6 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-red-500"
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full bg-gray-900 border border-red-900/30 rounded-lg px-6 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-red-500"
          />
          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            value={formData.message}
            onChange={handleChange}
            className="w-full bg-gray-900 border border-red-900/30 rounded-lg px-6 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-red-500"
          ></textarea>
          <button 
            onClick={handleSubmit}
            className="bg-red-600 text-white px-12 py-4 rounded-lg font-semibold hover:bg-red-700 transition"
          >
            Send Message
          </button>
        </div>
      </div>
    </section>
  );
};

// Footer Component
const Footer = () => {
  return (
    <footer className="bg-black border-t border-red-900/30 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">AXINOR</h3>
            <p className="text-gray-400">Empowering cyber defenders worldwide</p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#home" className="text-gray-400 hover:text-red-500">Home</a></li>
              <li><a href="#about" className="text-gray-400 hover:text-red-500">About</a></li>
              <li><a href="#courses" className="text-gray-400 hover:text-red-500">Courses</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              <li><a href="#services" className="text-gray-400 hover:text-red-500">Training</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-red-500">Consulting</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-red-500">Penetration Testing</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <p className="text-gray-400">Email: info@axinor.com</p>
            <p className="text-gray-400">Phone: +1 234 567 890</p>
          </div>
        </div>
        <div className="border-t border-red-900/30 pt-8 text-center text-gray-400">
          <p>&copy; 2025 Axinor Security. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

// Main App Component
const App = () => {
  return (
    <div className="bg-black min-h-screen">
      <style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes slideDown {
          from {
            opacity: 0;
            max-height: 0;
          }
          to {
            opacity: 1;
            max-height: 500px;
          }
        }
        
        .animate-slideIn {
          animation: slideIn 0.3s ease-out;
        }
        
        .animate-slideDown {
          animation: slideDown 0.3s ease-out;
        }
      `}</style>
      <Navbar />
      <Hero />
      <WhyUs />
      <OurCourses />
      <OurServices />
      <Membership />
      <AboutUs />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
};

export default App;