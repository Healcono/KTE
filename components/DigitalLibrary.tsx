import React, { useState } from 'react';
import FadeIn from './ui/FadeIn';
import { 
  Book, FileText, Library, Info, ExternalLink, X, 
  BookOpen, Zap, MousePointer2, Target, PieChart,
  Layout, Users, Share2, Settings, 
  Mic, Clock, Globe, Smartphone, PenTool, Video
} from 'lucide-react';

interface LibraryItem {
  id: number | string;
  title: string;
  description: string;
  icon: any;
  link: string;
  category?: string;
  date?: string;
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
    id: 5,
    title: 'مدل‌های ملی انتقال دانش',
    description: 'بررسی و تبیین مدل‌های بومی شده ترجمان دانش در نظام سلامت جمهوری اسلامی ایران.',
    icon: Library,
    link: '#'
  },
  {
    id: 'kte-intro',
    title: 'ترجمه و تبادل دانش (KTE): پلی میان تولید شواهد و ارتقای نظام سلامت',
    category: 'مبانی نظری',
    date: 'بهمن ۱۴۰۲',
    icon: BookOpen,
    description: 'چالش اصلی علوم پزشکی تنها تولید دانش نیست، بلکه چگونگی انتقال این دانش به بطن سیاست‌گذاری و بالین است.',
    link: '#',
    content: (
      <div className="space-y-8 text-slate-700 leading-loose text-justify" dir="rtl">
        <p className="text-lg text-slate-600 font-light border-r-4 border-emerald-500 pr-4 bg-emerald-50/50 py-4">
          در دنیای امروز، مفهوم ترجمه و تبادل دانش (Knowledge Translation and Exchange) که به اختصار KTE نامیده می‌شود، پاسخی استراتژیک به شکاف عمیق میان «آنچه می‌دانیم» و «آنچه انجام می‌دهیم» است.
        </p>

        <section>
          <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-sm font-black">۱</span>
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
            <span className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-sm font-black">۲</span>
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

        <section id="tools-detail">
          <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-sm font-black">۳</span>
            بروندادها و ابزارهای نوین در اکوسیستم KTE
          </h3>
          <p className="mb-6 text-sm">
            در رویکرد KTE، مقاله تنها ماده خام است. برای اثرگذاری واقعی، دانش باید به فرمت‌های قابل هضم تبدیل شود. 
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-8">
            {[
              { id: 'policy-briefs', t: 'Policy Briefs', icon: FileText },
              { id: 'decision-aids', t: 'Decision Aids', icon: Target },
              { id: 'visuals', t: 'Visuals', icon: Share2 },
              { id: 'toolkits', t: 'Toolkits', icon: Settings },
              { id: 'podcasts', t: 'Podcasts', icon: Mic }
            ].map((tool) => (
              <div 
                key={tool.id} 
                className="flex flex-col items-center justify-center p-4 rounded-2xl border bg-white border-slate-100 hover:border-emerald-500 transition-all duration-300 group"
              >
                <tool.icon className="w-6 h-6 mb-2 transition-colors text-slate-400 group-hover:text-emerald-600" />
                <span className="text-[10px] font-black tracking-tight text-slate-600">{tool.t}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="pt-8 border-t border-slate-100">
          <h4 className="text-lg font-bold text-slate-900 mb-4">نتیجه‌گیری</h4>
          <p className="text-sm leading-relaxed mb-6">
            ترجمه و تبادل دانش (KTE) حلقه مفقوده در زنجیره ارزش پژوهش‌های سلامت است. گذار از «پژوهش برای پژوهش» به سمت «پژوهش برای تاثیرگذاری»، نیازمند تغییر پارادایم در دانشگاه‌ها و سازمان‌های بهداشتی است تا شواهد علمی به جای بایگانی شدن در کتابخانه‌ها، به ابزاری برای نجات جان انسان‌ها تبدیل شوند.
          </p>
          <div className="bg-emerald-950 text-white p-6 rounded-[2rem]">
             <h5 className="text-xs font-bold text-emerald-400 mb-3 uppercase tracking-widest">منابع پیشنهادی برای مطالعه:</h5>
             <ul className="space-y-2 text-[11px] text-slate-300" dir="ltr">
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
  },
  {
    id: 'beyond-paper',
    title: 'از پژوهش تا پدیده؛ چرا تولید مقاله به تنهایی کافی نیست؟',
    category: 'مبانی نظری',
    date: 'اسفند ۱۴۰۲',
    icon: Zap,
    description: 'بررسی شکاف میان تولید علم و استفاده از آن در دنیای واقعی و راهکارهای پر کردن این شکاف.',
    link: '#',
    content: (
      <div className="space-y-8 text-slate-700 leading-loose text-justify" dir="rtl">
        <div className="bg-slate-50 border-r-4 border-slate-400 p-6 rounded-l-xl">
          <h3 className="text-xl font-bold text-slate-800 mb-2">شکاف "دانش-عمل" (Know-Do Gap)</h3>
          <p className="text-slate-600">
            تحقیقات نشان می‌دهد که به طور میانگین ۱۷ سال طول می‌کشد تا تنها ۱۴٪ از یافته‌های پژوهشی وارد طبابت بالینی شوند. این یعنی اتلاف عظیم منابع و فرصت‌های از دست رفته برای نجات جان انسان‌ها.
          </p>
        </div>

        <section>
          <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-sm font-black">۱</span>
            چرا مقالات خوانده نمی‌شوند؟
          </h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-rose-50 border border-rose-100">
              <div className="w-10 h-10 bg-rose-200 rounded-full flex items-center justify-center mb-3 text-rose-600">
                <Clock size={20} />
              </div>
              <h4 className="font-bold text-rose-900 text-sm mb-2">کمبود زمان</h4>
              <p className="text-xs text-rose-700">مدیران و سیاست‌گذاران فرصت خواندن مقالات طولانی را ندارند.</p>
            </div>
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-100">
              <div className="w-10 h-10 bg-amber-200 rounded-full flex items-center justify-center mb-3 text-amber-600">
                <Globe size={20} />
              </div>
              <h4 className="font-bold text-amber-900 text-sm mb-2">زبان پیچیده</h4>
              <p className="text-xs text-amber-700">اصطلاحات تخصصی (Jargon) مانع درک مطلب توسط غیرمتخصصین می‌شود.</p>
            </div>
            <div className="p-4 rounded-2xl bg-blue-50 border border-blue-100">
              <div className="w-10 h-10 bg-blue-200 rounded-full flex items-center justify-center mb-3 text-blue-600">
                <Library size={20} />
              </div>
              <h4 className="font-bold text-blue-900 text-sm mb-2">عدم دسترسی</h4>
              <p className="text-xs text-blue-700">بسیاری از مقالات پشت دیوارهای پرداخت (Paywall) قرار دارند.</p>
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-sm font-black">۲</span>
            راهکار چیست؟
          </h3>
          <p className="mb-4">
            برای عبور از این چالش، باید محتوا را متناسب با نیاز مخاطب "بسته‌بندی" مجدد کرد. این فرآیند شامل سه مرحله است:
          </p>
          <ul className="space-y-4">
            <li className="flex items-start gap-4 p-4 bg-white rounded-2xl shadow-sm border border-slate-100">
              <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 font-bold">1</div>
              <div>
                <h4 className="font-bold text-slate-800 text-sm">استخراج پیام کلیدی</h4>
                <p className="text-xs text-slate-500 mt-1">یافته اصلی پژوهش در یک جمله چیست؟ (The Bottom Line)</p>
              </div>
            </li>
            <li className="flex items-start gap-4 p-4 bg-white rounded-2xl shadow-sm border border-slate-100">
              <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 font-bold">2</div>
              <div>
                <h4 className="font-bold text-slate-800 text-sm">انتخاب فرمت مناسب</h4>
                <p className="text-xs text-slate-500 mt-1">آیا این مطلب برای اینفوگرافیک مناسب است یا پادکست؟</p>
              </div>
            </li>
            <li className="flex items-start gap-4 p-4 bg-white rounded-2xl shadow-sm border border-slate-100">
              <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 font-bold">3</div>
              <div>
                <h4 className="font-bold text-slate-800 text-sm">توزیع هدفمند</h4>
                <p className="text-xs text-slate-500 mt-1">مخاطب من در کدام پلتفرم حضور دارد؟</p>
              </div>
            </li>
          </ul>
        </section>

        <section className="bg-slate-900 text-slate-300 p-8 rounded-[2rem] mt-8">
          <h5 className="text-white font-bold mb-4 flex items-center gap-2">
            <Info size={18} className="text-emerald-400" />
            مثال واقعی
          </h5>
          <p className="text-sm leading-loose">
            یک مطالعه در مورد "تاثیر ورزش بر افسردگی" می‌تواند به جای یک مقاله ۲۰ صفحه‌ای، به صورت یک پوستر در خانه‌های بهداشت یا یک ویدئوی کوتاه در شبکه‌های اجتماعی منتشر شود. در این صورت، احتمال اینکه مردم عادی پیام را دریافت کنند و رفتار خود را تغییر دهند، هزاران برابر بیشتر است.
          </p>
        </section>
      </div>
    )
  },
  {
    id: 'digital-toolkit',
    title: 'جعبه‌ابزار دیجیتال ترجمان دانش: معرفی نرم‌افزارها و فناوری‌های تولید محتوا',
    category: 'ابزارها',
    date: 'اردیبهشت ۱۴۰۳',
    icon: MousePointer2,
    description: 'معرفی ابزارهای کاربردی برای تولید محتوای بصری و چندرسانه‌ای در حوزه سلامت.',
    link: '#',
    content: (
      <div className="space-y-8 text-slate-700 leading-loose text-justify" dir="rtl">
        <p className="text-lg text-slate-600 font-light">
          در عصر دیجیتال، کیفیت محتوا به تنهایی کافی نیست؛ جذابیت بصری و سهولت دسترسی نیز به همان اندازه اهمیت دارد. در اینجا مجموعه‌ای از ابزارهای کاربردی (اغلب رایگان) برای پژوهشگران معرفی می‌شود.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm hover:border-emerald-400 transition-colors group">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                <PenTool size={24} />
              </div>
              <h4 className="font-bold text-slate-800">طراحی گرافیک و اینفوگرافیک</h4>
            </div>
            <ul className="space-y-3 text-sm text-slate-600">
              <li className="flex items-center justify-between border-b border-slate-50 pb-2">
                <span className="font-bold">Canva</span>
                <span className="text-xs bg-slate-100 px-2 py-1 rounded">همه کاره و ساده</span>
              </li>
              <li className="flex items-center justify-between border-b border-slate-50 pb-2">
                <span className="font-bold">Piktochart</span>
                <span className="text-xs bg-slate-100 px-2 py-1 rounded">تخصصی اینفوگرافیک</span>
              </li>
              <li className="flex items-center justify-between">
                <span className="font-bold">BioRender</span>
                <span className="text-xs bg-slate-100 px-2 py-1 rounded">تصویرسازی علمی</span>
              </li>
            </ul>
          </div>

          <div className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm hover:border-emerald-400 transition-colors group">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-rose-50 rounded-xl text-rose-600 group-hover:bg-rose-600 group-hover:text-white transition-colors">
                <Video size={24} />
              </div>
              <h4 className="font-bold text-slate-800">تولید و ویرایش ویدئو</h4>
            </div>
            <ul className="space-y-3 text-sm text-slate-600">
              <li className="flex items-center justify-between border-b border-slate-50 pb-2">
                <span className="font-bold">InShot</span>
                <span className="text-xs bg-slate-100 px-2 py-1 rounded">ویرایش موبایلی</span>
              </li>
              <li className="flex items-center justify-between border-b border-slate-50 pb-2">
                <span className="font-bold">Loom</span>
                <span className="text-xs bg-slate-100 px-2 py-1 rounded">ضبط صفحه نمایش</span>
              </li>
              <li className="flex items-center justify-between">
                <span className="font-bold">CapCut</span>
                <span className="text-xs bg-slate-100 px-2 py-1 rounded">تدوین خلاقانه</span>
              </li>
            </ul>
          </div>

          <div className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm hover:border-emerald-400 transition-colors group">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-amber-50 rounded-xl text-amber-600 group-hover:bg-amber-600 group-hover:text-white transition-colors">
                <Mic size={24} />
              </div>
              <h4 className="font-bold text-slate-800">پادکست و صوت</h4>
            </div>
            <ul className="space-y-3 text-sm text-slate-600">
              <li className="flex items-center justify-between border-b border-slate-50 pb-2">
                <span className="font-bold">Audacity</span>
                <span className="text-xs bg-slate-100 px-2 py-1 rounded">ویرایش حرفه‌ای صدا</span>
              </li>
              <li className="flex items-center justify-between border-b border-slate-50 pb-2">
                <span className="font-bold">Anchor</span>
                <span className="text-xs bg-slate-100 px-2 py-1 rounded">میزبانی پادکست</span>
              </li>
            </ul>
          </div>

          <div className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm hover:border-emerald-400 transition-colors group">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-emerald-50 rounded-xl text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                <Smartphone size={24} />
              </div>
              <h4 className="font-bold text-slate-800">هوش مصنوعی (AI)</h4>
            </div>
            <ul className="space-y-3 text-sm text-slate-600">
              <li className="flex items-center justify-between border-b border-slate-50 pb-2">
                <span className="font-bold">ChatGPT</span>
                <span className="text-xs bg-slate-100 px-2 py-1 rounded">تولید متن و سناریو</span>
              </li>
              <li className="flex items-center justify-between border-b border-slate-50 pb-2">
                <span className="font-bold">Midjourney</span>
                <span className="text-xs bg-slate-100 px-2 py-1 rounded">تولید تصویر</span>
              </li>
            </ul>
          </div>
        </div>

        <section className="bg-slate-50 p-6 rounded-2xl border border-slate-200 mt-6">
          <h5 className="font-bold text-slate-800 mb-2 flex items-center gap-2">
            <Info size={16} className="text-emerald-500" />
            نکته مهم اخلاقی
          </h5>
          <p className="text-xs text-slate-600">
            استفاده از ابزارهای هوش مصنوعی نباید جایگزین نظارت علمی شود. مسئولیت نهایی صحت محتوا همواره با پژوهشگر است. همچنین در استفاده از تصاویر تولید شده، باید قوانین کپی‌رایت و شفافیت (Disclosure) رعایت شود.
          </p>
        </section>
      </div>
    )
  },
  {
    id: 'content-toolkit',
    title: 'قالب استخراج پیام کلیدی (مدل 1:3:25)',
    category: 'ابزارها',
    date: 'خرداد ۱۴۰۳',
    icon: Layout,
    description: 'یک فرمول استاندارد برای خلاصه کردن شواهد علمی به گونه‌ای که برای سیاست‌گذاران قابل استفاده باشد.',
    link: '#',
    content: (
      <div className="space-y-8 text-slate-700 leading-loose text-justify" dir="rtl">
        <p className="text-lg text-slate-600 font-light border-r-4 border-emerald-500 pr-4">
          مدل 1:3:25 که توسط بنیاد تحقیقات سلامت کانادا (CFHI) توسعه یافته، استانداردی طلایی برای نگارش خلاصه‌های سیاستی (Policy Briefs) است.
        </p>

        <div className="grid gap-6">
          <div className="bg-emerald-50 p-6 rounded-[2rem] border border-emerald-100 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-32 h-32 bg-emerald-200/20 rounded-full blur-3xl"></div>
            <div className="flex items-start gap-4 relative z-10">
              <div className="w-12 h-12 bg-emerald-600 rounded-2xl flex items-center justify-center text-white font-black text-xl shrink-0 shadow-lg shadow-emerald-200">1</div>
              <div>
                <h4 className="font-bold text-emerald-900 text-lg mb-2">یک صفحه: پیام اصلی (The Bottom Line)</h4>
                <p className="text-sm text-emerald-800 leading-relaxed">
                  شامل ۳ تا ۵ نکته کلیدی که سیاست‌گذار باید بداند و عمل کند. این صفحه باید در کمتر از ۳ دقیقه قابل خواندن باشد.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-[2rem] border border-slate-200 relative overflow-hidden">
            <div className="flex items-start gap-4 relative z-10">
              <div className="w-12 h-12 bg-slate-800 rounded-2xl flex items-center justify-center text-white font-black text-xl shrink-0 shadow-lg shadow-slate-200">3</div>
              <div>
                <h4 className="font-bold text-slate-900 text-lg mb-2">سه صفحه: خلاصه اجرایی (Executive Summary)</h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  توضیح بیشتر درباره مشکل، گزینه‌های سیاستی و توصیه‌ها. این بخش برای مشاوران ارشد و مدیران میانی نوشته می‌شود.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-[2rem] border border-slate-200 relative overflow-hidden">
            <div className="flex items-start gap-4 relative z-10">
              <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-500 font-black text-xl shrink-0 border border-slate-200">25</div>
              <div>
                <h4 className="font-bold text-slate-900 text-lg mb-2">بیست و پنج صفحه: گزارش کامل (Full Report)</h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  شواهد فنی، متدولوژی، جداول آماری و رفرنس‌ها. این بخش برای کارشناسان فنی و پژوهشگران است که نیاز به جزئیات دقیق دارند.
                </p>
              </div>
            </div>
          </div>
        </div>

        <section className="bg-slate-50 p-6 rounded-[2rem] border border-slate-200">
          <h5 className="text-xs font-bold text-slate-500 mb-4 uppercase tracking-widest">منابع پیشنهادی برای مطالعه بیشتر:</h5>
          <ul className="space-y-3 text-xs text-slate-600" dir="ltr">
            <li className="flex items-start gap-2">
              <ExternalLink size={14} className="shrink-0 mt-0.5 text-emerald-500" />
              Canadian Foundation for Healthcare Improvement (CFHI)
            </li>
            <li className="flex items-start gap-2">
              <ExternalLink size={14} className="shrink-0 mt-0.5 text-emerald-500" />
              World Health Organization (WHO): راهنمای "Evidence-Informed Policy-making"
            </li>
            <li className="flex items-start gap-2">
              <ExternalLink size={14} className="shrink-0 mt-0.5 text-emerald-500" />
              Lomas, J. (2000). Using 'linkage and exchange' to move research into policy at the Canadian Health Services Research Foundation. Health Affairs.
            </li>
          </ul>
        </section>
      </div>
    )
  },
  {
    id: 'mendelow-matrix',
    title: 'ماتریس قدرت-علاقه؛ قطب‌نمای مدیریت ذینفعان (مدل مندلو)',
    category: 'ابزارها',
    date: 'تیر ۱۴۰۳',
    icon: Users,
    description: 'ابزاری استراتژیک برای شناسایی و اولویت‌بندی ذینفعان کلیدی در پروژه‌های سلامت.',
    link: '#',
    content: (
      <div className="space-y-8 text-slate-700 leading-loose text-justify" dir="rtl">
        <p className="text-lg text-slate-600 font-light">
          در هر پروژه یا سازمان، افرادی وجود دارند که می‌توانند بر موفقیت یا شکست آن تأثیر بگذارند. اما سوال اینجاست: وقت و انرژی محدود مدیر را باید صرف چه کسانی کرد؟ «آبری ال. مندلو» (Aubrey L. Mendelow) با ارائه این ماتریس، راهکاری هوشمندانه برای دسته‌بندی ذینفعان بر اساس دو ویژگی حیاتی ارائه داد:
          <br/>
          1. قدرت (Power): میزان توانایی ذینفع در متوقف کردن یا پیش بردن پروژه.
          <br/>
          2. علاقه (Interest): میزان اهمیت پروژه برای ذینفع.
        </p>

        <section className="grid grid-cols-2 gap-4 aspect-square max-w-md mx-auto relative">
          {/* Axis Labels */}
          <div className="absolute -left-8 top-1/2 -rotate-90 text-xs font-bold text-slate-400 tracking-widest">قدرت</div>
          <div className="absolute bottom-[-2rem] left-1/2 -translate-x-1/2 text-xs font-bold text-slate-400 tracking-widest">علاقه</div>

          {/* Quadrants */}
          <div className="bg-rose-50 border-2 border-rose-100 rounded-2xl p-4 flex flex-col items-center justify-center text-center hover:bg-rose-100 transition-colors">
            <span className="text-2xl mb-2">👑</span>
            <h4 className="font-bold text-rose-900 text-sm">مدیریت دقیق</h4>
            <p className="text-[10px] text-rose-700 mt-1">قدرت بالا / علاقه بالا</p>
            <span className="text-[9px] bg-white px-2 py-0.5 rounded-full mt-2 text-rose-500">بازیگران کلیدی</span>
          </div>

          <div className="bg-amber-50 border-2 border-amber-100 rounded-2xl p-4 flex flex-col items-center justify-center text-center hover:bg-amber-100 transition-colors">
            <span className="text-2xl mb-2">🤝</span>
            <h4 className="font-bold text-amber-900 text-sm">راضی نگه داشتن</h4>
            <p className="text-[10px] text-amber-700 mt-1">قدرت بالا / علاقه کم</p>
            <span className="text-[9px] bg-white px-2 py-0.5 rounded-full mt-2 text-amber-500">تأثیرگذاران خاموش</span>
          </div>

          <div className="bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 flex flex-col items-center justify-center text-center hover:bg-slate-100 transition-colors">
            <span className="text-2xl mb-2">👁️</span>
            <h4 className="font-bold text-slate-900 text-sm">نظارت (مانیتور)</h4>
            <p className="text-[10px] text-slate-600 mt-1">قدرت کم / علاقه کم</p>
            <span className="text-[9px] bg-white px-2 py-0.5 rounded-full mt-2 text-slate-400">تماشاچیان</span>
          </div>

          <div className="bg-emerald-50 border-2 border-emerald-100 rounded-2xl p-4 flex flex-col items-center justify-center text-center hover:bg-emerald-100 transition-colors">
            <span className="text-2xl mb-2">📢</span>
            <h4 className="font-bold text-emerald-900 text-sm">مطلع نگه داشتن</h4>
            <p className="text-[10px] text-emerald-700 mt-1">قدرت کم / علاقه بالا</p>
            <span className="text-[9px] bg-white px-2 py-0.5 rounded-full mt-2 text-emerald-500">حامیان بالقوه</span>
          </div>
        </section>

        <section className="bg-slate-900 text-slate-300 p-6 rounded-[2rem]">
          <h5 className="text-xs font-bold text-emerald-400 mb-4 uppercase tracking-widest">منابع برای مطالعه بیشتر:</h5>
          <ul className="space-y-3 text-xs text-slate-300" dir="ltr">
            <li className="flex items-start gap-2">
              <ExternalLink size={14} className="shrink-0 mt-0.5 text-emerald-500" />
              Mendelow, A.L. (1981). "Environmental Scanning: The Termination of the Form". Proceedings of the International Conference on Information Systems.
            </li>
            <li className="flex items-start gap-2">
              <ExternalLink size={14} className="shrink-0 mt-0.5 text-emerald-500" />
              Johnson, G., Scholes, K. and Whittington, R. (2008) Exploring Corporate Strategy: Text and Cases. 8th Edition, Prentice Hall, Harlow.
            </li>
          </ul>
        </section>
      </div>
    )
  },
  {
    id: 'visualizing-evidence',
    title: 'بصری‌سازی شواهد؛ هنر تبدیل داده به دانش (Visualizing Evidence)',
    category: 'مهارت‌ها',
    date: 'تیر ۱۴۰۳',
    icon: PieChart,
    description: 'بصری‌سازی شواهد تنها به معنای «زیباسازی» داده‌ها نیست، بلکه فرآیندی علمی برای کاهش بار ذهنی مخاطب و افزایش سرعت انتقال پیام است.',
    link: '#',
    content: (
      <div className="space-y-8 text-slate-700 leading-loose text-justify" dir="rtl">
        <div className="bg-emerald-50 border-r-4 border-emerald-500 p-6 rounded-l-xl">
          <h3 className="text-xl font-bold text-emerald-800 mb-2">بصری‌سازی شواهد؛ فراتر از زیبایی</h3>
          <p className="text-slate-600">
            بصری‌سازی شواهد تنها به معنای «زیباسازی» داده‌ها نیست، بلکه فرآیندی علمی برای کاهش بار ذهنی مخاطب و افزایش سرعت انتقال پیام است. طبق استانداردهای انجمن پیشرفت علوم آمریکا (AAAS)، یک اینفوگرافیک علمی موفق باید بتواند شواهد پیچیده را به گونه‌ای نمایش دهد که حتی برای مخاطب غیرمتخصص نیز در کمترین زمان ممکن قابل درک باشد.
          </p>
        </div>

        <section>
          <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-sm font-black">۱</span>
            اصول بنیادین علمی در طراحی بصری
          </h3>
          <p className="mb-6">برای اینکه یک نمودار یا اینفوگرافیک از نظر علمی معتبر و از نظر شناختی موثر باشد، رعایت سه اصل زیر الزامی است:</p>
          
          <div className="space-y-4">
            <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm">
              <h4 className="font-bold text-emerald-700 mb-2 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                ۱. نظریه رمزگذاری دوگانه (Dual Coding Theory)
              </h4>
              <p className="text-sm text-slate-600 mb-3">
                این نظریه بیان می‌کند که مغز اطلاعات را از دو کانال مجزا (تصویری و کلامی) دریافت می‌کند. وقتی متن و تصویر با هم ترکیب می‌شوند، یادگیری و یادآوری به شدت افزایش می‌یابد.
              </p>
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                <span className="font-bold text-xs text-slate-500 block mb-1">کاربرد:</span>
                <p className="text-xs text-slate-700">به جای نوشتن یک پاراگراف طولانی درباره "رشد جمعیت"، از یک نمودار خطی در کنار یک جمله کوتاه و کلیدی استفاده کنید.</p>
              </div>
            </div>

            <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm">
              <h4 className="font-bold text-emerald-700 mb-2 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                ۲. سلسله‌مراتب بصری (Visual Hierarchy)
              </h4>
              <p className="text-sm text-slate-600 mb-3">
                چشم انسان به صورت ناخودآگاه ابتدا به عناصر بزرگتر، پررنگ‌تر و بالاتر نگاه می‌کند.
              </p>
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                <span className="font-bold text-xs text-slate-500 block mb-1">کاربرد:</span>
                <p className="text-xs text-slate-700">مهم‌ترین یافته پژوهش خود را با بزرگترین فونت یا درخشان‌ترین رنگ در مرکز یا بالای صفحه قرار دهید. اطلاعات حاشیه‌ای و متدولوژی را در ابعاد کوچکتر ارائه دهید.</p>
              </div>
            </div>

            <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm">
              <h4 className="font-bold text-emerald-700 mb-2 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                ۳. ساده‌سازی و حذف «نویز» (Signal-to-Noise Ratio)
              </h4>
              <p className="text-sm text-slate-600 mb-3">
                در نمودارهای علمی، هر عنصری که به درک داده کمک نمی‌کند (مانند سایه‌های سه‌بعدی اضافه، رنگ‌های بیش از حد و خطوط شبکه شلوغ) باید حذف شود.
              </p>
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                <span className="font-bold text-xs text-slate-500 block mb-1">کاربرد:</span>
                <p className="text-xs text-slate-700">از اصل «کمتر، بیشتر است» (Less is More) پیروی کنید تا سیگنال اصلی (داده) در میان نویزهای گرافیکی گم نشود.</p>
              </div>
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-sm font-black">۲</span>
            مراحل گام‌به‌گام طراحی یک اینفوگرافیک علمی موثر
          </h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="p-4 bg-indigo-50 rounded-2xl border border-indigo-100 text-center">
              <div className="w-8 h-8 bg-indigo-200 rounded-full flex items-center justify-center mx-auto mb-3 text-indigo-800 font-black text-sm">1</div>
              <h4 className="font-bold text-indigo-900 text-sm mb-2">تعریف پیام واحد</h4>
              <p className="text-xs text-indigo-700">بر اساس مدل ۱:۳:۲۵، ابتدا مشخص کنید «پیام یک‌خطی» شما چیست.</p>
            </div>
            <div className="p-4 bg-purple-50 rounded-2xl border border-purple-100 text-center">
              <div className="w-8 h-8 bg-purple-200 rounded-full flex items-center justify-center mx-auto mb-3 text-purple-800 font-black text-sm">2</div>
              <h4 className="font-bold text-purple-900 text-sm mb-2">انتخاب نمودار صحیح</h4>
              <p className="text-xs text-purple-700">برای مقایسه «میله‌ای»، برای روند «خطی» و برای سهم از کل «دایره‌ای» (با احتیاط).</p>
            </div>
            <div className="p-4 bg-rose-50 rounded-2xl border border-rose-100 text-center">
              <div className="w-8 h-8 bg-rose-200 rounded-full flex items-center justify-center mx-auto mb-3 text-rose-800 font-black text-sm">3</div>
              <h4 className="font-bold text-rose-900 text-sm mb-2">داستان‌سرایی با داده</h4>
              <p className="text-xs text-rose-700">مخاطب را از یک نقطه شروع (مشکل) به نقطه پایان (راه حل) هدایت کنید.</p>
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-sm font-black">۳</span>
            مثال کاربردی: نمایش تاثیر واکسیناسیون بر سلامت عمومی
          </h3>
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <p className="mb-4 text-sm text-slate-600">به جای انتشار یک جدول آماری خشک، یک اینفوگرافیک علمی به این شکل طراحی می‌شود:</p>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Layout className="text-emerald-500" size={20} />
                  <span className="font-bold text-sm text-slate-800">بخش بصری:</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-lg">
                  یک نقشه حرارتی (Heat Map) که نشان می‌دهد با شروع واکسیناسیون، نقاط قرمز (بیماری) به نقاط سبز (سلامت) تبدیل می‌شوند.
                </p>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <FileText className="text-emerald-500" size={20} />
                  <span className="font-bold text-sm text-slate-800">بخش متنی:</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-lg">
                  جمله‌ای کوتاه مانند «کاهش ۹۰ درصدی موارد ابتلا پس از اجرای طرح».
                </p>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-slate-100 flex items-center gap-2 text-emerald-700 font-bold text-xs">
              <Clock size={16} />
              نتیجه: مخاطب در کمتر از ۵ ثانیه متوجه «اثربخشی» مداخله می‌شود.
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-sm font-black">۴</span>
            چرا AAAS بر بصری‌سازی تاکید دارد؟
          </h3>
          <div className="bg-emerald-950 text-white p-6 rounded-2xl">
            <p className="text-sm mb-4 italic text-emerald-200">انجمن پیشرفت علوم آمریکا معتقد است که «داده‌ای که دیده نشود، وجود ندارد».</p>
            <ul className="space-y-3 text-xs text-slate-300">
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                افزایش استناد (Citation) به مقالات علمی می‌شود.
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                اعتماد عمومی به علم را از طریق شفاف‌سازی فرآیندها جلب می‌کند.
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                تصمیم‌گیری‌های سیاسی را بر پایه شواهدِ ملموس سرعت می‌بخشد.
              </li>
            </ul>
          </div>
        </section>

        <section className="bg-slate-50 p-6 rounded-[2rem] border border-slate-200">
          <h5 className="text-xs font-bold text-slate-500 mb-4 uppercase tracking-widest">منابع برای مطالعه بیشتر:</h5>
          <ul className="space-y-3 text-xs text-slate-600" dir="ltr">
            <li className="flex items-start gap-2">
              <ExternalLink size={14} className="shrink-0 mt-0.5 text-emerald-500" />
              AAAS Communication Toolkit
            </li>
            <li className="flex items-start gap-2">
              <ExternalLink size={14} className="shrink-0 mt-0.5 text-emerald-500" />
              Tufte, E. R. (2001). The Visual Display of Quantitative Information.
            </li>
            <li className="flex items-start gap-2">
              <ExternalLink size={14} className="shrink-0 mt-0.5 text-emerald-500" />
              Knaflic, C. N. (2015). Storytelling with Data.
            </li>
          </ul>
        </section>
      </div>
    )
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
