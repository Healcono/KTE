
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, GraduationCap, BookOpen, Users, Quote } from 'lucide-react';

const CARDS = [
  {
    type: 'logo',
    content: null
  },
  {
    type: 'quote',
    content: "دانش به تنهایی قدرت نیست، به کار بستن دانش قدرت است."
  },
  {
    type: 'quote',
    content: "ترجمان دانش؛ پلی برای پر کردن شکاف میان پژوهش و عمل."
  },
  {
    type: 'quote',
    content: "پژوهش معتبر، زمانی ارزشمند است که به سفره مردم برسد."
  },
  {
    type: 'quote',
    content: "ما یافته‌های پیچیده علمی را به زبان ساده برای تغییر در جامعه ترجمه می‌کنیم."
  },
  {
    type: 'quote',
    content: "از قفسه کتابخانه‌ها تا صحنه سیاست‌گذاری؛ همراه با ترجمان دانش."
  }
];

const Hero: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % CARDS.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="relative overflow-hidden bg-emerald-950 text-white min-h-screen flex items-center pt-20">
      {/* Background Elements - Minimal & Academic */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>
      
      {/* Gentle Gradients */}
      <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-emerald-900/40 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-teal-900/40 rounded-full blur-[100px] translate-x-1/3 translate-y-1/3 pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center text-right">
        
        <div className="order-2 md:order-1">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-900/50 border border-emerald-800 text-emerald-300 text-xs font-bold mb-6">
              <GraduationCap className="w-4 h-4" />
              <span>سامانه تخصصی ترجمان دانش در علوم پزشکی</span>
            </div>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            className="text-4xl md:text-6xl font-black mb-8 leading-tight tracking-tight text-white"
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-l from-emerald-400 to-teal-300">پلی میان پژوهش و عمل</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-lg md:text-xl text-slate-300 leading-loose mb-10 font-light max-w-2xl"
          >
            در این وب‌اپلیکیشن، تمامی ابزارها و دانش مورد نیاز برای تبدیل «آنچه می‌دانیم» به «آنچه انجام می‌دهیم» در دسترس شماست. هدف ما ارتقای سلامت جامعه از طریق کاربردی‌سازی یافته‌های علمی است.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="flex flex-wrap gap-4"
          >
            <a 
              href="#edu" 
              className="px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl font-bold shadow-lg shadow-emerald-900/20 hover:shadow-emerald-900/40 transition-all duration-300 flex items-center gap-2 group"
            >
              شروع یادگیری
              <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            </a>
            <a 
              href="#about" 
              className="px-8 py-4 bg-white/5 border border-white/10 hover:border-emerald-500/50 text-slate-300 hover:text-emerald-400 rounded-2xl font-bold transition-all duration-300 shadow-sm hover:shadow-md backdrop-blur-sm"
            >
              ارتباط با ما
            </a>
          </motion.div>
        </div>

        {/* Hero Visual: Stacked Card Carousel */}
        <div className="order-1 md:order-2 flex justify-center items-center h-[400px] md:h-[500px] relative perspective-1000">
          <AnimatePresence mode='popLayout'>
            {CARDS.map((card, index) => {
              if (index !== currentIndex) return null;
              
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9, rotate: -5, x: 50 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0, x: 0 }}
                  exit={{ opacity: 0, scale: 1.1, rotate: 5, x: -50 }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                  className="absolute w-full max-w-xs md:max-w-sm aspect-square"
                >
                  {card.type === 'logo' ? (
                    <div className="w-full h-full bg-slate-900/80 backdrop-blur-md rounded-[3rem] border border-emerald-500/30 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.5)] flex items-center justify-center overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-tr from-emerald-900/20 to-transparent opacity-50"></div>
                      <div className="text-center p-8 flex flex-col items-center relative z-10">
                        <div className="flex flex-col items-center gap-2 mb-6">
                          <BookOpen className="w-16 h-16 md:w-20 md:h-20 text-emerald-500 mb-2" />
                          <div className="w-1 h-12 bg-gradient-to-b from-emerald-500 to-teal-400 rounded-full opacity-50"></div>
                          <Users className="w-16 h-16 md:w-20 md:h-20 text-teal-400" />
                        </div>
                        <div className="text-base md:text-lg text-emerald-400 font-mono font-bold tracking-widest uppercase">Knowledge To Action</div>
                      </div>
                    </div>
                  ) : (
                    <div className="w-full h-full bg-slate-900/80 backdrop-blur-md rounded-[3rem] border border-emerald-500/30 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.5)] flex items-center justify-center overflow-hidden">
                      <div className="absolute inset-0 bg-emerald-900/20"></div>
                      <div className="relative z-10 p-8 md:p-12 text-center flex flex-col items-center justify-center" dir="rtl">
                        <Quote className="w-10 h-10 md:w-12 md:h-12 text-emerald-500/50 mb-6 -scale-x-100" />
                        <p className="text-lg md:text-2xl font-bold text-slate-100 leading-relaxed text-center font-serif">
                          {card.content}
                        </p>
                      </div>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
          
          {/* Decorative back cards for depth */}
          <div className="absolute w-full max-w-xs md:max-w-sm aspect-square bg-emerald-900/20 rounded-[3rem] -z-10 scale-95 translate-y-4 blur-[1px] border border-emerald-500/10"></div>
          <div className="absolute w-full max-w-xs md:max-w-sm aspect-square bg-emerald-900/10 rounded-[3rem] -z-20 scale-90 translate-y-8 blur-[2px]"></div>
        </div>

      </div>
    </header>
  );
};

export default Hero;
