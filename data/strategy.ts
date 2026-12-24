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

export const KTE_CATEGORIES: Category[] = [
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

export const STRATEGIES: Record<string, { title: string; desc: string }> = {
  EndOfGrant: {
    title: 'End-of-grant KT',
    desc: 'مجموعه فعالیت‌هایی که پس از پایان پژوهش برای انتشار و انتقال نتایج انجام می‌شود. خروجی‌های رایج: مقاله علمی، گزارش سیاستی، وبینار و کنفرانس.',
  },
  iKT: {
    title: 'Integrated KT (iKT)',
    desc: 'درگیر کردن کاربران دانش در تمام مراحل پژوهش، از طرح سؤال تا تفسیر نتایج. مناسب برای پژوهش‌های کاربردی و سیاست‌محور.',
  },
  Push: {
    title: 'Push strategies',
    desc: 'تولید فعال و هدفمند دانش برای رساندن آن به تصمیم‌گیرندگان. ابزارها: Policy Brief، Guideline و اینفوگرافیک.',
  },
  Pull: {
    title: 'Pull strategies',
    desc: 'افزایش توان مخاطبان برای جستجو، درک و استفاده از شواهد علمی. ابزارها: پایگاه داده شواهد و داشبوردهای مدیریتی.',
  },
  Exchange: {
    title: 'Exchange strategies',
    desc: 'تعامل مستمر و دوسویه بین تولیدکنندگان و کاربران دانش برای مسائل پیچیده و زمینه‌محور سلامت. ابزارها: کارگاه‌های مشترک و شبکه‌های یادگیری.',
  }
};
