
import React from 'react';
import FadeIn from './ui/FadeIn';
import { 
  Video, Clock, Building,
  Download, Calendar, ExternalLink
} from 'lucide-react';

const WorkshopsSection: React.FC = () => {
  const posterLink = "https://abrehamrahi.ir/o/public/ErvRjJk7/";
  const joinLink = "https://vclass1.modares.ac.ir/rooms/csr-oiq-huv-y2s/join";

  return (
    <section id="workshops" className="container mx-auto px-6 py-12">
      <FadeIn className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4 text-right">
        <div>
          <h2 className="text-3xl font-black text-slate-800 mb-2">کارگاه‌های آموزشی</h2>
          <p className="text-slate-500 font-light">توانمندسازی پژوهشگران و اساتید با رویکرد نوین ترجمان دانش</p>
        </div>
        <div className="h-px flex-grow bg-slate-200 mx-8 hidden md:block"></div>
      </FadeIn>

      <div className="max-w-5xl mx-auto">
        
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
        
      </div>
    </section>
  );
};

export default WorkshopsSection;
