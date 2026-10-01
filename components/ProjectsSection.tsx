
import React, { useState } from 'react';
import FadeIn from './ui/FadeIn';
import { Layout, BookOpen, FileText, ExternalLink, Globe, Video, PlayCircle, GraduationCap, Sparkles } from 'lucide-react';

type Category = 'همه' | 'وب‌سایت' | 'آموزشی' | 'سیاست‌گذاری';

interface Project {
  id: number | string;
  title: string;
  category: Category;
  description: string;
  icon: any;
  link: string;
  badge?: string;
  featured?: boolean;
}

interface VideoItem {
  id: number;
  title: string;
  description: string;
  url: string;
}

const PROJECTS: Project[] = [
  {
    id: 'defayar',
    title: 'دفاعیار؛ همراه شما تا روز دفاع',
    category: 'وب‌سایت',
    description: 'یک دستیار تخصصی برای دانشجویان دانشکده؛ از مدیریت زمان‌بندی و چک‌لیست‌های دفاع تا آمادگی ارائه، پاسخ به پرسش‌های داوران و نکات حرفه‌ای جلسه دفاع.',
    icon: GraduationCap,
    link: 'https://defayar.vercel.app',
    badge: 'دستیار تخصصی هوشمند',
    featured: true
  },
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

const VIDEOS: VideoItem[] = [
  {
    id: 1,
    title: 'معرفی دستاوردهای ترجمان دانش',
    description: 'مروری بر فعالیت‌های انجام شده در کارگروه KTETMU و اثرات آن در نظام سلامت.',
    url: 'https://www.aparat.com/video/video/embed/videohash/w95cn52/vt/frame'
  },
  {
    id: 2,
    title: 'مستند فرآیند اجرایی پروژه‌ها',
    description: 'گزارش تصویری از مراحل پیاده‌سازی و عملیاتی کردن ایده‌های پژوهشی در محیط واقعی.',
    url: 'https://www.aparat.com/video/video/embed/videohash/vdu18i8/vt/frame'
  },
  {
    id: 3,
    title: 'آموزش و انتقال تجارب ترجمان دانش',
    description: 'راهکارهای علمی و گام‌به‌گام برای برقراری ارتباط مؤثر با مخاطبان و سیاست‌گذاران سلامت.',
    url: 'https://www.aparat.com/video/video/embed/videohash/tosjhz9/vt/frame'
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
        
        {/* Projects Header */}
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

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {filteredProjects.map((project, idx) => {
            const isExternal = project.link.startsWith('http');
            return (
              <FadeIn key={project.id} delay={idx * 50} direction="up">
                <div className={`bg-white p-8 rounded-[2rem] border transition-all duration-500 group h-full flex flex-col ${
                  project.featured 
                    ? 'border-emerald-300 shadow-lg shadow-emerald-500/10 hover:shadow-2xl hover:shadow-emerald-500/15 ring-2 ring-emerald-500/10' 
                    : 'border-slate-100 shadow-sm hover:shadow-xl'
                }`}>
                  <div className="flex items-start justify-between gap-3 mb-6">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-colors duration-500 ${
                      project.featured
                        ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30 group-hover:scale-105'
                        : 'bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white'
                    }`}>
                      <project.icon size={28} />
                    </div>
                    {project.badge && (
                      <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full flex items-center gap-1 border border-emerald-200">
                        <Sparkles size={11} className="text-emerald-600" />
                        {project.badge}
                      </span>
                    )}
                  </div>
                  
                  <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full mb-3 inline-block self-start">
                    {project.category}
                  </span>
                  <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-emerald-700 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed mb-6 font-light flex-grow">
                    {project.description}
                  </p>
                  <a 
                    href={project.link}
                    target={isExternal ? '_blank' : '_self'}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    className={`inline-flex items-center justify-between gap-2 text-xs font-bold py-2.5 px-4 rounded-xl transition-all mt-auto ${
                      project.featured
                        ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm shadow-emerald-600/20'
                        : 'text-slate-500 bg-slate-50 hover:bg-emerald-50 hover:text-emerald-700 group-hover:border-emerald-200 border border-slate-100'
                    }`}
                  >
                    <span>{isExternal ? 'ورود و مشاهده سامانه' : 'مشاهده جزئیات'}</span>
                    <ExternalLink size={14} />
                  </a>
                </div>
              </FadeIn>
            );
          })}
        </div>

        {/* Video Gallery Section */}
        <div className="border-t border-slate-200 pt-20">
            <FadeIn delay={200} direction="up" className="text-center mb-12">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold mb-6 border border-emerald-200">
                    <Video size={16} />
                    <span>گالری ویدئویی</span>
                </div>
                <h3 className="text-2xl md:text-3xl font-black text-slate-800">مستندات و گزارش‌های تصویری</h3>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                {VIDEOS.map((video, idx) => (
                    <FadeIn key={video.id} delay={300 + (idx * 100)} direction="up">
                        <div className="bg-white p-4 rounded-[2.5rem] shadow-xl shadow-emerald-900/5 border border-slate-100 hover:shadow-2xl hover:shadow-emerald-900/10 hover:-translate-y-1 transition-all duration-500 group">
                            {/* Video Container */}
                            <div className="relative w-full rounded-[2rem] overflow-hidden bg-slate-100 ring-4 ring-slate-50 shadow-inner aspect-video mb-6">
                                <iframe 
                                    src={video.url} 
                                    allowFullScreen={true}
                                    // @ts-ignore
                                    webkitallowfullscreen="true" 
                                    // @ts-ignore
                                    mozallowfullscreen="true"
                                    className="absolute top-0 left-0 w-full h-full"
                                    title={video.title}
                                ></iframe>
                            </div>
                            
                            {/* Video Info */}
                            <div className="px-4 pb-4 text-center">
                                <div className="flex justify-center mb-3">
                                    <PlayCircle className="w-8 h-8 text-slate-300 group-hover:text-emerald-500 transition-colors duration-300" />
                                </div>
                                <h4 className="font-bold text-slate-800 text-lg mb-2 group-hover:text-emerald-700 transition-colors">
                                    {video.title}
                                </h4>
                                <p className="text-xs text-slate-500 font-light leading-relaxed">
                                    {video.description}
                                </p>
                            </div>
                        </div>
                    </FadeIn>
                ))}
            </div>

            {/* Aparat Channel Callout */}
            <FadeIn delay={400} direction="up" className="mt-12 text-center">
              <a
                href="https://www.aparat.com/KTETMU"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-6 py-3.5 rounded-2xl bg-white hover:bg-rose-50 text-slate-700 hover:text-rose-600 border border-slate-200 hover:border-rose-200 shadow-md hover:shadow-lg transition-all duration-300 font-bold text-xs group"
              >
                <div className="w-7 h-7 flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 100 100" className="w-full h-full" fill="none">
                    <rect x="25" y="16" width="28" height="28" rx="8" transform="rotate(45 25 16)" fill="#1e293b" />
                    <rect x="74" y="25" width="28" height="28" rx="8" transform="rotate(45 74 25)" fill="#1e293b" />
                    <rect x="65" y="74" width="28" height="28" rx="8" transform="rotate(45 65 74)" fill="#1e293b" />
                    <rect x="16" y="65" width="28" height="28" rx="8" transform="rotate(45 16 65)" fill="#1e293b" />
                    <circle cx="50" cy="50" r="38" fill="#ea1d5d" />
                    <circle cx="37" cy="37" r="8.5" fill="white" />
                    <circle cx="63" cy="37" r="8.5" fill="white" />
                    <circle cx="37" cy="63" r="8.5" fill="white" />
                    <circle cx="63" cy="63" r="8.5" fill="white" />
                    <circle cx="50" cy="50" r="4" fill="white" />
                  </svg>
                </div>
                <span>مشاهده و دنبال کردن کانال رسمی آپارات ترجمان دانش (KTETMU)</span>
                <ExternalLink size={14} className="text-slate-400 group-hover:text-rose-500 transition-colors" />
              </a>
            </FadeIn>
        </div>

      </div>
    </section>
  );
};

export default ProjectsSection;
