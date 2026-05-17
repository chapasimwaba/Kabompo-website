import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, GraduationCap, Phone, Mail, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

import logo from '../assets/logo.png';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Academics', path: '/academics' },
    { name: 'Admissions', path: '/admissions' },
    { name: 'Boarding Life', path: '/boarding' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Staff', path: '/staff' },
    { name: 'News', path: '/news' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'glass-nav py-2' : 'bg-transparent py-4 text-white'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link id="nav-logo" to="/" className="flex items-center space-x-3">
            <div className={`flex items-center justify-center p-1 rounded-full overflow-hidden w-12 h-12 ${isScrolled ? 'bg-white' : 'bg-white/90'}`}>
              <img src={logo} alt="Kabompo School Logo" className="w-full h-full object-contain scale-110" />
            </div>
            <div className="flex flex-col">
              <span className={`font-display font-bold text-lg leading-tight uppercase tracking-wider ${isScrolled ? 'text-primary' : 'text-white'}`}>Kabompo Boarding</span>
              <span className={`text-[10px] uppercase tracking-[0.2em] font-medium opacity-80 ${isScrolled ? 'text-primary' : 'text-white'}`}>Secondary School</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-secondary ${
                  location.pathname === link.path 
                    ? 'text-secondary' 
                    : isScrolled ? 'text-text-main' : 'text-white'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link 
              id="nav-apply-btn"
              to="/admissions" 
              className="btn-secondary text-sm py-2 px-5"
            >
              Apply Now
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            id="mobile-menu-toggle"
            className="lg:hidden p-2 rounded-md hover:bg-gray-100/10"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white text-text-main border-b border-gray-100"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="block px-3 py-4 text-base font-medium border-b border-gray-50 last:border-0"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4 px-3">
                <Link
                  id="mobile-nav-apply"
                  to="/admissions"
                  className="btn-primary w-full text-center block"
                  onClick={() => setIsOpen(false)}
                >
                  Apply Now
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
