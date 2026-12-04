
import React, { useState, useMemo } from 'react';
import FadeIn from './ui/FadeIn';
import ImpactEvaluationChecklist from './ImpactEvaluationChecklist';
import { 
  CheckCircle2, Info, Lightbulb, ArrowLeft, 
  Zap, Target, RotateCcw, Printer, ClipboardCheck, Compass
} from 'lucide-react';

interface Option {
  id: string;
  label: string;
  weights: Record<string, number>;
}

interface Category {
  id: number;
  title: string;
  type: 'checkbox' | 'radio';
  options: Option[];
}

const KTE_CATEGORIES: Category[] = [
  {
    id: 1,
    title: '۱. ماهیت مسئله پژوهش',
    type: 'checkbox',
    options: [
      { id: 'p1', label: 'مسئله یک مشکل واقعی در نظام سلامت است', weights: { iKT: 2, Exchange: 1 } },
      { id: 'p2', label: 'نتایج قابلیت استفاده عملی دارند', weights: { Push: 2, Pull: 1 } },
      { id: 'p3', label: 'مخاطب نهایی مشخص است', weights: { Push: 1, iKT: 1 } },
    ]
  },
  {
    id: 2,
    title: '۲. مرحله استفاده از دانش',
    type: 'radio',
    options: [
      { id: 's1', label: 'تولید شواهد جدید', weights: { EndOfGrant: 3 } },
      { id: 's2', label: 'بهبود تصمیم‌گیری یا عمل', weights: { Pull: 2, Exchange: 1 } },
      { id: 's3', label: 'تغییر رفتار حرفه‌ای', weights: { iKT: 2, Push: 2 } },
      { id: 's4', label: 'تولید محصول', weights: { Push: 3, Exchange: 2 } },
    ]
  },
  {
    id: 3,
    title: '۳. ذی‌نفعان و کاربران دانش',
    type: 'checkbox',
    options: [
      { id: 'st1', label: 'کاربران دانش شناسایی شده‌اند', weights: { iKT: 1, Push: 1 } },
      { id: 'st2', label: 'امکان ارتباط مستقیم وجود دارد', weights: { iKT: 2, Exchange: 2 } },
      { id: 'st3', label: 'تمایل به مشارکت دارند', weights: { iKT: 3, Exchange: 2 } },
    ]
  },
  {
    id: 4,
    title: '۴. سطح تصمیم‌گیری',
    type: 'checkbox',
    options: [
      { id: 'l1', label: 'بالینی', weights: { Push: 2 } },
      { id: 'l2', label: 'مدیریتی', weights: { Pull: 2, Exchange: 1 } },
      { id: 'l3', label: 'سیاست‌گذاری', weights: { Pull: 3, Exchange: 1 } },
      { id: 'l4', label: 'جامعه / بیمار', weights: { Push: 1, iKT: 1 } },
    ]
  },
  {
    id: 5,
    title: '۵. منابع و زمان',
    type: 'radio',
    options: [
      { id: 'r1', label: 'محدود', weights: { EndOfGrant: 3, Push: 1 } },
      { id: 'r2', label: 'متوسط', weights: { Push: 2, Pull: 1 } },
      { id: 'r3', label: 'کافی', weights: { iKT: 3, Exchange: 3 } },
    ]
  },
  {
    id: 6,
    title: '۶. نوع خروجی مورد انتظار',
    type: 'radio',
    options: [
      { id: 'o1', label: 'فقط مقاله علمی', weights: { EndOfGrant: 5 } },
      { id: 'o2', label: 'مقاله + محصول کاربردی', weights: { Push: 3, iKT: 2 } },
      { id: 'o3', label: 'فقط محصول کاربردی', weights: { Push: 4 } },
    ]
  },
  {
    id: 7,
    title: '۷. ملاحظات اخلاقی و علمی',
    type: 'checkbox',
    options: [
      { id: 'e1', label: 'ساده‌سازی بدون تحریف ممکن است', weights: { Push: 2 } },
      { id: 'e2', label: 'تعارض منافع مدیریت شده است', weights: { Pull: 1, iKT: 1 } },
      { id: 'e3', label: 'پیام‌ها مبتنی بر شواهد معتبرند', weights: { Push: 2, EndOfGrant: 1 } },
    ]
  }
];

