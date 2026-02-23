import React, { useState } from 'react';
import FadeIn from './ui/FadeIn';
import { Book, FileText, Library, Image, Info, ExternalLink, X } from 'lucide-react';

interface LibraryItem {
  id: number;
  title: string;
  description: string;
  icon: any;
  link: string;
  content?: React.ReactNode;
}

const LIBRARY_ITEMS: LibraryItem[] = [
  {
    id: 1,
    title: 'راهنمای گام‌به‌گام KTE',
    description: 'راهنمایی گام‌به‌گام برای پژوهشگران جهت کاربردی‌سازی نتایج پژوهش در محیط واقعی.',
    icon: Book,
    link: '#'
  },
  {
    id: 2,
    title: 'نگارش خلاصه‌های سیاستی',
    description: 'تبدیل یافته‌های علمی پیچیده به توصیه‌های اجرایی و قابل فهم برای مدیران ارشد.',
    icon: FileText,
    link: '#',
    content: (
      <div className="space-y-6 text-justify leading-loose" dir="rtl">
        <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100 mb-6">
          <h4 className="font-bold text-emerald-800 mb-2">راهنمای گام‌به‌گام و استاندارد برای تدوین خلاصه سیاستی</h4>
          <p className="text-sm text-emerald-700">بر اساس منابع معتبر داخلی و بین‌المللی | مناسب برای محققان، اساتید و دانشجویان</p>
        </div>

        <section>
          <h3 className="text-lg font-bold text-slate-800 mb-3 border-b pb-2">مقدمه: خلاصه سیاستی چیست؟</h3>
          <p className="text-sm text-slate-600">
            خلاصه سیاستی یک ابزار ارتباطی کوتاه و متمرکز است که یافته‌های پژوهش را به زبانی ساده و کاربردی برای سیاستگذاران، مدیران و ذینفعان غیرمتخصص ارائه می‌دهد. هدف اصلی آن، کمک به تصمیم‌گیری آگاهانه از شواهد (Evidence-Informed Policymaking) است. یک خلاصه سیاستی خوب باید به گونه‌ای نوشته شود که مخاطب بتواند آن را در مدت زمان کوتاهی (مثلا خوردن صبحانه) مطالعه کرده و پیام اصلی را دریافت کند.
          </p>
        </section>

        <section>
          <h3 className="text-lg font-bold text-slate-800 mb-3 border-b pb-2">مرحله ۱: شناسایی مخاطب</h3>
          <p className="text-sm text-slate-600 mb-2">پیش از نوشتن، مشخص شود خلاصه قرار است به دست چه کسانی برسد؟</p>
          <ul className="list-disc list-inside text-sm text-slate-600 space-y-1">
            <li><strong>سیاستگذاران کلان (وزرا، نمایندگان مجلس):</strong> نیازمند پیام‌های کلان و چشم‌انداز هستند.</li>
            <li><strong>مدیران میانی (کارشناسان سازمان‌ها):</strong> به دنبال جزییات اجرایی و امکان‌سنجی هستند.</li>
            <li><strong>جامعه مدنی و رسانه‌ها:</strong> به دنبال پیام‌های ساده و تاثیر اجتماعی هستند.</li>
          </ul>
        </section>

        <section>
          <h3 className="text-lg font-bold text-slate-800 mb-3 border-b pb-2">مرحله ۲: تعیین نوع خلاصه سیاستی</h3>
          <p className="text-sm text-slate-600 mb-2">بر اساس یافته‌های پژوهشی، یکی از دو نوع زیر انتخاب می‌گردد:</p>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-slate-50 p-4 rounded-xl">
              <h4 className="font-bold text-slate-700 mb-2">خلاصه حمایتی (Advocacy Brief)</h4>
              <ul className="text-sm text-slate-600 space-y-1">
                <li><strong>کاربرد:</strong> وقتی پژوهش یک راهکار مشخص و واحد را پیشنهاد می‌دهد.</li>
                <li><strong>ویژگی:</strong> برای یک گزینه خاص استدلال می‌کند و خواننده را به سمت آن راهنمایی می‌کند.</li>
              </ul>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl">
              <h4 className="font-bold text-slate-700 mb-2">خلاصه عینی/هدفمند (Objective Brief)</h4>
              <ul className="text-sm text-slate-600 space-y-1">
                <li><strong>کاربرد:</strong> وقتی پژوهش چند گزینه سیاستی مختلف را بررسی کرده است.</li>
                <li><strong>ویژگی:</strong> اطلاعاتی متعادل درباره مزایا و معایب هر گزینه ارائه می‌دهد و نتیجه‌گیری نهایی را به عهده مخاطب می‌گذارد.</li>
              </ul>
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-lg font-bold text-slate-800 mb-3 border-b pb-2">مرحله ۳: ساختار استاندارد خلاصه سیاستی</h3>
          <p className="text-sm text-slate-600 mb-4">
            یک خلاصه سیاستی حرفه‌ای باید حداکثر ۴ صفحه (یا ۳۰۰۰ کلمه) باشد و به سه سوال اساسی پاسخ دهد:
            <br/> ۱. مسئله (مشکل) چیست؟ ۲. گزینه‌های سیاستی کدامند؟ ۳. چگونه اجرا کنیم؟
          </p>
          
          <div className="space-y-4">
            <div className="border-r-2 border-emerald-500 pr-4">
              <h4 className="font-bold text-slate-700">۱. عنوان (Title)</h4>
              <p className="text-sm text-slate-600">کوتاه (کمتر از ۱۲ کلمه)، چسبنده (Sticky/جذاب) و شفاف.</p>
            </div>
            <div className="border-r-2 border-emerald-500 pr-4">
              <h4 className="font-bold text-slate-700">۲. نویسندگان و وابستگی سازمانی</h4>
            </div>
            <div className="border-r-2 border-emerald-500 pr-4">
              <h4 className="font-bold text-slate-700">۳. خلاصه اجرایی (Executive Summary)</h4>
              <p className="text-sm text-slate-600">پاسخ به: مشکل چیست؟ گزینه‌های قابل اجرا کدامند؟ ملاحظات اجرایی چیست؟</p>
            </div>
            <div className="border-r-2 border-emerald-500 pr-4">
              <h4 className="font-bold text-slate-700">۴. مقدمه و بیان مسئله</h4>
              <p className="text-sm text-slate-600">تعریف دقیق مسئله، بزرگی و شدت آن (با آمار)، علل مسئله و چرایی شکست سیاست‌های گذشته.</p>
            </div>
            <div className="border-r-2 border-emerald-500 pr-4">
              <h4 className="font-bold text-slate-700">۵. روش پژوهش (Methodology)</h4>
              <p className="text-sm text-slate-600">توضیح مختصر (۵-۱۰٪ حجم) درباره نحوه جمع‌آوری شواهد.</p>
            </div>
            <div className="border-r-2 border-emerald-500 pr-4">
              <h4 className="font-bold text-slate-700">۶. نتایج</h4>
              <ul className="list-disc list-inside text-sm text-slate-600 mt-1">
                <li><strong>گزینه‌های سیاستی:</strong> ارزیابی مزایا، معایب، هزینه‌ها و دیدگاه ذینفعان.</li>
                <li><strong>توصیه‌های سیاستی:</strong> واضح، عملی، واقع‌بینانه و محدود (۵-۶ مورد).</li>
              </ul>
            </div>
            <div className="border-r-2 border-emerald-500 pr-4">
              <h4 className="font-bold text-slate-700">۷. بحث و ملاحظات اجرایی</h4>
              <p className="text-sm text-slate-600">بررسی موانع اجرا در سطوح: گروه هدف، ارائه‌دهندگان، مدیران و نظام سلامت کلان.</p>
            </div>
            <div className="border-r-2 border-emerald-500 pr-4">
              <h4 className="font-bold text-slate-700">سایر اجزا (الزامی)</h4>
              <p className="text-sm text-slate-600">فهرست تأمین‌کنندگان مالی، تضاد منافع، منابع (۱-۴ مورد کلیدی) و پیوست‌ها.</p>
            </div>
            <div className="border-r-2 border-emerald-500 pr-4">
              <h4 className="font-bold text-slate-700">اجزای فرعی (اختیاری برای جذابیت بیشتر)</h4>
              <ul className="list-disc list-inside text-sm text-slate-600 mt-1">
                <li><strong>باکس‌ها و ستون‌های کناری:</strong> برای ارائه آمارهای کلیدی، تعاریف یا مطالعات موردی کوتاه.</li>
                <li><strong>نمودارها و جداول:</strong> ساده و خودتوضیح باشند.</li>
                <li><strong>اطلاعات تماس:</strong> ایمیل نویسنده یا سازمان برای پیگیری‌های بعدی.</li>
              </ul>
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-lg font-bold text-slate-800 mb-3 border-b pb-2">مرحله ۴: اصول طلایی نگارش و طراحی</h3>
          <div className="grid md:grid-cols-2 gap-4">
             <div className="bg-slate-50 p-4 rounded-xl">
               <h4 className="font-bold text-slate-700 mb-2">اصول محتوایی</h4>
               <ul className="list-disc list-inside text-sm text-slate-600">
                 <li>شواهدمحور بودن</li>
                 <li>حرفه‌ای، نه آکادمیک (پرهیز از واژگان پیچیده)</li>
                 <li>عملی و امکان‌پذیر</li>
               </ul>
             </div>
             <div className="bg-slate-50 p-4 rounded-xl">
               <h4 className="font-bold text-slate-700 mb-2">اصول طراحی</h4>
               <ul className="list-disc list-inside text-sm text-slate-600">
                 <li>نگاه اجمالی (Glancing)</li>
                 <li>کمتر، بیشتر است (Less is More)</li>
                 <li>استفاده مناسب از عنوان‌بندی</li>
               </ul>
             </div>
          </div>
        </section>

        <section className="bg-slate-100 p-5 rounded-2xl mt-6">
          <h3 className="text-md font-bold text-slate-800 mb-3 flex items-center gap-2">
            <Book size={18} />
            منابع مورد استفاده برای تهیه سند
          </h3>
          <ul className="space-y-2 text-xs text-slate-600">
            <li>امینی رارانی، مصطفی. (بهمن ۱۴۰۱). خلاصه سیاستی/سیاست‌نامه، دانشکده مدیریت و اطلاع‌رسانی پزشکی، دانشگاه علوم پزشکی اصفهان.</li>
            <li>معاونت تحقیقات و فناوری وزارت بهداشت، مرکز توسعه و هماهنگی اطلاعات و انتشارات علمی. (بهمن ۱۴۰۲). راهنمای نگارش خلاصه سیاستی.</li>
            <li>اکبری، زهرا. (بی‌تا). نحوه نگارش یادداشت سیاستی (Policy Note). پژوهشکده سیاست‌گذاری، دانشگاه صنعتی شریف.</li>
          </ul>
        </section>
      </div>
    )
  },
  {
    id: 3,
    title: 'واژه‌نامه ترجمان دانش',
    description: 'مجموعه‌ای از اصطلاحات استاندارد و تعاریف کلیدی در حوزه تبادل و انتقال دانش.',
    icon: Info,
    link: '#',
    content: (
      <div className="space-y-4" dir="rtl">
        {[
          {
            term: '۱- ترجمان دانش (Knowledge Translation)',
            def: 'ارائه، بیان و انتقال دانش علمی با زبان عمومی و کاربردی برای جامعه'
          },
          {
            term: '۲- شکاف شواهد تا عمل (Evidence-to-Action Gap)',
            def: 'فاصله ای که بین یک نتیجه علمی و استفاده عمومی از آن وجود دارد'
          },
          {
            term: '۳- سد های استفاده از علم (Barriers to knowledge use)',
            def: 'موانعی که مانع از رسیدن شواهد علمی به عمل عمومی می گردد'
          },
          {
            term: '۴- استعلام دانش (knowledge inquiry)',
            def: 'دسترسی تئوری به علوم و شواهد به روز و مبتنی بر نیاز'
          },
          {
            term: '۵- رویکردهای ارائه شواهد (Evidence Provision Approaches)',
            def: 'انواع روش هایی که می تواند شواهد علمی را متناسب با عمل و استفاده عموم ارائه کند'
          },
          {
            term: '۶- شکل‌گیری مفهوم (Concept Formation)',
            def: 'برآیند روش ها برای ایجاد خروجی نهایی مبتنی بر هدف ترجمان دانش'
          },
          {
            term: '۷- مدیریت دانش (Knowledge Management)',
            def: 'استفاده از تمامی رویکردها و سیاست ها جهت رسیدن به شواهد درست و بهره برداری از دانش'
          },
          {
            term: '۸- سیستمهای مبتنی بر دانش (Knowledge Based Systems)',
            def: 'تمامی ساز و کارهایی که در ایجاد دانش از ابتدا دخیل هستند و در ادامه دانش خروجی می تواند روی آنها و عملکرد آنها تاثیرگذار باشد'
          },
          {
            term: '۹- جامعه‌شناسی دانش و گفتمان (Sociology of Knowledge and Discourse)',
            def: 'شناخت خلا های موجود در زمینه گفتمان دانش و انتقال آن و بررسی انتخاب رویکرد مبتنی بر ویژگی های جامعه'
          },
          {
            term: '۱۰- پویایی‌های اشتراک‌گذاری دانش در بافت‌های سازمانی (Knowledge Sharing Dynamics in Organizational Contexts)',
            def: 'متغیر بودن روش های ارائه دانش با توجه به نهاد و مخاطب مربوطه و افزایش میزان تاثیرگذاری با آموزش پویا'
          },
          {
            term: '۱۱- بهرهبرداری از دانش (knowledge Exploitation)',
            def: 'استفاده از شواهد علمی کسب شده در ابعاد مختلف از جمله بهبود کیفیت زندگی عموم جامعه'
          },
          {
            term: '۱۲- مخازن و مآخذ شواهد (Evidence Repositories)',
            def: 'مجوعه ارگان ها و نهادهای دولتی و یا خصوصی که منجر به خلق علم، محصول یا ... می گردند'
          },
          {
            term: '۱۳- رویکردهای یادگیری تعاملی (Interactive Learning Approaches)',
            def: 'مجموعه برنامه ها و استراتژی هایی که می تواند بین تولیدکنندگان شواهد علمی و ذینفعان آن در جامعه ارتباط و انتقال بهتری را منجر گردد'
          },
          {
            term: '۱۴- شبکه سیاستگذاری مبتنی بر شواهد (Evidence-Informed Policy Network)',
            def: 'برنامه ها و اهداف و روش های ارائه ای که به دنبال ایجاد شواهد علمی، جهت انتقال درست آن به جامعه هدف طراحی می گردد'
          }
        ].map((item, idx) => (
          <div key={idx} className="bg-slate-50 p-4 rounded-2xl border border-slate-100 hover:border-emerald-200 transition-colors">
            <h4 className="font-bold text-emerald-700 mb-2 text-sm text-right">{item.term}</h4>
            <p className="text-xs text-slate-600 leading-relaxed text-justify">{item.def}</p>
          </div>
        ))}
      </div>
    )
  },
  {
    id: 4,
    title: 'بصری‌سازی شواهد علمی',
    description: 'اصول طراحی اینفوگرافیک و استفاده از رسانه‌های بصری برای انتقال پیام‌های بهداشتی.',
    icon: Image,
    link: '#'
  },
  {
    id: 5,
    title: 'مدل‌های ملی انتقال دانش',
    description: 'بررسی و تبیین مدل‌های بومی شده ترجمان دانش در نظام سلامت جمهوری اسلامی ایران.',
    icon: Library,
    link: '#'
  }
];

