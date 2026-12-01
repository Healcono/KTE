
import React from 'react';
import { Mail, MapPin, ArrowLeft, MessageCircle, Phone, Linkedin } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-20 pb-10 px-6 overflow-hidden relative">
      {/* Decorative background element */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-l from-emerald-500 via-teal-400 to-emerald-500 opacity-50"></div>
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-emerald-600/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-16 mb-20">
        
        {/* Column 1: About KTETMU */}
        <div className="flex flex-col gap-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-4"
          >
            <div className="relative w-12 h-12 bg-white rounded-2xl overflow-hidden p-1 shadow-xl shadow-emerald-950/40 ring-1 ring-emerald-500/30 flex items-center justify-center">
              <img 
                src="https://hotimg.com/f/YheRD4Su.jpg" 
                alt="لوگوی ترجمان دانش" 
                className="w-full h-full object-contain rounded-xl"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-black text-white leading-none tracking-tight">KTETMU</span>
              <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-[0.2em] mt-1">ترجمان دانش | Knowledge Translation</span>
            </div>
          </motion.div>
          <p className="text-sm leading-8 text-slate-400 text-justify font-light">
            مأموریت واحد ترجمان دانش دانشگاه تربیت مدرس (KTETMU)، پر کردن شکاف میان یافته‌های پژوهشی و لایه‌های سیاست‌گذاری و بالین است تا دانش تولید شده به تغییری مثبت در سلامت جامعه منجر شود.
          </p>
        </div>

        {/* Column 2: Quick Links */}
        <div className="flex flex-col gap-8">
          <h4 className="font-black text-white text-sm uppercase tracking-widest flex items-center gap-3">
            <span className="w-6 h-0.5 bg-emerald-500 rounded-full"></span>
            دسترسی سریع
          </h4>
          <ul className="space-y-4">
            {[
              { name: 'صفحه اصلی', href: '#' },
              { name: 'پروژه‌های اجرایی', href: '#projects' },
              { name: 'منابع و کتابخانه', href: '#library' },
              { name: 'کارگاه‌های آموزشی', href: '#workshops' }
            ].map((link, i) => (
              <motion.li 
                key={link.name}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <a 
                  href={link.href} 
                  className="group flex items-center gap-2 text-sm text-slate-400 hover:text-emerald-400 transition-all duration-300"
                >
                  <ArrowLeft size={14} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  {link.name}
                </a>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Column 3: Connect */}
        <div className="flex flex-col gap-8">
          <h4 className="font-black text-white text-sm uppercase tracking-widest flex items-center gap-3">
            <span className="w-6 h-0.5 bg-emerald-500 rounded-full"></span>
            ارتباط با ما
          </h4>
          <div className="space-y-5">
            <motion.a 
              href="mailto:kte@modares.ac.ir" 
              className="text-sm flex items-center gap-4 text-slate-400 hover:text-white transition-colors cursor-pointer group"
              whileHover={{ x: 5 }}
            >
              <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-emerald-500 border border-slate-700 group-hover:bg-emerald-600 group-hover:text-white group-hover:border-emerald-500 transition-all">
                <Mail size={18} />
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-slate-500">پست الکترونیک</span>
                <span className="font-bold">kte@modares.ac.ir</span>
              </div>
            </motion.a>

            <motion.div 
              className="text-sm flex items-center gap-4 text-slate-400 hover:text-white transition-colors cursor-pointer group"
              whileHover={{ x: 5 }}
            >
              <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-emerald-500 border border-slate-700 group-hover:bg-emerald-600 group-hover:text-white group-hover:border-emerald-500 transition-all">
                <Phone size={18} />
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-slate-500">تلفن تماس</span>
                <span className="font-bold" dir="ltr">021-82884546</span>
              </div>
            </motion.div>

            <motion.a 
              href="https://ble.ir/ktetmu" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm flex items-center gap-4 text-slate-400 hover:text-white transition-colors cursor-pointer group"
              whileHover={{ x: 5 }}
            >
              <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-emerald-500 border border-slate-700 group-hover:bg-emerald-600 group-hover:text-white group-hover:border-emerald-500 transition-all">
                <MessageCircle size={18} />
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-slate-500">کانال بله</span>
                <span className="font-bold" dir="ltr">@ktetmu</span>
              </div>
            </motion.a>

            <motion.a 
              href="https://www.aparat.com/KTETMU" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm flex items-center gap-4 text-slate-400 hover:text-white transition-colors cursor-pointer group"
              whileHover={{ x: 5 }}
            >
              <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center border border-slate-700 group-hover:border-rose-500/50 group-hover:bg-rose-950/40 transition-all p-1.5 shadow-sm">
                <svg viewBox="0 0 100 100" className="w-6 h-6" fill="none">
                  {/* Black Petals */}
                  <rect x="25" y="16" width="28" height="28" rx="8" transform="rotate(45 25 16)" fill="#1e293b" />
                  <rect x="74" y="25" width="28" height="28" rx="8" transform="rotate(45 74 25)" fill="#1e293b" />
                  <rect x="65" y="74" width="28" height="28" rx="8" transform="rotate(45 65 74)" fill="#1e293b" />
                  <rect x="16" y="65" width="28" height="28" rx="8" transform="rotate(45 16 65)" fill="#1e293b" />
                  {/* Pink Circle */}
                  <circle cx="50" cy="50" r="38" fill="#ea1d5d" />
                  {/* 4 White Dots and Center */}
                  <circle cx="37" cy="37" r="8.5" fill="white" />
                  <circle cx="63" cy="37" r="8.5" fill="white" />
                  <circle cx="37" cy="63" r="8.5" fill="white" />
                  <circle cx="63" cy="63" r="8.5" fill="white" />
                  <circle cx="50" cy="50" r="4" fill="white" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-slate-500">کانال آپارات</span>
                <span className="font-bold text-rose-400 group-hover:text-rose-300 transition-colors" dir="ltr">aparat.com/KTETMU</span>
              </div>
            </motion.a>

            <motion.a 
              href="https://www.linkedin.com/notifications/" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm flex items-center gap-4 text-slate-400 hover:text-white transition-colors cursor-pointer group"
              whileHover={{ x: 5 }}
            >
              <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-sky-400 border border-slate-700 group-hover:bg-[#0A66C2] group-hover:text-white group-hover:border-[#0A66C2] transition-all">
                <Linkedin size={18} />
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-slate-500">لینکدین</span>
                <span className="font-bold text-sky-400 group-hover:text-sky-300 transition-colors" dir="ltr">LinkedIn</span>
              </div>
            </motion.a>

            <div className="text-sm flex items-center gap-4 text-slate-400 border-t border-slate-800 pt-5 mt-5">
              <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-emerald-500 border border-slate-700 shrink-0">
                <MapPin size={18} />
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-xs leading-relaxed">تهران، دانشگاه تربیت مدرس،</span>
                <span className="text-xs leading-relaxed">دانشکده علوم پزشکی</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto text-center border-t border-slate-800 pt-10">
        <p className="text-[11px] text-slate-500 font-bold tracking-widest uppercase">
          Copyright © 2026 KTETMU - All Rights Reserved
        </p>
        <p className="text-[9px] text-slate-600 mt-2 font-medium">
          تمامی حقوق مادی و معنوی این سامانه متعلق به واحد ترجمان دانش دانشگاه تربیت مدرس می‌باشد.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
