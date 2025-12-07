
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link } from "react-router-dom";

import Logo from "../assets/lunare-dental-logo.png";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

   
    const navLinks = [
  { name: 'HOME', href: '/' },
  { name: 'SERVICES', href: '/services' },
  { name: 'BOOKING', href: '/booking' },
  { name: 'CASE STORIES', href: '/case-stories' },
  { name: 'CONTACT US', href: '/contact' },
];


  return (
    <nav className="bg-[#1e2b4d] text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Navbar */}
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <img
              src={Logo}
              alt="Lunare Dental Logo"
              className="h-30 w-auto pt-1 mt-8"
            />
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-white hover:text-[#d4af37] transition-all duration-200 font-medium tracking-wide relative group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#d4af37] group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}
          </div>

          {/* Desktop Buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            {/* REGISTER BUTTON */}
            <button
              onClick={() => (window.location.href = "/register")}
              className="px-6 py-2.5 rounded-md text-white font-medium tracking-wide 
             bg-gradient-to-r from-[#d4af37] to-[#6a84c5] 
             hover:scale-105 transition-all duration-300 active:scale-95"
            >
              REGISTER
            </button>

            {/* SIGN IN BUTTON */}
            <button
              onClick={() => (window.location.href = "/login")}
              className="px-6 py-2.5 rounded-md text-white font-medium tracking-wide 
             bg-gradient-to-r from-[#d4af37] to-[#6a84c5] 
             hover:scale-105 transition-all duration-300"
            >
              SIGN IN
            </button>
          </div>

          {/* Mobile Menu button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white hover:text-[#d4af37] transition-all duration-200 hover:scale-110"
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-[#1e2b4d] border-t border-[#2a3a5f] animate-slideFade">
          <div className="px-4 pt-2 pb-4 space-y-1">
            {navLinks.map((link, index) => (
              <a
                key={link.name}
                href={link.href}
                className="block px-4 py-3 text-white hover:bg-[#2a3a5f] hover:text-[#d4af37] transition-all duration-200 rounded-md font-medium tracking-wide"
                onClick={() => setIsMenuOpen(false)}
                style={{ animation: `slideFade 0.3s ease-out ${index * 0.1}s forwards` }}
              >
                {link.name}
              </a>
            ))}

            <div className="pt-4 space-y-2">
              {/* MOBILE REGISTER BUTTON */}
              <button
                onClick={() => {
                  setIsMenuOpen(false);
                  window.location.href = "/register";
                }}
                className="w-full bg-[#d4af37] text-white px-6 py-2.5 rounded-md 
                  hover:bg-[#c49d2e] transition-all duration-200 font-medium tracking-wide 
                  hover:shadow-lg hover:shadow-[#d4af37]/50 active:scale-95"
              >
                REGISTER
              </button>

              {/* MOBILE SIGN IN BUTTON */}
              <button
                onClick={() => {
                  setIsMenuOpen(false);
                  window.location.href = "/login";
                }}
                className="w-full bg-[#e8e8e8] text-[#1e2b4d] px-6 py-2.5 rounded-md hover:bg-[#d0d0d0] transition-all duration-200 font-medium tracking-wide"
              >
                SIGN IN
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

