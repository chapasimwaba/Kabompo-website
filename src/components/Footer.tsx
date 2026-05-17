import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin, ExternalLink } from 'lucide-react';

import logo from '../assets/logo.png';

const Footer = () => {
  return (
    <footer id="app-footer" className="bg-[#051C3D] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* School Info */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-3">
              <div className="p-1 bg-white rounded-full overflow-hidden w-16 h-16">
                <img src={logo} alt="Kabompo School Logo" className="w-full h-full object-contain scale-110" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-xl uppercase tracking-wider">Kabompo</span>
                <span className="text-xs uppercase tracking-[0.2em] opacity-80">Secondary School</span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Shaping Zambia’s future leaders through excellence, discipline, and innovation. A legacy of academic achievement in the heart of Northwestern Province.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-secondary hover:text-primary transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-secondary hover:text-primary transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-secondary hover:text-primary transition-colors">
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-lg mb-6 border-l-4 border-secondary pl-3">Quick Links</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link to="/about" className="hover:text-secondary transition-colors">About Our School</Link></li>
              <li><Link to="/academics" className="hover:text-secondary transition-colors">Academic Programs</Link></li>
              <li><Link to="/admissions" className="hover:text-secondary transition-colors">Admissions Process</Link></li>
              <li><Link to="/boarding" className="hover:text-secondary transition-colors">Boarding Life</Link></li>
              <li><Link to="/gallery" className="hover:text-secondary transition-colors">Photo Gallery</Link></li>
              <li><Link to="/news" className="hover:text-secondary transition-colors">Latest News</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-display font-bold text-lg mb-6 border-l-4 border-secondary pl-3">Resources</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><a href="#" className="flex items-center hover:text-secondary transition-colors">School Calendar <ExternalLink size={14} className="ml-1 opacity-50" /></a></li>
              <li><a href="#" className="flex items-center hover:text-secondary transition-colors">Student Portal <ExternalLink size={14} className="ml-1 opacity-50" /></a></li>
              <li><a href="#" className="flex items-center hover:text-secondary transition-colors">e-Learning Platform <ExternalLink size={14} className="ml-1 opacity-50" /></a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Download Prospectus</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Staff Email</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display font-bold text-lg mb-6 border-l-4 border-secondary pl-3">Contact Us</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start">
                <MapPin size={18} className="text-secondary mr-3 mt-0.5 shrink-0" />
                <span>Kabompo-Zambezi Road,<br />Kabompo, Northwestern Province, Zambia</span>
              </li>
              <li className="flex items-center">
                <Phone size={18} className="text-secondary mr-3 shrink-0" />
                <span>+260 977 123456</span>
              </li>
              <li className="flex items-center">
                <Mail size={18} className="text-secondary mr-3 shrink-0" />
                <span>info@kabomposecondary.edu.zm</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Kabompo Boarding Secondary School. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
