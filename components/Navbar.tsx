
import React, { useState } from 'react';
import { Menu, X, BookOpen, Users } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const links = [
    { name: 'مطالب آموزشی', href: '#edu' },
    { name: 'چک‌لیست هوشمند', href: '#framework' },
    { name: 'پروژه‌ها', href: '#projects' },
    { name: 'کارگاه‌ها', href: '#workshops' },
    { name: 'درباره ما', href: '#about' },
  ];

  return (
    <nav className="bg-white/90 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-emerald-100 transition-all duration-300">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo Area: Book connected to people */}
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="relative w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center text-white shadow-lg transition-all duration-500 group-hover:bg-emerald-600">
            <BookOpen className="w-6 h-6 absolute -translate-y-1 transition-transform group-hover:scale-110" />
            <div className="absolute bottom-1 w-5 h-0.5 bg-emerald-500/50 rounded-full"></div>
            <Users className="w-4 h-4 absolute translate-y-2 text-emerald-400" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-black text-slate-800 leading-none">ترجمان دانش</span>
            <span className="text-[10px] text-emerald-600 mt-1 uppercase tracking-widest font-bold">Knowledge Translation</span>
          </div>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-sm font-bold text-slate-600">
          {links.map((link) => (
            <li key={link.name}>
              <a 
                href={link.href} 
                className="hover:text-emerald-600 transition-colors relative group py-2"
              >
                {link.name}
                <span className="absolute bottom-0 right-0 w-0 h-0.5 bg-emerald-500 transition-all duration-300 group-hover:w-full"></span>
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button 
          onClick={toggleMenu} 
          className="md:hidden text-slate-600 hover:text-emerald-600 transition-colors p-2"
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 bg-white border-b border-emerald-50 ${isOpen ? 'max-h-80' : 'max-h-0'}`}>
        <ul className="flex flex-col px-6 py-4 space-y-4 text-sm font-bold text-slate-600">
          {links.map((link) => (
            <li key={link.name}>
              <a 
                href={link.href} 
                onClick={() => setIsOpen(false)}
                className="block hover:text-emerald-600 hover:bg-emerald-50 p-2 rounded-lg transition-colors"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
