import React, { useState, useMemo } from 'react';
import FadeIn from './ui/FadeIn';
import {
  Check,
  X,
  RotateCcw,
  Printer,
  CheckCircle2,
  AlertTriangle,
  Info,
} from 'lucide-react';

type AnswerState = 'yes' | 'no' | null;
type FilterMode = 'all' | 'unanswered' | 'needs_improvement';

interface Criterion {
  id: number;
  text: string;
  domain: string;
}

const EVALUATION_CRITERIA: Criterion[] = [
  { id: 1, domain: 'نیازسنجی و شواهد', text: 'مسئله یا نیاز اصلی به‌روشنی مشخص شده است.' },
  { id: 2, domain: 'نیازسنجی و شواهد', text: 'اثر به یک اولویت واقعی سلامت یا جامعه پاسخ می‌دهد.' },
  { id: 3, domain: 'نیازسنجی و شواهد', text: 'شواهد علمی و منابع معتبر برای ادعاها ارائه شده‌اند.' },
  { id: 4, domain: 'نیازسنجی و شواهد', text: 'روش پژوهش و محدودیت‌های اثر شفاف بیان شده‌اند.' },
  { id: 5, domain: 'وضوح پیام و مخاطب', text: 'پیام اصلی اثر روشن، دقیق و قابل‌فهم است.' },
  { id: 6, domain: 'وضوح پیام و مخاطب', text: 'از اصطلاحات تخصصی غیرضروری پرهیز شده است.' },
  { id: 7, domain: 'وضوح پیام و مخاطب', text: 'مخاطب هدف اثر به‌طور مشخص تعیین شده است.' },
  { id: 8, domain: 'وضوح پیام و مخاطب', text: 'زبان، لحن و قالب اثر با نیاز مخاطب هماهنگ است.' },
  { id: 9, domain: 'کاربرد و مشارکت', text: 'توصیه‌ها یا راهکارهای عملی و قابل‌اجرا ارائه شده‌اند.' },
  { id: 10, domain: 'کاربرد و مشارکت', text: 'کانال مناسب برای انتقال اثر انتخاب شده است.' },
  { id: 11, domain: 'کاربرد و مشارکت', text: 'ذی‌نفعان در تولید یا بازبینی اثر مشارکت داشته‌اند.' },
  { id: 12, domain: 'کاربرد و مشارکت', text: 'بازخورد مخاطبان یا ذی‌نفعان لحاظ شده است.' },
  { id: 13, domain: 'اخلاق، دسترسی و پایش', text: 'اثر از نظر اخلاقی، فرهنگی و بدون تبعیض ارزیابی می‌شود.' },
  { id: 14, domain: 'اخلاق، دسترسی و پایش', text: 'اثر به‌سادگی در دسترس مخاطب هدف قرار دارد.' },
  { id: 15, domain: 'اخلاق، دسترسی و پایش', text: 'شاخصی برای سنجش استفاده یا اثرگذاری اثر وجود دارد.' },
];

const DOMAINS = [
  'نیازسنجی و شواهد',
  'وضوح پیام و مخاطب',
  'کاربرد و مشارکت',
  'اخلاق، دسترسی و پایش',
];

const toFa = (n: number): string => n.toLocaleString('fa-IR');