const STRATEGIES = {
  EndOfGrant: {
    title: 'End-of-grant KT',
    desc: 'مجموعه فعالیت‌هایی که پس از پایان پژوهش برای انتشار و انتقال نتایج انجام می‌شود. خروجی‌های رایج: مقاله علمی، گزارش سیاستی، وبینار و کنفرانس.',
    color: 'bg-slate-100 text-slate-700 border-slate-200'
  },
  iKT: {
    title: 'Integrated KT (iKT)',
    desc: 'درگیر کردن کاربران دانش در تمام مراحل پژوهش، از طرح سؤال تا تفسیر نتایج. مناسب برای پژوهش‌های کاربردی و سیاست‌محور.',
    color: 'bg-emerald-100 text-emerald-800 border-emerald-200'
  },
  Push: {
    title: 'Push strategies',
    desc: 'تولید فعال و هدفمند دانش برای رساندن آن به تصمیم‌گیرندگان. ابزارها: Policy Brief، Guideline و اینفوگرافیک.',
    color: 'bg-blue-100 text-blue-800 border-blue-200'
  },
  Pull: {
    title: 'Pull strategies',
    desc: 'افزایش توان مخاطبان برای جستجو، درک و استفاده از شواهد علمی. ابزارها: پایگاه داده شواهد و داشبوردهای مدیریتی.',
    color: 'bg-amber-100 text-amber-800 border-amber-200'
  },
  Exchange: {
    title: 'Exchange strategies',
    desc: 'تعامل مستمر و دوسویه بین تولیدکنندگان و کاربران دانش برای مسائل پیچیده و زمینه‌محور سلامت. ابزارها: کارگاه‌های مشترک و شبکه‌های یادگیری.',
    color: 'bg-purple-100 text-purple-800 border-purple-200'
  }
};

