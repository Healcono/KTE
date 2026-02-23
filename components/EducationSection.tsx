
import React, { useState } from 'react';
import FadeIn from './ui/FadeIn';
// Added GraduationCap to imports to fix the error on line 456
import { 
  BookOpen, Target, Settings, ArrowLeft, 
  ChevronLeft, FileText, Share2, Bookmark,
  CheckCircle2, Info, ExternalLink, Mic, Zap, Clock, PieChart,
  Users, Layout, MessageSquare, PenTool, Video, Globe, Smartphone, MousePointer2,
  GraduationCap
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
  const [activeTool, setActiveTool] = useState<string | null>(null);

  const toolDetails: Record<string, { title: string; desc: string; feature: string; example: string; icon: any; color: string }> = {
    'policy-briefs': {
      title: 'خلاصه‌های سیاستی (Policy Briefs)',
      desc: 'این ابزار مخصوص مدیران ارشد و سیاست‌گذارانی است که فرصت خواندن مقالات طولانی را ندارند. خلاصه سیاستی بر «چه باید کرد؟» تمرکز دارد.',
      feature: 'کوتاه (۲ تا ۴ صفحه)، زبان غیرفنی، تمرکز بر گزینه‌های اجرایی و هزینه‌-فایده.',
      example: 'پژوهشی درباره نرخ بالای دیابت در یک استان انجام شده است. خلاصه سیاستی به استاندار پیشنهاد می‌دهد که «اجباری کردن برچسب کالری در رستوران‌ها» یا «افزایش مسیرهای دوچرخه‌سواری» می‌تواند تا ۱۵٪ هزینه‌های درمانی را کاهش دهد.',
      icon: FileText,
      color: 'bg-blue-50 text-blue-700 border-blue-200'
    },
    'decision-aids': {
      title: 'ابزارهای کمک‌تصمیم‌گیری (Decision Aids)',
      desc: 'این ابزارها برای استفاده در نقطه مراقبت (Point of Care) طراحی می‌شوند تا به پزشک و بیمار کمک کنند بهترین انتخاب را داشته باشند.',
      feature: 'مقایسه گزینه‌های درمانی، بیان خطرات و مزایا به صورت احتمالات عددی ساده.',
      example: 'یک بروشور تعاملی برای بیماری که بین «جراحی» و «فیزیوتراپی» برای دیسک کمر مردد است. این ابزار نرخ موفقیت و دوره نقاهت هر دو روش را در کنار هم نمایش می‌دهد.',
      icon: Target,
      color: 'bg-emerald-50 text-emerald-700 border-emerald-200'
    },
    'visuals': {
      title: 'رسانه‌های بصری علمی (Visual Knowledge)',
      desc: 'اینفوگرافیک‌ها و موشن‌گرافیک‌ها پیچیده‌ترین یافته‌های علمی را در چند ثانیه به ذهن مخاطب منتقل می‌کنند.',
      feature: 'جذابیت بصری، استفاده از المان‌های گرافیکی به جای متن، قابلیت اشتراک‌گذاری بالا.',
      example: 'به جای انتشار یک جدول پیچیده از عوارض واکسن، یک اینفوگرافیک طراحی می‌شود که میزان ایمنی واکسن را در مقایسه با خطرات بیماری به زبان تصویر نشان می‌دهد.',
      icon: Share2,
      color: 'bg-orange-50 text-orange-700 border-orange-200'
    },
    'toolkits': {
      title: 'بسته‌های آموزشی (Toolkits)',
      desc: 'تولکیت‌ها مجموعه‌ای از ابزارها (چک‌لیست‌ها، ویدیوها، فرم‌ها) هستند که به کادر درمان کمک می‌کنند یک پروتکل جدید را اجرا کنند.',
      feature: 'کاربردی بودن (How-to guide) و تسهیل تغییر رفتار در محیط کار.',
      example: 'بسته‌ای شامل پوستر مراحل شستشوی دست، چک‌لیست روزانه برای پرستاران و ویدیوی استریل کردن تجهیزات برای پیشگیری از عفونت بیمارستانی.',
      icon: Settings,
      color: 'bg-purple-50 text-purple-700 border-purple-200'
    },
    'podcasts': {
      title: 'پادکست‌ها و محتوای شنیداری (Audio Science)',
      desc: 'متخصصانی که وقت مطالعه ندارند، در مسیر رفت‌وآمد به محتوای صوتی گوش می‌دهند.',
      feature: 'روایت‌گونه بودن، انتقال تجربه (Tacit Knowledge) در کنار دانش رسمی.',
      example: 'مصاحبه صوتی با پژوهشگر اصلی یک طرح ملی درباره «چالش‌های اجرایی» طرح که در مقاله علمی چاپ نشده اما برای سایر مجریان حیاتی است.',
      icon: Mic,
      color: 'bg-rose-50 text-rose-700 border-rose-200'
    }
  };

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
              <span className="text-emerald-600 font-bold"> برای مشاهده جزئیات هر ابزار روی آن کلیک کنید:</span>
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-8">
              {[
                { id: 'policy-briefs', t: 'Policy Briefs', icon: FileText },
                { id: 'decision-aids', t: 'Decision Aids', icon: Target },
                { id: 'visuals', t: 'Visuals', icon: Share2 },
                { id: 'toolkits', t: 'Toolkits', icon: Settings },
                { id: 'podcasts', t: 'Podcasts', icon: Mic }
              ].map((tool) => (
                <button 
                  key={tool.id} 
                  onClick={() => setActiveTool(activeTool === tool.id ? null : tool.id)}
                  className={`flex flex-col items-center justify-center p-4 rounded-2xl border transition-all duration-300 group ${activeTool === tool.id ? 'bg-emerald-600 border-emerald-600 shadow-lg shadow-emerald-200 -translate-y-1' : 'bg-white border-slate-100 hover:border-emerald-500'}`}
                >
                  <tool.icon className={`w-6 h-6 mb-2 transition-colors ${activeTool === tool.id ? 'text-white' : 'text-slate-400 group-hover:text-emerald-600'}`} />
                  <span className={`text-[10px] font-black tracking-tight ${activeTool === tool.id ? 'text-white' : 'text-slate-600'}`}>{tool.t}</span>
                </button>
              ))}
            </div>

            {activeTool && (
              <div className={`p-6 rounded-[2rem] border animate-fadeIn transition-all duration-500 ${toolDetails[activeTool].color}`}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-white/50 flex items-center justify-center">
                    {React.createElement(toolDetails[activeTool].icon, { size: 20 })}
                  </div>
                  <h4 className="text-lg font-black">{toolDetails[activeTool].title}</h4>
                </div>
                <p className="text-sm mb-4 leading-relaxed font-medium">{toolDetails[activeTool].desc}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-white/40 p-4 rounded-xl">
                    <span className="text-[10px] font-black uppercase text-slate-500 block mb-1">ویژگی بارز:</span>
                    <p className="text-xs">{toolDetails[activeTool].feature}</p>
                  </div>
                  <div className="bg-white/40 p-4 rounded-xl">
                    <span className="text-[10px] font-black uppercase text-slate-500 block mb-1">مثال عینی:</span>
                    <p className="text-xs italic">{toolDetails[activeTool].example}</p>
                  </div>
                </div>
              </div>
            )}
          </section>

          <section className="pt-8 border-t border-slate-100">
            <h4 className="text-lg font-bold text-slate-900 mb-4">نتیجه‌گیری</h4>
            <p className="text-sm leading-relaxed mb-6">
              ترجمه و تبادل دانش (KTE) حلقه مفقوده در زنجیره ارزش پژوهش‌های سلامت است. گذار از «پژوهش برای پژوهش» به سمت «پژوهش برای تاثیرگذاری»، نیازمند تغییر پارادایم در دانشگاه‌ها و سازمان‌های بهداشتی است تا شواهد علمی به جای بایگانی شدن در کتابخانه‌ها، به ابزاری برای نجات جان انسان‌ها تبدیل شوند.
            </p>
            <div className="bg-emerald-950 text-white p-6 rounded-[2rem]">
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
    },
    {
      id: 'beyond-paper',
      title: 'از پژوهش تا پدیده؛ چرا تولید مقاله به تنهایی کافی نیست؟',
      category: 'تحلیل راهبردی',
      date: 'اسفند ۱۴۰۲',
      icon: Zap,
      summary: 'در ادبیات علوم سلامت، اصطلاحی به نام دره مرگ وجود دارد؛ نقطه‌ای که نتایج درخشان پژوهش‌ها در کتابخانه‌ها دفن می‌شوند.',
      content: (
        <div className="space-y-10 text-slate-700 leading-loose text-justify">
          <div className="p-6 bg-emerald-950 text-white rounded-[2rem] flex flex-col md:flex-row gap-6 items-center">
            <div className="w-16 h-16 bg-emerald-500 rounded-2xl flex items-center justify-center shrink-0">
              <Info className="w-8 h-8 text-white" />
            </div>
            <div>
              <h4 className="font-bold text-emerald-400 mb-2 italic">نویسنده: کارگروه ترجمان دانش</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                در ادبیات علوم سلامت، اصطلاحی به نام «دره مرگ» (The Valley of Death) وجود دارد؛ نقطه‌ای که در آن نتایج درخشان پژوهش‌ها هرگز به دست مصرف‌کننده نهایی نمی‌رسند.
              </p>
            </div>
          </div>

          <section>
            <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-sm font-black">۱</span>
              شکاف میان دانستن و توانستن (The Know-Do Gap)
            </h3>
            <p className="mb-4">
              تحقیقات نشان می‌دهد که به طور متوسط <span className="text-emerald-600 font-bold">۱۷ سال</span> طول می‌کشد تا تنها <span className="text-emerald-600 font-bold">۱۴ درصد</span> از اکتشافات علمی به مراقبت‌های معمول بالینی وارد شوند. این اتلاف زمان و سرمایه، ضرورت وجود پلتفرم‌های ترجمان دانش را بیش از پیش نمایان می‌کند.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-sm font-black">۲</span>
              مدل دانش تا عمل (Knowledge-to-Action Framework)
            </h3>
            <p className="mb-6">معتبرترین مدل برای آموزش ترجمان دانش، مدل Graham است که از دو بخش اصلی تشکیل شده است:</p>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 bg-emerald-50 rounded-3xl border border-emerald-100">
                <div className="flex items-center gap-3 mb-3">
                  <Layout className="text-emerald-600" size={20} />
                  <h4 className="font-bold text-emerald-800">حلقه خلق دانش</h4>
                </div>
                <p className="text-xs leading-loose">جایی که داده‌های خام تصفیه شده و به محصولات کاربردی (مانند گایدلاین‌ها) تبدیل می‌شوند.</p>
              </div>
              <div className="p-6 bg-blue-50 rounded-3xl border border-blue-100">
                <div className="flex items-center gap-3 mb-3">
                  <Target className="text-blue-600" size={20} />
                  <h4 className="font-bold text-blue-800">چرخه عمل</h4>
                </div>
                <p className="text-xs leading-loose">فرایندی ۷ مرحله‌ای برای تطبیق دانش با بافت بومی، شناسایی موانع و پایش تغییرات.</p>
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-sm font-black">۳</span>
              شناسایی موانع؛ چرا دانش ترجمه نمی‌شود؟
            </h3>
            <div className="space-y-3">
              {[
                { l: 'سطح فردی', d: 'پزشک یا مدیری که وقت کافی برای مطالعه یا مهارت نقد مقاله را ندارد.' },
                { l: 'سطح سازمانی', d: 'نبود بودجه برای اجرای پروتکل‌های جدید یا مقاومت در برابر تغییر.' },
                { l: 'سطح سیستمیک', d: 'نبود ارتباط موثر میان دانشگاه و صنعت/وزارتخانه.' }
              ].map((b, i) => (
                <div key={i} className="flex gap-4 p-4 border border-slate-100 rounded-2xl hover:bg-slate-50 transition-colors">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 mt-2 shrink-0"></div>
                  <div>
                    <span className="font-bold text-sm block mb-1 text-slate-800">{b.l}:</span>
                    <p className="text-xs text-slate-500 leading-relaxed">{b.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-sm font-black">۴</span>
              مهارت‌های کلیدی برای یک «کارگزار دانش»
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { t: 'ترکیب (Synthesis)', i: Layout, d: 'استخراج پیام کلیدی از صدها مقاله' },
                { t: 'ساده‌سازی', i: MessageSquare, d: 'تبدیل آمار پیچیده به زبان قابل فهم' },
                { t: 'شبکه‌سازی', i: Users, d: 'برقراری ارتباط میان دانشمندان و ذینفعان' },
                { t: 'داستان‌سرایی', i: Share2, d: 'ارائه آمارها برای تحریک تصمیم‌گیری' }
              ].map((skill, i) => (
                <div key={i} className="p-4 bg-white border border-slate-100 rounded-2xl text-center shadow-sm hover:shadow-md transition-shadow">
                  <skill.i className="mx-auto mb-3 text-emerald-500" size={24} />
                  <h5 className="text-[10px] font-black text-slate-800 mb-1">{skill.t}</h5>
                  <p className="text-[9px] text-slate-400 leading-tight">{skill.d}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-sm font-black">۵</span>
              چک‌لیست ارزیابی فعالیت‌های ترجمان دانش
            </h3>
            <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
              <table className="w-full text-sm">
                <thead className="bg-emerald-950 text-white">
                  <tr>
                    <th className="p-4 text-right font-bold">سوال ارزیابی</th>
                    <th className="p-4 text-center font-bold">وضعیت</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                  {[
                    'آیا ذی‌نفعان (بیمار/مدیر) در طراحی پروپوزال نقش داشتند؟',
                    'آیا پیام اصلی پژوهش در یک پاراگراف ساده قابل بیان است؟',
                    'آیا محصولی غیر از مقاله (مانند پادکست یا اینفوگرافیک) تولید شده است؟',
                    'آیا بودجه‌ای برای انتشار و توزیع یافته‌ها در نظر گرفته شده است؟'
                  ].map((q, i) => (
                    <tr key={i}>
                      <td className="p-4 text-slate-700">{q}</td>
                      <td className="p-4 text-center">
                        <div className="w-5 h-5 border-2 border-emerald-500 rounded mx-auto cursor-pointer hover:bg-emerald-50 transition-colors"></div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="pt-8 border-t border-slate-100">
             <h4 className="text-lg font-bold text-slate-900 mb-4">منابع پیشنهادی</h4>
             <ul className="space-y-3">
               {[
                 'Graham, I. D., et al. (2006). "Lost in knowledge translation: Time for a map?".',
                 'Canadian Institutes of Health Research (CIHR). (2016). "About Knowledge Translation".',
                 'Straus, S. E., et al. (2013). Knowledge Translation in Health Care: Moving from Evidence to Practice.',
                 'World Health Organization (WHO). (2022). "KSP Guide: Evidence-informed policy-making".'
               ].map((src, i) => (
                 <li key={i} className="flex items-start gap-2 text-[11px] text-slate-500 font-light">
                   <ExternalLink size={12} className="shrink-0 mt-1 text-emerald-600" />
                   {src}
                 </li>
               ))}
             </ul>
          </section>
        </div>
      )
    },
    {
      id: 'digital-toolkit',
      title: 'جعبه‌ابزار دیجیتال ترجمان دانش: معرفی نرم‌افزارها و فناوری‌های تولید محتوا',
      category: 'فناوری و ابزار',
      date: 'فروردین ۱۴۰۳',
      icon: MousePointer2,
      summary: 'در مسیر ترجمان دانش، تبدیل داده‌های پیچیده به پیام‌های اثربخش نیازمند استفاده از ابزارهای حرفه‌ای و مدرن است.',
      content: (
        <div className="space-y-10 text-slate-700 leading-loose text-justify">
          <p className="text-lg text-slate-600 font-light border-r-4 border-emerald-500 pr-4 bg-emerald-50/50 py-4">
            یک پژوهشگر یا کارگزار دانش موفق، باید بداند برای هر مخاطب و هر رسانه، از چه ابزاری استفاده کند. در این مقاله، مجموعه‌ای از ضروری‌ترین ابزارها را در چهار دسته‌بندی اصلی معرفی می‌کنیم.
          </p>

          <section>
            <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-sm font-black">۱</span>
              ابزارهای تدوین متون علمی و گزارش‌های سیاستی
            </h3>
            <div className="grid md:grid-cols-3 gap-4 mb-4">
              {[
                { n: 'MS Word / Google Docs', i: FileText, d: 'ابزارهای پایه برای تدوین متن اولیه و استفاده از قالب‌های گزارش سیاستی.' },
                { n: 'Adobe InDesign', i: Layout, d: 'برای صفحه‌آرایی حرفه‌ای کتابچه‌ها و بروشورهای چندلتی.' },
                { n: 'EndNote / Zotero', i: Bookmark, d: 'ارجاع‌دهی دقیق به شواهد برای حفظ اصالت علمی محصولات دانش.' }
              ].map((tool, i) => (
                <div key={i} className="p-5 bg-white border border-slate-100 rounded-2xl shadow-sm">
                  <tool.i className="text-emerald-600 mb-3" size={24} />
                  <h4 className="font-bold text-sm mb-2">{tool.n}</h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed">{tool.d}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-sm font-black">۲</span>
              ابزارهای بصری‌سازی و گرافیک (Visual Knowledge)
            </h3>
            <ul className="space-y-4">
              <li className="flex gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <PenTool className="text-orange-500 shrink-0" size={20} />
                <div>
                  <span className="font-black text-sm block">Canva:</span>
                  <p className="text-xs text-slate-600">محبوب‌ترین ابزار برای تولید اینفوگرافیک و پست‌های علمی شبکه‌های اجتماعی با هزاران قالب آماده حوزه سلامت.</p>
                </div>
              </li>
              <li className="flex gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <Zap className="text-blue-500 shrink-0" size={20} />
                <div>
                  <span className="font-black text-sm block">Adobe Illustrator:</span>
                  <p className="text-xs text-slate-600">طراحی نمودارها و وکتورهای علمی دقیق که کیفیت آن‌ها در بزرگ‌نمایی کاهش نمی‌یابد.</p>
                </div>
              </li>
              <li className="flex gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <Layout className="text-rose-500 shrink-0" size={20} />
                <div>
                  <span className="font-black text-sm block">PowerPoint:</span>
                  <p className="text-xs text-slate-600">محیطی سریع برای طراحی پوسترهای علمی و دیاگرام‌های فرایندی (مانند مدل KTA).</p>
                </div>
              </li>
            </ul>
          </section>

          <section>
            <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-sm font-black">۳</span>
              ابزارهای تولید محتوای چندرسانه‌ای (ویدئو و پادکست)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-6 border border-slate-100 rounded-[2rem] bg-indigo-50/30">
                <Video className="text-indigo-600 mb-3" />
                <h4 className="font-bold text-sm mb-2">ویدئو و انیمیشن</h4>
                <p className="text-[11px] text-slate-600">Camtasia برای ضبط کلیپ‌های آموزشی و Vyond برای ساخت موشن‌گرافیک‌های روایی پیچیده.</p>
              </div>
              <div className="p-6 border border-slate-100 rounded-[2rem] bg-rose-50/30">
                <Mic className="text-rose-600 mb-3" />
                <h4 className="font-bold text-sm mb-2">محتوای شنیداری</h4>
                <p className="text-[11px] text-slate-600">Audacity و Adobe Audition برای ضبط و ویرایش پادکست‌های علمی و انتقال دانش تجربی.</p>
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-sm font-black">۴</span>
              ابزارهای مدیریت، انتشار و یادگیری
            </h3>
            <div className="space-y-3">
              {[
                { t: 'WordPress', d: 'پلتفرم مرجع برای راه‌اندازی وب‌سایت‌های ترجمان دانش و مخازن داده.', i: Globe },
                { t: 'LMS (Moodle)', d: 'ایجاد دوره‌های یادگیری الکترونیک (E-learning) مبتنی بر شواهد جدید.', i: GraduationCap },
                { t: 'Social Management', d: 'مدیریت انتشار محتوا در لینکدین و اینستاگرام جهت درگیر کردن ذی‌نفعان.', i: Smartphone }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 p-4 border-b border-slate-100 font-medium">
                  <item.i className="text-slate-400" size={18} />
                  <span className="text-emerald-700 min-w-[120px]">{item.t}</span>
                  <p className="text-xs text-slate-500">{item.d}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-emerald-950 text-white p-8 rounded-[3rem]">
            <h3 className="text-xl font-bold mb-6 text-emerald-400">جدول انتخاب ابزار بر اساس محصول دانش</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-right">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="p-4 font-black">محصول نهایی</th>
                    <th className="p-4 font-black">ابزار پیشنهادی (متوسط)</th>
                    <th className="p-4 font-black">ابزار پیشنهادی (حرفه ای)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {[
                    ['خلاصه سیاستی', 'Microsoft Word', 'Adobe InDesign'],
                    ['اینفوگرافیک علمی', 'Canva', 'Adobe Illustrator'],
                    ['کلیپ آموزشی', 'Camtasia', 'Adobe Premiere'],
                    ['موشن‌گرافیک', 'Vyond', 'Adobe After Effects'],
                    ['پادکست علمی', 'Audacity', 'Adobe Audition']
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-white/5 transition-colors">
                      <td className="p-4 font-bold text-emerald-200">{row[0]}</td>
                      <td className="p-4 text-slate-300">{row[1]}</td>
                      <td className="p-4 text-slate-300">{row[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )
    },
    {
      id: 'content-toolkit',
      title: 'قالب استخراج پیام کلیدی (مدل 1:3:25)',
      category: 'ابزارها',
      date: 'اردیبهشت ۱۴۰۳',
      icon: Zap,
      summary: 'مدل ۱:۳:۲۵ یک ساختار استاندارد برای خلاصه‌سازی گزارش‌های پژوهشی است که توسط بنیاد پژوهش‌های سلامت کانادا ابداع شده است.',
      content: (
        <div className="space-y-8 text-slate-700 leading-loose text-justify">
          <div className="bg-emerald-50 border-r-4 border-emerald-500 p-6 rounded-l-xl">
            <h3 className="text-xl font-bold text-emerald-800 mb-2">مدل ۱:۳:۲۵؛ هنر انتقال پیام علمی به زبان تصمیم‌سازان</h3>
            <p className="text-slate-600">
              در دنیای امروز، مشکل کمبود اطلاعات نیست؛ بلکه انفجار اطلاعات است. مدیران و سیاست‌گذاران زمان کافی برای مطالعه صدها صفحه گزارش پژوهشی را ندارند. «بنیاد پژوهش‌های سلامت کانادا» (CHSRF) که امروزه با نام CFHI شناخته می‌شود، برای حل این چالش، فرمول طلایی ۱:۳:۲۵ را ابداع کرد. این مدل، ساختاری سلسله‌مراتبی برای بسته‌بندی اطلاعات است تا اطمینان حاصل شود که پیام کلیدی پژوهش، بدون از دست رفتن دقت علمی، به گوش مخاطب می‌رسد.
            </p>
          </div>

          <section>
            <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-sm font-black">۱</span>
              ساختار سه‌گانه مدل ۱:۳:۲۵
            </h3>
            <p className="mb-6">این مدل گزارش نهایی پژوهش را به سه بخش مجزا اما مرتبط تقسیم می‌کند:</p>
            
            <div className="space-y-6">
              <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                <h4 className="text-lg font-bold text-emerald-700 mb-2">۱. یک پیام کلیدی در یک خط (One Page, One Line)</h4>
                <p className="text-sm text-slate-600 mb-4">
                  این بخش، "تِم" اصلی پژوهش است. در این لایه، شما باید بتوانید عصاره تمام پژوهش خود را در قالب یک یا دو جمله شفاف و ترغیب‌کننده بیان کنید. این پیام باید به سوال «خب که چه؟» (So what?) پاسخ دهد.
                </p>
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                  <span className="font-bold text-xs text-slate-500 block mb-1">هدف:</span>
                  <p className="text-sm font-medium text-slate-800">جلب توجه آنی و انتقال نتیجه نهایی.</p>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                <h4 className="text-lg font-bold text-emerald-700 mb-2">۲. سه نکته کلیدی در یک صفحه (Three Pages or Three Points)</h4>
                <p className="text-sm text-slate-600 mb-4">
                  در این سطح، شما حدود ۳ تا ۶ نکته اصلی که از شواهد استخراج شده‌اند را در حداکثر یک صفحه ارائه می‌دهید. این بخش شامل یافته‌های محوری، توصیه‌ها و پیامدهای اجرایی است.
                </p>
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                  <span className="font-bold text-xs text-slate-500 block mb-1">هدف:</span>
                  <p className="text-sm font-medium text-slate-800">ارائه استدلال‌های لازم برای مدیرانی که می‌خواهند بدانند «چرا» و «چگونه».</p>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                <h4 className="text-lg font-bold text-emerald-700 mb-2">۳. گزارش کامل در ۲۵ صفحه (Twenty-Five Pages)</h4>
                <p className="text-sm text-slate-600 mb-4">
                  این بدنه اصلی گزارش علمی شماست. شامل متدولوژی (روش تحقیق)، بررسی ادبیات، تحلیل داده‌ها، جداول آماری و جزئیات دقیق یافته‌ها.
                </p>
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                  <span className="font-bold text-xs text-slate-500 block mb-1">هدف:</span>
                  <p className="text-sm font-medium text-slate-800">اثبات اعتبار علمی و فراهم کردن منبع برای متخصصانی که نیاز به بررسی دقیق جزئیات دارند.</p>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-sm font-black">۲</span>
              چرا این مدل موثر است؟ (تحلیل علمی)
            </h3>
            <p className="text-slate-600 bg-blue-50 p-4 rounded-xl border border-blue-100">
              از منظر روانشناسی شناختی، این مدل با «بار شناختی» (Cognitive Load) مقابله می‌کند. با ارائه اطلاعات در لایه‌های مختلف، مغز مخاطب ابتدا چارچوب کلی را دریافت کرده و سپس در صورت نیاز، به سراغ جزئیات می‌رود. این روش باعث افزایش «نرخ جذب دانش» در سازمان‌ها می‌شود.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-sm font-black">۳</span>
              مثال کاربردی: کاهش نرخ بازگشت مجدد بیماران به بیمارستان
            </h3>
            <p className="mb-4">فرض کنید پژوهشی درباره تاثیر مراقبت‌های پس از ترخیص بر سلامت بیماران قلبی انجام داده‌اید. گزارش شما با مدل ۱:۳:۲۵ به این صورت ارائه می‌شود:</p>
            
            <div className="space-y-4">
              <div className="flex gap-4 items-start">
                <div className="w-24 shrink-0 font-bold text-emerald-600 text-sm bg-emerald-50 px-2 py-1 rounded text-center">سطح ۱</div>
                <p className="text-sm font-bold text-slate-800">"ارائه مشاوره تلفنی ۴۸ ساعت پس از ترخیص، نرخ بستری مجدد بیماران قلبی را تا ۲۰٪ کاهش می‌دهد."</p>
              </div>
              
              <div className="flex gap-4 items-start">
                <div className="w-24 shrink-0 font-bold text-emerald-600 text-sm bg-emerald-50 px-2 py-1 rounded text-center">سطح ۳</div>
                <ul className="text-sm text-slate-700 list-disc list-inside space-y-1">
                  <li>بیشترین ریسک بازگشت در ۳ روز اول پس از ترخیص است.</li>
                  <li>آموزش رژیم غذایی و دارویی در تماس تلفنی، خطاهای دارویی بیماران را به حداقل می‌رساند.</li>
                  <li>هزینه اجرای این طرح ۱۰ برابر کمتر از هزینه بستری مجدد یک بیمار است.</li>
                </ul>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-24 shrink-0 font-bold text-emerald-600 text-sm bg-emerald-50 px-2 py-1 rounded text-center">سطح ۲۵</div>
                <p className="text-sm text-slate-600">تحلیل آماری روی ۱۰۰۰ بیمار، متغیرهای کنترل، مقایسه گروه‌های گواه و آزمایش، و جداول رگرسیون.</p>
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-sm font-black">۴</span>
              مزایای پیاده‌سازی در پروژه‌های دانشگاهی و صنعتی
            </h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="p-4 border border-slate-100 rounded-xl bg-white text-center">
                <Target className="mx-auto text-emerald-500 mb-2" size={24} />
                <h4 className="font-bold text-sm mb-1">افزایش تاثیرگذاری</h4>
                <p className="text-xs text-slate-500">وقتی پیام شما شفاف باشد، احتمال تبدیل شدن پژوهش به «سیاست اجرایی» بیشتر می‌شود.</p>
              </div>
              <div className="p-4 border border-slate-100 rounded-xl bg-white text-center">
                <Clock className="mx-auto text-emerald-500 mb-2" size={24} />
                <h4 className="font-bold text-sm mb-1">صرفه‌جویی در زمان</h4>
                <p className="text-xs text-slate-500">مخاطب در ۳۰ ثانیه اول می‌فهمد که گزارش درباره چیست.</p>
              </div>
              <div className="p-4 border border-slate-100 rounded-xl bg-white text-center">
                <Users className="mx-auto text-emerald-500 mb-2" size={24} />
                <h4 className="font-bold text-sm mb-1">تخصص‌گرایی</h4>
                <p className="text-xs text-slate-500">اجازه می‌دهد هر مخاطب (از وزیر تا یک دانشجو) به سطح مورد نیاز خود دسترسی پیدا کند.</p>
              </div>
            </div>
          </section>

          <section className="bg-emerald-950 text-white p-6 rounded-[2rem]">
            <h5 className="text-xs font-bold text-emerald-400 mb-4 uppercase tracking-widest">منابع پیشنهادی برای مطالعه بیشتر:</h5>
            <ul className="space-y-3 text-xs text-slate-300" dir="ltr">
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
      date: 'خرداد ۱۴۰۳',
      icon: Target,
      summary: 'در هر پروژه یا سازمان، افرادی وجود دارند که می‌توانند بر موفقیت یا شکست آن تأثیر بگذارند. ماتریس مندلو راهکاری هوشمندانه برای دسته‌بندی ذینفعان است.',
      content: (
        <div className="space-y-8 text-slate-700 leading-loose text-justify">
          <div className="bg-emerald-50 border-r-4 border-emerald-500 p-6 rounded-l-xl">
            <h3 className="text-xl font-bold text-emerald-800 mb-2">مدیریت ذینفعان با مدل مندلو</h3>
            <p className="text-slate-600">
              در هر پروژه یا سازمان، افرادی وجود دارند که می‌توانند بر موفقیت یا شکست آن تأثیر بگذارند. اما سوال اینجاست: وقت و انرژی محدود مدیر را باید صرف چه کسانی کرد؟ «آبری ال. مندلو» (Aubrey L. Mendelow) با ارائه این ماتریس، راهکاری هوشمندانه برای دسته‌بندی ذینفعان بر اساس دو ویژگی حیاتی ارائه داد.
            </p>
          </div>

          <section>
            <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-sm font-black">۱</span>
              دو ویژگی حیاتی ذینفعان
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
                <h4 className="font-bold text-emerald-700 mb-1">۱. قدرت (Power)</h4>
                <p className="text-sm text-slate-600">میزان توانایی ذینفع در متوقف کردن یا پیش بردن پروژه.</p>
              </div>
              <div className="bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
                <h4 className="font-bold text-emerald-700 mb-1">۲. علاقه (Interest)</h4>
                <p className="text-sm text-slate-600">میزان تمایل یا حساسیت ذینفع نسبت به خروجی‌ها و نتایج پروژه.</p>
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-sm font-black">۲</span>
              تحلیل چهار ربع ماتریس مندلو
            </h3>
            <p className="mb-6">با ترکیب این دو شاخص، چهار گروه اصلی ایجاد می‌شود که برای هر کدام باید استراتژی متفاوتی اتخاذ کرد:</p>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-rose-50 border border-rose-100 rounded-2xl p-5 relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-rose-200 text-rose-800 text-[10px] font-bold px-2 py-1 rounded-bl-lg">قدرت بالا / علاقه بالا</div>
                <h4 className="font-bold text-rose-800 mt-4 mb-2">بازیگران کلیدی (Key Players)</h4>
                <p className="text-xs text-slate-600 mb-3 leading-relaxed">
                  این افراد مهم‌ترین متحدان یا خطرناک‌ترین منتقدان شما هستند. آن‌ها هم قدرت تصمیم‌گیری دارند و هم مستقیماً از نتایج متأثر می‌شوند.
                </p>
                <div className="bg-white/60 p-2 rounded-lg">
                  <span className="font-bold text-xs text-rose-700 block">استراتژی: تعامل نزدیک (Manage Closely)</span>
                  <p className="text-[10px] text-slate-500">مشارکت در تمام مراحل و جلب رضایت کامل.</p>
                </div>
              </div>

              <div className="bg-orange-50 border border-orange-100 rounded-2xl p-5 relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-orange-200 text-orange-800 text-[10px] font-bold px-2 py-1 rounded-bl-lg">قدرت بالا / علاقه پایین</div>
                <h4 className="font-bold text-orange-800 mt-4 mb-2">راضی نگه داشتن (Keep Satisfied)</h4>
                <p className="text-xs text-slate-600 mb-3 leading-relaxed">
                  قدرت تأثیرگذاری زیادی دارند اما درگیر جزئیات نیستند. اگر نادیده گرفته شوند، ممکن است خطرناک شوند.
                </p>
                <div className="bg-white/60 p-2 rounded-lg">
                  <span className="font-bold text-xs text-orange-700 block">استراتژی: راضی نگه داشتن</span>
                  <p className="text-[10px] text-slate-500">ارائه اطلاعات کافی برای جلوگیری از غافلگیری، بدون خسته کردن با جزئیات.</p>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-100 rounded-2xl p-5 relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-blue-200 text-blue-800 text-[10px] font-bold px-2 py-1 rounded-bl-lg">قدرت پایین / علاقه بالا</div>
                <h4 className="font-bold text-blue-800 mt-4 mb-2">مطلع نگه داشتن (Keep Informed)</h4>
                <p className="text-xs text-slate-600 mb-3 leading-relaxed">
                  قدرت اجرایی ندارند اما پیگیر هستند (مثل کاربران نهایی). می‌توانند حامیان معنوی باشند یا لابی‌گری کنند.
                </p>
                <div className="bg-white/60 p-2 rounded-lg">
                  <span className="font-bold text-xs text-blue-700 block">استراتژی: مطلع نگه داشتن</span>
                  <p className="text-[10px] text-slate-500">ارسال خبرنامه و برگزاری جلسات برای حس مشارکت.</p>
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-slate-200 text-slate-700 text-[10px] font-bold px-2 py-1 rounded-bl-lg">قدرت پایین / علاقه پایین</div>
                <h4 className="font-bold text-slate-700 mt-4 mb-2">حداقل تلاش (Minimal Effort)</h4>
                <p className="text-xs text-slate-600 mb-3 leading-relaxed">
                  کمترین تأثیر و کمترین حساسیت را دارند.
                </p>
                <div className="bg-white/60 p-2 rounded-lg">
                  <span className="font-bold text-xs text-slate-600 block">استراتژی: نظارت (Monitor)</span>
                  <p className="text-[10px] text-slate-500">رصد وضعیت برای تغییر احتمالی استراتژی در آینده.</p>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-sm font-black">۳</span>
              مثال کاربردی: راه‌اندازی سامانه سلامت هوشمند
            </h3>
            <p className="mb-4">فرض کنید می‌خواهید اپلیکیشن جامع سلامت الکترونیک را در یک منطقه پیاده‌سازی کنید. دسته‌بندی ذینفعان:</p>
            <ul className="space-y-3">
              <li className="flex gap-3 items-start bg-white p-3 rounded-xl border border-slate-100 shadow-sm">
                <div className="w-2 h-2 rounded-full bg-rose-500 mt-2 shrink-0"></div>
                <div>
                  <span className="font-bold text-slate-800 text-sm">وزارت بهداشت (قدرت بالا / علاقه بالا):</span>
                  <p className="text-xs text-slate-600 mt-1">بودجه و مجوز دست آن‌هاست. باید در تمام جلسات طراحی حضور داشته باشند.</p>
                </div>
              </li>
              <li className="flex gap-3 items-start bg-white p-3 rounded-xl border border-slate-100 shadow-sm">
                <div className="w-2 h-2 rounded-full bg-orange-500 mt-2 shrink-0"></div>
                <div>
                  <span className="font-bold text-slate-800 text-sm">نهادهای نظارتی (قدرت بالا / علاقه پایین):</span>
                  <p className="text-xs text-slate-600 mt-1">فقط می‌خواهند قوانین رعایت شود. ارسال گزارش‌های دوره‌ای کافی است.</p>
                </div>
              </li>
              <li className="flex gap-3 items-start bg-white p-3 rounded-xl border border-slate-100 shadow-sm">
                <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 shrink-0"></div>
                <div>
                  <span className="font-bold text-slate-800 text-sm">بیماران و پرستاران (قدرت پایین / علاقه بالا):</span>
                  <p className="text-xs text-slate-600 mt-1">استفاده‌کنندگان اصلی هستند. باید با نظرسنجی و آموزش همراه شوند.</p>
                </div>
              </li>
              <li className="flex gap-3 items-start bg-white p-3 rounded-xl border border-slate-100 shadow-sm">
                <div className="w-2 h-2 rounded-full bg-slate-400 mt-2 shrink-0"></div>
                <div>
                  <span className="font-bold text-slate-800 text-sm">تأمین‌کنندگان لوازم اداری (قدرت پایین / علاقه پایین):</span>
                  <p className="text-xs text-slate-600 mt-1">صرفاً رصد می‌شوند تا در صورت نیاز تماس گرفته شود.</p>
                </div>
              </li>
            </ul>
          </section>

          <section>
            <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-sm font-black">۴</span>
              چرا باید از این ابزار استفاده کرد؟
            </h3>
            <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-100">
              <p className="text-slate-700 text-sm leading-loose mb-4">
                تحقیقات علمی نشان می‌دهد که اکثر شکست‌های پروژه‌های بزرگ نه به دلیل نقص فنی، بلکه به دلیل عدم مدیریت صحیح انتظارات ذینفعان رخ می‌دهد. ماتریس مندلو به مدیران کمک می‌کند تا:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white p-3 rounded-xl text-center shadow-sm">
                  <span className="text-emerald-600 font-bold text-sm block mb-1">توزیع منابع</span>
                  <span className="text-[10px] text-slate-500">زمان و بودجه</span>
                </div>
                <div className="bg-white p-3 rounded-xl text-center shadow-sm">
                  <span className="text-emerald-600 font-bold text-sm block mb-1">پیشگیری</span>
                  <span className="text-[10px] text-slate-500">از مقاومت‌های احتمالی</span>
                </div>
                <div className="bg-white p-3 rounded-xl text-center shadow-sm">
                  <span className="text-emerald-600 font-bold text-sm block mb-1">بهینه‌سازی</span>
                  <span className="text-[10px] text-slate-500">ارتباطات سازمانی</span>
                </div>
              </div>
            </div>
          </section>

          <section className="bg-emerald-950 text-white p-6 rounded-[2rem]">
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
      summary: 'بصری‌سازی شواهد تنها به معنای «زیباسازی» داده‌ها نیست، بلکه فرآیندی علمی برای کاهش بار ذهنی مخاطب و افزایش سرعت انتقال پیام است.',
      content: (
        <div className="space-y-8 text-slate-700 leading-loose text-justify">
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article, idx) => (
              <FadeIn key={article.id} delay={idx * 100} direction="up">
                <div 
                  onClick={() => setSelectedArticleId(article.id)}
                  className="group bg-white p-8 rounded-[2.5rem] shadow-lg shadow-slate-200/50 border border-slate-100 hover:border-emerald-300 hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 cursor-pointer h-full flex flex-col"
                >
                  <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-emerald-600 transition-colors duration-500 mb-6">
                    <article.icon className="w-8 h-8 text-emerald-600 group-hover:text-white transition-colors" />
                  </div>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-[10px] font-black uppercase tracking-tighter">{article.category}</span>
                    <span className="text-[10px] text-slate-400 font-medium">{article.date}</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-800 mb-4 group-hover:text-emerald-700 transition-colors leading-tight">
                    {article.title}
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-3 mb-6 font-light leading-relaxed">
                    {article.summary}
                  </p>
                  <div className="mt-auto flex items-center gap-2 text-emerald-600 font-bold text-xs">
                    ادامه مطلب
                    <ChevronLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
                  </div>
                </div>
              </FadeIn>
            ))}
            
            <FadeIn delay={300} direction="up">
              <div className="h-full bg-slate-50 border-2 border-dashed border-slate-200 rounded-[2.5rem] flex flex-col items-center justify-center p-10 text-center group grayscale opacity-50">
                <div className="w-14 h-14 bg-slate-200 rounded-full flex items-center justify-center mb-4">
                  <Bookmark className="w-6 h-6 text-slate-400" />
                </div>
                <h3 className="text-md font-bold text-slate-400">مطالب جدید به زودی</h3>
                <p className="text-[10px] text-slate-300 mt-2 px-6">مقالات تخصصی در حوزه‌های بالینی و مدیریتی در حال تدوین است.</p>
              </div>
            </FadeIn>
          </div>
        </>
      ) : (
        <FadeIn direction="none" className="max-w-4xl mx-auto">
          <button 
            onClick={() => { setSelectedArticleId(null); setActiveTool(null); }}
            className="flex items-center gap-2 text-sm text-emerald-600 font-bold mb-8 hover:gap-4 transition-all"
          >
            <ArrowLeft size={18} className="rotate-180" />
            بازگشت به لیست مطالب
          </button>

          <div className="bg-white rounded-[3rem] shadow-2xl border border-slate-100 overflow-hidden">
            <div className="bg-emerald-950 p-12 text-white relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl"></div>
              <div className="relative z-10">
                <span className="inline-block px-4 py-1.5 bg-emerald-600 text-white rounded-full text-[10px] font-black mb-6 uppercase tracking-widest">
                  {selectedArticle.category}
                </span>
                <h1 className="text-3xl md:text-4xl font-black leading-tight mb-6">
                  {selectedArticle.title}
                </h1>
                <div className="flex items-center gap-6 text-slate-400 text-xs font-light">
                  <span className="flex items-center gap-2"><FileText size={14} /> زمان مطالعه: ۱۲ دقیقه</span>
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
