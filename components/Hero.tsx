import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, GraduationCap, Quote, Sparkles } from 'lucide-react';
import DailyMessageModal from './DailyMessageModal';

interface CardItem {
  type: 'logo' | 'quote' | 'finding';
  content?: string;
  source?: string;
  badge?: string;
}

const CARDS: CardItem[] = [
  {
    type: 'logo',
  },
  {
    type: 'finding',
    badge: 'یافته علمی به زبان ساده',
    content: "فیلتر سیگار؛ زباله‌ای کوچک با آلودگی ماندگار",
    source: "Journal of Research in Environmental Health. 2026"
  },
  {
    type: 'quote',
    content: "دانش به تنهایی قدرت نیست، به کار بستن دانش قدرت است."
  },
  {
    type: 'finding',
    badge: 'یافته پژوهشی سلامت',
    content: "آنتی‌بادی توکسوپلاسموزیس در بیماران مبتلا به سکته قلبی بیشتر از افراد سالم مشاهده شد.",
    source: "Wien Klin Wochenschr. 2020"
  },
  {
    type: 'quote',
    content: "از قفسه کتابخانه‌ها تا صحنه سیاست‌گذاری؛ همراه با ترجمان دانش."
  },
  {
    type: 'finding',
    badge: 'یافته علمی بومی',
    content: "رفتار رانندگی فقط بر مصرف سوخت اثر نمی‌گذارد؛ می‌تواند در میزان انتشار آلاینده‌ها نیز نقش داشته باشد.",
    source: "Scientific Reports. 2025"
  },
  {
    type: 'quote',
    content: "پژوهش معتبر، زمانی ارزشمند است که به سفره و سلامت مردم برسد."
  }
];

const Hero: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDailyMsgOpen, setIsDailyMsgOpen] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % CARDS.length);
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <header className="relative overflow-hidden bg-emerald-950 text-white min-h-screen flex items-center pt-24 pb-16">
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
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-900/60 border border-emerald-700/60 text-emerald-300 text-xs font-bold mb-6 backdrop-blur-sm shadow-sm">
                <GraduationCap className="w-4 h-4" />
                <span>سامانه تخصصی ترجمان دانش در علوم پزشکی (KTETMU)</span>
              </div>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
              className="text-4xl md:text-6xl font-black mb-8 leading-tight tracking-tight text-white"
            >
              <span className="text-transparent bg-clip-text bg-gradient-to-l from-emerald-400 via-teal-200 to-white">
                پلی میان پژوهش و عمل
              </span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="text-lg md:text-xl text-slate-300 leading-loose mb-10 font-light max-w-2xl"
            >
              در این سامانه، کلیه ابزارها و راهنماهای مورد نیاز برای تبدیل «آنچه می‌دانیم» به «آنچه انجام می‌دهیم» در دسترس شماست. هدف ما ارتقای سلامت جامعه از طریق کاربردی‌سازی یافته‌های پژوهشی است.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
              className="flex flex-wrap gap-4 items-center"
            >
              <a 
                href="#framework" 
                className="px-7 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl font-bold shadow-lg shadow-emerald-900/30 hover:shadow-emerald-900/50 transition-all duration-300 flex items-center gap-2 group"
              >
                چک‌لیست هوشمند
                <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              </a>

              <button
                type="button"
                onClick={() => setIsDailyMsgOpen(true)}
                className="px-6 py-3.5 bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/50 text-emerald-200 hover:text-white rounded-2xl font-bold transition-all duration-300 shadow-sm backdrop-blur-sm flex items-center gap-2"
              >
                <Sparkles size={18} className="text-emerald-300" />
                مشاهده پیام علمی روز
              </button>

              <a 
                href="#about" 
                className="px-6 py-3.5 bg-white/5 border border-white/10 hover:border-emerald-500/50 text-slate-300 hover:text-emerald-400 rounded-2xl font-bold transition-all duration-300 backdrop-blur-sm"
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
                    initial={{ opacity: 0, scale: 0.88, rotate: -6, x: 40 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0, x: 0 }}
                    exit={{ opacity: 0, scale: 1.08, rotate: 6, x: -40 }}
                    transition={{ duration: 0.7, ease: "easeInOut" }}
                    onClick={() => setIsDailyMsgOpen(true)}
                    className="absolute w-full max-w-xs md:max-w-sm aspect-square cursor-pointer group"
                    title="برای مشاهده جزئیات پیام علمی کلیک کنید"
                  >
                    {card.type === 'logo' ? (
                      <div className="w-full h-full bg-slate-900/90 backdrop-blur-md rounded-[3rem] border border-emerald-500/30 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.6)] flex items-center justify-center overflow-hidden p-8">
                        <div className="absolute inset-0 bg-gradient-to-tr from-emerald-900/30 to-transparent opacity-60"></div>
                        <div className="text-center flex flex-col items-center relative z-10">
                          <div className="w-24 h-24 md:w-28 md:h-28 bg-white/95 rounded-3xl p-3 shadow-xl shadow-emerald-950/60 ring-4 ring-emerald-500/20 mb-4 flex items-center justify-center">
                            <img 
                              src="https://uploadkon.ir/uploads/c2ee29_26IMG-20260726-160533.jpg" 
                              alt="لوگوی ترجمان دانش" 
                              className="w-full h-full object-contain"
                            />
                          </div>
                          <div className="text-lg md:text-xl text-white font-black tracking-tight">ترجمان دانش</div>
                          <div className="text-xs text-emerald-400 font-mono font-bold tracking-widest uppercase mt-1">Knowledge Translation</div>
                        </div>
                      </div>
                    ) : card.type === 'finding' ? (
                      <div className="w-full h-full bg-slate-900/90 backdrop-blur-md rounded-[3rem] border border-emerald-400/40 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.6)] flex flex-col justify-between p-7 md:p-9 text-right overflow-hidden group-hover:border-emerald-400 transition-colors" dir="rtl">
                        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/25 to-teal-950/40"></div>
                        
                        <div className="relative z-10">
                          <div className="flex items-center justify-between mb-4">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                              <Sparkles size={12} />
                              {card.badge}
                            </span>
                            <Quote className="w-7 h-7 text-emerald-500/40 -scale-x-100" />
                          </div>

                          <p className="text-base md:text-lg font-bold text-white leading-relaxed mb-4">
                            {card.content}
                          </p>
                        </div>

                        <div className="relative z-10 pt-3 border-t border-white/10 flex items-center justify-between">
                          <span className="text-[10px] text-slate-400 font-sans truncate max-w-[190px]" dir="ltr">
                            {card.source}
                          </span>
                          <span className="text-[10px] text-emerald-400 font-bold group-hover:underline">
                            مشاهده کامل
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div className="w-full h-full bg-slate-900/90 backdrop-blur-md rounded-[3rem] border border-emerald-500/30 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.6)] flex items-center justify-center overflow-hidden p-8 md:p-12 text-center" dir="rtl">
                        <div className="absolute inset-0 bg-emerald-900/20"></div>
                        <div className="relative z-10 flex flex-col items-center justify-center">
                          <Quote className="w-9 h-9 md:w-11 md:h-11 text-emerald-400/60 mb-5 -scale-x-100" />
                          <p className="text-lg md:text-xl font-bold text-slate-100 leading-relaxed font-serif">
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

      {/* مودال پیام علمی امروز */}
      <DailyMessageModal 
        isOpen={isDailyMsgOpen} 
        onClose={() => setIsDailyMsgOpen(false)} 
      />
    </>
  );
};

export default Hero;
