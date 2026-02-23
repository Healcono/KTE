import React, { useState } from 'react';
import { ChevronDown, BookOpen, Search } from 'lucide-react';
import FadeIn from './ui/FadeIn';

interface GlossaryItem {
  id: number;
  term: string;
  englishTerm: string;
  definition: string;
}

const GLOSSARY_ITEMS: GlossaryItem[] = [
  {
    id: 1,
    term: 'ترجمان دانش',
    englishTerm: 'Knowledge Translation',
    definition: 'ارائه، بیان و انتقال دانش علمی با زبان عمومی و کاربردی برای جامعه'
  },
  {
    id: 2,
    term: 'شکاف شواهد تا عمل',
    englishTerm: 'Evidence-to-Action Gap',
    definition: 'فاصله ای که بین یک نتیجه علمی و استفاده عمومی از آن وجود دارد'
  },
  {
    id: 3,
    term: 'سد های استفاده از علم',
    englishTerm: 'Barriers to knowledge use',
    definition: 'موانعی که مانع از رسیدن شواهد علمی به عمل عمومی می گردد'
  },
  {
    id: 4,
    term: 'استعلام دانش',
    englishTerm: 'knowledge inquiry',
    definition: 'دسترسی تئوری به علوم و شواهد به روز و مبتنی بر نیاز'
  },
  {
    id: 5,
    term: 'رویکردهای ارائه شواهد',
    englishTerm: 'Evidence Provision Approaches',
    definition: 'انواع روش هایی که می تواند شواهد علمی را متناسب با عمل و استفاده عموم ارائه کند'
  },
  {
    id: 6,
    term: 'شکلگیری مفهوم',
    englishTerm: 'Concept Formation',
    definition: 'برآیند روش ها برای ایجاد خروجی نهایی مبتنی بر هدف ترجمان دانش'
  },
  {
    id: 7,
    term: 'مدیریت دانش',
    englishTerm: 'Knowledge Management',
    definition: 'استفاده از تمامی رویکردها و سیاست ها جهت رسیدن به شواهد درست و بهره برداری از دانش'
  },
  {
    id: 8,
    term: 'سیستمهای مبتنی بر دانش',
    englishTerm: 'Knowledge Based Systems',
    definition: 'تمامی ساز و کارهایی که در ایجاد دانش از ابتدا دخیل هستند و در ادامه دانش خروجی می تواند روی آنها و عملکرد آنها تاثیرگذار باشد'
  },
  {
    id: 9,
    term: 'جامعهشناسی دانش و گفتمان',
    englishTerm: 'Sociology of Knowledge and Discourse',
    definition: 'شناخت خلا های موجود در زمینه گفتمان دانش و انتقال آن و بررسی انتخاب رویکرد مبتنی بر ویژگی های جامعه'
  },
  {
    id: 10,
    term: 'پویاییهای اشتراکگذاری دانش در بافتهای سازمانی',
    englishTerm: 'Knowledge Sharing Dynamics in Organizational Contexts',
    definition: 'متغیر بودن روش های ارائه دانش با توجه به نهاد و مخاطب مربوطه و  افزایش میزان تاثیرگذاری با آموزش پویا'
  },
  {
    id: 11,
    term: 'بهرهبرداری از دانش',
    englishTerm: 'knowledge Exploitation',
    definition: 'استفاده از شواهد علمی کسب شده در ابعاد مختلف از جمله بهبود کیفیت زندگی عموم جامعه'
  },
  {
    id: 12,
    term: 'مخازن و مآخذ شواهد',
    englishTerm: 'Evidence Repositories',
    definition: 'مجوعه ارگان ها و نهادهای دولتی و یا خصوصی که منجر به خلق علم، محصول یا ... می گردند'
  },
  {
    id: 13,
    term: 'رویکردهای یادگیری تعاملی',
    englishTerm: 'Interactive Learning Approaches',
    definition: 'مجموعه برنامه ها و استراتژی هایی که می تواند بین تولیدکنندگان شواهد علمی و ذینفعان آن در جامعه ارتباط و انتقال بهتری را منجر گردد'
  },
  {
    id: 14,
    term: 'شبکه سیاستگذاری مبتنی بر شواهد',
    englishTerm: 'Evidence-Informed Policy Network',
    definition: 'برنامه ها و اهداف و روش های ارائه ای که به دنبال ایجاد شواهد علمی، جهت انتقال درست آن به جامعه هدف طراحی می گردد'
  }
];

const GlossarySection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const filteredItems = GLOSSARY_ITEMS.filter(item => 
    item.term.includes(searchTerm) || 
    item.englishTerm.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.definition.includes(searchTerm)
  );

  return (
    <section id="glossary" className="py-24 bg-slate-50 relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-100/40 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-100/40 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <FadeIn className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100/50 text-emerald-700 text-xs font-bold mb-6 border border-emerald-200">
            <BookOpen size={14} />
            <span>واژه‌نامه تخصصی</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-slate-800 mb-6">
            کلیدواژه‌های <span className="text-emerald-600">ترجمان دانش</span>
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto font-light leading-relaxed">
            مجموعه‌ای از تعاریف استاندارد و مفاهیم کلیدی در حوزه ترجمان دانش (Knowledge Translation) جهت یکسان‌سازی ادبیات علمی.
          </p>
        </FadeIn>

        {/* Search Bar */}
        <div className="max-w-md mx-auto mb-12 relative">
            <div className="relative">
                <input 
                    type="text" 
                    placeholder="جستجو در واژگان..." 
                    className="w-full pr-12 pl-4 py-4 rounded-2xl border border-slate-200 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-sm"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            </div>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {filteredItems.map((item, idx) => (
            <FadeIn key={item.id} delay={idx * 50} direction="up">
              <div 
                className={`group bg-white rounded-2xl border transition-all duration-300 overflow-hidden ${
                  openIndex === item.id 
                    ? 'border-emerald-500 shadow-lg shadow-emerald-500/10 ring-1 ring-emerald-500/20' 
                    : 'border-slate-200 hover:border-emerald-300 hover:shadow-md'
                }`}
              >
                <button
                  onClick={() => toggleItem(item.id)}
                  className="w-full flex items-center justify-between p-5 text-right focus:outline-none"
                  aria-expanded={openIndex === item.id}
                >
                  <div className="flex flex-col gap-1">
                    <span className={`font-bold text-lg transition-colors ${openIndex === item.id ? 'text-emerald-700' : 'text-slate-700 group-hover:text-emerald-600'}`}>
                      {item.term}
                    </span>
                    <span className="text-xs text-slate-400 font-mono tracking-wide text-left self-end" dir="ltr">
                      {item.englishTerm}
                    </span>
                  </div>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 shrink-0 mr-4 ${
                    openIndex === item.id ? 'bg-emerald-100 text-emerald-600 rotate-180' : 'bg-slate-100 text-slate-400 group-hover:bg-emerald-50 group-hover:text-emerald-500'
                  }`}>
                    <ChevronDown size={18} />
                  </div>
                </button>
                
                <div 
                  className={`transition-all duration-300 ease-in-out overflow-hidden ${
                    openIndex === item.id ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="p-5 pt-0 text-slate-600 text-sm leading-8 border-t border-dashed border-emerald-100 bg-emerald-50/30">
                    <p>{item.definition}</p>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
          
          {filteredItems.length === 0 && (
            <div className="text-center py-10 text-slate-400">
                <p>نتیجه‌ای یافت نشد.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default GlossarySection;
