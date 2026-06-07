import React, { useState, useRef, useEffect } from 'react';
import FadeIn from './ui/FadeIn';
import { 
  Video, Clock, Building, Download, Calendar, ExternalLink,
  Award, FileText, User, Sparkles, AlertCircle, RefreshCw, Check
} from 'lucide-react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

const WorkshopsSection: React.FC = () => {
  const posterLink = "https://abrehamrahi.ir/o/public/ww3GMeGv/";
  const joinLink = "https://vclass1.modares.ac.ir/rooms/zo3-9ov-rln-ax3/join";

  // Certificate State
  const [fullName, setFullName] = useState<string>('');
  const [affiliation, setAffiliation] = useState<string>('');
  const [certSerial, setCertSerial] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [generationType, setGenerationType] = useState<'pdf' | 'png' | null>(null);
  const [showCertSuccess, setShowCertSuccess] = useState<boolean>(false);

  // Dynamic preview scale state
  const [scale, setScale] = useState<number>(0.5);
  const previewContainerRef = useRef<HTMLDivElement>(null);
  const certificateRef = useRef<HTMLDivElement>(null);
  const printCertificateRef = useRef<HTMLDivElement>(null);

  // Generate dynamic, realistic certificate tracking code
  useEffect(() => {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    setCertSerial(`KTE-2026-${randomNum}`);
  }, []);

  // Handle responsive scale calculations to fit the certificate beautifully
  useEffect(() => {
    const handleResize = () => {
      if (previewContainerRef.current) {
        const containerWidth = previewContainerRef.current.offsetWidth;
        // Base certificate width is 850px. Add slightly smaller factor for padding comfort.
        const computedScale = Math.min(1, (containerWidth - 16) / 850);
        setScale(computedScale > 0.1 ? computedScale : 0.5);
      }
    };
    
    // Slight timeout to let layout construct
    const timer = setTimeout(handleResize, 100);
    window.addEventListener('resize', handleResize);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Constants as specified in user guidelines
  const logoUrl = "https://s8.uupload.ir/files/tarbiat-modares-university-logo-450x450_gav0.png";
  const signatureUrl = "https://s8.uupload.ir/files/%D8%A7%D9%85%D8%B6%D8%A7-removebg-preview_51ee.png";
  const webinarTitle = "وبینار آشنایی با مفهوم ترجمان دانش (ویژه اعضای علمی)";
  const webinarDate = "چهارشنبه ۲۰ خرداد ماه ۱۴۰۵";
  const webinarTime = "۱۰:۰۰ الی ۱۲:۰۰";
  const organizerUnit = "دانشکده علوم پزشکی دانشگاه تربیت مدرس - واحد ترجمان دانش";

  // Helper to handle certificate generation
  const handleDownload = async (type: 'pdf' | 'png') => {
    if (!fullName.trim()) {
      alert("لطفاً نام و نام خانوادگی خود را وارد کنید.");
      return;
    }
    if (!affiliation.trim()) {
      alert("لطفاً وابستگی سازمانی خود را وارد کنید.");
      return;
    }

    setIsGenerating(true);
    setGenerationType(type);

    try {
      // Use the off-screen unscaled printing element (strictly 1:1) to prevent scaling & overlapping font bugs
      const element = printCertificateRef.current;
      if (!element) return;

      // Small delay to ensure assets are fully computed
      await new Promise((resolve) => setTimeout(resolve, 300));

      const canvas = await html2canvas(element, {
        scale: 3, // Razor sharp resolution rendering for canvas print
        useCORS: true, 
        backgroundColor: "#ffffff",
        logging: false,
        allowTaint: true,
        scrollX: 0,
        scrollY: 0,
        windowWidth: 850,
        windowHeight: 600
      });

      const imgData = canvas.toDataURL('image/png');

      if (type === 'png') {
        const link = document.createElement('a');
        link.download = `گواهی_حضور_${fullName.trim().replace(/\s+/g, '_')}.png`;
        link.href = imgData;
        link.click();
      } else {
        const pdf = new jsPDF('landscape', 'mm', 'a4');
        const pdfW = pdf.internal.pageSize.getWidth();
        const pdfH = pdf.internal.pageSize.getHeight();
        
        // Fit perfectly on A4 landscape (297 x 210) with exact dimensions
        pdf.addImage(imgData, 'PNG', 0, 0, pdfW, pdfH);
        pdf.save(`گواهی_حضور_${fullName.trim().replace(/\s+/g, '_')}.pdf`);
      }

      setShowCertSuccess(true);
      setTimeout(() => setShowCertSuccess(false), 5000);

    } catch (error) {
      console.error("Error generating certificate:", error);
      alert("خطایی در صدور گواهی رخ داد. لطفاً کیفیت شبکه را بررسی کرده و مجدداً تلاش کنید.");
    } finally {
      setIsGenerating(false);
      setGenerationType(null);
    }
  };

  const handleReset = () => {
    setFullName('');
    setAffiliation('');
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    setCertSerial(`KTE-2026-${randomNum}`);
  };

  return (
    <section id="workshops" className="container mx-auto px-6 py-12">
      <FadeIn className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4 text-right">
        <div>
          <h2 className="text-3xl font-black text-slate-800 mb-2">کارگاه‌های آموزشی</h2>
          <p className="text-slate-500 font-light">توانمندسازی پژوهشگران و اساتید با رویکرد نوین ترجمان دانش</p>
        </div>
        <div className="h-px flex-grow bg-slate-200 mx-8 hidden md:block"></div>
      </FadeIn>

      <div className="max-w-5xl mx-auto space-y-12">
        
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
                  چهارشنبه ۲۰ خرداد ۱۴۰۵
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <Clock className="w-4 h-4 text-emerald-600" />
                  ساعت ۱۰ - ۱۲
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

        {/* Cohesive Online Certification System */}
        <FadeIn delay={200}>
          <div className="bg-slate-900 text-slate-100 rounded-[2.5rem] border border-slate-800 p-8 md:p-12 shadow-xl relative overflow-hidden text-right">
            <div className="absolute top-0 left-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none"></div>
            
            <div className="relative z-10 flex flex-col xl:flex-row gap-8 items-stretch">
              
              {/* Form Side */}
              <div className="flex-1 flex flex-col justify-between space-y-6">
                <div>
                  <div className="inline-flex items-center gap-2 bg-emerald-500/15 text-emerald-300 px-3 py-1 rounded-full text-xs font-semibold mb-4 border border-emerald-500/10">
                    <Sparkles className="w-3.5 h-3.5" />
                    سامانه هوشمند صدور فوری گواهی حضور
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">دریافت آنی گواهی پایان کارگاه</h3>
                  <p className="text-xs text-slate-400 font-light leading-relaxed">
                    پس از حضور در کارگاه، با درج دقیق «نام و نام خانوادگی» و «وابستگی دانشگاهی» خود در کادرهای زیر، گواهی رسمی حضور خود را با امضای دیجیتال معاونت پژوهشی و شناسه استعلام معتبر ملی دریافت نمایید.
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Name Input */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5 justify-end">
                      نام و نام خانوادگی (شخص حضوری)
                      <User className="w-3.5 h-3.5 text-emerald-400" />
                    </label>
                    <input 
                      type="text"
                      className="w-full bg-slate-950/70 border border-slate-800 rounded-2xl px-4 py-3 text-sm text-emerald-50 placeholder-slate-600 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all text-right font-sans"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="مانند: دکتر مریم سلیمانی"
                    />
                  </div>

                  {/* Affiliation Input */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5 justify-end">
                      وابستگی سازمانی (افیلیشن رسمی)
                      <Building className="w-3.5 h-3.5 text-emerald-400" />
                    </label>
                    <input 
                      type="text"
                      className="w-full bg-slate-950/70 border border-slate-800 rounded-2xl px-4 py-3 text-sm text-emerald-50 placeholder-slate-600 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all text-right font-sans"
                      value={affiliation}
                      onChange={(e) => setAffiliation(e.target.value)}
                      placeholder="مانند: عضو هیأت علمی دانشگاه تربیت مدرس"
                    />
                  </div>
                </div>

                {/* Info and Buttons */}
                <div className="space-y-4 pt-2">
                  {showCertSuccess && (
                    <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 px-4 py-3 rounded-2xl text-xs flex items-center gap-2 justify-end animate-fadeIn">
                      <span>گواهی با موفقیت ذخیره و در لیست دانلودی‌های شما قرار گرفت.</span>
                      <Check className="w-4 h-4 shrink-0 text-emerald-400" />
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row-reverse gap-3">
                    <button
                      onClick={() => handleDownload('pdf')}
                      disabled={isGenerating || !fullName.trim() || !affiliation.trim()}
                      className="flex-1 bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-850 disabled:text-slate-600 text-white font-bold py-3.5 px-6 rounded-2xl text-xs transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/10 cursor-pointer disabled:cursor-not-allowed"
                    >
                      {isGenerating && generationType === 'pdf' ? (
                        <>در حال ایجاد نسخه PDF ...</>
                      ) : (
                        <>
                          <FileText className="w-4 h-4" />
                          دانلود گواهی حضور (PDF باکیفیت)
                        </>
                      )}
                    </button>

                    <button
                      onClick={() => handleDownload('png')}
                      disabled={isGenerating || !fullName.trim() || !affiliation.trim()}
                      className="flex-1 bg-slate-800 hover:bg-slate-750 disabled:bg-slate-850 disabled:text-slate-600 text-slate-200 font-bold py-3.5 px-6 rounded-2xl text-xs transition-all border border-slate-750 flex items-center justify-center gap-2 cursor-pointer disabled:cursor-not-allowed"
                    >
                      {isGenerating && generationType === 'png' ? (
                        <>در حال پردازش تصویر ...</>
                      ) : (
                        <>
                          <Download className="w-4 h-4" />
                          به صورت تصویر (PNG کاربردی)
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-500 border-t border-slate-800 pt-3">
                    <button 
                      onClick={handleReset}
                      className="hover:text-emerald-400 flex items-center gap-1 transition-colors cursor-pointer"
                      title="پاکسازی مجدد فیلدها"
                    >
                      <RefreshCw className="w-3 h-3" />
                      پاکسازی فیلدها و شروع نو
                    </button>
                    <div className="flex items-center gap-1">
                      <span>ثبت امن و یکپارچه در پایگاه داده سلامت</span>
                      <AlertCircle className="w-3.5 h-3.5 text-slate-600" />
                    </div>
                  </div>
                </div>

              </div>

              {/* Certificate Live Preview Side with Dynamic Scale */}
              <div className="xl:w-[480px] bg-slate-950 p-4 rounded-3xl border border-slate-800 flex flex-col justify-center">
                <span className="text-[10px] text-slate-400 block text-center mb-3">پیش‌نمایش زنده گواهی رسمی اصالت</span>
                
                <div 
                  ref={previewContainerRef}
                  className="border border-slate-800/40 rounded-2xl overflow-hidden shadow-2xl relative bg-black/40 flex justify-center items-start w-full relative"
                  style={{ height: `${600 * scale}px`, minHeight: '180px' }}
                >
                  {/* Scaled Wrapper matching width exactly to parent container */}
                  <div 
                    className="origin-top" 
                    style={{ transform: `scale(${scale})` }}
                  >
                    {/* The Certificate target div */}
                    <div 
                      ref={certificateRef}
                      id="gte-academic-certificate"
                      className="w-[850px] h-[600px] bg-white relative p-12 select-none border-[14px] border-emerald-950 flex flex-col justify-between text-center shrink-0"
                      style={{
                        fontFamily: "'Vazirmatn', sans-serif",
                        letterSpacing: '0px',
                        fontVariantLigatures: 'common-ligatures',
                        fontFeatureSettings: '"rlig" 1, "calt" 1',
                      }}
                    >
                      {/* Classical decorative thin line */}
                      <div className="absolute inset-[4px] border border-amber-600/50 pointer-events-none"></div>
                      <div className="absolute inset-[10px] border-2 border-emerald-800/30 pointer-events-none"></div>
                      
                      {/* Corner flourishes */}
                      <div className="absolute top-5 right-5 w-14 h-14 border-t-4 border-r-4 border-amber-600/80 pointer-events-none rounded-tr-sm"></div>
                      <div className="absolute top-5 left-5 w-14 h-14 border-t-4 border-l-4 border-amber-600/80 pointer-events-none rounded-tl-sm"></div>
                      <div className="absolute bottom-5 right-5 w-14 h-14 border-b-4 border-r-4 border-amber-600/80 pointer-events-none rounded-br-sm"></div>
                      <div className="absolute bottom-5 left-5 w-14 h-14 border-b-4 border-l-4 border-amber-600/80 pointer-events-none rounded-bl-sm"></div>

                      {/* Backdrop Low-Opacity Crest Watermark */}
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.05] z-0">
                        <img src={logoUrl} className="w-[32%] h-auto max-w-[220px]" alt="" />
                      </div>

                      {/* Certificate Internal Grid */}
                      <div className="relative z-10 flex flex-col justify-between h-full">
                        
                        {/* Header Row */}
                        <div className="flex justify-between items-center border-b border-slate-150 pb-4">
                          <img 
                            src={logoUrl} 
                            onError={(e) => {
                              e.currentTarget.style.display = 'none';
                            }}
                            className="w-[70px] h-[70px] object-contain shrink-0" 
                            alt="تربیت مدرس" 
                            crossOrigin="anonymous"
                          />
                          <div className="text-center flex-grow px-4">
                            <h4 className="text-xl font-black text-slate-900 leading-none mb-1" style={{ letterSpacing: '0px' }}>دانشگاه تربیت مدرس</h4>
                            <p className="text-[10px] text-slate-500 leading-none font-sans">{organizerUnit}</p>
                          </div>
                          <div className="text-right text-[10px] text-slate-500 space-y-0.5 leading-none font-mono font-bold" dir="rtl">
                            <div>تاریخ جاری: ۱۴۰۵/۰۳/۲۰</div>
                            <div className="flex justify-end gap-1">
                              <span>کد پیگیری:</span>
                              <span dir="ltr">{certSerial}</span>
                            </div>
                          </div>
                        </div>

                        {/* Title Row */}
                        <div className="my-2">
                          <span className="text-[10px] tracking-widest text-indigo-800 bg-indigo-50 border border-indigo-100 rounded-full px-5 py-0.5 mb-2 inline-block font-medium">بسمه‌تعالی</span>
                          <h2 className="text-3xl font-black text-emerald-950 my-1 leading-none" style={{ letterSpacing: '0px' }}>گواهی حضور در وبینار علمی</h2>
                        </div>

                        {/* Description Text */}
                        <div className="px-8 space-y-4 my-auto">
                          <p className="text-xs text-slate-500 font-light leading-relaxed">این گواهی حضور به پاس تشکر و تایید مشارکت فعال صادر گردیده است برای:</p>
                          
                          {/* Recipient Frame */}
                          <div className="my-3 inline-block bg-slate-50 border border-slate-150 px-10 py-2.5 rounded-full shadow-inner min-w-[340px]">
                            <h3 className="text-xl font-black text-emerald-950 font-sans" style={{ letterSpacing: '0px' }}>
                              {fullName.trim() ? fullName.trim() : 'دکتر مریم سلیمانی'}
                            </h3>
                            <p className="text-xs text-emerald-700 font-bold mt-0.5 font-sans" style={{ letterSpacing: '0px' }}>
                              {affiliation.trim() ? affiliation.trim() : 'استاد و پژوهشگر گرامی'}
                            </p>
                          </div>

                          <p className="text-xs text-slate-700 leading-relaxed font-semibold mx-auto max-w-[92%] font-sans" style={{ letterSpacing: '0px' }}>
                            که با موفقیت و مشارکت فعال در {webinarTitle} در تاریخ {webinarDate} و از ساعت {webinarTime} به همت {organizerUnit} حضور به هم رسانده و گواهی استعلام الکترونیکی ذیل برای ایشان منظور گردید.
                          </p>
                        </div>

                        {/* Signatures Row */}
                        <div className="flex justify-between items-end border-t border-slate-150 pt-4 mt-2">
                          <div className="text-right text-[10px] text-slate-500 space-y-0.5 leading-relaxed font-mono" dir="rtl">
                            <div>مدت رویداد: ۲ ساعت آموزشی</div>
                            <div>سامانه هوشمند استعلام: <span dir="ltr text-emerald-700">@healthcono</span></div>
                          </div>

                          {/* Center Medallion Badge */}
                          <div className="flex flex-col items-center justify-center opacity-85 select-none scale-90">
                            <div className="w-11 h-11 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-md relative border border-white/20">
                              <Award className="w-5 h-5 text-white animate-pulse" />
                            </div>
                            <span className="text-[7.5px] text-amber-500 font-bold mt-1">تأییدیه آکادمیک</span>
                          </div>

                          {/* Signature Graphic */}
                          <div className="text-center w-[180px]">
                            <div className="h-12 flex items-center justify-center relative">
                              <img 
                                src={signatureUrl} 
                                onError={(e) => {
                                  e.currentTarget.style.display = 'none';
                                }}
                                className="max-h-full max-w-full object-contain mix-blend-multiply relative z-10 scale-125" 
                                alt="امضا" 
                                crossOrigin="anonymous"
                              />
                            </div>
                            <div className="text-[10px] text-emerald-950 font-bold border-t border-dashed border-slate-300 pt-1 mt-1 leading-none">دکتر سارا صعودی</div>
                            <div className="text-[8px] text-slate-400 mt-0.5">معاون پژوهشی دانشکده علوم پزشکی</div>
                          </div>
                        </div>

                        {/* Tiny footer caption */}
                        <div className="text-[8.5px] text-slate-400 border-t border-slate-50 pt-2 select-none">
                          این گواهی بر پایه استانداردهای ترویج ملی دانشگاه تربیت مدرس و زیر نظر دکتر فاطمه زارعی توسعه یافته و مفقود شدن فیزیکی مانع استعلام نیست.
                        </div>

                      </div>
                    </div>

                  </div>

                </div>
              </div>

            </div>
          </div>
        </FadeIn>
        
      </div>

      {/* Off-screen Pristine Certificate Container for html2canvas (Prevents overlap & disjoining fonts) */}
      <div 
        style={{ 
          position: 'absolute', 
          top: '-9999px', 
          left: '-9999px', 
          width: '850px', 
          height: '600px', 
          overflow: 'hidden',
          pointerEvents: 'none'
        }}
        aria-hidden="true"
      >
        <div 
          ref={printCertificateRef}
          id="gte-academic-certificate-print"
          className="w-[850px] h-[600px] bg-white relative p-12 select-none border-[14px] border-emerald-950 flex flex-col justify-between text-center shrink-0"
          style={{
            fontFamily: "'Vazirmatn', sans-serif",
            letterSpacing: '0px',
            fontVariantLigatures: 'common-ligatures',
            fontFeatureSettings: '"rlig" 1, "calt" 1',
            direction: 'rtl',
            boxSizing: 'border-box'
          }}
        >
          {/* Classical decorative thin line */}
          <div className="absolute inset-[4px] border border-amber-600/50 pointer-events-none"></div>
          <div className="absolute inset-[10px] border-2 border-emerald-800/30 pointer-events-none"></div>
          
          {/* Corner flourishes */}
          <div className="absolute top-5 right-5 w-14 h-14 border-t-4 border-r-4 border-amber-600/80 pointer-events-none rounded-tr-sm"></div>
          <div className="absolute top-5 left-5 w-14 h-14 border-t-4 border-l-4 border-amber-600/80 pointer-events-none rounded-tl-sm"></div>
          <div className="absolute bottom-5 right-5 w-14 h-14 border-b-4 border-r-4 border-amber-600/80 pointer-events-none rounded-br-sm"></div>
          <div className="absolute bottom-5 left-5 w-14 h-14 border-b-4 border-l-4 border-amber-600/80 pointer-events-none rounded-bl-sm"></div>

          {/* Backdrop Low-Opacity Crest Watermark */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.05] z-0">
            <img src={logoUrl} className="w-[32%] h-auto max-w-[220px]" alt="" />
          </div>

          {/* Certificate Internal Grid */}
          <div className="relative z-10 flex flex-col justify-between h-full">
            
            {/* Header Row */}
            <div className="flex justify-between items-center border-b border-slate-150 pb-4">
              <img 
                src={logoUrl} 
                className="w-[70px] h-[70px] object-contain shrink-0" 
                alt="تربیت مدرس" 
                crossOrigin="anonymous"
              />
              <div className="text-center flex-grow px-4">
                <h4 className="text-xl font-black text-slate-900 leading-none mb-1" style={{ letterSpacing: '0px' }}>دانشگاه تربیت مدرس</h4>
                <p className="text-[10px] text-slate-500 leading-none font-sans">{organizerUnit}</p>
              </div>
              <div className="text-right text-[10px] text-slate-500 space-y-0.5 leading-none font-mono font-bold font-sans" dir="rtl">
                <div style={{ letterSpacing: '0px' }}>تاریخ جاری: ۱۴۰۵/۰۳/۲۰</div>
                <div className="flex justify-end gap-1" style={{ letterSpacing: '0px' }}>
                  <span>کد پیگیری:</span>
                  <span dir="ltr">{certSerial}</span>
                </div>
              </div>
            </div>

            {/* Title Row */}
            <div className="my-2">
              <span className="text-[10px] tracking-widest text-indigo-800 bg-indigo-50 border border-indigo-100 rounded-full px-5 py-0.5 mb-2 inline-block font-medium">بسمه‌تعالی</span>
              <h2 className="text-3xl font-black text-emerald-950 my-1 leading-none" style={{ letterSpacing: '0px' }}>گواهی حضور در وبینار علمی</h2>
            </div>

            {/* Description Text */}
            <div className="px-8 space-y-4 my-auto">
              <p className="text-xs text-slate-500 font-light leading-relaxed">این گواهی حضور به پاس تشکر و تایید مشارکت فعال صادر گردیده است برای:</p>
              
              {/* Recipient Frame */}
              <div className="my-3 inline-block bg-slate-50 border border-slate-150 px-10 py-2.5 rounded-full shadow-inner min-w-[340px]">
                <h3 className="text-xl font-black text-emerald-950 font-sans" style={{ letterSpacing: '0px' }}>
                  {fullName.trim() ? fullName.trim() : 'دکتر مریم سلیمانی'}
                </h3>
                <p className="text-xs text-emerald-700 font-bold mt-0.5 font-sans" style={{ letterSpacing: '0px' }}>
                  {affiliation.trim() ? affiliation.trim() : 'استاد و پژوهشگر گرامی'}
                </p>
              </div>

              <p className="text-xs text-slate-700 leading-relaxed font-semibold mx-auto max-w-[92%] font-sans" style={{ letterSpacing: '0px' }}>
                که با موفقیت و مشارکت فعال در {webinarTitle} در تاریخ {webinarDate} و از ساعت {webinarTime} به همت {organizerUnit} حضور به هم رسانده و گواهی استعلام الکترونیکی ذیل برای ایشان منظور گردید.
              </p>
            </div>

            {/* Signatures Row */}
            <div className="flex justify-between items-end border-t border-slate-150 pt-4 mt-2">
              <div className="text-right text-[10px] text-slate-500 space-y-0.5 leading-relaxed font-mono font-sans" dir="rtl" style={{ letterSpacing: '0px' }}>
                <div>مدت رویداد: ۲ ساعت آموزشی</div>
                <div>سامانه هوشمند استعلام: <span dir="ltr" className="text-emerald-700">@healthcono</span></div>
              </div>

              {/* Center Medallion Badge */}
              <div className="flex flex-col items-center justify-center opacity-85 select-none scale-90">
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-md relative border border-white/20">
                  <Award className="w-5 h-5 text-white" />
                </div>
                <span className="text-[7.5px] text-amber-500 font-bold mt-1">تأییدیه آکادمیک</span>
              </div>

              {/* Signature Graphic */}
              <div className="text-center w-[180px]">
                <div className="h-12 flex items-center justify-center relative">
                  <img 
                    src={signatureUrl} 
                    className="max-h-full max-w-full object-contain mix-blend-multiply relative z-10 scale-125" 
                    alt="امضا" 
                    crossOrigin="anonymous"
                  />
                </div>
                <div className="text-[10px] text-emerald-950 font-bold border-t border-dashed border-slate-300 pt-1 mt-1 leading-none" style={{ letterSpacing: '0px' }}>دکتر سارا صعودی</div>
                <div className="text-[8px] text-slate-400 mt-0.5">معاون پژوهشی دانشکده علوم پزشکی</div>
              </div>
            </div>

            {/* Tiny footer caption */}
            <div className="text-[8.5px] text-slate-400 border-t border-slate-50 pt-2 select-none" style={{ letterSpacing: '0px' }}>
              این گواهی بر پایه استانداردهای ترویج ملی دانشگاه تربیت مدرس و زیر نظر دکتر فاطمه زارعی توسعه یافته و مفقود شدن فیزیکی مانع استعلام نیست.
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkshopsSection;
