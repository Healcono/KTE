import React, { useState } from 'react';
import FadeIn from './ui/FadeIn';
import { 
  FileText, Download, 
  ExternalLink, Eye, BookOpen, Sparkles, X, CheckCircle2 
} from 'lucide-react';

interface FormItem {
  icon: any;
  title: string;
  category: string;
  badge?: string;
  description: string;
  downloadUrl?: string;
  fileName?: string;
  interactivePreview?: boolean;
}

const FormsSection: React.FC = () => {
  const [previewFile, setPreviewFile] = useState<string | null>(null);

  const forms: FormItem[] = [
    { 
      icon: FileText, 
      title: 'کاربرگ تدوین پیام و خبر پژوهشی', 
      category: 'کاربرگ تعاملی',
      badge: 'نسخه تعاملی HTML',
      description: 'کاربرگ جامع جهت استخراج پیام‌های کلیدی، مشخصات مطالعه، تعیین مخاطب و کنترل کیفیت پیام ترجمان دانش.',
      downloadUrl: './kt-worksheet.html',
      fileName: 'kt-worksheet.html',
      interactivePreview: true
    },
    { 
      icon: BookOpen, 
      title: 'واژه‌نامه تعاملی ترجمان دانش', 
      category: 'فرهنگ اصطلاحات',
      badge: 'نسخه چندرسانه‌ای',
      description: 'مجموعه تعاریف استاندارد و کلیدی در حوزه تبادل و انتقال شواهد با قابلیت جستجو و دسته‌بندی موضوعی.',
      downloadUrl: './kt-glossary.html',
      fileName: 'kt-glossary.html',
      interactivePreview: true
    }
  ];

  return (
    <section id="forms" className="container mx-auto px-6 py-20">
      <FadeIn>
        <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-xl shadow-slate-200/40 border border-slate-100">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 border-r-4 border-emerald-500 pr-4">
            <div>
              <div className="flex items-center gap-2 text-emerald-600 text-xs font-bold mb-1">
                <Sparkles size={16} />
                <span>مستندات، کاربرگ‌ها و ابزارهای استاندارد</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-black text-slate-800">فرم‌ها و کاربرگ‌های ترجمان دانش</h2>
            </div>
            <p className="text-xs text-slate-500 max-w-md">
              در این بخش می‌توانید کلیه کاربرگ‌های تعاملی، فایل‌های استاندارد و قالب‌های اجرایی مورد نیاز پروژه‌های ترجمان دانش را دریافت و تکمیل نمایید.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {forms.map((item, idx) => (
              <div 
                key={idx} 
                className="group relative p-6 bg-slate-50 rounded-2xl border border-slate-200/70 hover:border-emerald-500/30 hover:bg-emerald-50/20 hover:shadow-lg hover:shadow-emerald-500/5 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-emerald-600 shadow-sm border border-slate-100 group-hover:scale-105 transition-transform">
                      <item.icon size={24} />
                    </div>
                    {item.badge && (
                      <span className="text-[11px] font-bold text-emerald-700 bg-emerald-100/80 px-2.5 py-1 rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  
                  <span className="text-[11px] font-medium text-slate-400 block mb-1">{item.category}</span>
                  <h3 className="text-base font-bold text-slate-800 group-hover:text-emerald-700 transition-colors mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-6 line-clamp-3">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200/60 flex items-center gap-2">
                  {item.downloadUrl && item.downloadUrl !== '#' ? (
                    <a
                      href={item.downloadUrl}
                      download={item.fileName}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm shadow-emerald-600/20"
                    >
                      <Download size={14} />
                      دانلود فایل
                    </a>
                  ) : (
                    <button
                      type="button"
                      disabled
                      className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 bg-slate-200 text-slate-400 rounded-xl text-xs font-bold cursor-not-allowed"
                    >
                      <Download size={14} />
                      بزودی
                    </button>
                  )}

                  {item.interactivePreview && item.downloadUrl && (
                    <button
                      onClick={() => setPreviewFile(item.downloadUrl!)}
                      className="flex items-center justify-center gap-1.5 py-2.5 px-3 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-xl text-xs font-bold transition-colors"
                      title="مشاهده آنلاین تعاملی"
                    >
                      <Eye size={14} />
                      پیش‌نمایش
                    </button>
                  )}
                </div>
              </div>
            ))}
            
            <div className="p-6 border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center text-slate-400 min-h-[220px] bg-slate-50/50">
              <CheckCircle2 size={28} className="text-emerald-500/50 mb-2" />
              <span className="text-xs font-bold text-slate-600">بخش مستندات و فرم‌ها</span>
              <span className="text-[11px] text-slate-400 mt-1">الگوهای جدید در حال بارگذاری است</span>
            </div>
          </div>
        </div>
      </FadeIn>

      {/* مودال پیش‌نمایش فایل‌های تعاملی */}
      {previewFile && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl w-full max-w-5xl h-[85vh] flex flex-col overflow-hidden shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50">
              <div className="flex items-center gap-2 text-slate-800 font-bold text-sm">
                <Eye size={18} className="text-emerald-600" />
                <span>پیش‌نمایش تعاملی فایل</span>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={previewFile}
                  download
                  className="flex items-center gap-1 text-xs font-bold bg-emerald-600 text-white px-3 py-1.5 rounded-lg hover:bg-emerald-700 transition-colors"
                >
                  <Download size={14} />
                  دانلود
                </a>
                <a
                  href={previewFile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-xs font-bold text-slate-600 bg-white border border-slate-200 px-3 py-1.5 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  <ExternalLink size={14} />
                  باز کردن در تب جدید
                </a>
                <button
                  onClick={() => setPreviewFile(null)}
                  className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-200/50 rounded-lg transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
            </div>
            <div className="flex-1 bg-slate-100">
              <iframe
                src={previewFile}
                className="w-full h-full border-none"
                title="Interactive File Preview"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default FormsSection;
