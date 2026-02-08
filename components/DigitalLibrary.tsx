
import React from 'react';
import FadeIn from './ui/FadeIn';
import { Book, FileText, Library, Image, Info, ExternalLink } from 'lucide-react';

interface LibraryItem {
  id: number;
  title: string;
  description: string;
  icon: any;
  link: string;
}

const LIBRARY_ITEMS: LibraryItem[] = [
  {
    id: 1,
    title: 'راهنمای گام‌به‌گام KTE',
    description: 'راهنمایی گام‌به‌گام برای پژوهشگران جهت کاربردی‌سازی نتایج پژوهش در محیط واقعی.',
    icon: Book,
    link: '#'
  },
  {
    id: 2,
    title: 'نگارش خلاصه‌های سیاستی',
    description: 'تبدیل یافته‌های علمی پیچیده به توصیه‌های اجرایی و قابل فهم برای مدیران ارشد.',
    icon: FileText,
    link: '#'
  },
  {
    id: 3,
    title: 'واژه‌نامه تخصصی ترجمان',
    description: 'مجموعه‌ای از اصطلاحات استاندارد و تعاریف کلیدی در حوزه تبادل و انتقال دانش.',
    icon: Info,
    link: '#'
  },
  {
    id: 4,
    title: 'بصری‌سازی شواهد علمی',
    description: 'اصول طراحی اینفوگرافیک و استفاده از رسانه‌های بصری برای انتقال پیام‌های بهداشتی.',
    icon: Image,
    link: '#'
  },
  {
    id: 5,
    title: 'مدل‌های ملی انتقال دانش',
    description: 'بررسی و تبیین مدل‌های بومی شده ترجمان دانش در نظام سلامت جمهوری اسلامی ایران.',
    icon: Library,
    link: '#'
  }
];

const DigitalLibrary: React.FC = () => {
  return (
    <section id="library" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-900/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <FadeIn className="text-right mb-16 border-r-4 border-emerald-500 pr-6">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">کتابخانه دیجیتال</h2>
          <p className="text-slate-300 max-w-2xl font-light leading-relaxed">
            دسترسی به گلچینی از معتبرترین منابع، کتابچه‌ها و مقالات تخصصی در حوزه ترجمان و تبادل دانش (KTE).
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {LIBRARY_ITEMS.map((item, idx) => (
            <FadeIn key={item.id} delay={idx * 100} direction="up">
              <div className="group p-8 bg-slate-800/60 rounded-[2.5rem] border border-emerald-500/20 hover:bg-slate-800/80 hover:border-emerald-500/60 hover:translate-y-[-5px] shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5),0_0_20px_rgba(16,185,129,0.1)] hover:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.6),0_0_30px_rgba(16,185,129,0.4)] transition-all duration-300 flex flex-col h-full backdrop-blur-md">
                <div className="w-14 h-14 bg-slate-700/50 rounded-2xl flex items-center justify-center text-emerald-400 mb-6 border border-emerald-500/10 group-hover:bg-emerald-600 group-hover:text-white group-hover:shadow-[0_0_15px_rgba(16,185,129,0.5)] transition-all duration-500">
                  <item.icon size={28} />
                </div>

                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-emerald-400 transition-colors">
                  {item.title}
                </h3>
                
                <p className="text-sm text-slate-300 leading-relaxed mb-8 font-light flex-grow">
                  {item.description}
                </p>

                <div className="pt-6 border-t border-white/5">
                  <a 
                    href={item.link} 
                    className="flex items-center gap-2 text-xs font-bold text-emerald-400 hover:text-emerald-300 hover:gap-4 transition-all"
                  >
                    مشاهده منبع
                    <ExternalLink size={14} className="opacity-70" />
                  </a>
                </div>
              </div>
            </FadeIn>
          ))}
          
          <FadeIn delay={600} direction="up">
            <div className="p-8 rounded-[2.5rem] border-2 border-dashed border-emerald-500/20 flex flex-col items-center justify-center text-center h-full bg-slate-800/40 group hover:border-emerald-500/40 hover:bg-slate-800/60 transition-all duration-300">
              <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-slate-500 mb-4 group-hover:scale-110 group-hover:text-emerald-400 transition-all">
                <Library size={24} />
              </div>
              <h3 className="text-sm font-bold text-slate-300">پیشنهاد منبع جدید</h3>
              <p className="text-[10px] text-slate-400 mt-2 px-4">منبع مفیدی در اختیار دارید؟ با ما به اشتراک بگذارید.</p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default DigitalLibrary;
