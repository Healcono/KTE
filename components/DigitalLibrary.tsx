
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
    <section id="library" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <FadeIn className="text-right mb-16 border-r-4 border-emerald-500 pr-6">
          <h2 className="text-3xl md:text-4xl font-black text-slate-800 mb-4">کتابخانه دیجیتال</h2>
          <p className="text-slate-500 max-w-2xl font-light">
            دسترسی به گلچینی از معتبرترین منابع، کتابچه‌ها و مقالات تخصصی در حوزه ترجمان و تبادل دانش (KTE).
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {LIBRARY_ITEMS.map((item, idx) => (
            <FadeIn key={item.id} delay={idx * 100} direction="up">
              <div className="group p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100 hover:bg-white hover:shadow-2xl hover:shadow-emerald-100/50 hover:-translate-y-2 transition-all duration-500 flex flex-col h-full">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-emerald-600 mb-6 shadow-sm group-hover:bg-emerald-600 group-hover:text-white transition-all duration-500">
                  <item.icon size={28} />
                </div>

                <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-emerald-700 transition-colors">
                  {item.title}
                </h3>
                
                <p className="text-sm text-slate-500 leading-relaxed mb-8 font-light flex-grow">
                  {item.description}
                </p>

                <div className="pt-6 border-t border-slate-200">
                  <a 
                    href={item.link} 
                    className="flex items-center gap-2 text-xs font-bold text-emerald-600 hover:gap-4 transition-all"
                  >
                    مشاهده منبع
                    <ExternalLink size={14} className="opacity-70" />
                  </a>
                </div>
              </div>
            </FadeIn>
          ))}
          
          {/* Decorative CTA card to maintain grid balance or encourage participation */}
          <FadeIn delay={600} direction="up">
            <div className="p-8 rounded-[2.5rem] border-2 border-dashed border-emerald-100 flex flex-col items-center justify-center text-center h-full bg-emerald-50/20 group">
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mb-4 group-hover:scale-110 transition-transform">
                <Library size={24} />
              </div>
              <h3 className="text-sm font-bold text-emerald-800">پیشنهاد منبع جدید</h3>
              <p className="text-[10px] text-emerald-600/70 mt-2 px-4">منبع مفیدی در اختیار دارید؟ با ما به اشتراک بگذارید.</p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default DigitalLibrary;
