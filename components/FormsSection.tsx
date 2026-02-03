import React from 'react';
import FadeIn from './ui/FadeIn';
import { FileText, Download, ShieldCheck, PieChart } from 'lucide-react';

const FormsSection: React.FC = () => {
  const forms = [
    { icon: FileText, title: 'فرم پروپوزال ترجمان دانش' },
    { icon: ShieldCheck, title: 'تعهدنامه اخلاقی کاربست دانش' },
    { icon: PieChart, title: 'فرم گزارش‌دهی نهایی' },
  ];

  return (
    <section id="forms" className="container mx-auto px-6 py-20">
      <FadeIn>
        <div className="bg-white rounded-[3rem] p-12 shadow-xl shadow-slate-200/40 border border-slate-100">
          <div className="flex items-center gap-4 mb-10 border-r-4 border-emerald-500 pr-4">
            <h2 className="text-2xl font-black text-slate-800">فرم‌ها و مستندات</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {forms.map((item, idx) => (
              <div key={idx} className="group p-6 bg-slate-50 rounded-2xl hover:bg-emerald-600 hover:shadow-lg hover:shadow-emerald-200 transition-all duration-300 cursor-pointer flex flex-col items-center text-center border border-slate-100 hover:border-transparent">
                <div className="mb-4 w-12 h-12 bg-white rounded-xl flex items-center justify-center text-emerald-600 group-hover:text-emerald-600 shadow-sm">
                  <item.icon size={24} />
                </div>
                <span className="text-sm font-bold text-slate-700 group-hover:text-white transition-colors mb-4">{item.title}</span>
                <span className="mt-auto text-xs text-emerald-600 bg-emerald-100 px-3 py-1 rounded-full group-hover:bg-white/20 group-hover:text-white transition-colors flex items-center gap-1">
                  <Download size={12} />
                  دانلود
                </span>
              </div>
            ))}
            
            <div className="p-6 border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center text-slate-400 min-h-[160px]">
              <span className="text-xs font-medium">بخش در حال تکمیل...</span>
            </div>
          </div>
        </div>
      </FadeIn>
    </section>
  );
};

export default FormsSection;