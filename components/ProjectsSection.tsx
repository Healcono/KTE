
import React, { useState } from 'react';
import FadeIn from './ui/FadeIn';
import { Layout, BookOpen, FileText, ExternalLink, Globe, Video } from 'lucide-react';

type Category = 'همه' | 'وب‌سایت' | 'آموزشی' | 'سیاست‌گذاری';

interface Project {
  id: number;
  title: string;
  category: Category;
  description: string;
  icon: any;
  link: string;
}

const PROJECTS: Project[] = [
  {
    id: 1,
    title: 'پلتفرم جامع سلامت سالمندان',
    category: 'وب‌سایت',
    description: 'طراحی وب‌اپلیکیشن تعاملی برای پایش سلامت و ارائه توصیه‌های خودمراقبتی بومی.',
    icon: Globe,
    link: '#'
  },
  {
    id: 2,
    title: 'بسته آموزشی کنترل فشار خون',
    category: 'آموزشی',
    description: 'تولید محتوای چندرسانه‌ای و اینفوگرافیک‌های بالینی برای کادر درمان و بیماران.',
    icon: BookOpen,
    link: '#'
  },
  {
    id: 3,
    title: 'سند راهبردی کاهش مصرف نمک',
    category: 'سیاست‌گذاری',
    description: 'تدوین Policy Brief برای مدیران ارشد وزارت بهداشت جهت اصلاح الگوی تغذیه ملی.',
    icon: FileText,
    link: '#'
  },
  {
    id: 4,
    title: 'اپلیکیشن خودمراقبتی دیابت',
    category: 'وب‌سایت',
    description: 'ابزار دیجیتال برای مدیریت دوز انسولین و تغذیه بر اساس آخرین راهنماهای بالینی.',
    icon: Layout,
    link: '#'
  },
  {
    id: 5,
    title: 'کارگاه‌های مجازی KTE',
    category: 'آموزشی',
    description: 'مجموعه وبینارهای توانمندسازی پژوهشگران در تبدیل شواهد به محصولات کاربردی.',
    icon: BookOpen,
    link: '#'
  }
];

const ProjectsSection: React.FC = () => {
  const [filter, setFilter] = useState<Category>('همه');

  const filteredProjects = filter === 'همه' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === filter);

  const categories: Category[] = ['همه', 'وب‌سایت', 'آموزشی', 'سیاست‌گذاری'];

  return (
    <section id="projects" className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <FadeIn className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-black text-slate-800 mb-4">پروژه‌های ترجمان دانش</h2>
          <p className="text-slate-500 max-w-2xl mx-auto">نمونه‌هایی از تبدیل موفق دانش تولید شده در دانشگاه به محصولات و ابزارهای کاربردی در نظام سلامت.</p>
          
          <div className="flex flex-wrap justify-center gap-3 mt-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 border ${
                  filter === cat 
                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-lg shadow-emerald-200' 
                    : 'bg-white text-slate-600 border-slate-200 hover:border-emerald-300 hover:text-emerald-600'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {filteredProjects.map((project, idx) => (
            <FadeIn key={project.id} delay={idx * 50} direction="up">
              <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500 group">
                <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 mb-6 group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-500">
                  <project.icon size={28} />
                </div>
                <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full mb-4 inline-block">
                  {project.category}
                </span>
                <h3 className="text-xl font-bold text-slate-800 mb-4 group-hover:text-emerald-700 transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed mb-6 font-light">
                  {project.description}
                </p>
                <a 
                  href={project.link} 
                  className="inline-flex items-center gap-2 text-xs font-bold text-slate-400 group-hover:text-emerald-600 transition-colors"
                >
                  مشاهده جزئیات
                  <ExternalLink size={14} />
                </a>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Video Section */}
        <FadeIn delay={300} direction="up">
          <div className="max-w-4xl mx-auto text-center">
             <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold mb-6 border border-emerald-200">
                <Video size={16} />
                <span>گزارش تصویری</span>
             </div>
             <h3 className="text-2xl md:text-3xl font-black text-slate-800 mb-8">معرفی دستاوردهای ترجمان دانش</h3>
             
             <div className="bg-white p-3 rounded-[2.5rem] shadow-2xl shadow-emerald-900/5 border border-slate-100">
                <div className="relative w-full rounded-[2rem] overflow-hidden bg-slate-100">
                    <span style={{ display: 'block', paddingTop: '57%' }}></span>
                    <iframe 
                        src="https://www.aparat.com/video/video/embed/videohash/w95cn52/vt/frame" 
                        allowFullScreen={true}
                        className="absolute top-0 left-0 w-full h-full"
                    ></iframe>
                </div>
             </div>
          </div>
        </FadeIn>

      </div>
    </section>
  );
};

export default ProjectsSection;
