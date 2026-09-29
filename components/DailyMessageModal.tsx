import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, Sparkles, ChevronRight, ChevronLeft, 
  Copy, Check, Quote, Calendar, Shuffle 
} from 'lucide-react';

export interface DailyMessage {
  id: number;
  title: string;
  category: string;
  citation: string;
  icon?: string;
}

export const DAILY_MESSAGES: DailyMessage[] = [
  {
    id: 1,
    title: 'فیلتر سیگار؛ زباله‌ای کوچک با آلودگی ماندگار',
    category: 'بهداشت محیط و بازیافت',
    citation: 'Yazdani E, Shekoohiyan S, Moussavi Gh. Investigation of Hydrothermal Carbonization Process for Optimizing Hydrochar Production from Cigarette Filter Waste. Journal of Research in Environmental Health. 2026;11(4):33–56.',
    icon: '🌿'
  },
  {
    id: 2,
    title: 'آنتی‌بادی توکسوپلاسموزیس در بیماران مبتلا به سکته قلبی بیشتر از افراد سالم مشاهده شد.',
    category: 'بیماری‌های قلب و عروق و انگل‌شناسی',
    citation: 'Gohari O, Dalimi A, Pirestani M. Toxoplasma infection in patients with myocardial infarction. Wien Klin Wochenschr. 2020.',
    icon: '🫀'
  },
  {
    id: 3,
    title: 'رفتار رانندگی فقط بر مصرف سوخت اثر نمی‌گذارد؛ می‌تواند در میزان انتشار آلاینده‌ها نیز نقش داشته باشد.',
    category: 'ارتقای سلامت و بهداشت هوا',
    citation: 'Mokhtari M, Amin Shokravi F, Shahbazi H. Scientific Reports. 2025.',
    icon: '🚗'
  },
  {
    id: 4,
    title: 'برخی داروهای ضدسرطان می‌توانند اثر داروهای ضدقارچ را افزایش دهند',
    category: 'قارچ‌شناسی پزشکی و داروشناسی',
    citation: 'Amirzadeh-Ghasemi F, Ghazvini RD, Khodavaisy S, Hashemi SJ, Ahmadi A, Ardi P, Abastabar M, Roostaei D, Rafat Z. Investigation of the antifungal activity of panobinostat, tamoxifen, and miltefosine alone and in combination with some conventional antifungal drugs against fluconazole-resistant Candida species. Iranian Journal of Microbiology. 2025 Oct;17(5):848.',
    icon: '💊'
  }
];

interface DailyMessageModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const DailyMessageModal: React.FC<DailyMessageModalProps> = ({ isOpen, onClose }) => {
  // محاسبه ایندکس روز جاری بر اساس روز سال تا هر روز یک پیام به صورت خودکار انتخاب شود
  const getTodayIndex = () => {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    const diff = now.getTime() - start.getTime();
    const oneDay = 1000 * 60 * 60 * 24;
    const dayOfYear = Math.floor(diff / oneDay);
    return dayOfYear % DAILY_MESSAGES.length;
  };

