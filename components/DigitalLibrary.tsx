import React, { useState } from 'react';
import FadeIn from './ui/FadeIn';
import { 
  Book, FileText, Library, Info, ExternalLink, X, 
  BookOpen, Zap, MousePointer2, Target,
  Layout, Users, Share2, Settings, 
  Mic, Clock, Globe, Smartphone, PenTool, Video,
  CheckCircle2, Download, Search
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
    id: 'textbook-ch1',
    title: 'درس‌نامه ترجمان دانش: فصل اول (مقدمه‌ای بر ترجمان دانش)',
    category: 'درس‌نامه',
    date: 'خرداد ۱۴۰۵',
    icon: Book,
    description: 'مفهوم ترجمان دانش، ضرورت شکل‌گیری، شکاف دانش تا عمل (Know-Do Gap)، تفاوت با انتشار پژوهش، مفاهیم کلیدی، نقش در تصمیم‌گیری‌ها و اهمیت آن در علوم سلامت و جامعه.',
    link: '#',
    content: (
      <div className="space-y-8 text-slate-700 leading-loose text-justify animate-fadeIn" dir="rtl">
        <div className="flex items-center gap-4 text-sm text-slate-500 mb-6 border-b pb-4">
          <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full font-medium">درس‌نامه تخصصی (فصل اول)</span>
          <span className="flex items-center gap-1"><Clock size={14} /> زمان مطالعه: ۱۵ دقیقه</span>
          <span className="flex items-center gap-1"><CheckCircle2 size={14} className="text-emerald-500" /> تأیید شده توسط دپارتمان</span>
        </div>

        {/* اهداف یادگیری */}
        <section className="bg-emerald-50/50 border border-emerald-100 p-6 rounded-2xl">
          <h3 className="text-base font-bold text-emerald-900 mb-3 flex items-center gap-2">
            <CheckCircle2 size={18} className="text-emerald-600" />
            اهداف یادگیری
          </h3>
          <p className="text-sm text-slate-800 mb-3 font-medium">پس از مطالعه این فصل، انتظار می‌رود فراگیر بتواند:</p>
          <ul className="grid md:grid-cols-2 gap-2 text-xs text-slate-600 list-disc list-inside">
            <li>مفهوم ترجمان دانش (Knowledge Translation) را تعریف کند.</li>
            <li>ضرورت شکل‌گیری این حوزه را توضیح دهد.</li>
            <li>شکاف دانش تا عمل (Know-Do Gap) را تشریح نماید.</li>
            <li>تفاوت ترجمان دانش با انتشار پژوهش را بیان کند.</li>
            <li>مفاهیم کلیدی مرتبط با ترجمان دانش را از یکدیگر تفکیک نماید.</li>
            <li>نقش ترجمان دانش را در تصمیم‌گیری مبتنی بر شواهد توضیح دهد.</li>
            <li>اهمیت ترجمان دانش را در نظام سلامت، آموزش و سیاست‌گذاری درک کند.</li>
          </ul>
        </section>

        {/* ۱-۱. مقدمه */}
        <section className="space-y-4">
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 border-b pb-2">
            <span className="text-sm px-2 py-0.5 bg-emerald-600 text-white rounded">۱-۱</span>
            مقدمه
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            در دهه‌های اخیر، جهان شاهد رشد بی‌سابقه تولید دانش علمی بوده است. هر روز هزاران مقاله علمی در حوزه‌های مختلف منتشر می‌شود و پژوهشگران به طور مستمر در حال تولید شواهد جدید هستند. با این حال، تولید دانش به تنهایی تضمین‌کننده حل مشکلات جامعه نیست.
          </p>
          <div className="bg-slate-50 border-r-4 border-slate-400 p-4 rounded-l-xl text-slate-700 italic text-sm">
            <p className="font-bold mb-1">پرسش اساسی این است:</p>
            «اگر دانش تولید شده است، چرا بسیاری از مشکلات همچنان پابرجا هستند؟»
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">
            به عنوان مثال، ممکن است پژوهشگران بهترین روش‌های پیشگیری از بیماری‌های قلبی را شناسایی کرده باشند، اما این دانش تا زمانی که توسط پزشکان، مدیران سلامت، سیاست‌گذاران و مردم به کار گرفته نشود، تأثیر واقعی خود را نشان نخواهد داد. همین مسئله زمینه‌ساز شکل‌گیری حوزه‌ای شد که امروزه آن را با عنوان <strong className="text-emerald-700">«ترجمان دانش»</strong> می‌شناسیم.
          </p>
        </section>

        {/* ۱-۲. چرا ترجمان دانش اهمیت دارد؟ */}
        <section className="space-y-4">
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 border-b pb-2">
            <span className="text-sm px-2 py-0.5 bg-emerald-600 text-white rounded">۱-۲</span>
            چرا ترجمان دانش اهمیت دارد؟
          </h3>
          <h4 className="font-bold text-slate-800 text-sm">انفجار تولید دانش</h4>
          <p className="text-sm text-slate-600">
            سرعت تولید دانش در جهان به طور چشمگیری افزایش یافته است. برخی برآوردها نشان می‌دهند:
          </p>

          <div className="overflow-hidden rounded-xl border border-slate-200 max-w-md mx-auto">
            <table className="w-full text-xs text-right text-slate-600">
              <thead className="bg-slate-100 text-slate-700">
                <tr>
                  <th className="px-4 py-2 border-b border-l">سال</th>
                  <th className="px-4 py-2 border-b">زمان تقریبی دو برابر شدن دانش</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="px-4 py-2 border-l">1950</td>
                  <td className="px-4 py-2">حدود ۵۰ سال</td>
                </tr>
                <tr className="border-b">
                  <td className="px-4 py-2 border-l">1980</td>
                  <td className="px-4 py-2">حدود ۷ سال</td>
                </tr>
                <tr className="border-b">
                  <td className="px-4 py-2 border-l">2010</td>
                  <td className="px-4 py-2">حدود ۳.۵ سال</td>
                </tr>
                <tr>
                  <td className="px-4 py-2 border-l">2020</td>
                  <td className="px-4 py-2">کمتر از یک سال</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed">
            این رشد خیره‌کننده موجب شده است که متخصصان، مدیران و سیاست‌گذاران با حجم عظیمی از اطلاعات مواجه شوند. اما مشکل اصلی کمبود دانش نیست؛ بلکه استفاده مؤثر از دانش است.
          </p>

          <div className="bg-amber-50 border-r-4 border-amber-500 p-5 rounded-l-xl">
            <h4 className="font-bold text-amber-900 text-sm mb-1 flex items-center gap-1">
              <Info size={16} />
              شکاف دانش تا عمل (Know-Do Gap)
            </h4>
            <p className="text-xs text-slate-700 leading-relaxed">
              یکی از مهم‌ترین مفاهیم در ترجمان دانش، شکاف دانش تا عمل است. این شکاف فرآیند تبدیل «آنچه می‌دانیم» (Knowledge) به «آنچه انجام می‌دهیم» (Practice) را به تعویق می‌اندازد. به عبارت دیگر، بسیاری از شواهد علمی هرگز به تصمیم‌گیری، سیاست‌گذاری یا عمل روزمره راه پیدا نمی‌کنند. مطالعات نشان می‌دهند که به طور متوسط بیش از یک دهه طول می‌کشد تا نتایج پژوهش‌ها به طور گسترده وارد عمل شوند.
            </p>
          </div>

          <h4 className="font-bold text-slate-800 text-sm mt-4">پیامدهای شکاف دانش تا عمل</h4>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="p-4 bg-rose-50 border border-rose-100 rounded-xl">
              <h5 className="font-bold text-rose-900 text-xs mb-2">برای بیماران</h5>
              <ul className="text-[11px] text-rose-700 space-y-1 list-disc list-inside">
                <li>دریافت خدمات کمتر اثربخش</li>
                <li>افزایش عوارض بیماری</li>
                <li>کاهش کیفیت زندگی</li>
              </ul>
            </div>
            <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl">
              <h5 className="font-bold text-blue-900 text-xs mb-2">برای سازمان‌ها</h5>
              <ul className="text-[11px] text-blue-700 space-y-1 list-disc list-inside">
                <li>کاهش بهره‌وری</li>
                <li>هدررفت منابع</li>
                <li>تصمیم‌گیری‌های ناکارآمد</li>
              </ul>
            </div>
            <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-xl">
              <h5 className="font-bold text-indigo-900 text-xs mb-2">برای جامعه</h5>
              <ul className="text-[11px] text-indigo-700 space-y-1 list-disc list-inside">
                <li>افزایش هزینه‌های سلامت</li>
                <li>کاهش اثربخشی سیاست‌ها</li>
                <li>کند شدن توسعه اجتماعی</li>
              </ul>
            </div>
          </div>
        </section>

        {/* ۱-۳. ترجمان دانش چیست؟ */}
        <section className="space-y-4">
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 border-b pb-2">
            <span className="text-sm px-2 py-0.5 bg-emerald-600 text-white rounded">۱-۳</span>
            ترجمان دانش چیست؟
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            <strong>تعریف ترجمان دانش:</strong> فرآیندی پویا و نظام‌مند است که طی آن دانش تولیدشده از طریق پژوهش، به شکلی مناسب در اختیار استفاده‌کنندگان قرار گرفته و در تصمیم‌گیری‌ها، سیاست‌ها و اقدامات عملی به کار گرفته می‌شود. به بیان ساده‌تر یعنی: <span className="text-emerald-700 font-bold">تبدیل شواهد علمی به عمل.</span>
          </p>

          <div className="grid md:grid-cols-2 gap-4 mt-2">
            <div className="p-4 bg-white border border-slate-200 rounded-2xl shadow-sm">
              <h4 className="font-bold text-slate-800 text-xs mb-2 text-emerald-700">تعریف مؤسسه پژوهش سلامت کانادا (CIHR)</h4>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                یکی از شناخته‌شده‌ترین تعاریف توسط CIHR ارائه شده است: ترجمان دانش فرآیندی پویا و تکرارشونده شامل <strong>سنتز دانش</strong>، <strong>انتشار دانش</strong>، <strong>تبادل دانش</strong> و <strong>کاربرد اخلاقی دانش</strong> با هدف بهبود سلامت، ارتقای خدمات سلامت و تقویت نظام سلامت است.
              </p>
            </div>
            <div className="p-4 bg-white border border-slate-200 rounded-2xl shadow-sm">
              <h4 className="font-bold text-slate-800 text-xs mb-2 text-emerald-700">تعریف سازمان جهانی بهداشت (WHO)</h4>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                سازمان جهانی بهداشت ترجمان دانش را به عنوان مجموعه فعالیت‌هایی می‌داند که موجب می‌شود شواهد علمی جدید در تمام سطوح و فرآیندهای تصمیم‌گیری به صورت مؤثر و کاربردی مورد استفاده قرار گیرند.
              </p>
            </div>
          </div>
        </section>

        {/* ۱-۴. اجزای اصلی ترجمان دانش */}
        <section className="space-y-4">
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 border-b pb-2">
            <span className="text-sm px-2 py-0.5 bg-emerald-600 text-white rounded">۱-۴</span>
            اجزای اصلی ترجمان دانش
          </h3>
          <p className="text-sm text-slate-600">ترجمان دانش را می‌توان به چهار جزء اصلی تقسیم کرد:</p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-center">
              <span className="text-lg block mb-1">🔬</span>
              <h5 className="font-bold text-slate-800 text-xs mb-1">۱. تولید دانش</h5>
              <p className="text-[10px] text-slate-500">پژوهش‌های اولیه، مطالعات مداخله‌ای، مشاهده‌ای و کارآزمایی‌های بالینی</p>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-center">
              <span className="text-lg block mb-1">🧬</span>
              <h5 className="font-bold text-slate-800 text-xs mb-1">۲. سنتز دانش</h5>
              <p className="text-[10px] text-slate-500">ادغام داده‌ها، مرورهای نظام‌مند، فراتحلیل‌ها و راهنماهای بالینی</p>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-center">
              <span className="text-lg block mb-1">📢</span>
              <h5 className="font-bold text-slate-800 text-xs mb-1">۳. انتشار و تبادل</h5>
              <p className="text-[10px] text-slate-500">خلاصه‌های سیاستی، اینفوگرافیک‌ها، گزارش‌های مدیریتی و کارگاه‌ها</p>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-center">
              <span className="text-lg block mb-1">💼</span>
              <h5 className="font-bold text-slate-800 text-xs mb-1">۴. استفاده از دانش</h5>
              <p className="text-[10px] text-slate-500">تغییر واقعی رفتارها، عملکرد سازمانی، تدوین سیاست‌ها و اصلاح دستورالعمل‌ها</p>
            </div>
          </div>
        </section>

        {/* ۱-۵. ترجمان دانش چه چیزی نیست؟ */}
        <section className="space-y-4">
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 border-b pb-2">
            <span className="text-sm px-2 py-0.5 bg-emerald-600 text-white rounded">۱-۵</span>
            ترجمان دانش چه چیزی نیست؟
          </h3>
          <p className="text-sm text-slate-600">درک صحیح این علم مستلزم شناخت برخی سوءبرداشت‌های رایج است:</p>

          <div className="space-y-3">
            <div className="bg-white border p-4 rounded-xl flex items-start gap-3">
              <div className="bg-rose-100 text-rose-700 px-2 py-0.5 rounded font-bold text-xs mt-1">۱</div>
              <div>
                <h5 className="font-bold text-slate-800 text-xs">تصور نادرست: ترجمان دانش یعنی انتشار مقاله</h5>
                <p className="text-xs text-rose-800 mt-1"><strong>واقعیت:</strong> خیر. چاپ مقاله تنها بخشی از فرآیند اولیه است. اگر نتایج مقاله مورد استفاده و عمل قرار نگیرد، ترجمان دانش هنوز به ثمر ننشسته است.</p>
              </div>
            </div>
            <div className="bg-white border p-4 rounded-xl flex items-start gap-3">
              <div className="bg-rose-100 text-rose-700 px-2 py-0.5 rounded font-bold text-xs mt-1">۲</div>
              <div>
                <h5 className="font-bold text-slate-800 text-xs">تصور نادرست: ترجمان دانش یعنی آموزش</h5>
                <p className="text-xs text-rose-800 mt-1"><strong>واقعیت:</strong> خیر. آموزش صرفاً یکی از ابزارهای انتقال دانش است، نه کلیت فرآیند چندجانبه‌ی ترجمان دانش.</p>
              </div>
            </div>
            <div className="bg-white border p-4 rounded-xl flex items-start gap-3">
              <div className="bg-rose-100 text-rose-700 px-2 py-0.5 rounded font-bold text-xs mt-1">۳</div>
              <div>
                <h5 className="font-bold text-slate-800 text-xs">تصور نادرست: ترجمان دانش فقط برای پژوهشگران است</h5>
                <p className="text-xs text-rose-800 mt-1"><strong>واقعیت:</strong> خیر. بازیگران اصلی ترجمان دانش شامل سیاست‌گذاران، مدیران، متخصصان، رسانه‌ها، بیماران و عموم مردم هستند.</p>
              </div>
            </div>
            <div className="bg-white border p-4 rounded-xl flex items-start gap-3">
              <div className="bg-rose-100 text-rose-700 px-2 py-0.5 rounded font-bold text-xs mt-1">۴</div>
              <div>
                <h5 className="font-bold text-slate-800 text-xs">تصور نادرست: ترجمان دانش فقط در حوزه سلامت کاربرد دارد</h5>
                <p className="text-xs text-rose-800 mt-1"><strong>واقعیت:</strong> خیر. امروزه در حوزه‌های متنوع علمی همچون آموزش، محیط زیست، مدیریت، صنعت، کشاورزی و فناوری به کار می‌رود.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ۱-۶. مفاهیم مرتبط با ترجمان دانش */}
        <section className="space-y-4">
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 border-b pb-2">
            <span className="text-sm px-2 py-0.5 bg-emerald-600 text-white rounded">۱-۶</span>
            مفاهیم مرتبط با ترجمان دانش
          </h3>
          <p className="text-sm text-slate-600">در ادبیات این حوزه اصطلاحات متعددی استفاده می‌شود که با یکدیگر پیوند دارند:</p>

          <div className="overflow-hidden rounded-xl border border-slate-200">
            <table className="w-full text-xs text-right text-slate-600">
              <thead className="bg-slate-100 text-slate-700">
                <tr>
                  <th className="px-4 py-2 border-l border-b text-slate-900 font-bold">اصطلاح انگلیسی (LTR)</th>
                  <th className="px-4 py-2 border-b text-slate-900 font-bold">مفهوم فارسی</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b hover:bg-slate-50/50">
                  <td className="px-4 py-2 border-l" dir="ltr">Knowledge Translation</td>
                  <td className="px-4 py-2">ترجمان دانش</td>
                </tr>
                <tr className="border-b hover:bg-slate-50/50">
                  <td className="px-4 py-2 border-l" dir="ltr">Knowledge Transfer</td>
                  <td className="px-4 py-2">انتقال دانش</td>
                </tr>
                <tr className="border-b hover:bg-slate-50/50">
                  <td className="px-4 py-2 border-l" dir="ltr">Knowledge Exchange</td>
                  <td className="px-4 py-2">تبادل دانش</td>
                </tr>
                <tr className="border-b hover:bg-slate-50/50">
                  <td className="px-4 py-2 border-l" dir="ltr">Dissemination</td>
                  <td className="px-4 py-2">انتشار هدفمند دانش</td>
                </tr>
                <tr className="border-b hover:bg-slate-50/50">
                  <td className="px-4 py-2 border-l" dir="ltr">Implementation</td>
                  <td className="px-4 py-2">پیاده‌سازی</td>
                </tr>
                <tr className="border-b hover:bg-slate-50/50">
                  <td className="px-4 py-2 border-l" dir="ltr">Research Utilization</td>
                  <td className="px-4 py-2">استفاده از پژوهش</td>
                </tr>
                <tr className="border-b hover:bg-slate-50/50">
                  <td className="px-4 py-2 border-l" dir="ltr">Evidence-Informed Decision Making</td>
                  <td className="px-4 py-2">تصمیم‌گیری مبتنی بر شواهد</td>
                </tr>
                <tr className="hover:bg-slate-50/50">
                  <td className="px-4 py-2 border-l" dir="ltr">Knowledge-to-Action</td>
                  <td className="px-4 py-2">چارچوب دانش تا عمل</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-[11px] text-slate-500 italic">توجه: ترجمان دانش معمولاً مفهومی جامع‌تر محسوب می‌شود و بسیاری از این فعالیت‌ها را در بر می‌گیرد.</p>
        </section>

        {/* ۱-۷. اهداف ترجمان دانش */}
        <section className="space-y-4">
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 border-b pb-2">
            <span className="text-sm px-2 py-0.5 bg-emerald-600 text-white rounded">۱-۷</span>
            اهداف ترجمان دانش
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            <div className="p-3 bg-emerald-50 rounded-xl text-center">
              <h5 className="font-bold text-emerald-900 text-xs mb-1">اهداف فردی</h5>
              <p className="text-[10px] text-slate-600">افزایش آگاهی، بهبود مهارت‌ها، اصلاح رفتارها</p>
            </div>
            <div className="p-3 bg-blue-50 rounded-xl text-center">
              <h5 className="font-bold text-blue-900 text-xs mb-1">اهداف حرفه‌ای</h5>
              <p className="text-[10px] text-slate-600">بهبود عملکرد متخصصان، ارتقای کیفیت خدمات</p>
            </div>
            <div className="p-3 bg-indigo-50 rounded-xl text-center">
              <h5 className="font-bold text-indigo-900 text-xs mb-1">اهداف سازمانی</h5>
              <p className="text-[10px] text-slate-600">افزایش بهره‌وری، بهبود تصمیم‌گیری سازگار</p>
            </div>
            <div className="p-3 bg-amber-50 rounded-xl text-center">
              <h5 className="font-bold text-amber-900 text-xs mb-1">اهداف سیاستی</h5>
              <p className="text-[10px] text-slate-600">تدوین سیاست‌های شواهد-محور، اصلاح قوانین</p>
            </div>
            <div className="p-3 bg-rose-50 rounded-xl text-center">
              <h5 className="font-bold text-rose-900 text-xs mb-1">اهداف اجتماعی</h5>
              <p className="text-[10px] text-slate-600">ارتقای سلامت کل جامعه، کاهش نابرابری‌ها، توسعه پایدار</p>
            </div>
          </div>
        </section>

        {/* ۱-۸. نمونه‌ای واقعی از ترجمان دانش */}
        <section className="space-y-4">
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 border-b pb-2">
            <span className="text-sm px-2 py-0.5 bg-emerald-600 text-white rounded">۱-۸</span>
            نمونه‌ پژوهشی کاربردی
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            فرض کنید پژوهشگری مطالعه‌ای درباره <strong>تأثیر یک اپلیکیشن آموزشی محیط‌زیستی برای دانش‌آموزان</strong> انجام داده است.
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-4 bg-rose-50 border border-rose-100 rounded-xl">
              <span className="text-xs bg-rose-200 text-rose-700 px-2 py-0.5 rounded font-bold">فقط تولید دانش رخ داده است اگر:</span>
              <p className="text-xs text-rose-900 mt-2">نتیجه مطالعه صرفاً در قالب یک مقاله علمی منتشر شود و در قفسه کتابخانه‌ها انباشته گردد.</p>
            </div>
            <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl">
              <span className="text-xs bg-emerald-200 text-emerald-700 px-2 py-0.5 rounded font-bold">فرآیند ترجمان دانش کامل شده است اگر:</span>
              <ul className="text-xs text-emerald-900 mt-2 space-y-1 list-disc list-inside">
                <li>برای مدیران مدارس خلاصه مدیریتی تهیه شود.</li>
                <li>برای معلمان بسته آموزشی جذاب طراحی گردد.</li>
                <li>برای والدین اینفوگرافیک‌های اطلاع‌رسانی ارسال شود.</li>
                <li>وزارت آموزش و پرورش از نتایج برای تدوین برنامه‌های درسی جدید استفاده کنند.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* ۱-۹. پیامدهای موفق */}
        <section className="bg-slate-900 text-slate-300 p-6 rounded-[2rem]">
          <h3 className="text-sm font-bold text-emerald-400 mb-3 flex items-center gap-2">
            <CheckCircle2 size={16} />
            پیامدهای موفقیت‌آمیز ترجمان دانش
          </h3>
          <ul className="grid md:grid-cols-2 gap-2 text-xs text-slate-300">
            <li className="flex items-center gap-2">⏱️ افزایش و بهبود کیفیت خدمات سلامت</li>
            <li className="flex items-center gap-2">📉 کاهش چشمگیر هزینه‌های درمان و اتلاف منابع</li>
            <li className="flex items-center gap-2">🛡️ کاهش خطاهای حرفه‌ای و خطرات جانبی</li>
            <li className="flex items-center gap-2">🤝 افزایش میزان رضایت‌مندی کلیه ذینفعان</li>
            <li className="flex items-center gap-2">🏛️ بهبود کیفی و ساختاری فرآیند سیاست‌گذاری</li>
            <li className="flex items-center gap-2">📈 افزایش مستمر اثربخشی برنامه‌های توسعه‌ای</li>
          </ul>
        </section>

        {/* خلاصه فصل، خودارزیابی، تمرین عملی */}
        <section className="space-y-4 pt-4 border-t">
          <div className="bg-slate-50 p-6 rounded-2xl border">
            <h4 className="font-bold text-slate-900 text-sm mb-2">خلاصه فصل اول</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              در این فصل آموختیم که ترجمان دانش پاسخ استراتژیک به شکاف شدید میان داده‌های علمی تولیدشده و برنامه‌ریزی‌های عملی است. هدف نهایی آن، به کارگیری هوشمندانه شواهد در صحنه عمل، سیاست‌گذاری و ارتقای کیفیت زندگی بشر در تمام ابعاد است. این فرآیند فراتر از یک انتشار سنتی یا آموزش ساده و نیازمند مشارکت همگانی کلیه گروه‌های ذینفع است.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-5 bg-white border rounded-xl">
              <h4 className="font-bold text-emerald-900 text-xs mb-3">❓ پرسش‌های خودارزیابی</h4>
              <ol className="text-xs text-slate-600 space-y-2 list-decimal list-inside">
                <li>منظور از شکاف ملتهب دانش تا عمل چیست؟</li>
                <li>چرا صرفاً تولید دانش به تنهایی حلال مشکلات نیست؟</li>
                <li>تفاوت میان ترجمان دانش با انتقال یک‌طرفه‌ی آن در چیست؟</li>
                <li>سیر تاریخی و چهار جزء اصلی ترجمان دانش را بنویسید.</li>
                <li>سه نمونه اصلی از پیامدهای موفق ترجمان دانش در سلامت را بنویسید.</li>
              </ol>
            </div>
            <div className="p-5 bg-white border rounded-xl">
              <h4 className="font-bold text-emerald-900 text-xs mb-3">🛠️ تمرین عملی فصل اول</h4>
              <p className="text-[11px] text-slate-600 leading-relaxed mb-3">
                یکی از پروژه‌های پژوهشی اخیر خود را انتخاب کرده و به سناریوهای زیر پاسخ دهید:
              </p>
              <ul className="text-[11px] text-slate-500 space-y-1 list-disc list-inside">
                <li>دانش تولیدشده در این تحقیق دقیقاً شامل چه شواهدی است؟</li>
                <li>چه کسانی و سازمان‌هایی باید از این شواهد استفاده بکنند؟</li>
                <li>سدها و موانع اصلی در مسیر انتقال این دانش چیست؟</li>
                <li>برای هر گروه، چه محصول یا خروجی متمایزی مایلید طراحی کنید؟</li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    )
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
          <p className="text-sm text-slate-600 mb-4">
            خلاصه سیاستی یک ابزار ارتباطی کوتاه و متمرکز است که یافته‌های پژوهش را به زبانی ساده و کاربردی برای سیاستگذاران، مدیران و ذینفعان غیرمتخصص ارائه می‌دهد. هدف اصلی آن، کمک به تصمیم‌گیری آگاهانه از شواهد (Evidence-Informed Policymaking) است. یک خلاصه سیاستی خوب باید به گونه‌ای نوشته شود که مخاطب بتواند آن را در مدت زمان کوتاهی (مثلا خوردن صبحانه) مطالعه کرده و پیام اصلی را دریافت کند.
          </p>

          <div className="bg-amber-50 p-5 rounded-2xl border border-amber-200">
            <h4 className="font-bold text-amber-900 mb-3 text-lg flex items-center gap-2">
              <span className="text-xl">⚠️</span> یک سوءبرداشت رایج: هر مقاله‌ای خلاصه سیاستی نمی‌شود!
            </h4>
            <p className="text-sm text-amber-800 mb-4 leading-relaxed">
              این یکی از رایج‌ترین سوءبرداشت‌ها در ترجمان دانش است. همه مقالات قابلیت تبدیل به خلاصه سیاستی ندارند، زیرا هدف Policy Brief صرفاً ساده‌سازی مقاله نیست؛ بلکه <strong>پشتیبانی از تصمیم‌گیری و سیاست‌گذاری</strong> است.
            </p>
            
            <div className="grid md:grid-cols-2 gap-6 mt-4">
              <div>
                <h5 className="font-bold text-emerald-800 mb-2 flex items-center gap-2">
                  <span className="text-emerald-500">✔️</span> چه مقالاتی مناسب هستند؟
                </h5>
                <p className="text-xs text-emerald-700 mb-2">زمانی مناسب است که بتواند به یک مسئله سیاستی یا مدیریتی پاسخ دهد:</p>
                <ul className="list-disc list-inside text-xs text-slate-700 space-y-1 pr-2">
                  <li>مرور نظام‌مند (Systematic Review) و متاآنالیز</li>
                  <li>مرور چتری (Umbrella Review) و مرور سریع (Rapid Review)</li>
                  <li>مطالعات ارزیابی فناوری سلامت (HTA)</li>
                  <li>مطالعات اجرای مداخلات (Implementation Research)</li>
                  <li>مطالعات خدمات سلامت و اقتصاد سلامت</li>
                  <li>مطالعات بار بیماری و سیاست سلامت</li>
                  <li>مطالعات جمعیتی با پیامدهای سیاستی</li>
                  <li>مطالعات مداخله‌ای با شواهد قوی (مانند کارآزمایی‌های بالینی چندمرکزی)</li>
                </ul>
              </div>
              
              <div>
                <h5 className="font-bold text-rose-800 mb-2 flex items-center gap-2">
                  <span className="text-rose-500">❌</span> چه مقالاتی معمولاً مناسب نیستند؟
                </h5>
                <p className="text-xs text-rose-700 mb-2">این مطالعات معمولاً هنوز در مرحله تولید دانش هستند و برای توصیه سیاستی به شواهد تکمیلی نیاز دارند:</p>
                <ul className="list-disc list-inside text-xs text-slate-700 space-y-1 pr-2">
                  <li>مطالعات آزمایشگاهی (In vitro)، حیوانی، سلولی و مولکولی</li>
                  <li>مطالعات پایه و گزارش موردی (Case Report)</li>
                  <li>مطالعات مقدماتی (Pilot)</li>
                  <li>بسیاری از مطالعات مقطعی توصیفی</li>
                  <li>مطالعات با نمونه کوچک یا شواهد محدود</li>
                </ul>
              </div>
            </div>

            <div className="mt-6 bg-white p-4 rounded-xl shadow-sm border border-amber-100">
              <h5 className="font-bold text-slate-800 mb-3 text-sm">تفاوت خروجی مناسب بر اساس نوع مقاله:</h5>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-right border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                      <th className="p-2 font-bold text-slate-700">نوع مقاله</th>
                      <th className="p-2 font-bold text-slate-700 text-center">اینفوگرافیک</th>
                      <th className="p-2 font-bold text-slate-700 text-center">پیام عمومی</th>
                      <th className="p-2 font-bold text-slate-700 text-center">خلاصه سیاستی</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-slate-100">
                      <td className="p-2 text-slate-700 font-medium">مطالعه آزمایشگاهی/حیوانی</td>
                      <td className="p-2 text-center text-emerald-600">✔</td>
                      <td className="p-2 text-center text-emerald-600">✔ (با ذکر محدودیت)</td>
                      <td className="p-2 text-center text-rose-500">✖</td>
                    </tr>
                    <tr className="border-b border-slate-100">
                      <td className="p-2 text-slate-700 font-medium">مطالعه مقطعی/کیفی</td>
                      <td className="p-2 text-center text-emerald-600">✔</td>
                      <td className="p-2 text-center text-emerald-600">✔</td>
                      <td className="p-2 text-center text-amber-500">گاهی/شرطی</td>
                    </tr>
                    <tr>
                      <td className="p-2 text-slate-700 font-medium">مرور نظام‌مند/متاآنالیز/اقتصاد سلامت</td>
                      <td className="p-2 text-center text-emerald-600">✔</td>
                      <td className="p-2 text-center text-emerald-600">✔</td>
                      <td className="p-2 text-center text-emerald-600 font-bold">✔✔ (بسیار مناسب)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-[11px] text-slate-500 mt-3 text-justify">
                <strong>نکته مهم:</strong> برای تدوین یک Policy Brief استاندارد، معمولاً باید چندین مقاله مرتبط بررسی شوند، راهنماهای بالینی (CPG) مرور شوند، اسناد سازمان‌های معتبر جهانی ارزیابی شوند و شرایط بومی کشور در نظر گرفته شود. خلاصه سیاستی از مقاله شروع می‌شود، اما به یک تک‌مقاله ختم نمی‌شود.
              </p>
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-lg font-bold text-slate-800 mb-3 border-b pb-2 mt-6">مرحله ۱: شناسایی مخاطب</h3>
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
    id: 'kt-worksheet-guide',
    title: 'کاربرگ تدوین پیام و خبر پژوهشی (ابزار تعاملی)',
    category: 'کاربرگ و ابزار کاربردی',
    date: 'تیر ۱۴۰۵',
    icon: FileText,
    description: 'ابزار استاندارد تدوین و تبدیل دستاوردهای علمی به پیام‌های شفاف، ساده و کاربردی برای عموم، سیاست‌گذاران و درمانگران.',
    link: '#',
    content: (
      <div className="space-y-8 text-slate-700 leading-loose text-justify animate-fadeIn" dir="rtl">
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-slate-500 mb-6 border-b pb-4">
          <div className="flex items-center gap-3">
            <span className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full font-bold text-xs">ابزار استاندارد ترجمان دانش</span>
            <span className="flex items-center gap-1 text-xs"><Clock size={14} /> فرم تعاملی قابل ذخیره و چاپ</span>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="./kt-worksheet.html"
              download="kt-worksheet.html"
              className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors shadow-sm"
            >
              <Download size={14} />
              دانلود فایل کامل کاربرگ (HTML)
            </a>
            <a
              href="./kt-worksheet.html"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors"
            >
              <ExternalLink size={14} />
              اجرا در پنجره مجزا
            </a>
          </div>
        </div>

        {/* معرفی کاربرگ */}
        <section className="bg-emerald-50/60 border border-emerald-200/80 p-6 rounded-2xl">
          <h3 className="text-base font-black text-emerald-900 mb-2 flex items-center gap-2">
            <CheckCircle2 size={20} className="text-emerald-600" />
            هدف از کاربرگ تدوین پیام و خبر پژوهشی
          </h3>
          <p className="text-xs md:text-sm text-slate-700 leading-relaxed">
            این کاربرگ به عنوان یک ابزار عملیاتی (Operational Tool) طراحی شده تا به پژوهشگران و رابطین ترجمان دانش کمک کند یافته‌های مقالات و طرح‌های تحقیقاتی را از قالب خشک آکادمیک خارج کرده و به پیام‌های قابل درک، جذاب و اقدام‌محور برای تصمیم‌گیران، جامعه درمان و عموم مردم تبدیل نمایند.
          </p>
        </section>

        {/* مراحل چهارگانه کاربرگ */}
        <section className="space-y-6">
          <h3 className="text-lg font-bold text-slate-900 border-b pb-2">
            ساختار و بخش‌های اصلی کاربرگ ترجمان دانش
          </h3>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-sm">
              <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-sm mb-3">۱</div>
              <h4 className="font-bold text-slate-800 text-sm mb-2">مشخصات مطالعه و تعیین مخاطب</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                ثبت عنوان فارسی ساده، نوع مطالعه (مرور نظام‌مند، کارآزمایی بالینی، کیفی یا مقطعی) و تفکیک دقیق جامعه هدف (سیاست‌گذاران، عموم مردم، کادر درمان، رسانه‌ها).
              </p>
            </div>

            <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-sm">
              <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-sm mb-3">۲</div>
              <h4 className="font-bold text-slate-800 text-sm mb-2">مسئله سلامت و ساده‌سازی یافته‌ها</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                تبیین درد یا چالش واقعی که پژوهش به آن پرداخته و استخراج ۲ تا ۳ یافته کلیدی شواهد بدون کاربرد اصطلاحات دشوار و گیج‌کننده آماری.
              </p>
            </div>

            <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-sm">
              <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-sm mb-3">۳</div>
              <h4 className="font-bold text-slate-800 text-sm mb-2">پیام اصلی برای اقدام (Take-Home Message)</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                پاسخ شفاف به این سوال که مخاطب پس از دریافت این پیام باید چه تصمیمی بگیرد یا چه رفتاری را در عمل تغییر دهد.
              </p>
            </div>

            <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-sm">
              <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-sm mb-3">۴</div>
              <h4 className="font-bold text-slate-800 text-sm mb-2">قالب خروجی و چک‌لیست ارزیابی</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                انتخاب کانال مناسب (اینفوگرافیک، موشن‌گرافیک، خلاصه سیاستی، خبر وب) و ارزیابی ۵ مؤلفه کنترل کیفیت پیام قبل از انتشار نهایی.
              </p>
            </div>
          </div>
        </section>

        {/* چک لیست ۵ گانه کیفیت */}
        <section className="bg-slate-50 border border-slate-200 p-6 rounded-2xl">
          <h4 className="font-bold text-slate-800 text-sm mb-3 flex items-center gap-2">
            <CheckCircle2 size={18} className="text-emerald-600" />
            چک‌لیست ۵ گانه ارزیابی پیام پیش از انتشار:
          </h4>
          <div className="space-y-2.5 text-xs text-slate-700">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-[10px]">✔</span>
              <span><strong>سادگی زبان:</strong> قابل فهم بودن متن برای افراد غیرمتخصص و بدون زمینه پزشکی</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-[10px]">✔</span>
              <span><strong>انطباق با شواهد:</strong> عدم اغراق و انعکاس دقیق داده‌های پژوهش</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-[10px]">✔</span>
              <span><strong>اقدام‌محور بودن:</strong> ارائه راهکار روشن و توصیه‌های قابل اجرا</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-[10px]">✔</span>
              <span><strong>سازگاری بومی:</strong> همخوانی با اولویت‌ها، زیرساخت‌ها و فرهنگ کشور</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-[10px]">✔</span>
              <span><strong>اعتبار و پاسخگویی:</strong> درج شفاف نویسندگان، حامیان مالی و راه‌های ارتباطی</span>
            </div>
          </div>
        </section>

        {/* باکس دانلود و اجرای مستقیم */}
        <div className="bg-gradient-to-r from-emerald-600 to-teal-700 p-6 rounded-3xl text-white flex flex-col md:flex-row items-center justify-between gap-4 shadow-lg shadow-emerald-900/10">
          <div>
            <h4 className="font-black text-base mb-1">دریافت نسخه تعاملی و پرینت‌پذیر کاربرگ</h4>
            <p className="text-xs text-emerald-100 leading-relaxed">
              این فایل مستقل به صورت یک سند HTML بهینه‌شده به همراه امکان ذخیره خودکار در مرورگر و خروجی PDF آماده شده است.
            </p>
          </div>
          <a
            href="./kt-worksheet.html"
            download="kt-worksheet.html"
            className="whitespace-nowrap bg-white text-emerald-800 hover:bg-emerald-50 px-5 py-2.5 rounded-2xl font-black text-xs transition-all shadow-md flex items-center gap-2"
          >
            <Download size={16} />
            دانلود رایگان کاربرگ HTML
          </a>
        </div>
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
        <div className="flex justify-end mb-4">
          <a
            href="./kt-glossary.html"
            download
            className="flex items-center gap-2 bg-emerald-600 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-emerald-700 transition-colors shadow-sm"
          >
            <Download size={16} />
            دانلود فایل واژه‌نامه تعاملی
          </a>
        </div>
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
    id: 'textbook-ch2',
    title: 'درس‌نامه ترجمان دانش: فصل دوم (تاریخچه، مبانی نظری و تکامل مفهومی)',
    category: 'درس‌نامه',
    date: 'خرداد ۱۴۰۵',
    icon: Library,
    description: 'ریشه‌های تاریخی، سیر تحولات بین‌المللی، تعریف و کارکرد نهادهای کلیدی (CIHR، WHO، کاکرین)، تکوین ترجمان دانش در ایران، مدل‌های بومی و چالش‌های تفکر انتقادی.',
    link: '#',
    content: (
      <div className="space-y-8 text-slate-700 leading-loose text-justify animate-fadeIn" dir="rtl">
        <div className="flex items-center gap-4 text-sm text-slate-500 mb-6 border-b pb-4">
          <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full font-medium">درس‌نامه تخصصی (فصل دوم)</span>
          <span className="flex items-center gap-1"><Clock size={14} /> زمان مطالعه: ۱۸ دقیقه</span>
          <span className="flex items-center gap-1"><CheckCircle2 size={14} className="text-emerald-500" /> تأیید شده توسط دپارتمان</span>
        </div>

        {/* اهداف یادگیری */}
        <section className="bg-emerald-50/50 border border-emerald-100 p-6 rounded-2xl">
          <h3 className="text-base font-bold text-emerald-900 mb-3 flex items-center gap-2">
            <CheckCircle2 size={18} className="text-emerald-600" />
            اهداف یادگیری
          </h3>
          <p className="text-sm text-slate-800 mb-3 font-medium">پس از مطالعه این فصل، فراگیر قادر خواهد بود:</p>
          <ul className="grid md:grid-cols-2 gap-2 text-xs text-slate-600 list-disc list-inside">
            <li>روند شکل‌گیری حوزه ترجمان دانش را توضیح دهد.</li>
            <li>عوامل تاریخی مؤثر بر ظهور این حوزه را تشریح کند.</li>
            <li>تحولات مفهومی ترجمان دانش را در سطح بین‌المللی بیان نماید.</li>
            <li>مهم‌ترین سازمان‌ها و نهادهای تأثیرگذار در توسعه ترجمان دانش را معرفی کند.</li>
            <li>تاریخچه بومی شکل‌گیری ترجمان دانش در ایران را توضیح دهد.</li>
            <li>جایگاه کنونی ترجمان دانش را در علوم سلامت و سیاست‌گذاری درک کند.</li>
          </ul>
        </section>

        {/* ۲-۱. مقدمه */}
        <section className="space-y-4">
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 border-b pb-2">
            <span className="text-sm px-2 py-0.5 bg-emerald-600 text-white rounded">۲-۱</span>
            مقدمه
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            امروزه ترجمان دانش به عنوان یکی از مهم‌ترین حوزه‌های میان‌رشته‌ای در علوم سلامت، آموزش، مدیریت و سیاست‌گذاری شناخته می‌شود. با این حال، این حوزه کماکان نسبتاً جوان است و سابقه رسمی دانشگاهی و اجرایی آن به چند دهه اخیر باز می‌گردد.
          </p>
          <p className="text-sm text-slate-600 leading-relaxed">
            نکته جالب اینجاست که مسئله اصلی ترجمان دانش، یعنی فاصله میان شواهد علمی و عمل واقعی، موضوع و دغدغه کاملاً جدیدی نیست. از قرن‌ها پیش، اندیشمندان با این پرسش مواجه بوده‌اند که چگونه می‌توان دانش تولیدشده را به بهبود کیفیت زندگی انسان‌ها تبدیل کرد. اما آنچه در اواخر قرن بیستم رخ داد، تبدیل این دغدغه دیرینه به یک <strong className="text-emerald-700">«حوزه علمی مستقل و قانونمند»</strong> بود.
          </p>
        </section>

        {/* ۲-۲. ریشه‌های تاریخی ترجمان دانش */}
        <section className="space-y-4">
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 border-b pb-2">
            <span className="text-sm px-2 py-0.5 bg-emerald-600 text-white rounded">۲-۲</span>
            ریشه‌های تاریخی ترجمان دانش
          </h3>
          <h4 className="font-bold text-slate-800 text-sm">عصر تولید دانش (تا نیمه قرن بیستم)</h4>
          <p className="text-sm text-slate-600 leading-relaxed">
            تا نیمه قرن بیستم، تمرکز اصلی دانشگاه‌ها و مراکز علمی صرفاً بر «تولید دانش» متمرکز بود. موفقیت علمی پژوهشگران عمدتاً بر اساس سه شاخص سنجیده می‌شد:
          </p>
          <ul className="text-xs text-slate-600 space-y-1 list-disc list-inside bg-base-100 p-3 rounded-lg border inline-block min-w-[200px]">
            <li>تعداد مقالات منتشر شده</li>
            <li>تعداد کتاب‌های تالیفی</li>
            <li>تعداد استنادهای دریافتی (Citations)</li>
          </ul>
          <p className="text-sm text-slate-600 leading-relaxed mt-2">
            در این دوران فرض غالب و نانوشته چنین بود: <em>«اگر دانش علمی تولید شود، به طور طبیعی و خودکار مورد استفاده جامعه و تصمیم‌گیران قرار خواهد گرفت.»</em> اما در دهه‌های بعدی، تجربه عملی و مطالعات به وضوح نشان دادند که این فرض عمیقاً اشتباه و به دور از واقعیت محیطی است.
          </p>

          <h4 className="font-bold text-slate-800 text-sm mt-4">ظهور شکاف دانش تا عمل (از دهه ۱۹۷۰ به بعد)</h4>
          <p className="text-sm text-slate-600 leading-relaxed">
            از دهه ۱۹۷۰ میلادی به بعد، پژوهشگران و ارزیابان حوزه سلامت متوجه شدند که بسیاری از شواهد درخشان پزشکی هرگز وارد شیوه کار واقعی کلینیک‌ها و جامعه نمی‌شوند:
          </p>
          <div className="grid md:grid-cols-3 gap-3">
            <div className="bg-slate-50 p-4 rounded-xl border">
              <span className="text-rose-600 font-bold block mb-1">🏥 سهم بیماران</span>
              <p className="text-xs text-slate-600">بسیاری از بیماران خدمات درمانی متناسب با آخرین شواهد علمی را دریافت نمی‌کردند.</p>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl border">
              <span className="text-rose-600 font-bold block mb-1">🩺 سهم پزشکان</span>
              <p className="text-xs text-slate-600">بسیاری از پزشکان و متخصصان از آخرین یافته‌های کارآزمایی‌های بالینی در کار خود خبر نداشتند.</p>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl border">
              <span className="text-rose-600 font-bold block mb-1">🏛️ سهم سیاست‌گذاران</span>
              <p className="text-xs text-slate-600">تصمیمات و برنامه‌ریزی‌های کلان سلامت به ندرت بر پایه داده‌ها و یافته‌های علمی دقیق بنا می‌شد.</p>
            </div>
          </div>
          <p className="text-sm text-slate-600 mt-2">
            این پدیده با نام رسمی <strong className="text-rose-700 font-bold">"Know-Do Gap" (شکاف دانستن-توانستن)</strong> در ادبیات جهانی ثبت گردید.
          </p>
        </section>

        {/* ۲-۳. انفجار دانش و ضرورت ترجمان آن */}
        <section className="space-y-4">
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 border-b pb-2">
            <span className="text-sm px-2 py-0.5 bg-emerald-600 text-white rounded">۲-۳</span>
            انفجار دانش و ضرورت ترجمان آن
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            چرا شکاف دانش هر روز عمیق‌تر می‌شد؟ دلیل اصلی آن رشد تصاعدی علم بود:
          </p>
          <ul className="text-xs text-slate-600 space-y-2 list-disc list-inside">
            <li>روزانه هزاران مقاله جدید در ژورنال‌های تخصصی پزشکی و علوم سلامت منتشر می‌شد.</li>
            <li>صدها مرور نظام‌مند (Systematic Reviews) جدید برای یکپارچه‌سازی شواهد تولید می‌شد.</li>
            <li>متخصصان و مدیران هرگز زمان و توان ذهنی خواندن و هضم این حجم غیرقابل تصور از داده‌ها را نداشتند.</li>
          </ul>
          <p className="text-sm text-indigo-900 bg-indigo-50 p-4 rounded-xl border border-indigo-100 font-medium">
            بنابراین، مشکل جدید توسعه بشری «کمبود اطلاعات» نبود؛ بلکه «چگونگی استخراج، بسته‌بندی کاربردی و بکارگیری» اطلاعات بود.
          </p>
        </section>

        {/* ۲-۴. تکامل مفهومی ترجمان دانش */}
        <section className="space-y-4">
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 border-b pb-2">
            <span className="text-sm px-2 py-0.5 bg-emerald-600 text-white rounded">۲-۴</span>
            تکامل مفهومی و تعدد اصطلاحات در دنیا
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            پیش از آنکه اصطلاح واحد <strong className="text-emerald-700">"Knowledge Translation"</strong> در ادبیات جهانی تثبیت شود، پژوهشگران مختلف از واژه‌ها و نام‌های بسیار متنوعی استفاده می‌کردند. برآوردها نشان می‌دهد که بیش از <strong>۱۰۰ اصطلاح متمایز</strong> برای نامیدن مفاهیم مشابه به کار گرفته شده است:
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center">
            {[
              { en: 'Knowledge Transfer', fa: 'انتقال دانش' },
              { en: 'Knowledge Exchange', fa: 'تبادل دانش' },
              { en: 'Knowledge Utilization', fa: 'استفاده از دانش' },
              { en: 'Research Utilization', fa: 'بهره‌برداری از پژوهش' },
              { en: 'Evidence Uptake', fa: 'جذب شواهد علمی' },
              { en: 'Research Dissemination', fa: 'انتشار هدفمند شواهد' },
              { en: 'Knowledge Mobilization', fa: 'بسیج عمومی دانش' },
              { en: 'Knowledge Brokerage', fa: 'کارگزاری و میانجی‌گری دانش' }
            ].map((item, i) => (
              <div key={i} className="p-3 bg-white border border-slate-200 rounded-xl">
                <span className="text-[11px] block text-slate-400 font-mono" dir="ltr">{item.en}</span>
                <span className="text-xs font-bold text-slate-800">{item.fa}</span>
              </div>
            ))}
          </div>

          <p className="text-sm text-slate-600 leading-relaxed mt-4">
            تعدد چشمگیر واژه‌ها همواره باعث سردرگمی ذهنی و ابهام در مراجع سیاستی شده بود. تا اینکه در اواخر دهه ۱۹۹۰ و اوایل دهه ۲۰۰۰ میلادی، مفهوم واحد <strong className="text-emerald-700">"Knowledge Translation"</strong> به عنوان چتر مفهومی و اصطلاح همگرای بین‌المللی پذیرفته شد. این واژه فراتر از انتقال یک‌سویه بوده و به چرخه‌ای کامل و همه جانبه اشاره دارد.
          </p>
        </section>

        {/* ۲-۵. چالش واژه‌شناختی در زبان فارسی */}
        <section className="space-y-4 text-justify">
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 border-b pb-2">
            <span className="text-sm px-2 py-0.5 bg-emerald-600 text-white rounded">۲-۵</span>
            چالش واژه‌شناختی در زبان فارسی
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            در ایران معمولاً معادل فارسی <strong>«ترجمان دانش»</strong> انتخاب و استفاده شده است. اما برخی از برجسته‌ترین صاحب‌نظران مکرراً اشاره کرده‌اند که این واژه صددرصد دقیق نیست؛ چرا که واژه انگلیسی <em>Translation</em> در اینجا به معنای ترجمه کردن از زبانی به زبان دیگر (Language Translation) نیست؛ بلکه در ماهیت زیستی و علمی خود به معنای فرآیند زیر است:
          </p>
          <ul className="text-xs text-slate-600 grid md:grid-cols-3 gap-2">
            <li className="p-3 bg-amber-50/50 rounded-xl border">🔄 <strong>تبدیل و فرآوری شواهد علمی (Conversion)</strong></li>
            <li className="p-3 bg-amber-50/50 rounded-xl border">🏃 <strong>انتقال روان شواهد علمی به بطن عمل (Transition)</strong></li>
            <li className="p-3 bg-amber-50/50 rounded-xl border">🛠️ <strong>کاربردی‌سازی و ملموس‌سازی یافته‌ها (Practical Application)</strong></li>
          </ul>
          <p className="text-sm text-slate-600 mt-2">
            با این وجود، با تلاش‌های مکرر آکادمیک در دو دهه گذشته، واژه «ترجمان دانش» در ادبیات علمی کشور تثبیت شده و بیشترین فراوانی تکرار را داراست.
          </p>
        </section>

        {/* ۲-۶. نقش سازمان‌های بین‌المللی */}
        <section className="space-y-4">
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 border-b pb-2">
            <span className="text-sm px-2 py-0.5 bg-emerald-600 text-white rounded">۲-۶</span>
            نقش سازمان‌های بین‌المللی در توسعه ترجمان دانش
          </h3>
          <div className="space-y-4">
            <div className="p-5 bg-white border border-slate-200 rounded-2xl">
              <h4 className="font-bold text-slate-900 text-sm mb-2 flex justify-between items-center">
                <span>مؤسسه تحقیقات سلامت کانادا</span>
                <span className="text-xs font-mono text-slate-400" dir="ltr">CIHR</span>
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                یکی از اصلی‌ترین پیشران‌های تئوریک این علم در جهان است. این نهاد اولین تعریف مدون و آکادمیک ترجمان دانش (KT) را ارائه داد، چارچوب‌های اجرایی و ارزیابی متنوعی ساخت و مدل کلیدی <strong>"Integrated Knowledge Translation" (ترجمان دانش مشارکتی/ادغام‌یافته)</strong> را در جهان پایه‌گذاری کرد تا در کل فرآیند تحقیق، ذینفعان حضور داشته باشند.
              </p>
            </div>
            <div className="p-5 bg-white border border-slate-200 rounded-2xl">
              <h4 className="font-bold text-slate-900 text-sm mb-2 flex justify-between items-center">
                <span>سازمان جهانی بهداشت</span>
                <span className="text-xs font-mono text-slate-400" dir="ltr">WHO</span>
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                در سال ۲۰۰۵ میلادی، سازمان جهانی بهداشت بر اهمیت بنیادین شواهد علمی در سیاست‌گذاری تأکید نمود و با پایه‌گذاری شبکه‌های بین‌المللی انتقال علم، سهم بزرگی در حمایت ترویجی از شبکه‌های دانش و گسترش مفاهیم کاربردی ترجمان دانش به ویژه در کشورهای در حال توسعه ایفا نمود.
              </p>
            </div>
            <div className="p-5 bg-white border border-slate-200 rounded-2xl">
              <h4 className="font-bold text-slate-900 text-sm mb-2 flex justify-between items-center">
                <span>همکاری علمی کاکرین</span>
                <span className="text-xs font-mono text-slate-400" dir="ltr">Cochrane Collaboration</span>
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                این سازمان علمی بین‌المللی یکی از معتبرترین تولیدکنندگان مرورهای نظام‌مند و به‌روز در جهان به شمار می‌آید. فعالیت‌های مداوم شبکه کاکرین نقش بی‌بدیلی در غربالگری و آماده‌سازی شواهد علمی قابل اعتماد برای استفاده فوری در فرآیندهای ترجمان دانش داشته است.
              </p>
            </div>
          </div>
        </section>

        {/* ۲-۷. ترجمان دانش در ایران */}
        <section className="space-y-4">
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 border-b pb-2">
            <span className="text-sm px-2 py-0.5 bg-emerald-600 text-white rounded">۲-۷</span>
            ترجمان دانش در ایران
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            توجه جدی به ترجمان دانش در ایران به صورت ساختاریافته از <strong>اواخر دهه ۱۳۸۰ شمسی</strong> آغاز شد. دانشگاه‌های علوم پزشکی در این مسیر پیشگام کل نهادهای علمی کشور بودند، چرا که نیاز نظام سلامت به شواهد عینی و به‌روز ملموس‌تر بود.
          </p>

          <h4 className="font-bold text-slate-800 text-sm">دانشگاه‌های پیشگام کشور:</h4>
          <div className="grid md:grid-cols-3 gap-3">
            <div className="bg-emerald-50/50 p-4 rounded-xl border border-emerald-100 text-right">
              <h5 className="font-bold text-slate-800 text-xs mb-1">دانشگاه علوم پزشکی تهران</h5>
              <span className="text-[10px] text-slate-400 block font-mono mb-2" dir="ltr">Tehran University of Medical Sciences</span>
              <p className="text-xs text-slate-600">پایه‌گذاری مراکز تخصصی و کمیته‌های ساختاریافته ترجمان دانش در وزارت متبوع.</p>
            </div>
            <div className="bg-emerald-50/50 p-4 rounded-xl border border-emerald-100 text-right">
              <h5 className="font-bold text-slate-800 text-xs mb-1">دانشگاه علوم پزشکی ایران</h5>
              <span className="text-[10px] text-slate-400 block font-mono mb-2" dir="ltr">Iran University of Medical Sciences</span>
              <p className="text-xs text-slate-600">ارائه طرح‌های ارزشیابی ترجمان دانش و به کارگیری فعال آن در سطح بهر‌ه‌وران.</p>
            </div>
            <div className="bg-emerald-50/50 p-4 rounded-xl border border-emerald-100 text-right">
              <h5 className="font-bold text-slate-800 text-xs mb-1">دانشگاه علوم پزشکی شیراز</h5>
              <span className="text-[10px] text-slate-400 block font-mono mb-2" dir="ltr">Shiraz University of Medical Sciences</span>
              <p className="text-xs text-slate-600">توسعه بسته‌های آموزشی و ایجاد زمینه‌های جلب اعتماد مدیران کلان ارشد استانی.</p>
            </div>
          </div>

          <h4 className="font-bold text-slate-800 text-sm mt-4">نقش مراکز تخصصی:</h4>
          <p className="text-sm text-slate-600 leading-relaxed">
            یکی از حیاتی‌ترین گام‌های اجرایی در کشور، پدید آمدن مراکز تخصصی پژوهشی بود که در مأموریت خود می‌کوشند ارتباط مستحکم، منطقی و دوجانبه میان <strong>پژوهشگران کشور</strong>، <strong>مدیران اجرایی</strong>، <strong>سیاست‌گذاران سلامت</strong> و در نهایت <strong>جامعه و کاربران نهایی شواهد</strong> را تسهیل و تضمین نمایند.
          </p>
        </section>

        {/* ۲-۸. مدل‌های بومی توسعه‌یافته در ایران */}
        <section className="space-y-4">
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 border-b pb-2">
            <span className="text-sm px-2 py-0.5 bg-emerald-600 text-white rounded">۲-۸</span>
            مدل‌های بومی توسعه‌یافته در ایران
          </h3>
          <p className="text-sm text-slate-600">در سال‌های اخیر محققان داخلی اقدام به طراحی و اعتبارسنجی الگوهای بومی ترجمان دانش نموده‌اند:</p>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="p-4 bg-white border border-slate-200 rounded-2xl shadow-sm">
              <h5 className="font-bold text-emerald-700 text-xs mb-2">۱. مدل جامع دانشگاه علوم پزشکی تهران</h5>
              <p className="text-[11px] text-slate-600 leading-relaxed">با هدف ایجاد کامل زیرساخت‌های نهادینه‌شده سازمانی، توسعه سامانه‌های نرم‌افزاری و روش‌های پاداش و ارتقای پژوهشگران مبتنی بر فعالیت‌های ترجمان دانش.</p>
            </div>
            <div className="p-4 bg-white border border-slate-200 rounded-2xl shadow-sm">
              <h5 className="font-bold text-emerald-700 text-xs mb-2">۲. مدل ارتباط متقابل دانشگاه با صنعت</h5>
              <p className="text-[11px] text-slate-600 leading-relaxed">کاربردی نمودن یافته‌ها با تمرکز ویژه بر انتقال دانش فنی، تجاری‌سازی شواهد، پتنت‌ها و پیوندهای ساختاری میان مراکز رشد دانشگاهی و کارخانه‌ها.</p>
            </div>
            <div className="p-4 bg-white border border-slate-200 rounded-2xl shadow-sm">
              <h5 className="font-bold text-emerald-700 text-xs mb-2">۳. مدل‌های ترجمان دانش در پرستاری</h5>
              <p className="text-[11px] text-slate-600 leading-relaxed">تمرکز بر کدهای بالینی بومی و چگونگی انتقال سریع امن‌ترین شواهد مراقبتی به بالین بیمار همگام با استانداردهای مدیریت کیفی اعتباربخشی بیمارستان‌ها.</p>
            </div>
          </div>
          <p className="text-[11px] text-slate-500 italic">مجموعه این تلاش‌ها به روشنی نشان می‌دهد که ترجمان دانش در کشور در حال گذار از «آشنایی اولیه تئوریک» به سمت «اجرای الگوهای عمل‌گرای بومی» است.</p>
        </section>

        {/* ۲-۹. دیدگاه‌های انتقادی */}
        <section className="space-y-4">
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 border-b pb-2">
            <span className="text-sm px-2 py-0.5 bg-emerald-600 text-white rounded">۲-۹</span>
            دیدگاه‌های انتقادی درباره ترجمان دانش
          </h3>
          <p className="text-sm text-slate-600">علیرغم محبوبیت فراگیر این علم، چالش‌ها و انتقاداتی نیز همواره از سمت منتقدان مطرح می‌شود:</p>

          <div className="space-y-4">
            <div className="p-4 bg-slate-50 border-r-4 border-slate-400 rounded-l-xl">
              <h5 className="font-bold text-slate-900 text-xs mb-1">نقد اول: آیا واقعاً علم جدیدی متولد شده است؟</h5>
              <p className="text-xs text-slate-600 leading-relaxed">برخی مخالفان معتقدند مفاهیم ترجمان دانش کاملاً تکراری بوده و پیش از این نیز در قالب‌هایی همچون «آموزش مداوم پزشکی»، «انتقال فناوری» یا «تحقیقات کاربردی» وجود داشته و نام‌های فانتزی جدیدی دریافت کرده است.</p>
            </div>
            <div className="p-4 bg-slate-50 border-r-4 border-slate-400 rounded-l-xl">
              <h5 className="font-bold text-slate-900 text-xs mb-1">نقد دوم: آیا واقعاً تصمیم‌گیری‌های سیاسی را دگرگون می‌کند؟</h5>
              <p className="text-xs text-slate-600 leading-relaxed">اگرچه شواهد زیادی از اثربخشی در کلینیک وجود دارد، اثربخشی آن در لایه‌های سیاسی کلان کماکان پیچیده است. از آنجایی که تصمیم‌گیری‌های سیاسی علاوه بر علم تحت فشار منافع گروهی، بودجه و شرایط اجتماعی هستند، نفوذ علم بر آن‌ها محدود است.</p>
            </div>
            <div className="p-4 bg-slate-50 border-r-4 border-slate-400 rounded-l-xl">
              <h5 className="font-bold text-slate-900 text-xs mb-1">نقد سوم: شکاف مالی و توزیع نابرابر سرمایه‌گذاری‌ها</h5>
              <p className="text-xs text-slate-600 leading-relaxed">در کشورهایی مانند ایران کماکان بیش از ۹۸ درصد از کل بودجه‌های پژوهشی صرفاً به «تولید پایان‌نامه‌ها و مقالات» اختصاص دارد و سهم اختصاص داده شده به «فرآوری و پیاده‌سازی نتایج تحقیقات» کماکان در حد صفر است.</p>
            </div>
          </div>
        </section>

        {/* ۲-۱۰. جایگاه کنونی ترجمان دانش */}
        <section className="bg-slate-900 text-slate-300 p-6 rounded-[2rem]">
          <h3 className="text-sm font-bold text-emerald-400 mb-2">جایگاه آکادمیک و علمی کنونی</h3>
          <p className="text-xs text-slate-300 leading-relaxed mb-4">
            امروزه ترجمان دانش فراتر از یک شعار ساده، به یکی از مهم‌ترین مبانی و ملزومات اساسی توسعه علوم بدل گردیده است. این حوزه با علوم نوین زیر هم‌پوشانی و تعامل تنگاتنگی دارد:
          </p>
          <ul className="grid grid-cols-2 md:grid-cols-5 gap-2 text-center text-xs">
            <li className="p-2 bg-slate-800 rounded-lg">Implementation Science<br/><span className="text-[10px] text-slate-400">علم پیاده‌سازی</span></li>
            <li className="p-2 bg-slate-800 rounded-lg">Health Policy<br/><span className="text-[10px] text-slate-400">سیاست‌گذاری سلامت</span></li>
            <li className="p-2 bg-slate-800 rounded-lg">Knowledge Management<br/><span className="text-[10px] text-slate-400">مدیریت نوین دانش</span></li>
            <li className="p-2 bg-slate-800 rounded-lg">Medical Education<br/><span className="text-[10px] text-slate-400">آموزش مهارتی پزشکی</span></li>
            <li className="p-2 bg-slate-800 rounded-lg">Public Health<br/><span className="text-[10px] text-slate-400">سلامت عمومی جامعه</span></li>
          </ul>
        </section>

        {/* خلاصه فصل، خودارزیابی، تمرین عملی */}
        <section className="space-y-4 pt-4 border-t">
          <div className="bg-slate-50 p-6 rounded-2xl border">
            <h4 className="font-bold text-slate-900 text-sm mb-2">خلاصه فصل دوم</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              ریشه‌های ترجمان دانش به پدیدار شدن شکاف‌های عمیق عملکردی در دهه ۱۹۷۰ بر می‌گردد. در این مسیر نهادهایی همچون CIHR و WHO پیشگام تدوین تعاریف و الگوهای بین‌المللی بودند. در ایران نیز این دانش با پیشگامی نهادهای درمانی از اواخر دهه ۱۳۸۰ راه خود را باز کرد و هم‌اکنون به عنوان یک ضرورت اجتناب‌ناپذیر جهت اثربخش نمودن بودجه‌های تحقیقاتی مطرح است.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-5 bg-white border rounded-xl">
              <h4 className="font-bold text-emerald-900 text-xs mb-3">❓ پرسش‌های خودارزیابی دپارتمان</h4>
              <ol className="text-xs text-slate-600 space-y-2 list-decimal list-inside">
                <li>عامل اصلی شکل‌گیری و توجه به حوزه ترجمان دانش چه بود؟</li>
                <li>شکاف شواهد تا عمل در حوزه تصمیم‌گیری به چه متمم واژه‌ای اتکا دارد؟</li>
                <li>چرا تعدد فراوان نام‌ها در ابتدا به عنوان سدی تئوریک مطرح بود؟</li>
                <li>نقش CIHR کانادا را در بسط و توسعه روش‌های مشارکتی بنویسید.</li>
                <li>سیر تاریخی آغاز توجه به ترجمان دانش در ایران را نام ببرید.</li>
              </ol>
            </div>
            <div className="p-5 bg-white border rounded-xl">
              <h4 className="font-bold text-emerald-950 text-xs mb-3">🛠️ تمرین عملی فصل دوم</h4>
              <p className="text-[11px] text-slate-600 leading-relaxed mb-3">
                اسناد و مراجع مرتبط با نهاد محل فعالیت یا تحصیل خود را بررسی کرده و پاسخ دهید:
              </p>
              <ul className="text-[11px] text-slate-500 space-y-1 list-disc list-inside">
                <li>تاریخچه شروع یا توجه به شواهد علمی در رکوردهای سازمانی شما از چه سالی است؟</li>
                <li>کدام نهادهای بین‌المللی الگو یا چارچوب بهتری برای سازمان شما ارائه می‌دهند؟</li>
                <li>وضعیت سرمایه‌گذاری ترویجی بر روی کاربردی‌سازی نتایج در سازمان خود را تحلیل کنید.</li>
                <li>سه مانع بومی اصلی بر سر انتقال شواهد در بافت سازمانی خود را لیست کنید.</li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    )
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
        <div className="flex items-center gap-4 text-sm text-slate-500 mb-6">
          <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full font-medium">تحلیل راهبردی</span>
          <span className="flex items-center gap-1"><Clock size={14} /> زمان مطالعه: ۱۲ دقیقه</span>
          <span className="flex items-center gap-1"><CheckCircle2 size={14} className="text-emerald-500" /> تأیید شده توسط دپارتمان</span>
        </div>
        
        <div className="mb-6 text-sm text-slate-600 font-medium">
          نویسنده: کارگروه ترجمان دانش
        </div>

        <div className="bg-emerald-50 border-r-4 border-emerald-500 p-6 rounded-l-xl">
          <p className="text-slate-600">
            در ادبیات علوم سلامت، اصطلاحی به نام «دره مرگ» (The Valley of Death) وجود دارد؛ نقطه‌ای که در آن نتایج درخشان پژوهش‌ها هرگز به دست مصرف‌کننده نهایی نمی‌رسند.
          </p>
        </div>

        <section>
          <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-sm font-black">۱</span>
            شکاف میان دانستن و توانستن (The Know-Do Gap)
          </h3>
          <p className="text-slate-600 bg-white border border-slate-200 p-5 rounded-2xl shadow-sm">
            تحقیقات نشان می‌دهد که به طور متوسط ۱۷ سال طول می‌کشد تا تنها ۱۴ درصد از اکتشافات علمی به مراقبت‌های معمول بالینی وارد شوند. این اتلاف زمان و سرمایه، ضرورت وجود پلتفرم‌های ترجمان دانش را بیش از پیش نمایان می‌کند.
          </p>
        </section>

        <section>
          <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-sm font-black">۲</span>
            مدل دانش تا عمل (Knowledge-to-Action Framework)
          </h3>
          <p className="mb-4 text-slate-600">معتبرترین مدل برای آموزش ترجمان دانش، مدل Graham است که از دو بخش اصلی تشکیل شده است:</p>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-indigo-50 border border-indigo-100 p-5 rounded-2xl">
              <h4 className="font-bold text-indigo-900 mb-2">حلقه خلق دانش</h4>
              <p className="text-sm text-indigo-800">جایی که داده‌های خام تصفیه شده و به محصولات کاربردی (مانند گایدلاین‌ها) تبدیل می‌شوند.</p>
            </div>
            <div className="bg-purple-50 border border-purple-100 p-5 rounded-2xl">
              <h4 className="font-bold text-purple-900 mb-2">چرخه عمل</h4>
              <p className="text-sm text-purple-800">فرایندی ۷ مرحله‌ای برای تطبیق دانش با بافت بومی، شناسایی موانع و پایش تغییرات.</p>
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-sm font-black">۳</span>
            شناسایی موانع؛ چرا دانش ترجمه نمی‌شود؟
          </h3>
          <div className="space-y-4">
            <div className="flex items-start gap-4 p-4 bg-white rounded-2xl shadow-sm border border-slate-100">
              <div className="w-10 h-10 bg-rose-100 rounded-full flex items-center justify-center shrink-0 text-rose-600">
                <Users size={20} />
              </div>
              <div>
                <h4 className="font-bold text-slate-800 text-sm">سطح فردی:</h4>
                <p className="text-sm text-slate-600 mt-1">پزشک یا مدیری که وقت کافی برای مطالعه یا مهارت نقد مقاله را ندارد.</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 bg-white rounded-2xl shadow-sm border border-slate-100">
              <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center shrink-0 text-amber-600">
                <Layout size={20} />
              </div>
              <div>
                <h4 className="font-bold text-slate-800 text-sm">سطح سازمانی:</h4>
                <p className="text-sm text-slate-600 mt-1">نبود بودجه برای اجرای پروتکل‌های جدید یا مقاومت در برابر تغییر.</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 bg-white rounded-2xl shadow-sm border border-slate-100">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center shrink-0 text-blue-600">
                <Globe size={20} />
              </div>
              <div>
                <h4 className="font-bold text-slate-800 text-sm">سطح سیستمیک:</h4>
                <p className="text-sm text-slate-600 mt-1">نبود ارتباط موثر میان دانشگاه و صنعت/وزارتخانه.</p>
              </div>
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-sm font-black">۴</span>
            مهارت‌های کلیدی برای یک «کارگزار دانش»
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl text-center">
              <h4 className="font-bold text-slate-800 text-sm mb-2">ترکیب (Synthesis)</h4>
              <p className="text-xs text-slate-600">استخراج پیام کلیدی از صدها مقاله</p>
            </div>
            <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl text-center">
              <h4 className="font-bold text-slate-800 text-sm mb-2">ساده‌سازی</h4>
              <p className="text-xs text-slate-600">تبدیل آمار پیچیده به زبان قابل فهم</p>
            </div>
            <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl text-center">
              <h4 className="font-bold text-slate-800 text-sm mb-2">شبکه‌سازی</h4>
              <p className="text-xs text-slate-600">برقراری ارتباط میان دانشمندان و ذینفعان</p>
            </div>
            <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl text-center">
              <h4 className="font-bold text-slate-800 text-sm mb-2">داستان‌سرایی</h4>
              <p className="text-xs text-slate-600">ارائه آمارها برای تحریک تصمیم‌گیری</p>
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-sm font-black">۵</span>
            چک‌لیست ارزیابی فعالیت‌های ترجمان دانش
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-right text-slate-600 border border-slate-200 rounded-xl overflow-hidden">
              <thead className="text-xs text-slate-700 uppercase bg-slate-100">
                <tr>
                  <th scope="col" className="px-6 py-3 border-b border-slate-200">سوال ارزیابی</th>
                  <th scope="col" className="px-6 py-3 border-b border-slate-200 w-32 text-center">وضعیت</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-white border-b border-slate-100 hover:bg-slate-50">
                  <td className="px-6 py-4 font-medium text-slate-900">آیا ذینفعان (بیمار/مدیر) در طراحی پروپوزال نقش داشتند؟</td>
                  <td className="px-6 py-4 text-center">
                    <div className="w-6 h-6 rounded border border-slate-300 mx-auto"></div>
                  </td>
                </tr>
                <tr className="bg-white border-b border-slate-100 hover:bg-slate-50">
                  <td className="px-6 py-4 font-medium text-slate-900">آیا پیام اصلی پژوهش در یک پاراگراف ساده قابل بیان است؟</td>
                  <td className="px-6 py-4 text-center">
                    <div className="w-6 h-6 rounded border border-slate-300 mx-auto"></div>
                  </td>
                </tr>
                <tr className="bg-white border-b border-slate-100 hover:bg-slate-50">
                  <td className="px-6 py-4 font-medium text-slate-900">آیا محصولی غیر از مقاله (مانند پادکست یا اینفوگرافیک) تولید شده است؟</td>
                  <td className="px-6 py-4 text-center">
                    <div className="w-6 h-6 rounded border border-slate-300 mx-auto"></div>
                  </td>
                </tr>
                <tr className="bg-white hover:bg-slate-50">
                  <td className="px-6 py-4 font-medium text-slate-900">آیا بودجه‌ای برای انتشار و توزیع یافته‌ها در نظر گرفته شده است؟</td>
                  <td className="px-6 py-4 text-center">
                    <div className="w-6 h-6 rounded border border-slate-300 mx-auto"></div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="bg-slate-50 p-6 rounded-[2rem] border border-slate-200">
          <h5 className="text-xs font-bold text-slate-500 mb-4 uppercase tracking-widest">منابع پیشنهادی برای مطالعه بیشتر:</h5>
          <ul className="space-y-3 text-xs text-slate-600" dir="ltr">
            <li className="flex items-start gap-2">
              <ExternalLink size={14} className="shrink-0 mt-0.5 text-emerald-500" />
              Graham, I. D., et al. (2006). Lost in knowledge translation: Time for a map.
            </li>
            <li className="flex items-start gap-2">
              <ExternalLink size={14} className="shrink-0 mt-0.5 text-emerald-500" />
              Canadian Institutes of Health Research (CIHR). (2016). About Knowledge Translation.
            </li>
            <li className="flex items-start gap-2">
              <ExternalLink size={14} className="shrink-0 mt-0.5 text-emerald-500" />
              Straus, S. E., et al. (2013). Knowledge Translation in Health Care: Moving from Evidence to Practice.
            </li>
            <li className="flex items-start gap-2">
              <ExternalLink size={14} className="shrink-0 mt-0.5 text-emerald-500" />
              World Health Organization (WHO). (2022). KSP Guide: Evidence-informed policy-making.
            </li>
          </ul>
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
      <div className="space-y-8 text-slate-700 leading-loose text-justify animate-fadeIn" dir="rtl">
        <p className="text-lg text-slate-600 font-light pr-4 border-r-4 border-emerald-500 bg-emerald-50/50 py-4">
          در عصر دیجیتال, کیفیت علمی محتوا تنها عامل موفقیت نیست؛ جذابیت بصری، سادگی طراحی و سهولت دسترسی نیز به همان اندازه در جذب مخاطب عام و خاص در حوزه سلامت نقش دارند. در این جعبه‌ابزار، پیوندهایی به پلتفرم‌های مهارتی کاربردی که سهم بزرگی در بسته‌بندی دانش دارند معرفی شده است.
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
                <span className="text-xs bg-slate-100 px-2 py-1 rounded">همه‌کاره, ابری و فوق‌العاده کاربرپسند</span>
              </li>
              <li className="flex items-center justify-between border-b border-slate-50 pb-2">
                <span className="font-bold">Piktochart</span>
                <span className="text-xs bg-slate-100 px-2 py-1 rounded">تخصصی ایجاد نمودارهای بصری و کاتالوگ</span>
              </li>
              <li className="flex items-center justify-between">
                <span className="font-bold">BioRender</span>
                <span className="text-xs bg-slate-100 px-2 py-1 rounded">تصویرسازی تخصصی فرم‌های زیستی و بیوپزشکی</span>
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
                <span className="text-xs bg-slate-100 px-2 py-1 rounded">تدوین سریع و لایه‌بندی ویدیویی روی گوشی</span>
              </li>
              <li className="flex items-center justify-between border-b border-slate-50 pb-2">
                <span className="font-bold">Loom</span>
                <span className="text-xs bg-slate-100 px-2 py-1 rounded">ضبط آسان تصویر صفحه نمایش همراه با وب‌کم</span>
              </li>
              <li className="flex items-center justify-between">
                <span className="font-bold">CapCut</span>
                <span className="text-xs bg-slate-100 px-2 py-1 rounded">تدوین خلاقانه و ترنزیشن‌های صوتی و تصویری سناریویی</span>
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
                <span className="text-xs bg-slate-100 px-2 py-1 rounded">نرم‌افزار دسکتاپ اوپن‌سورس و بسیار غنی در اصلاح صدا</span>
              </li>
              <li className="flex items-center justify-between">
                <span className="font-bold">Anchor (Spotify)</span>
                <span className="text-xs bg-slate-100 px-2 py-1 rounded">سرویس آنلاین میزبانی و پخش پادکست‌ها</span>
              </li>
            </ul>
          </div>

          <div className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm hover:border-emerald-400 transition-colors group">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-emerald-50 rounded-xl text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                <Smartphone size={24} />
              </div>
              <h4 className="font-bold text-slate-800">فناوری‌های نوین هوش مصنوعی (AI)</h4>
            </div>
            <ul className="space-y-3 text-sm text-slate-600">
              <li className="flex items-center justify-between border-b border-slate-50 pb-2">
                <span className="font-bold">Gemini / ChatGPT</span>
                <span className="text-xs bg-slate-100 px-2 py-1 rounded">ساده‌سازی مفاهیم متنی, فیش‌برداری و سناریونویسی صوتی</span>
              </li>
              <li className="flex items-center justify-between">
                <span className="font-bold">Midjourney / Firefly</span>
                <span className="text-xs bg-slate-100 px-2 py-1 rounded">تولید هوشمند سناریوهای پویانمایی و تصاویر ملموس سلامت</span>
              </li>
            </ul>
          </div>
        </div>

        <section className="bg-slate-50 p-6 rounded-2xl border border-slate-200 mt-6">
          <h5 className="font-bold text-slate-800 mb-2 flex items-center gap-2">
            <Info size={16} className="text-emerald-500" />
            مرزهای اخلاقی در استفاده از ابزارهای هوش مصنوعی
          </h5>
          <p className="text-xs text-slate-600 leading-relaxed text-justify">
            پژوهشگران و کارشناسان باید آگاه باشند که ابزارهای خلاق تولید محتوا از صحت‌سنجی نهایی معاف نیستند. مسئولیت قانونی و اخلاقی درستی مفاهیم تماماً بر عهده نویسنده متخصص است. بهره‌گیری از هرگونه مصورسازی مصنوعی و یا بازگو کردن‌های تعاملی حتماً باید بر این اصل علمی تکیه داشته باشد.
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
      <div className="space-y-8 text-slate-700 leading-loose text-justify animate-fadeIn" dir="rtl">
        <div className="bg-emerald-50 border-r-4 border-emerald-500 p-6 rounded-l-xl">
          <h3 className="text-xl font-bold text-emerald-800 mb-2">مدل ۱:۳:۲۵؛ هنر انتقال پیام علمی به زبان تصمیم‌سازان</h3>
          <p className="text-slate-600 text-justify">
            در دنیای امروز، مشکل اصلی کمبود اطلاعات نیست؛ بلکه چالش اصلی انبوه و انفجار فراتحلیلی اطلاعات است. مدیران سیاست‌گذاری عموماً زمان کافی برای رصد تومارهای پژوهشی طویل را ندارند. «بنیاد پژوهش‌های سلامت کانادا» (CHSRF یا CFHI امروزی) جهت حل این شکاف عینی، فرمول طلایی و علمی ۱:۳:۲۵ را ابداع کرد تا پیام کلیدی بدون فدا کردن دقت متدولوژی، فصیح و موثر کادربندی شود.
          </p>
        </div>

        <section>
          <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-sm font-black">۱</span>
            ساختار سه‌گانه مدل ۱:۳:۲۵
          </h3>
          <p className="mb-6">این چارچوب نوین، گزارش علمی شما را متناسب با جایگاه تصمیم‌ساز به سه لایه متمایز طبقه‌بندی می‌کند:</p>

          <div className="grid gap-6">
            <div className="bg-emerald-50/50 p-6 rounded-[2rem] border border-emerald-100/50 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-32 h-32 bg-emerald-200/20 rounded-full blur-3xl"></div>
              <div className="flex items-start gap-4 relative z-10">
                <div className="w-12 h-12 bg-emerald-600 rounded-2xl flex items-center justify-center text-white font-black text-xl shrink-0 shadow-lg shadow-emerald-200">۱</div>
                <div>
                  <h4 className="font-bold text-emerald-950 text-lg mb-2">یک پیام کلیدی در یک صفحه، یک خط (Page 1)</h4>
                  <p className="text-sm text-emerald-800 leading-relaxed mb-3">
                    مغز کارگشای تصمیم‌سازان به پیام محوری پروژه که در اصطلاح «خب که چه؟» (So what?) را عیان می‌کند، نیاز مقتضی دارد. در این لایه شما پیام خود را به کادربندی یک جمله‌ای نافذ و قاطع مجهز می‌کنید.
                  </p>
                  <div className="bg-white/60 p-3 rounded-xl border border-emerald-100">
                    <span className="font-bold text-xs text-emerald-700 block mb-1">هدف اصلی:</span>
                    <p className="text-xs text-emerald-800 text-justify">تغییر نگرش فوری و قرار دادن موضوع در دستور کار ذهنی مدیر عالی.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-[2rem] border border-slate-200 relative overflow-hidden">
              <div className="flex items-start gap-4 relative z-10">
                <div className="w-12 h-12 bg-slate-800 rounded-2xl flex items-center justify-center text-white font-black text-xl shrink-0">۳</div>
                <div>
                  <h4 className="font-bold text-slate-900 text-lg mb-2">سه نکته کلیدی در یک صفحه (Pages 3)</h4>
                  <p className="text-sm text-slate-600 leading-relaxed mb-3">
                    حدود ۳ تا ۶ نکته اصلی استخراج شده از شواهد تفصیلی در قالب حداکثر یک صفحه به مخاطب عرضه می‌شود. این بدنه حاوی یافته‌های عینی، گام‌های اجرایی و برآوردهای مالی اولیه است.
                  </p>
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <span className="font-bold text-xs text-slate-750 block mb-1">هدف اصلی:</span>
                    <p className="text-xs text-slate-600 text-justify">تهیه ملزومات کلامی برای مدیران میانی و سیاست‌گذارانی که مایلند علت‌ها و نحوه عملیاتی شدن تغییرات را بسنجند.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-[2rem] border border-slate-200 relative overflow-hidden">
              <div className="flex items-start gap-4 relative z-10">
                <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-500 font-black text-xl shrink-0 border border-slate-200">۲۵</div>
                <div>
                  <h4 className="font-bold text-slate-900 text-lg mb-2">گزارش جامع در ۲۵ صفحه (Pages 25)</h4>
                  <p className="text-sm text-slate-600 leading-relaxed mb-3">
                    بدنه اصلی و ریشه‌دار پژوهش علمی شماست؛ که شامل متدولوژی فرآیند، بررسی مبانی نظری، گام‌های آماری، مأخذ اسناد و تفاوت‌های دقیق داده‌هاست.
                  </p>
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <span className="font-bold text-xs text-slate-750 block mb-1">هدف اصلی:</span>
                    <p className="text-xs text-slate-600 text-justify">اثبات صلاحیت و اعتبار علمی و تأمین منابع مرجع برای پژوهشگران یا تحلیل‌گرانی که در پی واکاوی صحت فنی داده‌ها هستند.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-sm font-black">۲</span>
            چرا این مدل موثر است؟ (تحلیل علمی)
          </h3>
          <p className="text-slate-600 bg-white border border-slate-200 p-5 rounded-2xl shadow-sm leading-relaxed text-justify">
            از منظر علوم شناختی، این فرمت دقیقاً با مسئله «بار شناختی» (Cognitive Load Theory) انطباق دارد. اطلاعات لایه‌بندی شده از انسداد ذهنی جلوگیری کرده و نرخ جذب را به شدت بالا می‌برد. هر چقدر پیام خلاصه و ساختاریافته‌تر باشد، احتمال بازخوانی و پیاده‌سازی سازمانی آن چند برابر می‌گردد.
          </p>
        </section>

        <section>
          <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-sm font-black">۳</span>
            نمونه واقعی پیاده‌سازی: کاهش نرخ ارجاع مجدد بیماران قلبی به اورژانس
          </h3>
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <p className="mb-4 text-sm text-slate-600 text-justify">فرض کنید پژوهشی همه‌فهم در زمینه تحلیل رفتارهای مراقبتی بهداشتی بعد از ترخیص انجام داده‌اید. پیام این پژوهش با الگوبرداری از ساختار طلایی ۱:۳:۲۵ به این صورت بسته‌بندی خواهد شد:</p>
            
            <div className="space-y-4">
              <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-xl">
                <h4 className="font-bold text-emerald-800 mb-2">سطح ۱ (یک پیام کلیدی):</h4>
                <p className="text-sm text-emerald-700">«مشاوره‌های تلفنی مستمر ۴۸ ساعت پس از ترخیص، نرخ بستری مجدد اورژانسی بیماران قلبی را تا ۲۰٪ کسر خواهد داد.»</p>
              </div>
              
              <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl">
                <h4 className="font-bold text-slate-800 mb-2">سطح ۳ (نکات محوری در حد یک صفحه):</h4>
                <ul className="list-disc list-inside text-sm text-slate-600 space-y-1 text-justify">
                  <li>تمرکز بر ۳ روز ابتدایی بعد از ترخیص دارای بالاترین همگرایی پیشگیری است.</li>
                  <li>تنظیم تداخلات دارویی بیماران طی تماسی کوتاه، خطاهای مهلک خانوادگی را خنثی می‌کند.</li>
                  <li>بودجه تخصیصی این پروتکل پیگیر، ۱۰ برابر ناچیزتر از هزینه‌های تکرار تخت روزانه بستری در همان بیمارستان است.</li>
                </ul>
              </div>
              
              <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl">
                <h4 className="font-bold text-slate-800 mb-2">سطح ۲۵ (کل گزارش):</h4>
                <p className="text-sm text-slate-600 text-justify">روابط آماری رگرسیون بر روی نمونه آماری ۱۲۰۰ نفری از بیماران، دسته‌بندی توزیع‌ها، متغیرهای مداخله‌گر و توصیف آزمون‌های کای‌اسکوئر.</p>
              </div>
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-sm font-black">۴</span>
            مزایای کادربندی با الگوی ۱:۳:۲۵
          </h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="p-4 bg-indigo-50 rounded-2xl border border-indigo-100">
              <h4 className="font-bold text-indigo-900 text-sm mb-2">تسهیل تصمیم‌گیری</h4>
              <p className="text-xs text-indigo-700 leading-relaxed text-justify">مدیران بدون اتلاف زمان و در کمتر از ۳۰ ثانیه در جریان هدف و پیام اصلی پژوهش شما قرار خواهند گرفت.</p>
            </div>
            <div className="p-4 bg-purple-50 rounded-2xl border border-purple-100">
              <h4 className="font-bold text-purple-900 text-sm mb-2">هدف‌مندی در ارتباط</h4>
              <p className="text-xs text-purple-700 leading-relaxed text-justify">امکان توزیع طبقه‌بندی شده اطلاعات برحسب سطح نیاز مخاطبان گوناگون برقرار می‌شود.</p>
            </div>
            <div className="p-4 bg-rose-50 rounded-2xl border border-rose-100">
              <h4 className="font-bold text-rose-900 text-sm mb-2">افزایش شانس تاثیرگذاری</h4>
              <p className="text-xs text-rose-700 leading-relaxed text-justify">شفافیت بالای متن, احتمال پذیرش و تبدیل شدن آن به خط‌مشی‌های اصلی وزارتخانه را تقویت می‌کند.</p>
            </div>
          </div>
        </section>

        <section className="bg-slate-50 p-6 rounded-[2rem] border border-slate-200">
          <h5 className="text-xs font-bold text-slate-500 mb-4 uppercase tracking-widest">منابع پیشنهادی برای مطالعه بیشتر:</h5>
          <ul className="space-y-3 text-xs text-slate-600" dir="ltr">
            <li className="flex items-start gap-2">
              <ExternalLink size={14} className="shrink-0 mt-0.5 text-emerald-500" />
              Canadian Foundation for Healthcare Improvement (CFHI) - 1:3:25 Reporting Template.
            </li>
            <li className="flex items-start gap-2">
              <ExternalLink size={14} className="shrink-0 mt-0.5 text-emerald-500" />
              World Health Organization (WHO). Evidence-Informed Policy-making Handbooks.
            </li>
            <li className="flex items-start gap-2">
              <ExternalLink size={14} className="shrink-0 mt-0.5 text-emerald-500" />
              Lomas, J. (2000). Using 'linkage and exchange' to move research into policy. Health Affairs.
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
      <div className="space-y-8 text-slate-700 leading-loose text-justify animate-fadeIn" dir="rtl">
        <div className="flex items-center gap-4 text-sm text-slate-500 mb-6">
          <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full font-medium">ابزارها</span>
          <span className="flex items-center gap-1"><Clock size={14} /> زمان مطالعه: ۱۲ دقیقه</span>
          <span className="flex items-center gap-1"><CheckCircle2 size={14} className="text-emerald-500" /> تأیید شده توسط دپارتمان</span>
        </div>

        <div className="bg-emerald-50 border-r-4 border-emerald-500 p-6 rounded-l-xl">
          <h3 className="text-xl font-bold text-emerald-800 mb-2">مدیریت ذینفعان با مدل مندلو</h3>
          <p className="text-slate-600 text-justify">
            در هر پروژه یا سازمان، افرادی وجود دارند که می‌توانند بر موفقیت یا شکست آن تأثیر بگذارند. اما سوال اینجاست: وقت و انرژی محدود مدیر را باید صرف چه کسانی کرد؟ «آبری ال. مندلو» (Aubrey L. Mendelow) با ارائه این ماتریس، راهکاری هوشمندانه برای دسته‌بندی ذینفعان بر اساس دو ویژگی حیاتی ارائه داد.
          </p>
        </div>

        <section>
          <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-sm font-black">۱</span>
            دو ویژگی حیاتی ذینفعان
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm">
              <h4 className="font-bold text-emerald-700 mb-2">۱. قدرت (Power)</h4>
              <p className="text-sm text-slate-600 text-justify">میزان توانایی ذینفع در متوقف کردن یا پیش بردن پروژه.</p>
            </div>
            <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-sm">
              <h4 className="font-bold text-emerald-700 mb-2">۲. علاقه (Interest)</h4>
              <p className="text-sm text-slate-600 text-justify">میزان تمایل یا حساسیت ذینفع نسبت به خروجی‌ها و نتایج پروژه.</p>
            </div>
          </div>
        </section>

      </div>
    )
  }
];

