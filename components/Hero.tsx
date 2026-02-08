
import React, { useState, useEffect } from 'react';
import FadeIn from './ui/FadeIn';
import { ChevronLeft, GraduationCap, BookOpen, Users, Quote } from 'lucide-react';

const QUOTES = [
  "دانش به تنهایی قدرت نیست، به کار بستن دانش قدرت است.",
  "ترجمان دانش؛ پلی برای پر کردن شکاف میان پژوهش و عمل.",
  "پژوهش معتبر، زمانی ارزشمند است که به سفره مردم برسد.",
  "ما یافته‌های پیچیده علمی را به زبان ساده برای تغییر در جامعه ترجمه می‌کنیم.",
  "از قفسه کتابخانه‌ها تا صحنه سیاست‌گذاری؛ همراه با ترجمان دانش."
];

const Hero: React.FC = () => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0);

  useEffect(() => {
    const flipInterval = setInterval(() => {
      setIsFlipped(prev => {
        const nextState = !prev;
        // If we are about to show the back side, pick the next quote
        if (nextState) {
          setCurrentQuoteIndex(curr => (curr + 1) % QUOTES.length);
        }
        return nextState;
      });
    }, 15000);

    return () => clearInterval(flipInterval);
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

      <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center">
        
        <div className="text-right">
          <FadeIn delay={100} direction="up">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-900/30 border border-emerald-500/30 text-emerald-300 text-xs font-bold mb-6 backdrop-blur-sm">
              <GraduationCap className="w-4 h-4" />
              <span>سامانه تخصصی ترجمان دانش در علوم پزشکی</span>
            </div>
          </FadeIn>

          <FadeIn delay={200} direction="up">
            <h1 className="text-4xl md:text-6xl font-black mb-8 leading-tight tracking-tight">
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
                className="px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl font-bold shadow-lg hover:shadow-emerald-500/30 transition-all duration-300 flex items-center gap-2 group"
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

        {/* Hero Visual: 3D Flip Card */}
        <FadeIn delay={600} direction="left" className="hidden md:flex justify-center">
          <div 
            className="relative w-full max-w-md aspect-square group"
            style={{ perspective: '1000px' }}
          >
            <div 
              className={`relative w-full h-full transition-transform duration-1000 ease-in-out`}
              style={{ 
                transformStyle: 'preserve-3d',
                transform: isFlipped ? 'rotateY(180deg)' : 'none'
              }}
              onMouseEnter={() => setIsFlipped(true)}
              onMouseLeave={() => setIsFlipped(false)}
            >
              {/* Card Front */}
              <div 
                className="absolute inset-0 bg-slate-800 rounded-[3rem] border border-slate-700 shadow-2xl flex items-center justify-center overflow-hidden"
                style={{ backfaceVisibility: 'hidden' }}
              >
                <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/20 to-slate-900/40 opacity-50"></div>
                <div className="text-center p-8 flex flex-col items-center relative z-10">
                  <div className="flex flex-col items-center gap-2 mb-6">
                    <BookOpen className="w-20 h-20 text-emerald-500 mb-2 drop-shadow-[0_0_15px_rgba(16,185,129,0.3)]" />
                    <div className="w-1 h-12 bg-gradient-to-b from-emerald-500 to-teal-400 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
                    <Users className="w-20 h-20 text-teal-400 drop-shadow-[0_0_15px_rgba(45,212,191,0.3)]" />
                  </div>
                  <div className="text-lg text-emerald-500 font-mono font-bold tracking-widest">Knowledge To Action</div>
                </div>
              </div>

              {/* Card Back */}
              <div 
                className="absolute inset-0 bg-emerald-900 rounded-[3rem] border border-emerald-500/30 shadow-2xl flex items-center justify-center overflow-hidden"
                style={{ 
                  backfaceVisibility: 'hidden', 
                  transform: 'rotateY(180deg)'
                }}
              >
                <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"></div>
                <div className="relative z-10 p-12 text-center flex flex-col items-center justify-center" dir="rtl">
                  <Quote className="w-12 h-12 text-emerald-400/30 mb-6 -scale-x-100" />
                  <p className="text-2xl md:text-3xl font-black text-white leading-relaxed text-center animate-fadeIn transition-all duration-700">
                    {QUOTES[currentQuoteIndex]}
                  </p>
                  <div className="mt-8 flex gap-1.5">
                    {QUOTES.map((_, idx) => (
                      <div 
                        key={idx} 
                        className={`h-1 rounded-full transition-all duration-500 ${idx === currentQuoteIndex ? 'w-8 bg-emerald-400' : 'w-2 bg-emerald-900/50'}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>

      </div>
    </header>
  );
};

export default Hero;
