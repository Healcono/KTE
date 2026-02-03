import React from 'react';
import FadeIn from './ui/FadeIn';
import { BookOpen, Target, Settings } from 'lucide-react';

const EducationSection: React.FC = () => {
  return (
    <section id="edu" className="container mx-auto px-6 py-24">
      <FadeIn className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">مطالب آموزشی</h2>
        <p className="text-slate-500 text-lg">مفاهیم پایه و تعاریف استاندارد ترجمان دانش</p>
        <div className="w-24 h-1 bg-emerald-500 mx-auto mt-6 rounded-full"></div>
      </FadeIn>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Card 1 */}
        <FadeIn delay={100} direction="up" className="h-full">
          <div className="bg-white p-8 rounded-3xl shadow-lg shadow-slate-200/50 border border-slate-100 hover:border-emerald-200 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 h-full group">
            <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center mb-6 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-300">
              <BookOpen className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold mb-4 text-slate-800 group-hover:text-emerald-700 transition-colors">تعریف نظری (KT)</h3>
            <p className="text-sm leading-8 text-slate-600 text-justify">
              فرآیندی پویا و تکرارپذیر شامل سنتز، انتشار و مبادله فعال دانش به‌منظور بهبود نتایج سلامت، خدمات و سیاست‌ها.
            </p>
          </div>
        </FadeIn>

        {/* Card 2 */}
        <FadeIn delay={200} direction="up" className="h-full">
          <div className="bg-white p-8 rounded-3xl shadow-lg shadow-slate-200/50 border border-slate-100 hover:border-teal-200 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 h-full group">
            <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 text-slate-600 group-hover:bg-slate-700 group-hover:text-white transition-colors duration-300">
              <Settings className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold mb-4 text-slate-800">تعریف عملیاتی</h3>
            <p className="text-sm leading-8 text-slate-600 text-justify">
              استخراج پیام اصلی و غیرتخصصی از پایان‌نامه‌ها و تنظیم آن جهت درج در سایت ملی نتایج تحقیقات سلامت.
            </p>
          </div>
        </FadeIn>

        {/* Card 3 */}
        <FadeIn delay={300} direction="up" className="h-full">
          <div className="bg-white p-8 rounded-3xl shadow-lg shadow-slate-200/50 border border-slate-100 hover:border-emerald-200 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 h-full group">
            <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center mb-6 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-300">
              <Target className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold mb-4 text-slate-800 group-hover:text-emerald-700 transition-colors">هدف نهایی</h3>
            <p className="text-sm leading-8 text-slate-600 text-justify">
              تبدیل یافته‌های پژوهشی از قفسه کتابخانه به میز تصمیم‌گیری، بالین بیمار، سیاستگذاری و جامعه.
            </p>
          </div>
        </FadeIn>

      </div>
    </section>
  );
};

export default EducationSection;