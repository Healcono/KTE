import React from 'react';
import { BookOpen, ClipboardCheck, MessageSquareText, Presentation } from 'lucide-react';
import DailyMessage from '../components/DailyMessage';

const DOORS = [
  { href: '#/learn', icon: BookOpen, title: 'یاد بگیرم', desc: 'درس‌نامه و واژه‌نامه' },
  { href: '#/path', icon: MessageSquareText, title: 'پژوهشم را به پیام تبدیل کنم', desc: 'مسیر پنج‌قدمی' },
  { href: '#/assess', icon: ClipboardCheck, title: 'کارم را بسنجم', desc: 'چک‌لیست ۱۵ معیاری' },
  { href: '#/workshops', icon: Presentation, title: 'کارگاه‌ها و فیلم‌ها', desc: 'ویدئوها و گواهی حضور' },
];

const Lobby: React.FC = () => (
  <div className="my-auto">
    <div className="mb-8 text-center">
      <h1 className="text-3xl font-black text-brand md:text-4xl">پلی میان پژوهش و عمل</h1>
      <p className="mt-2 text-stone-600">امروز چه کمکی لازم دارید؟</p>
    </div>
    <nav aria-label="بخش‌های اصلی" className="mx-auto grid max-w-2xl grid-cols-2 gap-3 md:gap-4">
      {DOORS.map(({ href, icon: Icon, title, desc }) => (
        <a key={href} href={href} className="card flex min-h-[150px] flex-col p-4 transition-colors hover:border-brand md:p-6">
          <Icon size={28} className="mb-3 text-amber-700" aria-hidden />
          <span className="font-bold leading-7 text-brand md:text-lg">{title}</span>
          <span className="mt-1 text-sm leading-6 text-stone-600">{desc}</span>
        </a>
      ))}
    </nav>
    <div className="mt-8">
      <DailyMessage />
    </div>
  </div>
);

export default Lobby;
