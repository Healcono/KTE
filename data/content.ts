export const CONTACT = {
  email: 'kte@modares.ac.ir',
  phone: '021-82884546',
  bale: 'https://ble.ir/ktetmu',
  aparat: 'https://www.aparat.com/KTETMU',
  linkedin: 'https://www.linkedin.com/in/kte-tmu-08a440451/',
  suggestEmail: 'healcono@gmail.com',
  telegram: 'healthcono',
};

export interface Article {
  slug: string;
  title: string;
  desc: string;
  minutes?: string;
}

export const CHAPTERS: Article[] = [
  { slug: 'ch1', title: 'مقدمه‌ای بر ترجمان دانش', desc: 'مفاهیم و شکاف علم تا عمل', minutes: '۱۵' },
  { slug: 'ch2', title: 'مبانی نظری و تاریخچهٔ بومی', desc: 'نهادها و مدل‌های بومی ایران', minutes: '۱۸' },
  { slug: 'ch3', title: 'ترجمه و تبادل شواهد علمی', desc: 'پلی میان تولید شواهد و ارتقای نظام سلامت', minutes: '۱۴' },
  { slug: 'ch4', title: 'از پژوهش تا اثرگذاری', desc: 'چرا تولید مقاله به تنهایی کافی نیست؟', minutes: '۱۲' },
];

export const GUIDES: Article[] = [
  { slug: 'policy-brief', title: 'نگارش خلاصهٔ سیاستی', desc: 'توصیه‌های اجرایی و قابل فهم برای مدیران ارشد' },
  { slug: 'model-1-3-25', title: 'قالب پیام کلیدی (مدل ۱:۳:۲۵)', desc: 'خلاصه کردن شواهد در یک پیام، سه نکته و گزارش کامل' },
  { slug: 'toolkit', title: 'جعبه‌ابزار دیجیتال', desc: 'نرم‌افزارهای ساخت محتوای بصری، ویدئو و پادکست' },
  { slug: 'stakeholders', title: 'ماتریس قدرت و علاقه (مدل مندلو)', desc: 'شناسایی و اولویت‌بندی ذی‌نفعان کلیدی' },
];

export const AUDIENCES = [
  { value: 'public', label: 'عموم مردم و بیماران' },
  { value: 'policymakers', label: 'سیاست‌گذاران و مدیران ارشد نظام سلامت' },
  { value: 'clinicians', label: 'پزشکان، پرستاران و کادر درمان' },
  { value: 'media', label: 'خبرنگاران و رسانه‌های جمعی' },
  { value: 'industry', label: 'صنعت و شرکت‌های دانش‌بنیان' },
];

export const STUDY_TYPES = [
  { value: 'systematic_review', label: 'مرور نظام‌مند و متاآنالیز (Systematic Review)' },
  { value: 'rct', label: 'کارآزمایی بالینی تصادفی (RCT)' },
  { value: 'cohort', label: 'کوهورت یا هم‌گروهی (Cohort)' },
  { value: 'case_control', label: 'مورد-شاهدی یا مقطعی (Cross-Sectional)' },
  { value: 'qualitative', label: 'مطالعه کیفی (Qualitative)' },
  { value: 'hta', label: 'ارزیابی فناوری سلامت یا اقتصاد سلامت (HTA)' },
  { value: 'other', label: 'سایر مطالعات' },
];

export const FORMATS = [
  { value: 'news', label: 'خبر کوتاه و پیام خبری در وب‌سایت' },
  { value: 'infographic', label: 'اینفوگرافیک و محتوای بصری' },
  { value: 'policy_brief', label: 'خلاصه سیاستی (Policy Brief)' },
  { value: 'video', label: 'موشن‌گرافیک یا ویدئوی آموزشی کوتاه' },
  { value: 'podcast', label: 'پادکست یا گفتگوی صوتی' },
  { value: 'pamphlet', label: 'پمفلت یا بروشور آموزشی بیمار' },
];

