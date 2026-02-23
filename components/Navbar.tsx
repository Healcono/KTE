import React, { useState, useEffect } from 'react';
import { Menu, X, BookOpen, Users, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  const links = [
    { name: 'مطالب آموزشی', href: '#edu' },
    { name: 'چک‌لیست هوشمند', href: '#framework' },
    { name: 'پروژه‌های اجرایی', href: '#projects' },
    { name: 'کتابخانه دیجیتال', href: '#library' },
    { 
      name: 'کارگاه‌ها', 
      href: '#workshops',
      submenu: [
        { title: 'کارگاه تخصصی ترجمان دانش', desc: 'ویژه دانشگاه تربیت مدرس' },
        { title: 'انواع ترجمان دانش', desc: 'بزودی' },
        { title: 'چگونه خلاصه سیاستی بنویسیم', desc: 'بزودی' },
        { title: 'ابزارهای تولید ترجمان دانش', desc: 'بزودی' }
      ]
    },
    { name: 'درباره ما', href: '#about' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
      scrolled ? 'bg-emerald-950/80 backdrop-blur-md shadow-sm py-3 border-b border-emerald-900' : 'bg-transparent py-6'
    }`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        
        {/* Logo Area */}
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className={`relative w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-500 ${
            scrolled ? 'bg-emerald-600 text-white shadow-emerald-900/50 shadow-md' : 'bg-white/10 text-emerald-400 shadow-sm border border-emerald-500/20 backdrop-blur-sm'
          }`}>
            <BookOpen className="w-5 h-5 absolute -translate-y-0.5 transition-transform group-hover:scale-110" />
            <div className="absolute bottom-1 w-4 h-0.5 bg-current opacity-50 rounded-full"></div>
            <Users className="w-3 h-3 absolute translate-y-2 opacity-80" />
          </div>
          <div className="flex flex-col">
            <span className={`text-lg font-black leading-none transition-colors text-white`}>ترجمان دانش</span>
            <span className="text-[9px] text-emerald-400 mt-1 uppercase tracking-widest font-bold">Knowledge Translation</span>
          </div>
        </div>

        {/* Desktop Menu */}
        <ul className={`hidden md:flex gap-8 text-sm font-medium transition-colors ${scrolled ? 'text-slate-300' : 'text-slate-200'}`}>
          {links.map((link) => (
            <li key={link.name} className="relative group">
              <a 
                href={link.href} 
                className="hover:text-emerald-400 transition-colors relative py-2 flex items-center gap-1"
              >
                {link.name}
                {link.submenu && <ChevronDown className="w-3 h-3 opacity-70 group-hover:rotate-180 transition-transform" />}
                <span className="absolute bottom-0 right-0 w-0 h-0.5 bg-emerald-500 transition-all duration-300 group-hover:w-full opacity-50"></span>
              </a>
              
              {/* Dropdown Menu */}
              {link.submenu && (
                <div className="absolute top-full right-0 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                  <div className="bg-emerald-950/95 backdrop-blur-md border border-emerald-800 rounded-2xl shadow-xl overflow-hidden w-64 p-2">
                    {link.submenu.map((sub, idx) => (
                      <a 
                        key={idx}
                        href="#workshops"
                        className="block p-3 rounded-xl hover:bg-emerald-900/50 transition-colors group/item"
                      >
                        <span className="block text-slate-200 font-bold text-xs mb-1 group-hover/item:text-emerald-400 transition-colors">{sub.title}</span>
                        <span className="block text-[10px] text-slate-500 group-hover/item:text-slate-400">{sub.desc}</span>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button 
          onClick={toggleMenu} 
          className={`md:hidden p-2 transition-colors ${scrolled ? 'text-slate-300' : 'text-white'}`}
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden overflow-hidden bg-emerald-950 border-b border-emerald-900 shadow-lg"
          >
            <ul className="flex flex-col px-6 py-6 space-y-2 text-sm font-medium text-slate-300">
              {links.map((link, i) => (
                <motion.li 
                  key={link.name}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  {link.submenu ? (
                    <div className="bg-emerald-900/20 rounded-xl overflow-hidden">
                      <a 
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        className="block p-3 text-emerald-400 font-bold hover:bg-emerald-900/30"
                      >
                        {link.name}
                      </a>
                      <div className="bg-emerald-900/10 px-3 pb-3 space-y-1">
                        {link.submenu.map((sub, idx) => (
                          <a 
                            key={idx}
                            href="#workshops"
                            onClick={() => setIsOpen(false)}
                            className="block p-2 text-xs text-slate-400 hover:text-slate-200 border-r-2 border-emerald-800 hover:border-emerald-500 pr-3 transition-all"
                          >
                            {sub.title}
                            <span className="block text-[9px] opacity-50 mt-0.5">{sub.desc}</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <a 
                      href={link.href} 
                      onClick={() => setIsOpen(false)}
                      className="block hover:text-emerald-400 hover:bg-emerald-900/50 p-3 rounded-xl transition-all"
                    >
                      {link.name}
                    </a>
                  )}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
