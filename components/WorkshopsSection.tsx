
import React, { useState } from 'react';
import FadeIn from './ui/FadeIn';
import { 
  Video, Clock, Building, CheckCircle2, 
  Download, Calendar, ExternalLink, X, BookOpen, 
  Info, ShieldCheck, Target, Zap
} from 'lucide-react';

interface ToolDetail {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  source: string;
  icon: any;
}

const TOOLS_DATA: ToolDetail[] = [
  {
    id: 1,
    title: 'قالب استخراج پیام کلیدی',
    subtitle: 'مدل 1:3:25',
    description: 'استفاده از مدل 1:3:25 برای تبدیل نتایج پیچیده به پیام‌های قابل درک: یک پیام در یک خط، سه نکته در یک صفحه، و گزارش کامل در ۲۵ صفحه.',
    source: 'بنیاد پژوهش‌های سلامت کانادا (CHSRF)',
    icon: Zap,
  },
  {
    id: 2,
    title: 'چک‌لیست پولی‌سی بریف',
    subtitle: 'فرمت استاندارد WHO',
    description: 'شامل ۵ بخش حیاتی: خلاصه مدیریتی، بیان مسئله، بررسی گزینه‌ها، توصیه‌های سیاستی و منابع شواهد.',
    source: 'سازمان جهانی بهداشت (WHO) - شبکه EVIPNet',
    icon: ShieldCheck,
  },
  {
    id: 3,
    title: 'ابزار تحلیل ذینفعان',
    subtitle: 'ماتریس قدرت-علاقه',
    description: 'استفاده از ماتریس قدرت-علاقه (Mendelow) برای دسته‌بندی افراد تاثیرگذار و تعیین استراتژی تعامل با هر گروه.',
    source: 'منابع معتبر مدیریت پروژه و سلامت',
    icon: Target,
  },
  {
    id: 4,
    title: 'راهنمای اینفوگرافیک علمی',
    subtitle: 'بصری‌سازی شواهد',
    description: 'رعایت اصل رمزگذاری دوگانه (متن و تصویر)، سلسله‌مراتب بصری و ساده‌سازی نمودارها برای انتقال سریع دانش.',
    source: 'انجمن پیشرفت علوم آمریکا (AAAS)',
    icon: BookOpen,
  }
];