interface DownloadMediaItem {
  id: string;
  title: string;
  category: 'video' | 'slide' | 'document';
  size: string;
  duration?: string;
  description: string;
  downloadUrl: string;
}

const DOWNLOADABLE_RESOURCES: DownloadMediaItem[] = [
  {
    id: 'media-video-concept',
    title: 'فیلم کامل وبینار تخصصی آشنایی با ترجمان دانش',
    category: 'video',
    size: '۲۴۲ مگابایت',
    duration: '۱۲۵ دقیقه فیلم آموزشی',

    description: 'فیلمِ ضبط شده کامل وبینار تخصصی آشنایی با ترجمان دانش در علوم پزشکی، ویژه اعضای هیأت علمی دانشگاه تربیت مدرس.',
    downloadUrl: 'https://abrehamrahi.ir/o/public/ww3GMeGv/'
  },
  {
    id: 'media-slide-kte',
    title: 'اسلایدهای جامع آموزشی مبانی نظری و فرآیند علمی KTE',
    category: 'slide',
    size: '۱۴.۸ مگابایت',
    duration: '۴۴ اسلاید پرزنتیشن',
    description: 'مجموعه اسلایدهای تدوین شده دانشگاهی با موضوع شکاف دانش تا عمل، سنتز شواهد و معرفی رویکرد نوین ترجمان دانش.',
    downloadUrl: '#'
  },
  {
    id: 'media-video-visualization',
    title: 'فیلم کارگاه عملی تکنیک‌های نوین بصری‌سازی شواهد سلامت',
    category: 'video',
    size: '۱۸۸ مگابایت',
    duration: '۹۰ دقیقه ویدیو کارگاهی',
    description: 'آموزش ویدیویی استخراج داده‌های پژوهش‌های بهداشتی پیچیده و پیاده‌سازی کاربردی آن به صورت سناریونویسی و اینفوگرافیک.',
    downloadUrl: '#'
  },
  {
    id: 'media-slide-policy-brief',
    title: 'پکیج راهنمای خلاصه خلاصه‌نویسی سیاستی برای سیاست‌گذاران',
    category: 'slide',
    size: '۸.۵ مگابایت',
    duration: '۳۲ اسلاید گام‌به‌گام',
    description: 'دستورالعمل‌ها و ابزارک‌های کادربندی اطلاعات بالینی جهت ارائه به مدیران سلامت و نگارش حرفه‌ای پالیسی‌بریف.',
    downloadUrl: '#'
  }
];

