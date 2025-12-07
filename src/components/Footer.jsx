
import { Facebook, Twitter, Youtube } from 'lucide-react';
import Logo from "../assets/lunare-dental-logo.png";

function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black text-[#B89343]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
        
     {/* Logo Section */}
<div className="mb-8 flex justify-center lg:justify-start">
  <img
    src={Logo}
    alt="Lunare Dental Logo"
    className="h-20 w-auto mt-4"
  />
</div>


        {/* Navigation Links */}
        <nav className="mb-6">
          <ul className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 md:gap-8 lg:gap-12 text-sm sm:text-base">
            <li><a href="#home" className="hover:text-[#d4b06a] transition">HOME</a></li>
            <li><a href="#services" className="hover:text-[#d4b06a] transition">SERVICES</a></li>
            <li><a href="#dentists" className="hover:text-[#d4b06a] transition">DENTISTS</a></li>
            <li><a href="#case-stories" className="hover:text-[#d4b06a] transition">CASE STORIES</a></li>
            <li><a href="#contact" className="hover:text-[#d4b06a] transition">CONTACT US</a></li>
          </ul>
        </nav>

        {/* Social Icons */}
        <div className="flex justify-center items-center gap-6 sm:gap-8 mb-6">
          <a href="#facebook" className="hover:text-[#d4b06a] transition-all duration-300 hover:scale-110">
            <Facebook className="w-6 h-6 sm:w-7 sm:h-7" />
          </a>
          <a href="#twitter" className="hover:text-[#d4b06a] transition-all duration-300 hover:scale-110">
            <Twitter className="w-6 h-6 sm:w-7 sm:h-7" />
          </a>
          <a href="#youtube" className="hover:text-[#d4b06a] transition-all duration-300 hover:scale-110">
            <Youtube className="w-6 h-6 sm:w-7 sm:h-7" />
          </a>
        </div>

        {/* Copyright */}
        <div className="text-center">
          <p className="text-xs sm:text-sm">
            © 2025 - Lunare Developers
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;