const WorkshopsSection: React.FC = () => {
  const [selectedTool, setSelectedTool] = useState<ToolDetail | null>(null);
  const posterLink = "https://abrehamrahi.ir/o/public/ErvRjJk7/";
  const joinLink = "https://vclass1.modares.ac.ir/rooms/csr-oiq-huv-y2s/join";

  const closeModal = () => setSelectedTool(null);

  return (
    <section id="workshops" className="container mx-auto px-6 py-12">
      <FadeIn className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4 text-right">
        <div>
          <h2 className="text-3xl font-black text-slate-800 mb-2">کارگاه‌های آموزشی</h2>
          <p className="text-slate-500 font-light">توانمندسازی پژوهشگران و اساتید با رویکرد نوین ترجمان دانش</p>
        </div>
        <div className="h-px flex-grow bg-slate-200 mx-8 hidden md:block"></div>
      </FadeIn>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        
        {/* Active Workshop Card */}
        <FadeIn delay={100} className="h-full">
          <div className="bg-white border border-slate-100 rounded-[2.5rem] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 flex flex-col md:flex-row h-full group">
            
            {/* Left Side (Visual) */}
            <div className="bg-emerald-950 text-white p-10 flex flex-col justify-center items-center text-center md:w-2/5 relative overflow-hidden">
               <div className="absolute inset-0 bg-emerald-600/10"></div>
               <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-emerald-900/50 to-transparent"></div>
               
               <div className="mb-4 bg-white/5 p-4 rounded-full backdrop-blur-md relative z-10 border border-white/10">
                 <Video className="w-8 h-8 text-emerald-400" />
               </div>
               <span className="text-xs text-slate-400 mb-2 relative z-10 font-bold uppercase tracking-wider">پلتفرم برگزاری</span>
               <span className="text-2xl font-black mb-4 relative z-10">سامانه مجازی (BBB)</span>
               <div className="bg-emerald-600 text-white text-[10px] font-bold uppercase tracking-wider rounded-full px-4 py-1 relative z-10 shadow-lg shadow-emerald-900/40">
                 ورود آزاد (بدون ثبت‌نام)
               </div>
            </div>
            
            {/* Right Side (Content) */}
            <div className="p-10 md:w-3/5 flex flex-col text-right">
              <h3 className="text-2xl font-black text-slate-800 mb-4 leading-tight">
                کارگاه تخصصی ترجمان دانش: <br/>
                <span className="text-emerald-600">از پژوهش تا اثرگذاری</span>
              </h3>
              <p className="text-sm text-slate-500 mb-6 leading-relaxed font-light">
                ویژه اساتید، دانشجویان و پژوهشگران گرانقدر <span className="text-emerald-700 font-bold">دانشگاه تربیت مدرس</span>
              </p>
              
              <div className="space-y-3 mb-8 flex-grow">
                <div className="flex items-center gap-3 text-sm text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <Calendar className="w-4 h-4 text-emerald-600" />
                  چهارشنبه ۶ اسفند ۱۴۰۳
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <Clock className="w-4 h-4 text-emerald-600" />
                  ساعت ۹:۰۰ الی ۱۱:۰۰ صبح
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <Building className="w-4 h-4 text-emerald-600" />
                  محل: تالار مجازی دانشکده علوم پزشکی
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <a 
                  href={joinLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-emerald-950 text-white text-center py-4 rounded-2xl font-bold hover:bg-emerald-700 transition-all duration-300 flex items-center justify-center gap-2 group/btn shadow-lg shadow-emerald-900/10"
                >
                  ورود به کلاس مجازی (BBB)
                  <ExternalLink className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
                </a>
                
                <a 
                  href={posterLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-emerald-50 text-emerald-700 text-center py-4 rounded-2xl font-bold hover:bg-emerald-100 transition-all duration-300 flex items-center justify-center gap-2 group/poster border border-emerald-100"
                >
                  <Download className="w-4 h-4 group-hover/poster:translate-y-0.5 transition-transform" />
                  دریافت پوستر کارگاه
                </a>
              </div>
            </div>
          </div>
        </FadeIn>
        
        {/* Tools Section (Dark Card) */}
        <FadeIn delay={200} className="h-full">
          <div id="tools" className="bg-emerald-950 rounded-[2.5rem] p-10 text-white flex flex-col justify-center h-full relative overflow-hidden border border-white/5 shadow-2xl">
             <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-600/10 rounded-full blur-[80px]"></div>
             
             <h3 className="text-2xl font-black mb-8 italic relative z-10 flex items-center gap-3">
                <span className="w-2 h-8 bg-emerald-500 rounded-full"></span>
                جعبه‌ابزار کاربردی تولید محتوا
             </h3>
             
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs md:text-sm relative z-10">
               {TOOLS_DATA.map((tool) => (
                 <div 
                   key={tool.id} 
                   onClick={() => setSelectedTool(tool)}
                   className="p-5 bg-slate-800/60 border border-emerald-500/20 rounded-2xl hover:bg-slate-800 hover:border-emerald-500/60 hover:translate-y-[-5px] hover:shadow-[0_15px_30px_-10px_rgba(0,0,0,0.6),0_0_20px_rgba(16,185,129,0.3)] shadow-[0_5px_15px_rgba(0,0,0,0.4),0_0_10px_rgba(16,185,129,0.1)] cursor-pointer transition-all duration-300 flex flex-col gap-2 group backdrop-blur-md"
                 >
                   <CheckCircle2 className="w-5 h-5 text-emerald-500 group-hover:scale-110 transition-all" />
                   <div className="text-right">
                    <span className="text-white group-hover:text-emerald-400 font-bold block transition-colors">{tool.title}</span>
                    <span className="text-[10px] text-slate-400 mt-1 block font-medium">{tool.subtitle}</span>
                   </div>
                 </div>
               ))}
             </div>
             <p className="mt-8 text-[10px] text-slate-400 relative z-10 italic text-right">
               * برای مشاهده جزئیات علمی و منابع هر ابزار، روی کارت مربوطه کلیک کنید.
             </p>
          </div>
        </FadeIn>

      </div>

      {/* Modern Tool Detail Modal */}
      {selectedTool && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center p-6 animate-fadeIn"
          dir="rtl"
        >
          <div 
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
            onClick={closeModal}
          ></div>
          
          <div className="relative bg-white w-full max-w-lg rounded-[3rem] shadow-2xl overflow-hidden animate-slideUp">
            {/* Consistent Brand Green Header */}
            <div className="p-8 bg-emerald-950 text-white relative border-b border-emerald-500/20">
              <button 
                onClick={closeModal}
                className="absolute top-6 left-6 p-2 hover:bg-emerald-500/20 rounded-full transition-colors group/close"
              >
                <X size={20} className="group-hover/close:text-emerald-400 transition-colors" />
              </button>
              
              <div className="flex items-center gap-4">
                {/* Unified Icon Container */}
                <div className="w-16 h-16 bg-emerald-500/10 backdrop-blur-md rounded-2xl flex items-center justify-center border border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.15)]">
                  <selectedTool.icon size={32} className="text-emerald-500" />
                </div>
                <div className="text-right">
                  <h3 className="text-2xl font-black text-white">{selectedTool.title}</h3>
                  <p className="text-emerald-400 text-sm font-bold">{selectedTool.subtitle}</p>
                </div>
              </div>
            </div>

            <div className="p-10 text-right">
              <div className="mb-8">
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <Info size={14} className="text-emerald-600" />
                  شرح و کاربرد علمی
                </h4>
                <p className="text-slate-600 leading-loose text-justify font-light">
                  {selectedTool.description}
                </p>
              </div>

              <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 flex items-start gap-4">
                <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-emerald-600 shrink-0">
                  <BookOpen size={18} />
                </div>
                <div>
                  <h4 className="text-[10px] font-black text-slate-400 uppercase mb-1">منبع معتبر علمی:</h4>
                  <p className="text-xs font-bold text-slate-800 leading-relaxed">
                    {selectedTool.source}
                  </p>
                </div>
              </div>

              <div className="mt-10">
                <button 
                  onClick={closeModal}
                  className="w-full py-4 bg-emerald-950 text-white rounded-2xl font-bold hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-900/20"
                >
                  متوجه شدم
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default WorkshopsSection;
