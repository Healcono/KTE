
import React from 'react';
import { Mail, MapPin, Instagram, Linkedin, Send, BookOpen, Users, Phone } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 pt-16 pb-10 px-6">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
        
        {/* Brand Column */}
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white shadow-md">
              <BookOpen size={16} className="absolute translate-y-[-2px]" />
              <Users size={12} className="absolute translate-y-[6px]" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-black text-slate-800 leading-none">ترجمان دانش</span>
              <span className="text-[10px] text-emerald-600 font-bold uppercase tracking-widest">KTE Platform</span>
            </div>
          </div>
          <p className="text-xs text-slate-500 leading-7 text-justify font-light max-w-sm">
            ارتقای سلامت جامعه از طریق کاربردی‌سازی یافته‌های علمی و تبدیل شواهد به عمل در دانشکده علوم پزشکی دانشگاه تربیت مدرس.
          </p>
        </div>

        {/* Contact Column */}
        <div className="flex flex-col gap-6">
          <h4 className="font-black text-slate-800 text-sm uppercase tracking-widest border-r-2 border-emerald-500 pr-3">ارتباط با ما</h4>
          <div className="space-y-3">
            <p className="text-xs text-slate-600 flex items-center gap-3 hover:text-emerald-600 transition-colors cursor-pointer">
              <Phone size={14} className="text-emerald-500" />
              02182884546
            </p>
            <p className="text-xs text-slate-600 flex items-center gap-3 hover:text-emerald-600 transition-colors cursor-pointer">
              <Mail size={14} className="text-emerald-500" />
              ایمیل متعاقباً اعلام خواهد شد
            </p>
            <p className="text-xs text-slate-600 flex items-center gap-3 hover:text-emerald-600 transition-colors cursor-pointer">
              <MapPin size={14} className="text-emerald-500" />
              تهران، دانشگاه تربیت مدرس، دانشکده علوم پزشکی
            </p>
          </div>
        </div>

        {/* Socials & Links Column */}
        <div className="flex flex-col gap-6">
          <h4 className="font-black text-slate-800 text-sm uppercase tracking-widest border-r-2 border-emerald-500 pr-3">شبکه‌های اجتماعی</h4>
          <div className="flex gap-4">
            <a href="#" className="w-9 h-9 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-emerald-600 hover:text-white transition-all shadow-sm">
              <Instagram size={16} />
            </a>
            <a href="#" className="w-9 h-9 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-blue-600 hover:text-white transition-all shadow-sm">
              <Linkedin size={16} />
            </a>
            <a href="#" className="w-9 h-9 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-900 hover:text-white transition-all shadow-sm">
              <Send size={16} className="-rotate-45" />
            </a>
          </div>
        </div>
      </div>

      <div className="container mx-auto text-center border-t border-slate-200 pt-8">
        <p className="text-[9px] text-slate-400 uppercase tracking-widest font-bold">
          © 2025 Tarbiat Modares University | Faculty of Medical Sciences | Knowledge Translation Unit
        </p>
      </div>
    </footer>
  );
};

export default Footer;
