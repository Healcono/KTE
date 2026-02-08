
import React from 'react';
import FadeIn from './ui/FadeIn';
import { Book, FileText, Library, ExternalLink, ArrowLeft } from 'lucide-react';

interface Resource {
  id: number;
  title: string;
  type: 'کتاب' | 'مقاله' | 'راهنما';
  description: string;
  icon: any;
  link: string;
}

const RESOURCES: Resource[] = [
  {
    id: 1,
    title: 'کتاب مبانی ترجمان دانش در علوم پزشکی',
    type: 'کتاب',
    description: 'مرجعی جامع برای آشنایی با مفاهیم، مدل‌ها و چرخه‌های انتقال دانش در نظام سلامت ایران.',
    icon: Book,
    link: '#'
  },
  {
    id: 2,
    title: 'راهنمای نگارش خلاصه‌های سیاستی (Policy Brief)',
    type: 'راهنما',
    description: 'دستورالعمل گام‌به‌گام برای تبدیل یافته‌های پژوهشی به گزارش‌های کاربردی مدیریتی.',
    icon: FileText,
    link: '#'
  },
  {
    id: 3,
    title: 'واژه‌نامه تخصصی ترجمان و تبادل دانش',
    type: 'مقاله',
    description: 'تبیین تعاریف استاندارد و اصطلاحات کلیدی KTE برای یکسان‌سازی مفاهیم در پژوهش.',
    icon: Library,
    link: '#'
  },
  {
    id: 4,
    title: 'اصول بصری‌سازی شواهد علمی برای عموم',
    type: 'راهنما',
    description: 'چگونه آمارهای پیچیده پزشکی را به اینفوگرافیک‌های قابل فهم برای مردم تبدیل کنیم؟',
    icon: FileText,
    link: '#'
  },
  {
    id: 5,
    title: 'ارزشیابی اثرگذاری اجتماعی پژوهش',
    type: 'مقاله',
    description: 'بررسی متدولوژی‌های سنجش میزان نفوذ دانش تولید شده در بطن جامعه و بالین.',
    icon: Library,
    link: '#'
  }
];

const ResourcesSection: React.FC = () => {
  return (
    <section id="resources" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <FadeIn className="text-right mb-16 border-r-4 border-emerald-500 pr-6">
          <h2 className="text-3xl md:text-4xl font-black text-slate-800 mb-4">منابع و کتب پیشنهادی</h2>
          <p className="text-slate-500 max-w-2xl font-light">
            مجموعه‌ای گزینش شده از کتب و مقالات تخصصی به زبان فارسی جهت تعمیق دانش پژوهشگران در حوزه ترجمان دانش.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {RESOURCES.map((item, idx) => (
            <FadeIn key={item.id} delay={idx * 100} direction="up">
              <div className="group p-8 bg-slate-50 rounded-[2rem] border border-slate-100 hover:bg-white hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-500 flex flex-col h-full">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-emerald-600 mb-6 shadow-sm group-hover:bg-emerald-600 group-hover:text-white transition-all duration-500">
                  <item.icon size={24} />
                </div>
                
                <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest bg-emerald-100/50 px-3 py-1 rounded-full mb-4 inline-block self-start">
                  {item.type}
                </span>

                <h3 className="text-lg font-bold text-slate-800 mb-3 group-hover:text-emerald-700 transition-colors">
                  {item.title}
                </h3>
                
                <p className="text-xs text-slate-500 leading-relaxed mb-8 font-light flex-grow">
                  {item.description}
                </p>

                <div className="pt-6 border-t border-slate-200">
                  <a 
                    href={item.link} 
                    className="flex items-center gap-2 text-xs font-bold text-emerald-600 hover:gap-4 transition-all"
                  >
                    مطالعه بیشتر
                    <ArrowLeft size={14} className="rotate-180" />
                  </a>
                </div>
              </div>
            </FadeIn>
          ))}
          
          {/* Add a "Request Resource" card */}
          <FadeIn delay={RESOURCES.length * 100} direction="up">
            <div className="p-8 rounded-[2rem] border-2 border-dashed border-slate-200 flex flex-col items-center justify-center text-center h-full group cursor-pointer hover:border-emerald-300 transition-colors">
              <Library className="text-slate-300 mb-4 group-hover:text-emerald-400 transition-colors" size={40} />
              <h3 className="text-sm font-bold text-slate-400">پیشنهاد منبع جدید</h3>
              <p className="text-[10px] text-slate-300 mt-2">کتاب یا مقاله‌ای دارید که در اینجا نیست؟ با ما در میان بگذارید.</p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default ResourcesSection;
