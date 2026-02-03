import React from 'react';
import { Mail, MapPin, Instagram, Linkedin, Send } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="about" className="bg-white border-t border-slate-200 pt-20 pb-10 px-6">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
        
        {/* About Column */}
        <div className="col-span-1 md:col-span-1">
          <h4 className="font-bold mb-6 text-slate-800 text-xl flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            درباره ما
          </h4>
          <p className="text-sm text-slate-500 leading-8 text-justify font-light">
            کارگروه ترجمان دانش با تمرکز بر توانمندسازی تدریجی و ایجاد موفقیت‌های کوچک طراحی شده است تا شکاف بین قفسه کتابخانه‌ها و بالین بیمار را پر کند.
            <br />
            <strong className="text-emerald-700 block mt-2">توسعه‌دهنده: دکتر فاطمه زارعی</strong>
            <span className="text-emerald-600 text-xs">@healthcono</span>
          </p>
        </div>

        {/* Contact Column */}
        <div>
          <h4 className="font-bold mb-6 text-slate-800 text-xl">ارتباط با ما</h4>
          <div className="space-y-4">
            <p className="text-sm text-slate-600 flex items-center gap-3 hover:text-emerald-600 transition-colors">
              <Mail className="w-4 h-4 text-emerald-500" />
              healcono@gmail.com
            </p>
            <p className="text-sm text-slate-600 flex items-center gap-3 hover:text-emerald-600 transition-colors">
              <Mail className="w-4 h-4 text-emerald-500" />
              info@modares.ac.ir
            </p>
            <p className="text-sm text-slate-600 flex items-center gap-3 hover:text-emerald-600 transition-colors">
              <MapPin className="w-4 h-4 text-emerald-500" />
              دانشکده علوم پزشکی
            </p>
          </div>
        </div>

        {/* Socials Column */}
        <div>
          <h4 className="font-bold mb-6 text-slate-800 text-xl">شبکه‌های اجتماعی</h4>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-emerald-600 hover:text-white transition-all duration-300 hover:-translate-y-1">
              <Send className="w-4 h-4 -rotate-45 translate-y-0.5 translate-x-[-1px]" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-pink-600 hover:text-white transition-all duration-300 hover:-translate-y-1">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-blue-700 hover:text-white transition-all duration-300 hover:-translate-y-1">
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Links Column */}
        <div>
          <h4 className="font-bold mb-6 text-slate-800 text-xl">لینک‌های خارجی</h4>
          <ul className="text-sm text-slate-500 space-y-3">
            <li className="hover:text-emerald-600 hover:translate-x-[-5px] transition-all cursor-pointer">سازمان جهانی بهداشت (WHO)</li>
            <li className="hover:text-emerald-600 hover:translate-x-[-5px] transition-all cursor-pointer">سایت ملی تحقیقات سلامت</li>
            <li className="hover:text-emerald-600 hover:translate-x-[-5px] transition-all cursor-pointer">سامانه خبر تحقیقات</li>
          </ul>
        </div>
      </div>

      <div className="container mx-auto text-center border-t border-slate-100 pt-10">
        <p className="text-[10px] text-slate-400 uppercase tracking-widest">
          © 2024 Knowledge Translation Group | All Rights Reserved
        </p>
      </div>
    </footer>
  );
};

export default Footer;