const DigitalLibrary: React.FC = () => {
  const [selectedItem, setSelectedItem] = useState<LibraryItem | null>(null);
  const [activeTab, setActiveTab] = useState<'docs' | 'downloads'>('docs');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Interactive Simulated Downloads Tracker
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [downloadProgress, setDownloadProgress] = useState<number>(0);
  const [downloadSuccessId, setDownloadSuccessId] = useState<string | null>(null);

  const handleResourceDownload = (resource: DownloadMediaItem) => {
    if (downloadingId) return; // Ignore overlapping requests

    setDownloadingId(resource.id);
    setDownloadProgress(0);

    const interval = setInterval(() => {
      setDownloadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setDownloadingId(null);
          setDownloadSuccessId(resource.id);

          setTimeout(() => {
            if (resource.downloadUrl && resource.downloadUrl !== '#') {
              window.open(resource.downloadUrl, '_blank');
            } else {
              alert(`لینک معتبر فایل "${resource.title}" به زودی فعال خواهد شد. شما می‌توانید لینک‌های واقعی خود را از طریق پنل ما هدیه دهید.`);
            }
            setDownloadSuccessId(null);
          }, 800);

          return 100;
        }
        return prev + 20;
      });
    }, 100);
  };

  const filteredFourChapters = LIBRARY_ITEMS
    .filter(it => ['textbook-ch1', 'textbook-ch2', 'kte-intro', 'beyond-paper'].includes(it.id.toString()))
    .filter(it => {
      const matchQuery = searchQuery.trim().toLowerCase();
      if (!matchQuery) return true;
      return it.title.toLowerCase().includes(matchQuery) || 
             it.description.toLowerCase().includes(matchQuery);
    });

  const filteredToolbox = LIBRARY_ITEMS
    .filter(it => !['textbook-ch1', 'textbook-ch2', 'kte-intro', 'beyond-paper'].includes(it.id.toString()))
    .filter(it => {
      const matchQuery = searchQuery.trim().toLowerCase();
      if (!matchQuery) return true;
      return it.title.toLowerCase().includes(matchQuery) || 
             it.description.toLowerCase().includes(matchQuery);
    });

  const filteredDownloadableResources = DOWNLOADABLE_RESOURCES.filter(it => {
    const matchQuery = searchQuery.trim().toLowerCase();
    if (!matchQuery) return true;
    return it.title.toLowerCase().includes(matchQuery) || 
           it.description.toLowerCase().includes(matchQuery);
  });

  return (
    <section id="library" className="py-24 bg-emerald-950 text-white relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-900/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <FadeIn className="text-right mb-12 border-r-4 border-emerald-500 pr-6">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">کتابخانه دیجیتال</h2>
          <p className="text-slate-300 max-w-2xl font-light leading-relaxed">
            دسترسی به گلچینی از معتبرترین منابع، کتابچه‌ها، ابزارهای دانلود مستقیم و فیلم‌های تخصصی در حوزه ترجمان و تبادل دانش (KTE).
          </p>
        </FadeIn>

        {/* Dynamic & Sophisticated Greenish Switcher */}
        <div className="flex justify-center mb-10">
          <div className="bg-slate-900/80 p-1.5 rounded-3xl border border-emerald-500/20 flex gap-1 backdrop-blur-xl">
            <button
              onClick={() => setActiveTab('docs')}
              className={`px-6 py-2.5 rounded-2xl text-xs font-bold transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                activeTab === 'docs'
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <BookOpen size={14} />
              درس‌نامه‌ها و مقالات مستند
            </button>
            <button
              onClick={() => setActiveTab('downloads')}
              className={`px-6 py-2.5 rounded-2xl text-xs font-bold transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                activeTab === 'downloads'
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Video size={14} />
              فیلم‌ها و اسلایدهای آموزشی
              <span className="bg-emerald-500/20 text-emerald-300 text-[10px] px-2 py-0.5 rounded-md font-sans">جدید</span>
            </button>
          </div>
        </div>

        {/* Dynamic Green-Themed Search Bar */}
        <div className="max-w-2xl mx-auto mb-16 relative" dir="rtl">
          <div className="relative flex items-center bg-slate-900/50 rounded-2xl border border-emerald-500/20 hover:border-emerald-500/40 focus-within:border-emerald-400/80 focus-within:shadow-[0_0_20px_rgba(16,185,129,0.15)] transition-all duration-300 backdrop-blur-md">
            <div className="absolute right-4 text-emerald-450 flex items-center justify-center">
              <Search size={18} className="animate-pulse" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={activeTab === 'docs' ? "جستجو در بین درس‌نامه‌ها، فصول چهارگانه و جعبه‌ابزارها..." : "جستجو در فیلم‌ها، وبینارها و اسلایدهای آموزشی..."}
              className="w-full bg-transparent text-white text-right pr-12 pl-12 py-3.5 text-xs md:text-sm font-sans placeholder-slate-400 focus:outline-none"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute left-4 p-1 rounded-full text-slate-400 hover:text-emerald-400 hover:bg-emerald-500/10 transition-colors"
                title="پاک کردن جستجو"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        {activeTab === 'downloads' ? (
          filteredDownloadableResources.length === 0 ? (
            <div className="text-center py-16 bg-slate-900/20 border border-dashed border-emerald-500/10 rounded-[2.5rem] p-8 max-w-lg mx-auto backdrop-blur-md">
              <p className="text-slate-400 text-sm mb-4">فیلم یا اسلاید آموزشی با این عنوان یافت نشد.</p>
              <button 
                onClick={() => setSearchQuery('')}
                className="px-5 py-2.5 bg-emerald-600/30 hover:bg-emerald-600 text-emerald-300 hover:text-white border border-emerald-500/30 rounded-xl text-xs transition-all duration-300 cursor-pointer shadow-md"
              >
                پاک کردن جستجو
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {filteredDownloadableResources.map((resource, idx) => {
                const isDownloading = downloadingId === resource.id;
                const isSuccess = downloadSuccessId === resource.id;

                return (
                  <FadeIn key={resource.id} delay={idx * 100} direction="up">
                    <div className="group p-8 bg-slate-900/40 rounded-[2.5rem] border border-emerald-500/10 hover:border-emerald-500/40 hover:bg-slate-900/70 transition-all duration-500 relative overflow-hidden backdrop-blur-md flex flex-col justify-between h-full hover:translate-y-[-5px]">
                      
                      {/* Background Visual Glow Accent */}
                      <div className="absolute top-0 right-0 w-28 h-28 bg-emerald-500/5 rounded-full blur-[35px] pointer-events-none group-hover:bg-emerald-500/10 transition-colors"></div>

                      <div>
                        {/* Top Meta info */}
                        <div className="flex flex-wrap justify-between items-center gap-2 mb-6">
                          <span className="text-[10px] bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 px-3 py-1 rounded-full font-bold">
                            {resource.category === 'video' ? '🎬 فیلم وبینار مدرس' : '📊 اسلایدهای تخصصی KTE'}
                          </span>
                          <div className="text-[10px] text-slate-400 font-mono flex items-center gap-2">
                            <span>{resource.size}</span>
                            <span className="w-1.5 h-1.5 bg-slate-700 rounded-full"></span>
                            <span>{resource.duration}</span>
                          </div>
                        </div>

                        {/* Title */}
                        <h3 className="text-lg font-black text-white mb-3 group-hover:text-emerald-400 transition-colors leading-tight">
                          {resource.title}
                        </h3>

                        {/* Description */}
                        <p className="text-xs text-slate-300 font-light leading-relaxed mb-8">
                          {resource.description}
                        </p>
                      </div>

                      {/* Interactive Download System */}
                      <div className="pt-6 border-t border-white/5 flex items-center justify-between gap-4 mt-auto">
                        {isDownloading ? (
                          <div className="w-full space-y-2">
                            <div className="flex justify-between text-[10px] text-emerald-400 font-mono">
                              <span>در حال برقراری ارتباط با سرور دانشگاه...</span>
                              <span>{downloadProgress}%</span>
                            </div>
                            <div className="w-full bg-slate-800/80 h-1 rounded-full overflow-hidden">
                              <div 
                                className="bg-emerald-500 h-full rounded-full transition-all duration-300"
                                style={{ width: `${downloadProgress}%` }}
                              ></div>
                            </div>
                          </div>
                        ) : isSuccess ? (
                          <button className="w-full py-3.5 bg-emerald-600 text-white rounded-2xl text-xs font-bold flex items-center justify-center gap-2 transition-all">
                            <span>دانلود استارت شد</span>
                            <span className="w-4 h-4 bg-white/20 rounded-full flex items-center justify-center text-white text-[10px]">✓</span>
                          </button>
                        ) : (
                          <button
                            onClick={() => handleResourceDownload(resource)}
                            className="w-full py-3.5 bg-emerald-950/40 hover:bg-emerald-600 hover:text-white border border-emerald-500/20 hover:border-emerald-500 hover:shadow-[0_0_15px_rgba(16,185,129,0.3)] text-slate-200 rounded-2xl text-xs font-bold flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer shadow-inner active:scale-98"
                          >
                            <Download size={14} className="text-emerald-400 group-hover:text-white transition-colors" />
                            دانلود مستقیم فایل
                            {resource.downloadUrl !== '#' && <span className="text-[9px] opacity-60">(مخزن تربیت مدرس)</span>}
                          </button>
                        )}
                      </div>

                    </div>
                  </FadeIn>
                );
              })}
            </div>
          )
        ) : (
          <div className="space-y-16">
            {/* Academic 4-Chapter Syllabus Dashboard/Timeline Section */}
            <FadeIn direction="up">
              <div className="bg-slate-900/60 border border-emerald-500/20 rounded-[3rem] p-8 backdrop-blur-xl relative overflow-hidden shadow-2xl">
                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 w-44 h-44 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>

                <div className="flex flex-col md:flex-row items-center justify-between border-b border-emerald-500/10 pb-6 mb-8 gap-4 text-right">
                  <div>
                    <h3 className="text-xl md:text-2xl font-black text-white flex items-center gap-2">
                      <span className="w-2 h-6 bg-emerald-500 rounded-full inline-block"></span>
                      دوره جامع درس‌نامه دانشگاهی (ساختار آموزشی چهارفصل)
                    </h3>
                    <p className="text-slate-400 text-xs mt-1.5 font-light">
                      فصول اصلی و تخصصی ترجمان دانش تدوین‌شده توسط سرکار خانم دکتر فاطمه زارعی جهت توانمندسازی پژوهشگران و سیاست‌گذاران در فرآیند KTE.
                    </p>
                  </div>
                  <div className="flex gap-2 text-[11px] bg-emerald-900/40 border border-emerald-500/20 px-4 py-2 rounded-full text-emerald-350 font-mono">
                    <span className="font-bold">مجموع فصول: ۴ فصل مصوب</span>
                  </div>
                </div>

                {/* Path Map Visualizer */}
                <div className="hidden lg:flex items-center justify-between px-12 mb-12 relative">
                  <div className="absolute left-16 right-16 h-0.5 bg-emerald-500/10 top-1/2 -translate-y-1/2 z-0"></div>
                  {[
                    { num: 'فصل ۱', title: 'مقدمه‌ای بر ترجمان دانش', desc: 'مفاهیم و شکاف علم تا عمل' },
                    { num: 'فصل ۲', title: 'مبانی نظری و تاریخچه بومی', desc: 'نهادها و مدل‌های بومی ایران' },
                    { num: 'فصل ۳', title: 'ترجمه و تبادل شواهد علمی', desc: 'همبری و پیوند دوطرفه KTE' },
                    { num: 'فصل ۴', title: 'از پژوهش تا اثرگذاری حقیقی', desc: 'موانع، ساختارهای عبور و شواهد' },
                  ].map((step, idx) => (
                    <div 
                      key={idx} 
                      className="flex flex-col items-center relative z-10 group cursor-pointer"
                      onClick={() => {
                        const targetId = idx === 0 ? 'textbook-ch1' : idx === 1 ? 'textbook-ch2' : idx === 2 ? 'kte-intro' : 'beyond-paper';
                        const item = LIBRARY_ITEMS.find(it => it.id === targetId);
                        if (item) setSelectedItem(item);
                      }}
                    >
                      <div className="w-10 h-10 bg-slate-800 border-2 border-emerald-500/30 text-emerald-400 rounded-full flex items-center justify-center text-xs font-bold font-sans group-hover:bg-emerald-600 group-hover:text-white group-hover:border-emerald-400 group-hover:scale-110 group-hover:shadow-[0_0_15px_rgba(16,185,129,0.5)] transition-all duration-300">
                        {idx + 1}
                      </div>
                      <span className="text-xs font-bold text-white mt-3 group-hover:text-emerald-400 transition-colors">{step.num}</span>
                      <span className="text-[10px] text-slate-400 mt-1">{step.title}</span>
                    </div>
                  ))}
                </div>

                {/* 4-Chapter Card Layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredFourChapters.map((item) => {
                    // Normalize details
                    let chapterNum = "فصل اول";
                    let readingTime = "۱۵ دقیقه";
                    let badgeColor = "bg-emerald-500/10 text-emerald-300 border-emerald-500/20";
                    let displayTitle = item.title;

                    if (item.id === 'textbook-ch2') {
                      chapterNum = "فصل دوم";
                      readingTime = "۱۸ دقیقه";
                      badgeColor = "bg-teal-500/10 text-teal-300 border-teal-500/20";
                    } else if (item.id === 'kte-intro') {
                      chapterNum = "فصل سوم";
                      readingTime = "۱۴ دقیقه";
                      badgeColor = "bg-sky-500/10 text-sky-300 border-sky-500/20";
                      displayTitle = "درس‌نامه ترجمان دانش: فصل سوم (فرآیندهای نوین KTE و یکپارچه‌سازی شواهد)";
                    } else if (item.id === 'beyond-paper') {
                      chapterNum = "فصل چهارم";
                      readingTime = "۱۲ دقیقه";
                      badgeColor = "bg-amber-500/10 text-amber-300 border-amber-500/20";
                      displayTitle = "درس‌نامه ترجمان دانش: فصل چهارم (چرخه اثرگذاری و عبور از دره مرگ مقالات علمی)";
                    }

                    return (
                      <div
                        key={item.id}
                        onClick={() => setSelectedItem(item)}
                        className="group p-6 bg-slate-950/40 rounded-[2rem] border border-emerald-500/10 hover:border-emerald-500/40 hover:bg-slate-900/40 transition-all duration-300 cursor-pointer flex flex-col justify-between hover:translate-y-[-4px] shadow-lg relative overflow-hidden"
                      >
                        {/* Soft corner border gradient effect */}
                        <div className="absolute top-0 right-0 w-2 h-2 bg-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-bl-xl"></div>

                        <div>
                          <div className="flex justify-between items-center mb-4">
                            <span className={`text-[10px] px-3 py-1 rounded-full border ${badgeColor} font-bold`}>
                              {chapterNum}
                            </span>
                            <span className="text-[10px] text-slate-400 flex items-center gap-1 font-mono">
                              <Clock size={12} className="text-emerald-400" />
                              زمان مطالعه: {readingTime}
                            </span>
                          </div>

                          <h4 className="text-base font-bold text-white mb-3 group-hover:text-emerald-400 transition-colors leading-relaxed">
                            {displayTitle}
                          </h4>

                          <p className="text-xs text-slate-300 font-light leading-relaxed mb-6">
                            {item.description}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                          <span className="text-xs text-emerald-400 font-bold group-hover:text-emerald-300 flex items-center gap-1.5 transition-all">
                            شروع مطالعه درس‌نامه
                            <BookOpen size={14} className="group-hover:rotate-12 transition-transform" />
                          </span>
                          <span className="text-[10px] text-slate-500 font-serif">نسخه معتبر دپارتمان</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </FadeIn>

            {/* Toolbox & Secondary Documents Grid */}
            <div className="space-y-6">
              <div className="text-right border-r-4 border-emerald-500/30 pr-4">
                <h3 className="text-lg font-black text-white">ابزارهای تکمیلی، قالب‌های استخراج و مراجع کاربردی</h3>
                <p className="text-slate-400 text-xs mt-1 font-light">
                  جعبه‌ابزارها، واژه‌نامه‌ها و مدل‌های تعاملی مکمل در کادربندی بهینه شواهد پژوهشی.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredToolbox.map((item, idx) => (
                  <FadeIn key={item.id} delay={idx * 50} direction="up">
                    <div 
                      onClick={() => item.content ? setSelectedItem(item) : null}
                      className="group p-6 bg-slate-900/40 rounded-[2rem] border border-emerald-500/10 hover:bg-slate-900/70 hover:border-emerald-500/30 hover:translate-y-[-3px] transition-all duration-300 flex flex-col h-full justify-between cursor-pointer"
                    >
                      <div>
                        {/* Icon */}
                        <div className="w-11 h-11 bg-slate-800/80 rounded-xl flex items-center justify-center text-emerald-400 mb-4 border border-emerald-500/5 group-hover:bg-emerald-600 group-hover:text-white transition-all duration-300">
                          <item.icon size={20} />
                        </div>

                        {/* Title */}
                        <h4 className="text-base font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors">
                          {item.title}
                        </h4>
                        
                        {/* Description */}
                        <p className="text-xs text-slate-450 leading-relaxed font-light mb-4">
                          {item.description}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                        <button 
                          className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-400 hover:text-emerald-300 transition-colors"
                        >
                          {item.id === 3 ? 'مشاهده واژه‌نامه تخصصی' : item.id === 2 ? 'مشاهده خلاصه سیاستی' : 'مشاهده جعбе‌ابزار'}
                          <ExternalLink size={12} className="opacity-70" />
                        </button>
                        <span className="text-[10px] text-slate-650 bg-slate-950 px-2 py-0.5 rounded font-sans">{item.category || "ابزار کمکی"}</span>
                      </div>
                    </div>
                  </FadeIn>
                ))}
                
                {/* Custom Suggest Source Card */}
                <FadeIn delay={200} direction="up">
                  <div className="p-6 rounded-[2rem] border-2 border-dashed border-emerald-500/15 flex flex-col items-center justify-center text-center h-full bg-slate-900/20 group hover:border-emerald-500/30 hover:bg-slate-900/40 transition-all duration-300">
                    <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-slate-400 mb-3 group-hover:scale-110 group-hover:text-emerald-400 transition-all duration-300">
                      <Library size={20} />
                    </div>
                    <h4 className="text-xs font-bold text-slate-300">پیشنهاد منبع جدید</h4>
                    <p className="text-[10px] text-slate-550 mt-1.5 px-4 leading-relaxed">
                      منبع یا پیشنهادی دارید؟ با ایمیل <span className="font-mono text-emerald-400">healcono@gmal.com</span> مکاتبه نموده یا با شناسه تلگرام <span className="font-mono text-emerald-400">@healthcono</span> در ارتباط باشید.
                    </p>
                  </div>
                </FadeIn>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Modal for Content */}
      {selectedItem && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 animate-fadeIn" dir="rtl">
          <div 
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
            onClick={() => setSelectedItem(null)}
          ></div>
          
          <div className="relative bg-white w-full max-w-4xl rounded-[3rem] shadow-2xl overflow-hidden animate-slideUp max-h-[85vh] flex flex-col">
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
