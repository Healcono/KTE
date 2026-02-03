import React from 'react';
import FadeIn from './ui/FadeIn';
import { RefreshCw, Filter } from 'lucide-react';

const FrameworkSection: React.FC = () => {
  return (
    <section id="framework" className="container mx-auto px-6 mb-24">
      <FadeIn>
        <div className="bg-gradient-to-br from-white to-slate-50 rounded-[3rem] p-8 md:p-16 flex flex-col md:flex-row items-center gap-16 shadow-2xl shadow-slate-200 border border-white">
          
          <div className="md:w-1/2">
            <span className="inline-block px-4 py-1.5 bg-emerald-100 text-emerald-800 rounded-lg text-xs font-bold mb-6 italic tracking-wider">
              Framework KTA
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-slate-800">
              چارچوب عملیاتی <span className="text-emerald-600">KTA</span>
            </h2>
            <p className="leading-loose text-slate-600 text-justify mb-8 font-light text-lg">
              این چارچوب از دو بخش اصلی «قیف تولید دانش» و «چرخه اقدام» تشکیل شده است. ما به شما کمک می‌کنیم تا موانع محلی را شناسایی کرده و مداخلات را پایش کنید. تمرکز بر تبدیل "آنچه می‌دانیم" به "آنچه انجام می‌دهیم" است.
            </p>
            
            <ul className="space-y-4">
              <li className="flex items-center gap-4 text-slate-700 bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                <span className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                   <Filter size={16} />
                </span>
                <span>شناسایی مشکل و بازبینی دانش (Funnel)</span>
              </li>
              <li className="flex items-center gap-4 text-slate-700 bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                <span className="w-8 h-8 rounded-full bg-teal-100 flex items-center justify-center text-teal-600">
                   <RefreshCw size={16} />
                </span>
                <span>سازگارسازی با متن محلی (Action Cycle)</span>
              </li>
            </ul>
          </div>

          <div className="md:w-1/2 w-full">
            <div className="bg-slate-900 p-8 md:p-12 rounded-[2.5rem] relative overflow-hidden group min-h-[300px] flex items-center justify-center">
              {/* Decorative graphic for the chart placeholder */}
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500 rounded-full blur-[60px] opacity-20"></div>
              
              <div className="text-center relative z-10">
                <div className="w-20 h-20 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
                <p className="text-emerald-400 font-bold text-lg">نمودار تعاملی چرخه اقدام</p>
                <p className="text-slate-500 text-sm mt-2">به زودی در دسترس قرار می‌گیرد</p>
              </div>
            </div>
          </div>

        </div>
      </FadeIn>
    </section>
  );
};

export default FrameworkSection;