const FrameworkSection: React.FC = () => {
  const [activeChecklist, setActiveChecklist] = useState<'evaluation' | 'strategy'>('evaluation');
  const [selections, setSelections] = useState<Record<string, boolean | string>>({});
  const [activeCategory, setActiveCategory] = useState<number | null>(1);

  const handleToggle = (catId: number, optId: string, isRadio: boolean) => {
    setSelections(prev => {
      const newSelections = { ...prev };
      if (isRadio) {
        const cat = KTE_CATEGORIES.find(c => c.id === catId);
        cat?.options.forEach(opt => delete newSelections[opt.id]);
        newSelections[optId] = true;
      } else {
        if (newSelections[optId]) delete newSelections[optId];
        else newSelections[optId] = true;
      }
      return newSelections;
    });
  };

  const handleReset = () => {
    setSelections({});
    setActiveCategory(1);
  };

  const handlePrint = () => {
    window.print();
  };

  const recommendation = useMemo(() => {
    const scores: Record<string, number> = {
      EndOfGrant: 0,
      iKT: 0,
      Push: 0,
      Pull: 0,
      Exchange: 0
    };

    Object.keys(selections).forEach(optId => {
      KTE_CATEGORIES.forEach(cat => {
        const opt = cat.options.find(o => o.id === optId);
        if (opt) {
          Object.entries(opt.weights).forEach(([strat, weight]) => {
            scores[strat] += weight;
          });
        }
      });
    });

    const topStrategy = Object.entries(scores).reduce((a, b) => a[1] > b[1] ? a : b);
    return Object.keys(selections).length >= 5 && topStrategy[1] > 0 ? topStrategy[0] : null;
  }, [selections]);

  return (
    <section id="framework" className="container mx-auto px-6 mb-24 py-12">
      {/* Section Header & Segmented Switcher */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-6 border-b border-slate-200 print-hide">
        <div>
          <p className="text-xs font-bold text-emerald-700 mb-2">
            ابزارهای سنجش و تصمیم‌گیری · ترجمان دانش
          </p>
          <h2 className="text-2xl md:text-3xl font-black text-slate-900">
            چک‌لیست‌های تخصصی ترجمان دانش
          </h2>
        </div>

        <div className="inline-flex items-center gap-1.5 p-1.5 bg-slate-100 rounded-2xl border border-slate-200 self-start md:self-auto">
          <button
            type="button"
            onClick={() => setActiveChecklist('evaluation')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer ${
              activeChecklist === 'evaluation'
                ? 'bg-emerald-700 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
            }`}
          >
            <ClipboardCheck className="w-4 h-4" />
            <span>ارزیابی اثر از منظر ترجمان دانش</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveChecklist('strategy')}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer ${
              activeChecklist === 'strategy'
                ? 'bg-emerald-700 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
            }`}
          >
            <Compass className="w-4 h-4" />
            <span>انتخاب رویکرد ترجمان دانش</span>
          </button>
        </div>
      </div>

      {activeChecklist === 'evaluation' ? (
        <ImpactEvaluationChecklist />
      ) : (
      <div className="flex flex-col lg:flex-row gap-12">
        
        {/* Left Side: Content & Info */}
        <div className="lg:w-2/5 print-hide">
          <FadeIn direction="right">
            <span className="inline-block px-4 py-1.5 bg-emerald-100 text-emerald-800 rounded-lg text-xs font-bold mb-6 italic">
              KTE Framework & Assistant
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-slate-800 leading-tight">
              چک‌لیست هوشمند انتخاب <br/>
              <span className="text-emerald-600">رویکرد ترجمان دانش</span>
            </h2>
            <p className="leading-loose text-slate-600 text-justify mb-8 font-light">
              این ابزار هوشمند بر اساس متغیرهای کلیدی پژوهش شما، بهترین استراتژی انتقال دانش را پیشنهاد می‌دهد. با تکمیل چک‌لیست روبرو، می‌توانید خروجی تحلیل شده را به صورت PDF دریافت کنید.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 bg-white rounded-2xl border border-slate-100 shadow-sm">
                <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600 shrink-0">
                  <Zap size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-sm mb-1">منطق تحلیل پویا</h4>
                  <p className="text-xs text-slate-500">پیشنهادات بر اساس وزن‌دهی تخصصی به گزینه‌ها تولید می‌شوند.</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 bg-white rounded-2xl border border-slate-100 shadow-sm">
                <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 shrink-0">
                  <Target size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-sm mb-1">خروجی استاندارد</h4>
                  <p className="text-xs text-slate-500">امکان چاپ گزارش برای ضمیمه کردن به پروپوزال نهایی.</p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Right Side: The Interactive Panel */}
        <div className="lg:w-3/5 print-area">
          <FadeIn direction="left">
            <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200 border border-slate-100 overflow-hidden print:border-none print:shadow-none">
              
              {/* Panel Header */}
              <div className="bg-emerald-950 p-8 text-white flex justify-between items-center">
                <div>
                  <h3 className="text-xl font-bold flex items-center gap-2">
                    <CheckCircle2 className="text-emerald-400" />
                    چک‌لیست تخصصی KTE
                  </h3>
                  <p className="text-slate-400 text-xs mt-1">طراحی شده بر اساس مدل‌های انتقال دانش علوم پزشکی</p>
                </div>
                <button 
                  onClick={handleReset}
                  className="p-2 hover:bg-white/10 rounded-full transition-colors flex items-center gap-2 text-xs text-slate-300 print:hidden"
                  title="بازنشانی چک‌لیست"
                >
                  <RotateCcw size={16} />
                  بازنشانی
                </button>
              </div>

              {/* Checklist Categories */}
              <div className="p-8 max-h-[500px] overflow-y-auto custom-scrollbar print:max-h-none print:overflow-visible">
                <div className="space-y-4">
                  {KTE_CATEGORIES.map((cat) => (
                    <div key={cat.id} className="border border-slate-100 rounded-2xl overflow-hidden bg-slate-50/50 print:bg-transparent">
                      <button 
                        onClick={() => setActiveCategory(activeCategory === cat.id ? null : cat.id)}
                        className={`w-full flex items-center justify-between p-5 text-right transition-colors print:bg-slate-50 ${activeCategory === cat.id ? 'bg-emerald-50 text-emerald-700' : 'hover:bg-slate-100 text-slate-700'}`}
                      >
                        <span className="font-bold text-sm">{cat.title}</span>
                        <ArrowLeft className={`w-4 h-4 transition-transform duration-300 print:hidden ${activeCategory === cat.id ? '-rotate-90' : ''}`} />
                      </button>
                      
                      <div className={`p-5 bg-white border-t border-slate-100 grid gap-3 animate-fadeIn print:block ${activeCategory === cat.id ? 'block' : 'hidden print:block'}`}>
                        {cat.options.map((opt) => (
                          <label 
                            key={opt.id} 
                            className={`flex items-center gap-3 p-3 rounded-xl border transition-all cursor-pointer ${selections[opt.id] ? 'bg-emerald-50 border-emerald-200' : 'bg-transparent border-slate-50 hover:border-emerald-100'}`}
                          >
                            <input 
                              type={cat.type === 'radio' ? 'radio' : 'checkbox'} 
                              name={`cat-${cat.id}`}
                              checked={!!selections[opt.id]}
                              onChange={() => handleToggle(cat.id, opt.id, cat.type === 'radio')}
                              className="w-5 h-5 accent-emerald-600 rounded cursor-pointer print:accent-black"
                            />
                            <span className={`text-sm ${selections[opt.id] ? 'text-emerald-900 font-medium' : 'text-slate-600'}`}>{opt.label}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommendation Footer / Print Area */}
              <div className="p-8 bg-slate-50 border-t border-slate-200 print:bg-white print:border-t-4 print:border-slate-900">
                {recommendation ? (
                  <div className={`p-6 rounded-[2rem] border transition-all duration-500 animate-slideUp ${(STRATEGIES as any)[recommendation].color}`}>
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-3">
                        <Lightbulb className="w-6 h-6 animate-bounce print:animate-none" />
                        <h4 className="text-lg font-black uppercase">رویکرد پیشنهادی: {(STRATEGIES as any)[recommendation].title}</h4>
                      </div>
                      <button 
                        onClick={handlePrint}
                        className="bg-white/50 hover:bg-white p-2 rounded-xl transition-all shadow-sm flex items-center gap-2 text-xs font-bold border border-current/10 print:hidden"
                      >
                        <Printer size={16} />
                        چاپ / دریافت PDF
                      </button>
                    </div>
                    <p className="text-sm leading-loose mb-2 text-justify">
                      {(STRATEGIES as any)[recommendation].desc}
                    </p>
                    <div className="hidden print:block mt-8 pt-8 border-t border-slate-300 text-[10px] text-slate-500 text-center">
                      تحلیل شده توسط سامانه تخصصی ترجمان دانش - دانشگاه تربیت مدرس
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8 text-slate-400 border-2 border-dashed border-slate-200 rounded-[2rem] print:hidden">
                    <Info className="mx-auto mb-2 opacity-50" />
                    <p className="text-sm">برای دریافت پیشنهاد نهایی و امکان چاپ، حداقل ۵ گزینه را انتخاب کنید.</p>
                  </div>
                )}
              </div>
            </div>
          </FadeIn>
        </div>

      </div>
      )}
    </section>
  );
};

export default FrameworkSection;
