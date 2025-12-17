import { Mail, Contact, Calendar, Linkedin, Instagram, Twitter } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export const Footer = () => {
  const navigate = useNavigate();

  const handleNavigation = (path) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const quickLinks = [
    { name: "About Us", path: "/aboutus" },
    { name: "Services", path: "/services" },
    { name: "Courses & Events", path: "/courses" },
    { name: "Projects", path: "/projects" },
    { name: "Contact", path: "/contactus" },
  ];

  const resources = [
    "Career Guidance",
    "Interview Prep",
    "Mega Drive Info",
    "Roadmap",
    "FAQs",
  ];

  const policies = [
    { name: "Privacy Policy", href: "/privacy-policy" },
    { name: "Terms of Service", href: "/terms" },
    { name: "Refund Policy", href: "/refund-policy" },
  ];

  return (
    <>
      {/* Logo Section */}
      <div className="bg-white py-12 px-4 text-center rounded-b-xl transition-all duration-300">
        <img
          src="/bov.png"
          alt="Brainovision Logo"
          className="w-40 mx-auto hover:scale-105 transition-transform"
        />
      </div>

      {/* Wave Transition */}
      <div className="-mt-1">
        <svg
          viewBox="0 0 1440 100"
          className="w-full h-[100px]"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="footerGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#014421" />
              <stop offset="50%" stopColor="#0A0A0A" />
              <stop offset="100%" stopColor="black" />
            </linearGradient>
          </defs>

          <path
            fill="url(#footerGradient)"
            d="M0,0 C480,100 960,0 1440,100 L1440,100 L0,100 Z"
          />
        </svg>
      </div>

      {/* Footer Main */}
      <footer className="bg-black text-white transition-all duration-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

            {/* Brand Info */}
            <div>
              <h4
                className="text-2xl font-bold mb-4"
                style={{ fontFamily: "Merriweather, serif" }}
              >
                Brainovision
              </h4>
              <p className="text-white/70 text-sm leading-relaxed">
                Empowering future leaders with world-class training, software innovation,  
                and job-ready skills.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <button
                      onClick={() => handleNavigation(link.path)}
                      className="text-white/70 hover:text-[#014421] transition-all duration-200"
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Resources</h4>
              <ul className="space-y-2">
                {resources.map((item) => (
                  <li key={item}>
                    <span className="text-white/70 hover:text-[#014421] transition-colors">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-[#014421]" />
                  <span className="text-white/80">support@brainovision.in</span>
                </div>

                <div className="flex items-center space-x-3">
                  <Contact className="w-5 h-5 text-[#014421]" />
                  <span className="text-white/80">+91 72077 75039</span>
                </div>

                <div className="flex items-center space-x-3">
                  <Calendar className="w-5 h-5 text-[#014421]" />
                  <span className="text-white/80">Mon–Sat: 9:00 AM – 6:00 PM</span>
                </div>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-white/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">

            {/* Copyright */}
            <p className="text-white/60 text-sm">
              © {new Date().getFullYear()} Brainovision. All rights reserved.
            </p>

            {/* Policies */}
            <div className="flex flex-wrap gap-x-6 gap-y-2 justify-center">
              {policies.map((policy) => (
                <a
                  key={policy.name}
                  href={policy.href}
                  className="text-white/60 hover:text-[#014421] text-sm transition-colors"
                >
                  {policy.name}
                </a>
              ))}
            </div>

            {/* Social Icons */}
            <div className="flex space-x-6">
              <a
                href="https://www.linkedin.com/company/brainovision"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:scale-110 transition-transform"
              >
                <Linkedin className="w-6 h-6" />
              </a>

              <a
                href="https://www.instagram.com/brainovision"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:scale-110 transition-transform"
              >
                <Instagram className="w-6 h-6" />
              </a>

              <a
                href="https://twitter.com/brainovision"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:scale-110 transition-transform"
              >
                <Twitter className="w-6 h-6" />
              </a>

              <a
                href="https://wa.me/917207775039"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:scale-110 transition-transform"
              >
                <FaWhatsapp className="w-6 h-6" />
              </a>
            </div>

          </div>
        </div>
      </footer>
    </>
  );
};