  const [currentIndex, setCurrentIndex] = useState(getTodayIndex());
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setCurrentIndex(getTodayIndex());
      setCopied(false);
    }
  }, [isOpen]);

  const currentMsg = DAILY_MESSAGES[currentIndex];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % DAILY_MESSAGES.length);
    setCopied(false);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + DAILY_MESSAGES.length) % DAILY_MESSAGES.length);
    setCopied(false);
  };

  const handleRandom = () => {
    let nextIdx = Math.floor(Math.random() * DAILY_MESSAGES.length);
    if (nextIdx === currentIndex) {
      nextIdx = (currentIndex + 1) % DAILY_MESSAGES.length;
    }
    setCurrentIndex(nextIdx);
    setCopied(false);
  };

  const handleCopy = () => {
    const textToCopy = `${currentMsg.title}\n\nمنبع:\n${currentMsg.citation}\n\n— سامانه ترجمان دانش (KTETMU)`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4 animate-fadeIn">
      {/* Container */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 20 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className="bg-white rounded-[2.5rem] w-full max-w-2xl overflow-hidden shadow-2xl border border-emerald-100 flex flex-col relative"
        dir="rtl"
      >
        {/* Header decoration */}
        <div className="bg-gradient-to-l from-emerald-700 via-emerald-600 to-teal-700 text-white p-6 sm:p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
          
          <div className="flex items-center justify-between relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-white border border-white/20">
                <Sparkles size={20} />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-200 block">دانش به زبان ساده</span>
                <h3 className="text-xl sm:text-2xl font-black text-white">پیام علمی روز</h3>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-9 h-9 rounded-xl bg-black/20 hover:bg-black/40 text-white flex items-center justify-center transition-colors"
              aria-label="بستن"
            >
              <X size={20} />
            </button>
          </div>

          <div className="flex items-center justify-between text-xs text-emerald-100 mt-4 pt-3 border-t border-white/15">
            <span className="flex items-center gap-1">
              <Calendar size={13} />
              یافته‌های پژوهشی مستخرج از مقالات معتبر
            </span>
            <span className="bg-emerald-800/60 px-2.5 py-0.5 rounded-full text-[11px] font-bold">
              پیام {currentIndex + 1} از {DAILY_MESSAGES.length}
            </span>
          </div>
        </div>

        {/* Content Body with flip/fade card effect */}
        <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between min-h-[300px] bg-slate-50/50">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentMsg.id}
              initial={{ opacity: 0, x: 20, rotateY: 10 }}
              animate={{ opacity: 1, x: 0, rotateY: 0 }}
              exit={{ opacity: 0, x: -20, rotateY: -10 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm flex flex-col justify-between"
            >
              <div>
                {/* Category & Icon */}
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/60">
                    <span>{currentMsg.icon || '🔬'}</span>
                    <span>{currentMsg.category}</span>
                  </span>

                  <Quote className="text-emerald-200" size={28} />
                </div>

                {/* Main Plain-Language Message */}
                <h4 className="text-lg sm:text-xl font-bold text-slate-800 leading-relaxed text-right mb-6">
                  {currentMsg.title}
                </h4>
              </div>

              {/* Scientific Citation in Gray Text */}
              <div className="pt-4 border-t border-slate-100 mt-2">
                <span className="text-[11px] font-bold text-slate-400 block mb-1">منبع و استناد علمی (Citation):</span>
                <p 
                  className="text-xs text-slate-500 font-sans leading-relaxed tracking-wide text-left bg-slate-50 p-3.5 rounded-xl border border-slate-200/60 select-all" 
                  dir="ltr"
                >
                  {currentMsg.citation}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Action Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 mt-6 pt-4 border-t border-slate-200/60">
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrev}
                className="w-10 h-10 rounded-xl bg-white hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 border border-slate-200 flex items-center justify-center transition-colors shadow-sm"
                title="پیام قبلی"
              >
                <ChevronRight size={18} />
              </button>
              <button
                onClick={handleNext}
                className="w-10 h-10 rounded-xl bg-white hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 border border-slate-200 flex items-center justify-center transition-colors shadow-sm"
                title="پیام بعدی"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={handleRandom}
                className="px-3 h-10 rounded-xl bg-white hover:bg-emerald-50 text-slate-600 hover:text-emerald-700 border border-slate-200 flex items-center gap-1.5 text-xs font-bold transition-colors shadow-sm"
                title="یک پیام تصادفی دیگر"
              >
                <Shuffle size={14} />
                <span>تصادفی</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleCopy}
                className={`px-4 h-10 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-sm ${
                  copied 
                    ? 'bg-emerald-600 text-white shadow-emerald-600/30' 
                    : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200'
                }`}
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                <span>{copied ? 'کپی شد!' : 'اشتراک / کپی پیام'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="bg-slate-100 px-6 py-3 text-center text-[11px] text-slate-500 border-t border-slate-200">
          هدف ترجمان دانش، تبدیل شواهد علمی به گزاره‌های قابل درک و کاربردی برای ارتقای سلامت جامعه است.
        </div>
      </motion.div>
    </div>
  );
};

export default DailyMessageModal;