const DigitalLibrary: React.FC = () => {
  const [selectedItem, setSelectedItem] = useState<LibraryItem | null>(null);

  return (
    <section id="library" className="py-24 bg-emerald-950 text-white relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-900/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <FadeIn className="text-right mb-16 border-r-4 border-emerald-500 pr-6">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">کتابخانه دیجیتال</h2>
          <p className="text-slate-300 max-w-2xl font-light leading-relaxed">
            دسترسی به گلچینی از معتبرترین منابع، کتابچه‌ها و مقالات تخصصی در حوزه ترجمان و تبادل دانش (KTE).
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {LIBRARY_ITEMS.map((item, idx) => (
            <FadeIn key={item.id} delay={idx * 100} direction="up">
              <div 
                onClick={() => item.content ? setSelectedItem(item) : null}
                className={`group p-8 bg-slate-800/60 rounded-[2.5rem] border border-emerald-500/20 hover:bg-slate-800/80 hover:border-emerald-500/60 hover:translate-y-[-5px] shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5),0_0_20px_rgba(16,185,129,0.1)] hover:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.6),0_0_30px_rgba(16,185,129,0.4)] transition-all duration-300 flex flex-col h-full backdrop-blur-md ${item.content ? 'cursor-pointer' : ''}`}
              >
                <div className="w-14 h-14 bg-slate-700/50 rounded-2xl flex items-center justify-center text-emerald-400 mb-6 border border-emerald-500/10 group-hover:bg-emerald-600 group-hover:text-white group-hover:shadow-[0_0_15px_rgba(16,185,129,0.5)] transition-all duration-500">
                  <item.icon size={28} />
                </div>

                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-emerald-400 transition-colors">
                  {item.title}
                </h3>
                
                <p className="text-sm text-slate-300 leading-relaxed mb-8 font-light flex-grow">
                  {item.description}
                </p>

                <div className="pt-6 border-t border-white/5">
                  <button 
                    className="flex items-center gap-2 text-xs font-bold text-emerald-400 hover:text-emerald-300 hover:gap-4 transition-all"
                  >
                    {item.id === 3 ? 'مشاهده واژه‌نامه' : item.id === 2 ? 'مشاهده راهنما' : 'مشاهده منبع'}
                    <ExternalLink size={14} className="opacity-70" />
                  </button>
                </div>
              </div>
            </FadeIn>
          ))}
          
          <FadeIn delay={600} direction="up">
            <div className="p-8 rounded-[2.5rem] border-2 border-dashed border-emerald-500/20 flex flex-col items-center justify-center text-center h-full bg-slate-800/40 group hover:border-emerald-500/40 hover:bg-slate-800/60 transition-all duration-300">
              <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-slate-500 mb-4 group-hover:scale-110 group-hover:text-emerald-400 transition-all">
                <Library size={24} />
              </div>
              <h3 className="text-sm font-bold text-slate-300">پیشنهاد منبع جدید</h3>
              <p className="text-[10px] text-slate-400 mt-2 px-4">منبع مفیدی در اختیار دارید؟ با ما به اشتراک بگذارید.</p>
            </div>
          </FadeIn>
        </div>
      </div>

      {/* Modal for Content */}
      {selectedItem && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 animate-fadeIn" dir="rtl">
          <div 
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
            onClick={() => setSelectedItem(null)}
          ></div>
          
          <div className="relative bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl overflow-hidden animate-slideUp max-h-[80vh] flex flex-col">
            <div className="p-8 bg-emerald-950 text-white relative border-b border-emerald-500/20 shrink-0">
              <button 
                onClick={() => setSelectedItem(null)}
                className="absolute top-6 left-6 p-2 hover:bg-emerald-500/20 rounded-full transition-colors group/close"
              >
                <X size={20} className="group-hover/close:text-emerald-400 transition-colors" />
              </button>
              
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-emerald-500/10 backdrop-blur-md rounded-2xl flex items-center justify-center border border-emerald-500/20">
                  <selectedItem.icon size={28} className="text-emerald-500" />
                </div>
                <div>
                  <h3 className="text-xl font-black text-white">{selectedItem.title}</h3>
                </div>
              </div>
            </div>

            <div className="p-8 overflow-y-auto custom-scrollbar">
              {selectedItem.content}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default DigitalLibrary;
