import { Menu, X } from "lucide-react";
import { useState } from "react";

function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* LOGO */}
        <div className="flex items-center gap-2 cursor-pointer">
          <img
            src="/bovyellow.png"
            alt="Brainovision Logo"
            className="h-10 w-auto object-contain"
          />
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#about" className="text-gray-700 hover:text-[#014421] transition-colors">About</a>
          <a href="#program" className="text-gray-700 hover:text-[#014421] transition-colors">Program</a>
          <a href="#roadmap" className="text-gray-700 hover:text-[#014421] transition-colors">Roadmap</a>
          <a href="#placements" className="text-gray-700 hover:text-[#014421] transition-colors">Placements</a>
          <a href="#fees" className="text-gray-700 hover:text-[#014421] transition-colors">Fees</a>

          {/* CTA Button */}
          <button className="bg-[#014421] text-white px-6 py-2 rounded-lg hover:bg-[#01371C] transition-all hover:shadow-lg hover:shadow-green-500/40">
            Enroll Now
          </button>
        </div>

        {/* Mobile Menu Icon */}
        <button
          className="md:hidden text-gray-700"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 px-6 py-4">
          <div className="flex flex-col gap-4">
            <a href="#about" className="text-gray-700 hover:text-[#014421]">About</a>
            <a href="#program" className="text-gray-700 hover:text-[#014421]">Program</a>
            <a href="#roadmap" className="text-gray-700 hover:text-[#014421]">Roadmap</a>
            <a href="#placements" className="text-gray-700 hover:text-[#014421]">Placements</a>
            <a href="#fees" className="text-gray-700 hover:text-[#014421]">Fees</a>

            {/* CTA Button */}
            <button className="bg-[#014421] text-white px-6 py-2 rounded-lg hover:bg-[#01371C] transition-colors w-full">
              Enroll Now
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;
