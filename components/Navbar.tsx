import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import DailyMessageModal from './DailyMessageModal';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDailyMsgOpen, setIsDailyMsgOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  const links = [
    { name: 'چک‌لیست هوشمند', href: '#framework' },
    { name: 'پروژه‌های اجرایی', href: '#projects' },
    { name: 'کتابخانه دیجیتال', href: '#library' },
    { 
      name: 'کارگاه‌ها', 
      href: '#workshops',
      submenu: [
        { title: 'وبینار تخصصی: از آگاهی تا پیشگیری', desc: 'راه‌های انتقال و پیشگیری از عفونت‌های ویروسی' },
        { title: 'کارگاه تخصصی ترجمان دانش', desc: 'ویژه دانشگاه تربیت مدرس' },
        { title: 'انواع ترجمان دانش', desc: 'بزودی' },
        { title: 'چگونه خلاصه سیاستی بنویسیم', desc: 'بزودی' },
        { title: 'ابزارهای تولید ترجمان دانش', desc: 'بزودی' }
      ]
    },
    { name: 'فرم‌ها و کاربرگ‌ها', href: '#forms' },
    { name: 'درباره ما', href: '#about' },
  ];

  return (
    <>
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled ? 'bg-emerald-950/80 backdrop-blur-md shadow-sm py-3 border-b border-emerald-900' : 'bg-transparent py-6'
      }`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          
          {/* Logo Area */}
          <a href="#" className="flex items-center gap-3 group cursor-pointer">
            <div className={`relative w-11 h-11 rounded-2xl overflow-hidden flex items-center justify-center p-1 transition-all duration-500 shadow-md ${
              scrolled ? 'bg-white shadow-emerald-950/40 ring-1 ring-emerald-800/40' : 'bg-white/95 backdrop-blur-sm ring-2 ring-emerald-500/30'
            }`}>
              <img 
                src="https://hotimg.com/f/YheRD4Su.jpg" 
                alt="لوگوی ترجمان دانش" 
                className="w-full h-full object-contain rounded-xl group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-black leading-none transition-colors text-white group-hover:text-emerald-300">ترجمان دانش</span>
              <span className="text-[9px] text-emerald-400 mt-1 uppercase tracking-widest font-bold">Knowledge Translation</span>
            </div>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            <ul className={`flex items-center gap-7 text-sm font-medium transition-colors ${scrolled ? 'text-slate-300' : 'text-slate-200'}`}>
              {/* پیام روز Button next to Smart Checklist */}
              <li>
                <button
                  type="button"
                  onClick={() => setIsDailyMsgOpen(true)}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-500/25 hover:bg-emerald-500/40 text-emerald-300 hover:text-white border border-emerald-400/40 text-xs font-bold transition-all shadow-sm shadow-emerald-500/10 group cursor-pointer"
                >
                  <Sparkles size={14} className="text-emerald-300 group-hover:rotate-12 transition-transform" />
                  <span>پیام روز</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                </button>
              </li>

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
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={() => setIsDailyMsgOpen(true)}
              className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-bold"
            >
              <Sparkles size={12} />
              <span>پیام روز</span>
            </button>

            <button 
              onClick={toggleMenu} 
              className={`p-2 transition-colors ${scrolled ? 'text-slate-300' : 'text-white'}`}
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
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

      {/* مودال پیام علمی امروز */}
      <DailyMessageModal 
        isOpen={isDailyMsgOpen} 
        onClose={() => setIsDailyMsgOpen(false)} 
      />
    </>
  );
};

export default Navbar;
