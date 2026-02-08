
import React, { useState, useEffect } from 'react';
import FadeIn from './ui/FadeIn';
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
    }, 8000); // Shuffle every 8 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="relative overflow-hidden bg-slate-900 text-white min-h-screen flex items-center pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-emerald-400"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>
      
      {/* Abstract Green Glows */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-teal-600/20 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center text-right">
        
        <div className="order-2 md:order-1">
          <FadeIn delay={100} direction="up">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-900/30 border border-emerald-500/30 text-emerald-300 text-xs font-bold mb-6 backdrop-blur-sm">
              <GraduationCap className="w-4 h-4" />
              <span>سامانه تخصصی ترجمان دانش در علوم پزشکی</span>
            </div>
          </FadeIn>

          <FadeIn delay={200} direction="up">
            <h1 className="text-4xl md:text-6xl font-black mb-8 leading-tight tracking-tight text-white">
              <span className="text-transparent bg-clip-text bg-gradient-to-l from-emerald-400 to-teal-200">پلی میان پژوهش و عمل</span>
            </h1>
          </FadeIn>

          <FadeIn delay={300} direction="up">
            <p className="text-lg md:text-xl text-slate-300 leading-loose mb-10 font-light max-w-2xl">
              در این وب‌اپلیکیشن، تمامی ابزارها و دانش مورد نیاز برای تبدیل «آنچه می‌دانیم» به «آنچه انجام می‌دهیم» در دسترس شماست. هدف ما ارتقای سلامت جامعه از طریق کاربردی‌سازی یافته‌های علمی است.
            </p>
          </FadeIn>

          <FadeIn delay={400} direction="up">
            <div className="flex flex-wrap gap-4">
              <a 
                href="#edu" 
                className="px-8 py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl font-bold shadow-lg hover:shadow-emerald-500/40 transition-all duration-300 flex items-center gap-2 group"
              >
                شروع یادگیری
                <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              </a>
              <a 
                href="#about" 
                className="px-8 py-4 bg-transparent border border-slate-600 hover:border-emerald-400 text-slate-300 hover:text-emerald-400 rounded-2xl font-bold transition-all duration-300"
              >
                ارتباط با ما
              </a>
            </div>
          </FadeIn>
        </div>

        {/* Hero Visual: Stacked Card Carousel */}
        <div className="order-1 md:order-2 flex justify-center items-center h-[400px] md:h-[500px]">
          <FadeIn delay={600} direction="left" className="relative w-full max-w-xs md:max-w-sm aspect-square">
            {CARDS.map((card, index) => {
              const pos = (index - currentIndex + CARDS.length) % CARDS.length;
              
              let zIndex = 0;
              let opacity = 0;
              let transform = 'translateX(-100px) scale(0.8)';
              
              if (pos === 0) { // Front
                zIndex = 30;
                opacity = 1;
                transform = 'translateX(0) scale(1)';
              } else if (pos === 1) { // Middle
                zIndex = 20;
                opacity = 0.8;
                transform = 'translateX(30px) scale(0.95)';
              } else if (pos === 2) { // Back visible
                zIndex = 10;
                opacity = 0.4;
                transform = 'translateX(60px) scale(0.9)';
              } else if (pos === CARDS.length - 1) { // Sliding out
                zIndex = 40;
                opacity = 0;
                transform = 'translateX(-150px) scale(1.05) rotate(-5deg)';
              }

              return (
                <div
                  key={index}
                  className="absolute inset-0 transition-all duration-1000 ease-in-out"
                  style={{ zIndex, opacity, transform }}
                >
                  {card.type === 'logo' ? (
                    <div className="w-full h-full bg-slate-800 rounded-[3rem] border border-emerald-500/30 shadow-[0_0_20px_rgba(16,185,129,0.15)] flex items-center justify-center overflow-hidden backdrop-blur-sm">
                      <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/10 to-slate-900/60 opacity-50"></div>
                      <div className="text-center p-8 flex flex-col items-center relative z-10">
                        <div className="flex flex-col items-center gap-2 mb-6">
                          <BookOpen className="w-16 h-16 md:w-20 md:h-20 text-emerald-500 mb-2 drop-shadow-[0_0_15px_rgba(16,185,129,0.3)]" />
                          <div className="w-1 h-12 bg-gradient-to-b from-emerald-500 to-teal-400 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
                          <Users className="w-16 h-16 md:w-20 md:h-20 text-teal-400 drop-shadow-[0_0_15px_rgba(45,212,191,0.3)]" />
                        </div>
                        <div className="text-base md:text-lg text-emerald-500 font-mono font-bold tracking-widest uppercase">Knowledge To Action</div>
                      </div>
                    </div>
                  ) : (
                    <div className="w-full h-full bg-slate-800/80 rounded-[3rem] border border-emerald-500/30 shadow-[0_0_20px_rgba(16,185,129,0.15)] flex items-center justify-center overflow-hidden backdrop-blur-md">
                      <div className="absolute inset-0 bg-emerald-950/40 opacity-50"></div>
                      <div className="relative z-10 p-8 md:p-12 text-center flex flex-col items-center justify-center" dir="rtl">
                        <Quote className="w-10 h-10 md:w-12 md:h-12 text-emerald-400/30 mb-6 -scale-x-100" />
                        <p className="text-lg md:text-2xl font-black text-white leading-relaxed text-center">
                          {card.content}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </FadeIn>
        </div>

      </div>
    </header>
  );
};

export default Hero;
