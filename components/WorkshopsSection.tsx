import React, { useState } from 'react';
import FadeIn from './ui/FadeIn';
import { 
  Video, Clock, Building, Download, Calendar, ExternalLink,
  Award, FileText, Sparkles, AlertCircle, User, Eye, X
} from 'lucide-react';

const WorkshopsSection: React.FC = () => {
  const [posterPreview, setPosterPreview] = useState<string | null>(null);

  const posterLink = "https://abrehamrahi.ir/o/public/ww3GMeGv/";
  const joinLink = "https://vclass1.modares.ac.ir/rooms/zo3-9ov-rln-ax3/join";
  const googleFormLink = "https://docs.google.com/forms/d/e/1FAIpQLSeGuAmt1tfX8RxTJmMmVuZjUBA7dCDFNaM51FOshIM1yRFVHA/viewform?usp=dialog";

  const viralWebinarPoster = "https://s6.uupload.ir/files/-7967871899509711103_364755708580848_364818764946657_lktgu.jpg";
  const viralWebinarJoinLink = "https://skyroom.online/ch/iraws/iraws";

  return (
    <section id="workshops" className="container mx-auto px-6 py-12">
      <FadeIn className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4 text-right">
        <div>
          <h2 className="text-3xl font-black text-slate-800 mb-2">کارگاه‌ها و وبینارهای آموزشی</h2>
          <p className="text-slate-500 font-light font-sans">توانمندسازی پژوهشگران و اساتید با رویکرد نوین ترجمان دانش</p>
        </div>
        <div className="h-px flex-grow bg-slate-200 mx-8 hidden md:block"></div>
      </FadeIn>

      <div className="max-w-5xl mx-auto space-y-12">
        
        {/* New Specialized Webinar Card: Viral Infections */}
        <FadeIn delay={50}>
          <div className="bg-white border border-emerald-100 rounded-[2.5rem] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 flex flex-col md:flex-row h-full group">
            
            {/* Left Side (Poster Visual) */}
            <div 
              onClick={() => setPosterPreview(viralWebinarPoster)}
              className="bg-slate-900 md:w-2/5 relative overflow-hidden cursor-pointer flex items-center justify-center p-5 min-h-[320px]"
              title="برای بزرگ‌نمایی پوستر کلیک کنید"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-950 via-slate-900 to-teal-950 opacity-90"></div>
              <img 
                src={viralWebinarPoster} 
                alt="پوستر وبینار تخصصی از آگاهی تا پیشگیری: راه‌های انتقال و پیشگیری از عفونت‌های ویروسی" 
                className="relative z-10 w-full max-w-[280px] rounded-2xl shadow-2xl border border-white/15 group-hover:scale-[1.03] transition-transform duration-500 object-contain"
              />
              <div className="absolute bottom-4 left-4 z-20 bg-black/60 backdrop-blur-md text-white text-[11px] font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5 border border-white/15 opacity-90 group-hover:opacity-100 transition-opacity">
                <Eye className="w-3.5 h-3.5 text-emerald-400" />
                <span>بزرگ‌نمایی پوستر</span>
              </div>
            </div>
            
            {/* Right Side (Content) */}
            <div className="p-8 md:p-10 md:w-3/5 flex flex-col text-right">
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="bg-rose-50 text-rose-600 border border-rose-200 text-[11px] font-bold px-3 py-1 rounded-full font-sans">
                  وبینار تخصصی
                </span>
                <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-bold px-3 py-1 rounded-full font-sans">
                  ورود با گزینه مهمان
                </span>
              </div>

              <h3 className="text-2xl font-black text-slate-800 mb-3 leading-tight font-sans">
                از آگاهی تا پیشگیری: <br/>
                <span className="text-emerald-600 font-black">راه‌های انتقال و پیشگیری از عفونت‌های ویروسی</span>
              </h3>
              <p className="text-xs text-slate-500 mb-6 leading-relaxed font-light font-sans">
                برگزارکننده: <span className="text-slate-700 font-medium">کارگروه سلامت انجمن ایرانی مطالعات زنان</span> با همکاری <span className="text-emerald-700 font-bold">معاونت پژوهش و فناوری دانشکده علوم پزشکی دانشگاه تربیت مدرس (کمیته ترجمان دانش)</span>
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8 flex-grow">
                <div className="flex items-start gap-2.5 text-xs text-slate-600 bg-slate-50 p-3.5 rounded-xl border border-slate-100 font-sans">
                  <User className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[10px] text-slate-400 font-bold">سخنران</span>
                    <span className="font-bold text-slate-700">دکتر مهرداد روانشاد</span>
                    <span className="block text-[10px] text-slate-500 mt-0.5">متخصص ویروس‌شناسی (دانشگاه تربیت مدرس)</span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-slate-600 bg-slate-50 p-3.5 rounded-xl border border-slate-100 font-sans">
                  <User className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[10px] text-slate-400 font-bold">دبیر نشست</span>
                    <span className="font-bold text-slate-700">دکتر فاطمه زارعی</span>
                    <span className="block text-[10px] text-slate-500 mt-0.5">عضو هیئت علمی دانشگاه تربیت مدرس</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-600 bg-slate-50 p-3.5 rounded-xl border border-slate-100 font-sans">
                  <Calendar className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>چهارشنبه ۱۱ آذر ماه</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-600 bg-slate-50 p-3.5 rounded-xl border border-slate-100 font-sans">
                  <Clock className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>ساعت ۱۶:۰۰</span>
                </div>
                <div className="sm:col-span-2 flex items-center gap-3 text-xs text-slate-600 bg-slate-50 p-3.5 rounded-xl border border-slate-100 font-sans">
                  <Video className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>پلتفرم برگزاری: سامانه اسکای‌روم (شرکت در نشست با گزینه مهمان)</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a 
                  href={viralWebinarJoinLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-emerald-950 text-white text-center py-4 rounded-2xl font-bold hover:bg-emerald-700 transition-all duration-300 flex items-center justify-center gap-2 group/btn shadow-lg shadow-emerald-900/10 text-xs font-sans"
                >
                  ورود به وبینار (اسکای‌روم)
                  <ExternalLink className="w-3.5 h-3.5 group-hover/btn:scale-110 transition-transform" />
                </a>
                
                <button
                  type="button"
                  onClick={() => setPosterPreview(viralWebinarPoster)}
                  className="flex-1 bg-emerald-50 text-emerald-700 text-center py-4 rounded-2xl font-bold hover:bg-emerald-100 transition-all duration-300 flex items-center justify-center gap-2 group/poster border border-emerald-100 text-xs font-sans cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5 group-hover/poster:scale-110 transition-transform" />
                  مشاهده پوستر وبینار
                </button>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Active Workshop Card */}
        <FadeIn delay={100}>
          <div className="bg-white border border-slate-100 rounded-[2.5rem] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 flex flex-col md:flex-row h-full group">
            
            {/* Left Side (Visual) */}
            <div className="bg-emerald-950 text-white p-10 flex flex-col justify-center items-center text-center md:w-2/5 relative overflow-hidden">
               <div className="absolute inset-0 bg-emerald-600/10"></div>
               <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-emerald-900/50 to-transparent"></div>
               
               <div className="mb-4 bg-white/5 p-4 rounded-full backdrop-blur-md relative z-10 border border-white/10">
                 <Video className="w-8 h-8 text-emerald-400" />
               </div>
               <span className="text-xs text-slate-455 mb-2 relative z-10 font-bold uppercase tracking-wider font-sans text-emerald-350">پلتفرم برگزاری</span>
               <span className="text-2xl font-black mb-4 relative z-10 font-sans">سامانه مجازی (BBB)</span>
               <div className="bg-emerald-600 text-white text-[10px] font-bold uppercase tracking-wider rounded-full px-4 py-1.5 relative z-10 shadow-lg shadow-emerald-900/40 font-sans">
                 ورود آزاد (بدون ثبت‌نام اولیه)
               </div>
            </div>
            
            {/* Right Side (Content) */}
            <div className="p-10 md:w-3/5 flex flex-col text-right">
              <h3 className="text-2xl font-black text-slate-800 mb-4 leading-tight font-sans">
                کارگاه تخصصی ترجمان دانش: <br/>
                <span className="text-emerald-600 font-black">از پژوهش تا اثرگذاری</span>
              </h3>
              <p className="text-sm text-slate-500 mb-6 leading-relaxed font-light font-sans">
                ویژه اساتید، دانشجویان و پژوهشگران گرانقدر <span className="text-emerald-700 font-bold">دانشگاه تربیت مدرس</span>
              </p>
              
              <div className="space-y-4 mb-8 flex-grow">
                <div className="flex items-center gap-3 text-sm text-slate-600 bg-slate-50 p-3.5 rounded-xl border border-slate-100 font-sans">
                  <Calendar className="w-4 h-4 text-emerald-600 shrink-0" />
                  چهارشنبه ۲۰ خرداد ۱۴۰۵
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-600 bg-slate-50 p-3.5 rounded-xl border border-slate-100 font-sans">
                  <Clock className="w-4 h-4 text-emerald-600 shrink-0" />
                  ساعت ۱۰:۰۰ الی ۱۲:۰۰
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-600 bg-slate-50 p-3.5 rounded-xl border border-slate-100 font-sans">
                  <Building className="w-4 h-4 text-emerald-600 shrink-0" />
                  محل: سامانه ریبرندینگ تالار مجازی دانشکده علوم پزشکی
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a 
                  href={joinLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-emerald-950 text-white text-center py-4 rounded-2xl font-bold hover:bg-emerald-700 transition-all duration-300 flex items-center justify-center gap-2 group/btn shadow-lg shadow-emerald-900/10 text-xs font-sans"
                >
                  ورود به کلاس مجازی (BBB)
                  <ExternalLink className="w-3.5 h-3.5 group-hover/btn:scale-110 transition-transform" />
                </a>
                
                <a 
                  href={posterLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-emerald-50 text-emerald-700 text-center py-4 rounded-2xl font-bold hover:bg-emerald-100 transition-all duration-300 flex items-center justify-center gap-2 group/poster border border-emerald-100 text-xs font-sans"
                >
                  <Download className="w-3.5 h-3.5 group-hover/poster:translate-y-0.5 transition-transform" />
                  دریافت پوستر کارگاه
                </a>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Sophisticated Request Manual Certification System */}
        <FadeIn delay={200}>
          <div className="bg-slate-900 text-slate-100 rounded-[2.5rem] border border-slate-800 p-8 md:p-12 shadow-xl relative overflow-hidden text-right">
            {/* Ambient Background Decorative Graphics */}
            <div className="absolute top-0 left-0 w-80 h-80 bg-emerald-500/15 rounded-full blur-[120px] pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 w-80 h-80 bg-emerald-950/40 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="relative z-10 max-w-4xl mx-auto flex flex-col md:flex-row gap-8 items-center">
              
              {/* Content Information Column */}
              <div className="flex-1 space-y-6">
                <div>
                  <div className="inline-flex items-center gap-2 bg-emerald-500/15 text-emerald-300 px-3 py-1 rounded-full text-xs font-semibold mb-4 border border-emerald-500/10 font-sans">
                    <Sparkles className="w-3.5 h-3.5" />
                    سامانه رسمی ثبت اطلاعات گواهی حضور
                  </div>
                  <h3 className="text-2xl md:text-3xl font-black text-white mb-4 leading-tight font-sans">درخواست صدور گواهی آکادمیک</h3>
                  <p className="text-sm text-slate-300 font-light leading-relaxed mb-6 font-sans">
                    به منظور حفظ اصالت مدارک صادر شده و جلوگیری از هرگونه نارسایی قلم‌ها و درهم‌ریختگی فونت‌ها در دستگاه‌های مختلف، فرآیند صدور گواهی حضور به فرمت آکادمیک و سیستم ارسال پسگیر تغییر یافت.
                  </p>
                </div>

                {/* Steps Breakdown */}
                <div className="space-y-4 text-slate-300 text-xs leading-relaxed font-sans">
                  <div className="flex items-start gap-3 bg-slate-950/40 border border-slate-850 p-4 rounded-2xl">
                    <div className="w-6 h-6 rounded-lg bg-emerald-800/50 text-emerald-300 font-mono font-bold flex items-center justify-center shrink-0 mt-0.5">۱</div>
                    <div>
                      <p className="font-bold text-white mb-0.5 text-xs">ثبت نام در فرم هویتی پیگیری</p>
                      <p className="text-slate-400 text-[11px]">با کلیک روی دکمه زیر، مشخصات خود (نام دقیق و افیلیشن دانشگاهی) را در سامانه فرم‌های گوگل دانشگاه وارد نمایید.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 bg-slate-950/40 border border-slate-850 p-4 rounded-2xl">
                    <div className="w-6 h-6 rounded-lg bg-emerald-800/50 text-emerald-300 font-mono font-bold flex items-center justify-center shrink-0 mt-0.5">۲</div>
                    <div>
                      <p className="font-bold text-white mb-0.5 text-xs">انطباق حضور و صدور گواهی</p>
                      <p className="text-slate-400 text-[11px]">داده‌های شما پس از تأیید حضور مجازی در وبینار توسط معاونت کارگاهی با لیست خروجی تالار مطابقت داده شده و گواهی صادر می‌شود.</p>
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <a 
                    href={googleFormLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full sm:w-auto bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold py-4 px-10 rounded-2xl text-xs transition-all duration-300 items-center justify-center gap-2.5 shadow-lg shadow-emerald-500/20 active:scale-98 font-sans"
                  >
                    <FileText className="w-4 h-4 shrink-0" />
                    ورودی به فرم رسمی صدور گواهی (سامانه گوگل فرمز)
                    <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                  </a>
                </div>
              </div>

              {/* Decorative Right Side Layout - Academic Ribbon/Crest */}
              <div className="w-full md:w-[240px] flex flex-col items-center justify-center p-8 bg-slate-950/50 border border-slate-850 rounded-[2rem] text-center shrink-0 font-sans">
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-4 shadow-inner">
                  <Award className="w-8 h-8 animate-pulse" />
                </div>
                <h4 className="text-sm font-black text-white mb-2">تأییدیه آکادمیک تربیت مدرس</h4>
                <p className="text-[10px] text-slate-500 leading-relaxed mb-4">
                  زیر نظارت و هدایت عالیه سرکار خانم دکتر فاطمه زارعی جهت توسعه ترجمان دانش و تبادل فعال شواهد سلامت
                </p>
                <div className="flex gap-1.5 items-center text-[10px] text-slate-400 bg-slate-900 px-3 py-1 rounded-md">
                  <AlertCircle className="w-3 h-3 text-emerald-500" />
                  <span>پشتیبانی مداوم: @healthcono</span>
                </div>
              </div>

            </div>

          </div>
        </FadeIn>

      </div>

      {/* Poster Preview Modal */}
      {posterPreview && (
        <div 
          onClick={() => setPosterPreview(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-md p-4 animate-fadeIn"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200 flex flex-col max-h-[90vh]"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50">
              <span className="font-bold text-sm text-slate-800 flex items-center gap-2">
                <Eye className="w-4 h-4 text-emerald-600" />
                پوستر وبینار تخصصی: از آگاهی تا پیشگیری
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={posterPreview}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs font-bold bg-emerald-600 text-white px-3.5 py-1.5 rounded-xl hover:bg-emerald-700 transition-colors"
                >
                  <ExternalLink size={14} />
                  باز کردن در تب جدید
                </a>
                <button
                  type="button"
                  onClick={() => setPosterPreview(null)}
                  className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 rounded-lg transition-colors cursor-pointer"
                  aria-label="بستن"
                >
                  <X size={20} />
                </button>
              </div>
            </div>
            <div className="p-4 bg-slate-900 overflow-auto flex justify-center">
              <img 
                src={posterPreview} 
                alt="پوستر وبینار تخصصی از آگاهی تا پیشگیری" 
                className="max-h-[75vh] w-auto rounded-xl object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default WorkshopsSection;