const ImpactEvaluationChecklist: React.FC = () => {
  const [answers, setAnswers] = useState<Record<number, AnswerState>>({});
  const [filterMode, setFilterMode] = useState<FilterMode>('all');

  const total = EVALUATION_CRITERIA.length;

  const stats = useMemo(() => {
    let answered = 0;
    let score = 0;
    let noCount = 0;

    EVALUATION_CRITERIA.forEach((item) => {
      const val = answers[item.id];
      if (val === 'yes') {
        answered++;
        score++;
      } else if (val === 'no') {
        answered++;
        noCount++;
      }
    });

    const progressPercent = Math.round((answered / total) * 100);
    const isComplete = answered === total;

    let evaluationStatus: {
      label: string;
      description: string;
      containerClass: string;
      textClass: string;
      icon: 'good' | 'mid' | 'low';
    } | null = null;

    if (isComplete) {
      if (score >= 12) {
        evaluationStatus = {
          label: 'قابل‌قبول',
          description:
            'اثر از استانداردهای کلیدی ترجمان دانش برخوردار است و آماده انتشار و بهره‌برداری توسط مخاطبان هدف می‌باشد.',
          containerClass: 'bg-emerald-50 border-emerald-200',
          textClass: 'text-emerald-800',
          icon: 'good',
        };
      } else if (score >= 8) {
        evaluationStatus = {
          label: 'نیازمند بهبود',
          description:
            'اثر دارای نقاط قوت مناسبی است، اما برای ارتقای اثربخشی لازم است معیارهای دارای پاسخ «خیر» بازنگری و تکمیل شوند.',
          containerClass: 'bg-amber-50 border-amber-200',
          textClass: 'text-amber-900',
          icon: 'mid',
        };
      } else {
        evaluationStatus = {
          label: 'ضعیف',
          description:
            'اثر در وضعیت فعلی استانداردهای لازم ترجمان دانش را برآورده نمی‌کند و نیازمند بازطراحی پیام، قالب یا مشارکت ذی‌نفعان است.',
          containerClass: 'bg-rose-50 border-rose-200',
          textClass: 'text-rose-900',
          icon: 'low',
        };
      }
    }

    const domainBreakdown = DOMAINS.map((domain) => {
      const items = EVALUATION_CRITERIA.filter((c) => c.domain === domain);
      const yesInDomain = items.filter((c) => answers[c.id] === 'yes').length;
      const answeredInDomain = items.filter((c) => answers[c.id] === 'yes' || answers[c.id] === 'no').length;
      return {
        domain,
        total: items.length,
        yesCount: yesInDomain,
        answeredCount: answeredInDomain,
      };
    });

    return {
      answered,
      score,
      noCount,
      progressPercent,
      isComplete,
      evaluationStatus,
      domainBreakdown,
    };
  }, [answers, total]);

  const filteredCriteria = useMemo(() => {
    if (filterMode === 'unanswered') {
      return EVALUATION_CRITERIA.filter((c) => !answers[c.id]);
    }
    if (filterMode === 'needs_improvement') {
      return EVALUATION_CRITERIA.filter((c) => answers[c.id] === 'no');
    }
    return EVALUATION_CRITERIA;
  }, [answers, filterMode]);

  const handleSelect = (id: number, choice: 'yes' | 'no') => {
    setAnswers((prev) => ({
      ...prev,
      [id]: prev[id] === choice ? null : choice,
    }));
  };

  const handleReset = () => {
    setAnswers({});
    setFilterMode('all');
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Summary & Controls Deck (Right Column in RTL: 4 cols) */}
      <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6 print-hide">
        <FadeIn direction="right">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-7 space-y-6">
            <div>
              <p className="text-xs font-medium text-emerald-700 mb-2">
                ارزیابی استاندارد · ۱۵ معیار
              </p>
              <h3 className="text-xl font-bold text-slate-900 leading-snug mb-3">
                چک‌لیست ارزیابی اثر از منظر ترجمان دانش
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                هر معیار را با دقت بررسی کرده و گزینه «بله» یا «خیر» را انتخاب نمایید. هر پاسخ «بله» معادل ۱ امتیاز است.
              </p>
            </div>

            <div className="border-t border-slate-100 pt-5 space-y-4">
              <div className="flex items-baseline justify-between">
                <span className="text-xs font-medium text-slate-500">پیشرفت تکمیل</span>
                <span className="text-sm font-bold text-slate-800 tabular-nums">
                  {toFa(stats.answered)} از {toFa(total)} ({toFa(stats.progressPercent)}٪)
                </span>
              </div>

              <div
                className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden"
                role="progressbar"
                aria-valuenow={stats.progressPercent}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className="h-full bg-emerald-600 rounded-full transition-all duration-300 ease-out"
                  style={{ width: `${stats.progressPercent}%` }}
                />
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                  <span className="text-xs text-slate-500 block mb-1">امتیاز کل</span>
                  <div className="text-2xl font-black text-emerald-700 tabular-nums">
                    {toFa(stats.score)}
                    <span className="text-xs font-medium text-slate-400 mr-1">/ {toFa(total)}</span>
                  </div>
                </div>
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                  <span className="text-xs text-slate-500 block mb-1">موارد نیازمند بازنگری</span>
                  <div className="text-2xl font-black text-slate-800 tabular-nums">
                    {toFa(stats.noCount)}
                    <span className="text-xs font-medium text-slate-400 mr-1">مورد</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Domain Breakdown */}
            <div className="border-t border-slate-100 pt-5 space-y-3">
              <span className="text-xs font-bold text-slate-700 block">
                تفکیک امتیاز بر اساس محورها
              </span>
              <div className="space-y-2.5">
                {stats.domainBreakdown.map((d) => (
                  <div key={d.domain} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-600">{d.domain}</span>
                      <span className="font-bold text-slate-800 tabular-nums">
                        {toFa(d.yesCount)} / {toFa(d.total)}
                      </span>
                    </div>
                    <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-emerald-500 rounded-full transition-all duration-300"
                        style={{ width: `${(d.yesCount / d.total) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Final Result Evaluation */}
            <div className="border-t border-slate-100 pt-5">
              {stats.evaluationStatus ? (
                <div
                  className={`p-4 rounded-2xl border ${stats.evaluationStatus.containerClass} ${stats.evaluationStatus.textClass}`}
                >
                  <div className="flex items-center gap-2 font-bold text-sm mb-1.5">
                    {stats.evaluationStatus.icon === 'good' && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                    )}
                    {stats.evaluationStatus.icon === 'mid' && (
                      <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
                    )}
                    {stats.evaluationStatus.icon === 'low' && (
                      <X className="w-4 h-4 text-rose-700 shrink-0" />
                    )}
                    <span>نتیجه ارزیابی: {stats.evaluationStatus.label}</span>
                  </div>
                  <p className="text-xs leading-relaxed opacity-90">
                    {stats.evaluationStatus.description}
                  </p>
                </div>
              ) : (
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-slate-600">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-700 mb-1">
                    <Info className="w-4 h-4 text-slate-500 shrink-0" />
                    <span>در انتظار تکمیل معیارها</span>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    برای دریافت وضعیت نهایی (قابل‌قبول، نیازمند بهبود یا ضعیف)، لطفاً به هر {toFa(total)} معیار پاسخ دهید ({toFa(total - stats.answered)} مورد باقی‌مانده).
                  </p>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={handlePrint}
                className="flex-1 min-w-[140px] py-2.5 px-4 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>چاپ / ذخیره PDF</span>
              </button>
              <button
                type="button"
                onClick={handleReset}
                disabled={stats.answered === 0}
                className="py-2.5 px-4 bg-slate-100 hover:bg-slate-200 disabled:opacity-50 disabled:cursor-not-allowed text-slate-700 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>پاک‌کردن همه</span>
              </button>
            </div>
          </div>
        </FadeIn>
      </div>

      {/* Interactive Rubric Table (Left Column in RTL: 8 cols) */}
      <div className="lg:col-span-8 print-area">
        <FadeIn direction="left">
          <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden print:border-slate-300 print:rounded-none">
            {/* Print-only Header */}
            <div className="hidden print:block px-6 py-5 border-b-2 border-slate-800 text-center">
              <h3 className="text-lg font-bold text-slate-900">
                چک‌لیست ارزیابی اثر از منظر ترجمان دانش
              </h3>
              <p className="text-xs text-slate-600 mt-1">
                پیشرفت تکمیل: {toFa(stats.answered)} از {toFa(total)} · امتیاز نهایی: {toFa(stats.score)} از {toFa(total)}
                {stats.evaluationStatus ? ` (${stats.evaluationStatus.label})` : ''}
              </p>
            </div>

            {/* Table Toolbar */}
            <div className="px-6 py-5 border-b border-slate-200 bg-slate-50/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden">
              <div>
                <h4 className="text-base font-bold text-slate-900">
                  جدول معیارهای ارزیابی اثر
                </h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  معیارهای استاندارد سنجش کیفیت و اثربخشی محصولات ترجمان دانش
                </p>
              </div>

              {/* Filter Segmented Control */}
              <div className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-xl self-start sm:self-auto print:hidden">
                <button
                  type="button"
                  onClick={() => setFilterMode('all')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    filterMode === 'all'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  همه ({toFa(total)})
                </button>
                <button
                  type="button"
                  onClick={() => setFilterMode('unanswered')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    filterMode === 'unanswered'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  بی‌پاسخ ({toFa(total - stats.answered)})
                </button>
                <button
                  type="button"
                  onClick={() => setFilterMode('needs_improvement')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    filterMode === 'needs_improvement'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  پاسخ خیر ({toFa(stats.noCount)})
                </button>
              </div>
            </div>

            {/* Rubric Rows */}
            <div className="overflow-x-auto">
              <table className="w-full text-right border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-600">
                    <th className="py-3.5 px-4 text-center w-14">ردیف</th>
                    <th className="py-3.5 px-4">معیار ارزیابی</th>
                    <th className="py-3.5 px-4 text-center w-44">پاسخ (بله / خیر)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {filteredCriteria.length === 0 ? (
                    <tr>
                      <td colSpan={3} className="py-12 px-6 text-center text-slate-500 text-sm">
                        هیچ معیاری با این فیلتر یافت نشد.
                      </td>
                    </tr>
                  ) : (
                    filteredCriteria.map((criterion) => {
                      const val = answers[criterion.id];
                      return (
                        <tr
                          key={criterion.id}
                          className={`transition-colors duration-150 ${
                            val === 'yes'
                              ? 'bg-emerald-50/35'
                              : val === 'no'
                              ? 'bg-rose-50/35'
                              : 'hover:bg-slate-50/80'
                          }`}
                        >
                          <td className="py-4 px-4 text-center font-bold text-slate-400 tabular-nums align-middle">
                            {toFa(criterion.id)}
                          </td>
                          <td className="py-4 px-4 align-middle">
                            <div className="text-slate-800 font-medium leading-relaxed">
                              {criterion.text}
                            </div>
                            <div className="text-[11px] text-slate-400 mt-1">
                              {criterion.domain}
                            </div>
                          </td>
                          <td className="py-4 px-4 align-middle">
                            {/* Interactive Segmented Yes / No Control */}
                            <div
                              className="inline-flex items-center justify-center gap-1.5 w-full print:hidden"
                              role="radiogroup"
                              aria-label={`پاسخ معیار ${criterion.id}`}
                            >
                              <button
                                type="button"
                                role="radio"
                                aria-checked={val === 'yes'}
                                onClick={() => handleSelect(criterion.id, 'yes')}
                                className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-bold border transition-all flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                                  val === 'yes'
                                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                                    : 'bg-white text-slate-600 border-slate-200 hover:border-emerald-300 hover:text-emerald-700'
                                }`}
                              >
                                <Check className="w-3.5 h-3.5" />
                                <span>بله</span>
                              </button>

                              <button
                                type="button"
                                role="radio"
                                aria-checked={val === 'no'}
                                onClick={() => handleSelect(criterion.id, 'no')}
                                className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-bold border transition-all flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 ${
                                  val === 'no'
                                    ? 'bg-rose-600 text-white border-rose-600 shadow-sm'
                                    : 'bg-white text-slate-600 border-slate-200 hover:border-rose-300 hover:text-rose-700'
                                }`}
                              >
                                <X className="w-3.5 h-3.5" />
                                <span>خیر</span>
                              </button>
                            </div>

                            {/* Print-only Answer Display */}
                            <div className="hidden print:flex justify-center text-xs font-bold">
                              {val === 'yes' ? (
                                <span className="text-emerald-700">بله (۱)</span>
                              ) : val === 'no' ? (
                                <span className="text-rose-700">خیر (۰)</span>
                              ) : (
                                <span className="text-slate-400">بی‌پاسخ</span>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
                <tfoot>
                  <tr className="bg-slate-50 border-t-2 border-slate-200">
                    <td colSpan={2} className="py-4 px-4 font-bold text-slate-800 text-sm">
                      مجموع امتیاز (هر بله = ۱ امتیاز)
                    </td>
                    <td className="py-4 px-4 text-center">
                      <div className="inline-flex items-center justify-center gap-2">
                        <span className="text-lg font-black text-emerald-700 tabular-nums">
                          {toFa(stats.score)} از {toFa(total)}
                        </span>
                        {stats.evaluationStatus && (
                          <span
                            className={`inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-lg border ${stats.evaluationStatus.containerClass} ${stats.evaluationStatus.textClass}`}
                          >
                            {stats.evaluationStatus.icon === 'good' && <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />}
                            {stats.evaluationStatus.icon === 'mid' && <AlertTriangle className="w-3.5 h-3.5 shrink-0" />}
                            {stats.evaluationStatus.icon === 'low' && <X className="w-3.5 h-3.5 shrink-0" />}
                            <span>{stats.evaluationStatus.label}</span>
                          </span>
                        )}
                      </div>
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>

            {/* Print Footer Attribution */}
            <div className="hidden print:block px-6 py-4 border-t border-slate-200 text-center text-xs text-slate-500">
              ارزیابی‌شده توسط سامانه تخصصی ترجمان دانش — دانشگاه تربیت مدرس (KTETMU)
            </div>
          </div>
        </FadeIn>
      </div>
    </div>
  );
};

export default ImpactEvaluationChecklist;
