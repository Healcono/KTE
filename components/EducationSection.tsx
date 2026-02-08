import React, { useState } from 'react';
import FadeIn from './ui/FadeIn';
import { 
  BookOpen, Target, Settings, ArrowLeft, 
  ChevronLeft, FileText, Share2, Bookmark,
  CheckCircle2, Info, ExternalLink
} from 'lucide-react';

interface Article {
  id: string;
  title: string;
  category: string;
  summary: string;
  icon: any;
  date: string;
  content: React.ReactNode;
}

const EducationSection: React.FC = () => {
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);

  const articles: Article[] = [
    {
      id: 'kte-intro',
      title: 'ترجمه و تبادل دانش (KTE): پلی میان تولید شواهد و ارتقای نظام سلامت',
      category: 'مبانی نظری',
      date: 'بهمن ۱۴۰۲',
      icon: BookOpen,
      summary: 'چالش اصلی علوم پزشکی تنها تولید دانش نیست، بلکه چگونگی انتقال این دانش به بطن سیاست‌گذاری و بالین است.',
      content: (
        <div className="space-y-8 text-slate-700 leading-loose text-justify">
          <p className="text-lg text-slate-600 font-light border-r-4 border-emerald-500 pr-4 bg-emerald-50/50 py-4">
            در دنیای امروز، مفهوم ترجمه و تبادل دانش (Knowledge Translation and Exchange) که به اختصار KTE نامیده می‌شود، پاسخی استراتژیک به شکاف عمیق میان «آنچه می‌دانیم» و «آنچه انجام می‌دهیم» است.
          </p>

          <section>
            <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-sm">۱</span>
              تعاریف و مبانی نظری
            </h3>
            <p className="mb-4">
              طبق تعریف مؤسسات تحقیقات سلامت کانادا (CIHR)، این مفهوم یک فرایند پویا، تعاملی و تکرارشونده است که شامل چهار رکن اصلی می‌باشد:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { t: 'سنتز دانش (Synthesis)', d: 'تجمیع یافته‌ها برای رسیدن به یک نتیجه واحد.' },
                { t: 'انتشار (Dissemination)', d: 'رساندن پیام به مخاطب هدف.' },
                { t: 'تبادل (Exchange)', d: 'تعامل دوجانبه بین پژوهشگر و کاربر.' },
                { t: 'کاربرد اخلاق‌مدار', d: 'پیاده‌سازی عملی شواهد در چارچوب‌های اخلاقی.' }
              ].map((item, i) => (
                <div key={i} className="p-4 bg-white border border-slate-100 rounded-xl shadow-sm">
                  <h4 className="font-bold text-emerald-700 text-sm mb-1">{item.t}</h4>
                  <p className="text-xs text-slate-500">{item.d}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm italic text-slate-500">
              <Info size={14} className="inline ml-1 text-emerald-600" />
              نکته کلیدی: KTE فراتر از انتقال یک‌سویه (Transfer) است و بر مشارکت فعال ذی‌نفعان تأکید دارد.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-sm">۲</span>
              تمایز مفهومی؛ KTE در برابر واژگان مشابه
            </h3>
            <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
              <table className="w-full text-sm">
                <thead className="bg-slate-50 text-slate-900">
                  <tr>
                    <th className="p-4 text-right font-bold border-b border-slate-200">مفهوم</th>
                    <th className="p-4 text-right font-bold border-b border-slate-200">رویکرد اصلی</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                  <tr>
                    <td className="p-4 font-bold text-emerald-700">Knowledge Dissemination</td>
                    <td className="p-4">انتقال یک‌سویه و غیرفعال یافته‌ها (مانند چاپ مقاله).</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-bold text-emerald-700">Knowledge Transfer</td>
                    <td className="p-4">انتقال خطی دانش از تولیدکننده به مصرف‌کننده.</td>
                  </tr>
                  <tr className="bg-emerald-50/30">
                    <td className="p-4 font-bold text-emerald-800">KTE</td>
                    <td className="p-4 font-medium">فرایند دوسویه، مشارکتی و زمینه‌محور (Context-bound).</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-bold text-emerald-700">Implementation Science</td>
                    <td className="p-4">مطالعه علمی متدولوژی‌ها برای اجرای مداخلات در محیط‌های واقعی.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-sm">۳</span>
              راهبردهای عملیاتی در ترجمه دانش
            </h3>
            <div className="space-y-4">
              <div className="p-5 bg-slate-50 rounded-2xl">
                <h4 className="font-black text-slate-800 mb-2">الف) رویکردهای زمانی</h4>
                <ul className="list-disc pr-5 space-y-2 text-sm">
                  <li><span className="font-bold">End-of-grant KT:</span> فعالیت‌هایی که پس از اتمام پروژه برای معرفی نتایج انجام می‌شود.</li>
                  <li><span className="font-bold">Integrated KT (iKT):</span> مشارکت دادن کاربران نهایی از لحظه نگارش پروپوزال.</li>
                </ul>
              </div>
              <div className="p-5 bg-slate-50 rounded-2xl">
                <h4 className="font-black text-slate-800 mb-2">ب) استراتژی‌های اجرایی</h4>
                <ul className="list-disc pr-5 space-y-2 text-sm">
                  <li><span className="font-bold">Push (فشار):</span> پژوهشگر دانش را تولید و به سمت مخاطب هدایت می‌کند.</li>
                  <li><span className="font-bold">Pull (ککش):</span> توانمندسازی مدیران برای جستجو و استفاده از شواهد.</li>
                  <li><span className="font-bold">Exchange (تبادل):</span> ایجاد شبکه‌های نخبگانی برای تعامل مستمر.</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-sm">۴</span>
              چارچوب‌ها و مدل‌های مرجع
            </h3>
            <p className="mb-4 text-sm">مشهورترین مدل‌های اعتبارسنجی شده برای پیاده‌سازی علمی KTE:</p>
            <div className="flex flex-wrap gap-2">
              {['مدل KTA (Graham et al)', 'چارچوب PARIHS', 'مدل RE-AIM'].map((model, idx) => (
                <span key={idx} className="px-4 py-2 bg-white border border-emerald-100 text-emerald-700 rounded-full text-xs font-bold shadow-sm">
                  {model}
                </span>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-sm">۵</span>
              بروندادها و ابزارهای نوین KTE
            </h3>
            <p className="mb-4">برای اثرگذاری حداکثری، دانش باید به فرمت‌های زیر ترجمه شود:</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { t: 'Policy Briefs', icon: FileText },
                { t: 'Decision Aids', icon: Target },
                { t: 'Infographics', icon: Share2 },
                { t: 'Toolkits', icon: Settings }
              ].map((tool, i) => (
                <div key={i} className="flex flex-col items-center justify-center p-4 rounded-2xl border border-slate-100 bg-white hover:border-emerald-500 transition-colors group">
                  <tool.icon className="w-6 h-6 text-slate-400 group-hover:text-emerald-600 mb-2" />
                  <span className="text-[10px] font-bold text-slate-600">{tool.t}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="pt-8 border-t border-slate-100">
            <h4 className="text-lg font-bold text-slate-900 mb-4">نتیجه‌گیری</h4>
            <p className="text-sm leading-relaxed mb-6">
              ترجمه و تبادل دانش (KTE) حلقه مفقوده در زنجیره ارزش پژوهش‌های سلامت است. گذار از «پژوهش برای پژوهش» به سمت «پژوهش برای تاثیرگذاری»، نیازمند تغییر پارادایم در دانشگاه‌ها و سازمان‌های بهداشتی است تا شواهد علمی به جای بایگانی شدن در کتابخانه‌ها، به ابزاری برای نجات جان انسان‌ها تبدیل شوند.
            </p>
            <div className="bg-slate-900 text-white p-6 rounded-[2rem]">
               <h5 className="text-xs font-bold text-emerald-400 mb-3 uppercase tracking-widest">منابع پیشنهادی برای مطالعه:</h5>
               <ul className="space-y-2 text-[11px] text-slate-300">
                 <li className="flex items-center gap-2">
                   <ExternalLink size={12} />
                   Graham, I. D., et al. (2006). Lost in knowledge translation: Time for a map
                 </li>
                 <li className="flex items-center gap-2">
                   <ExternalLink size={12} />
                   Canadian Institutes of Health Research (CIHR). Knowledge Translation Definition.
                 </li>
               </ul>
            </div>
          </section>
        </div>
      )
    }
  ];

  const selectedArticle = articles.find(a => a.id === selectedArticleId);

  return (
    <section id="edu" className="container mx-auto px-6 py-24 min-h-[600px]">
      {!selectedArticle ? (
        <>
          <FadeIn className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">مطالب آموزشی</h2>
            <p className="text-slate-500 text-lg">مفاهیم پایه و تعاریف استاندارد ترجمان دانش</p>
            <div className="w-24 h-1 bg-emerald-500 mx-auto mt-6 rounded-full"></div>
          </FadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {articles.map((article, idx) => (
              <FadeIn key={article.id} delay={idx * 100} direction="up">
                <div 
                  onClick={() => setSelectedArticleId(article.id)}
                  className="group bg-white p-8 rounded-[2.5rem] shadow-lg shadow-slate-200/50 border border-slate-100 hover:border-emerald-300 hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 cursor-pointer flex flex-col md:flex-row gap-6"
                >
                  <div className="w-20 h-20 bg-emerald-50 rounded-3xl flex items-center justify-center shrink-0 group-hover:bg-emerald-600 transition-colors duration-500">
                    <article.icon className="w-10 h-10 text-emerald-600 group-hover:text-white transition-colors" />
                  </div>
                  <div className="flex flex-col">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-[10px] font-bold uppercase">{article.category}</span>
                      <span className="text-[10px] text-slate-400">{article.date}</span>
                    </div>
                    <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-emerald-700 transition-colors leading-snug">
                      {article.title}
                    </h3>
                    <p className="text-sm text-slate-500 line-clamp-2 mb-4 font-light">
                      {article.summary}
                    </p>
                    <div className="mt-auto flex items-center gap-2 text-emerald-600 font-bold text-xs">
                      ادامه مطلب
                      <ChevronLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
            
            {/* Future Placeholder Card */}
            <FadeIn delay={200} direction="up">
              <div className="h-full bg-slate-50 border-2 border-dashed border-slate-200 rounded-[2.5rem] flex flex-col items-center justify-center p-12 text-center group grayscale opacity-50">
                <div className="w-16 h-16 bg-slate-200 rounded-full flex items-center justify-center mb-4">
                  <Bookmark className="w-8 h-8 text-slate-400" />
                </div>
                <h3 className="text-lg font-bold text-slate-400">مطالب جدید به زودی</h3>
                <p className="text-xs text-slate-300 mt-2">مقالات تخصصی در حوزه‌های بالینی و مدیریتی در حال تدوین است.</p>
              </div>
            </FadeIn>
          </div>
        </>
      ) : (
        <FadeIn direction="none" className="max-w-4xl mx-auto">
          <button 
            onClick={() => setSelectedArticleId(null)}
            className="flex items-center gap-2 text-sm text-emerald-600 font-bold mb-8 hover:gap-4 transition-all"
          >
            <ArrowLeft size={18} className="rotate-180" />
            بازگشت به لیست مطالب
          </button>

          <div className="bg-white rounded-[3rem] shadow-2xl border border-slate-100 overflow-hidden">
            <div className="bg-slate-900 p-12 text-white relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl"></div>
              <div className="relative z-10">
                <span className="inline-block px-4 py-1.5 bg-emerald-600 text-white rounded-full text-[10px] font-black mb-6 uppercase tracking-widest">
                  {selectedArticle.category}
                </span>
                <h1 className="text-3xl md:text-4xl font-black leading-tight mb-6">
                  {selectedArticle.title}
                </h1>
                <div className="flex items-center gap-6 text-slate-400 text-xs font-light">
                  <span className="flex items-center gap-2"><FileText size={14} /> زمان مطالعه: ۸ دقیقه</span>
                  <span className="flex items-center gap-2"><CheckCircle2 size={14} /> تأیید شده توسط دپارتمان</span>
                </div>
              </div>
            </div>

            <div className="p-8 md:p-12">
              {selectedArticle.content}
            </div>
          </div>
        </FadeIn>
      )}
    </section>
  );
};

export default EducationSection;