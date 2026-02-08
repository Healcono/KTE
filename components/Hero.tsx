
import React from 'react';
import FadeIn from './ui/FadeIn';
import { ChevronLeft, GraduationCap, BookOpen, Users } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <header className="relative overflow-hidden bg-slate-900 text-white min-h-[90vh] flex items-center">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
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
      <div className="absolute top-0 left-0 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-teal-600/20 rounded-full blur-3xl translate-x-1/3 translate-y-1/3"></div>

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

        {/* Hero Visual: Book connected to people */}
        <FadeIn delay={600} direction="left" className="hidden md:flex justify-center">
            <div className="relative w-full max-w-md aspect-square">
                <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500 to-slate-900 rounded-[3rem] rotate-6 opacity-20 animate-pulse"></div>
                <div className="absolute inset-0 bg-slate-800 rounded-[3rem] border border-slate-700 shadow-2xl flex items-center justify-center overflow-hidden">
                    <div className="text-center p-8 flex flex-col items-center">
                        <div className="flex items-center gap-4 mb-6">
                           <BookOpen className="w-16 h-16 text-emerald-500" />
                           <div className="w-px h-12 bg-slate-700"></div>
                           <Users className="w-16 h-16 text-teal-400" />
                        </div>
                        <div className="text-6xl font-bold text-slate-700 mb-4 opacity-50 select-none uppercase tracking-tighter">KTA</div>
                        <div className="text-lg text-emerald-500 font-mono">Knowledge To Action</div>
                    </div>
                    {/* Decorative Circles */}
                    <div className="absolute -top-10 -right-10 w-32 h-32 bg-emerald-500/30 rounded-full blur-2xl"></div>
                    <div className="absolute bottom-10 left-10 w-24 h-24 bg-teal-400/20 rounded-full blur-xl"></div>
                </div>
            </div>
        </FadeIn>

      </div>
    </header>
  );
};

export default Hero;