export const HELD_WORKSHOPS = [
  {
    title: 'از آگاهی تا پیشگیری: راه‌های انتقال و پیشگیری از عفونت‌های ویروسی',
    when: 'چهارشنبه ۱۱ آذر ۱۴۰۵، ساعت ۱۶',
    people: 'سخنران: دکتر مهرداد روانشاد، متخصص ویروس‌شناسی. دبیر نشست: دکتر فاطمه زارعی.',
    host: 'کارگروه سلامت انجمن ایرانی مطالعات زنان، با همکاری کمیتهٔ ترجمان دانش دانشکده علوم پزشکی دانشگاه تربیت مدرس',
    poster: 'https://s6.uupload.ir/files/-7967871899509711103_364755708580848_364818764946657_lktgu.jpg',
  },
  {
    title: 'کارگاه تخصصی ترجمان دانش: از پژوهش تا اثرگذاری',
    when: 'چهارشنبه ۲۰ خرداد ۱۴۰۵، ساعت ۱۰ تا ۱۲',
    people: 'ویژهٔ اساتید، دانشجویان و پژوهشگران دانشگاه تربیت مدرس',
    host: 'تالار مجازی دانشکده علوم پزشکی',
    poster: 'https://abrehamrahi.ir/o/public/ww3GMeGv/',
  },
];

export const NEXT_WORKSHOPS = ['انواع ترجمان دانش', 'چگونه خلاصه سیاستی بنویسیم', 'ابزارهای تولید ترجمان دانش'];

export const CERTIFICATE_FORM =
  'https://docs.google.com/forms/d/e/1FAIpQLSeGuAmt1tfX8RxTJmMmVuZjUBA7dCDFNaM51FOshIM1yRFVHA/viewform?usp=dialog';

export const VIDEOS = [
  { title: 'معرفی دستاوردهای ترجمان دانش', url: 'https://www.aparat.com/video/video/embed/videohash/w95cn52/vt/frame' },
  { title: 'مستند فرآیند اجرایی پروژه‌ها', url: 'https://www.aparat.com/video/video/embed/videohash/vdu18i8/vt/frame' },
  { title: 'آموزش و انتقال تجارب ترجمان دانش', url: 'https://www.aparat.com/video/video/embed/videohash/tosjhz9/vt/frame' },
];

export const MEMBERS = [
  { name: 'دکتر فاطمه زارعی', role: 'مسئول کمیته و توسعه‌دهنده', desc: 'متخصص آموزش و ارتقای سلامت، عضو هیئت علمی دانشکده علوم پزشکی دانشگاه تربیت مدرس.' },
  { name: 'دکتر محمد آشتیانی', role: 'عضو کمیته', desc: 'عضو هیئت علمی گروه فیزیک پزشکی، دانشکده علوم پزشکی.' },
  { name: 'دکتر سکینه شکوهیان', role: 'عضو کمیته', desc: 'عضو هیئت علمی گروه بهداشت محیط، دانشکده علوم پزشکی.' },
];

export const MISSIONS = [
  { title: 'توانمندسازی', desc: 'برگزاری دوره‌ها و کارگاه‌های آموزشی برای تبدیل نتایج پژوهش به محصولات دانش (خلاصه‌های سیاستی، اینفوگرافیک و ...).' },
  { title: 'تسهیل‌گری', desc: 'ایجاد شبکه ارتباطی موثر میان پژوهشگران دانشگاه و تصمیم‌گیران در وزارت بهداشت و صنعت.' },
  { title: 'استانداردسازی', desc: 'تدوین شیوه‌نامه‌های علمی برای ارزیابی اثرگذاری پژوهش‌ها در لایه‌های جامعه.' },
  { title: 'تولید محتوا', desc: 'ایجاد پایگاه داده‌ای از دانش ترجمه شده جهت بهره‌برداری ذی‌نفعان نظام سلامت.' },
];
