import { motion } from "motion/react";
import { Menu, X, Facebook, Youtube } from "lucide-react";
import { useState } from "react";
import { CHURCH_NAME, LOGO_URL, SOCIAL_LINKS } from "../constants";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Início", href: "#home" },
    { name: "Cultos", href: "#schedule" },
    { name: "Organismos", href: "#organisms" },
    { name: "Localização", href: "#location" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-3">
            <img src={LOGO_URL} alt="Logo" className="h-12 w-auto" />
            <span className="font-bold text-gray-900 text-lg hidden sm:block uppercase tracking-tight">
              {CHURCH_NAME}
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-500 hover:text-red-600 font-medium transition-all text-sm uppercase tracking-widest"
              >
                {link.name}
              </a>
            ))}
            <div className="flex items-center gap-6 ml-6 border-l pl-6 border-gray-100">
              <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noreferrer" className="text-gray-300 hover:text-blue-600 transition-colors">
                <Facebook size={18} strokeWidth={1.5} />
              </a>
              <a href={SOCIAL_LINKS.youtube} target="_blank" rel="noreferrer" className="text-gray-300 hover:text-red-600 transition-colors">
                <Youtube size={18} strokeWidth={1.5} />
              </a>
            </div>
          </div>


          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-gray-900 focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white border-b border-gray-100"
        >
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 text-gray-600 hover:text-red-600 font-medium"
              >
                {link.name}
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </nav>
  );
}
