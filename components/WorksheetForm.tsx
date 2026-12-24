import React from 'react';
import { Download, Printer, RotateCcw } from 'lucide-react';
import { AUDIENCES, FORMATS, STUDY_TYPES } from '../data/content';
import { EMPTY_WORKSHEET, Worksheet } from '../lib/worksheet';

interface Props {
  data: Worksheet;
  onChange: (next: Worksheet) => void;
}

type TextKey = { [K in keyof Worksheet]: Worksheet[K] extends string ? K : never }[keyof Worksheet];
type CheckKey = Exclude<keyof Worksheet, TextKey>;

interface Field {
  key: TextKey;
  label: string;
  help?: string;
  long?: boolean;
  options?: { value: string; label: string }[];
}

const MESSAGE: Field[] = [
  { key: 'problemStatement', label: 'مسئله یا نیاز اصلی سلامت', help: 'این پژوهش به چه مشکل، دغدغه یا سؤالی در جامعه یا نظام سلامت پاسخ می‌دهد؟', long: true },
  { key: 'keyFindings', label: 'یافته‌های کلیدی به زبان ساده', help: 'مهم‌ترین نتایجی که حاصل شده‌اند و چه تغییری در شواهد ایجاد کرده‌اند؟ (بدون اصطلاحات پیچیده آماری)', long: true },
  { key: 'mainMessage', label: 'پیام اصلی برای اقدام', help: 'مخاطب بعد از خواندن این خبر یا پیام دقیقاً چه کاری باید انجام دهد یا از چه چیزی پرهیز کند؟', long: true },
  { key: 'recommendations', label: 'توصیه‌های کاربردی برای تصمیم‌گیران یا مجریان', help: 'چه اقدامات سیاستی، دستورالعمل‌ها یا تغییراتی پیشنهاد می‌شود؟', long: true },
];

const STUDY: Field[] = [
  { key: 'projectTitle', label: 'عنوان کامل پژوهش یا مقاله', help: 'عنوان دقیق علمی مصوب یا منتشر شده' },
  { key: 'leadResearcher', label: 'مجری اصلی یا نویسنده مسئول' },
  { key: 'affiliation', label: 'مرکز تحقیقاتی یا دانشگاه' },
  { key: 'studyType', label: 'نوع مطالعه و سطح شواهد', options: STUDY_TYPES },
  { key: 'targetAudience', label: 'مخاطب اصلی', options: AUDIENCES },
  { key: 'contactInfo', label: 'ایمیل یا شماره تماس برای پیگیری' },
];

const CHECKS: { key: CheckKey; title: string; text: string }[] = [
  { key: 'chk1', title: 'سادگی و روانی زبان', text: 'متن عاری از اصطلاحات تخصصی دشوار بوده و برای مخاطب هدف کاملاً قابل فهم است.' },
  { key: 'chk2', title: 'شواهدمحور و مستند', text: 'ادعاها دقیقاً منطبق بر نتایج پژوهش بوده و از اغراق یا بزرگ‌نمایی پرهیز شده است.' },
  { key: 'chk3', title: 'اقدام‌محور بودن', text: 'پیام شامل یک راهکار مشخص و عملی است.' },
  { key: 'chk4', title: 'تناسب با بافت بومی', text: 'توصیه‌ها با قوانین، فرهنگ و زیرساخت‌های فعلی کشور همخوانی دارند.' },
  { key: 'chk5', title: 'ذکر شفاف منبع', text: 'اطلاعات تماس، نویسندگان و پیوند به مطالعه اصلی قید شده است.' },
];

const PRINTED: Field[] = [...STUDY, ...MESSAGE, { key: 'mediaFormat', label: 'قالب خروجی', options: FORMATS }];

const WorksheetForm: React.FC<Props> = ({ data, onChange }) => {
  const exportJson = () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'kt-worksheet.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const clear = () => {
    if (window.confirm('همهٔ نوشته‌های کاربرگ پاک شود؟')) onChange(EMPTY_WORKSHEET);
  };

  const renderField = (f: Field) => {
    const common = {
      id: f.key,
      value: data[f.key],
      'aria-describedby': f.help ? `${f.key}-help` : undefined,
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
        onChange({ ...data, [f.key]: e.target.value }),
      className: 'field',
    };
    return (
      <div key={f.key}>
        <label htmlFor={f.key} className="block font-bold">{f.label}</label>
        {f.help && <p id={`${f.key}-help`} className="mb-2 text-sm text-stone-600">{f.help}</p>}
        {f.options ? (
          <select {...common}>
            <option value="">انتخاب کنید</option>
            {f.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        ) : f.long ? (
          <textarea rows={3} {...common} />
        ) : (
          <input type="text" {...common} />
        )}
      </div>
    );
  };

  return (
    <>
      <div className="no-print space-y-6">
        <section className="card space-y-5 p-4 md:p-6">{MESSAGE.map(renderField)}</section>

        <details className="card p-4 md:p-6">
          <summary className="min-h-[28px] cursor-pointer font-bold">مشخصات پژوهش و تیم</summary>
          <div className="mt-4 space-y-5">{STUDY.map(renderField)}</div>
        </details>

        <details className="card p-4 md:p-6">
          <summary className="min-h-[28px] cursor-pointer font-bold">کنترل کیفیت پیام پیش از انتشار</summary>
          <div className="mt-3">
            {CHECKS.map((c) => (
              <label key={c.key} className="flex min-h-[44px] cursor-pointer items-start gap-3 py-2">
                <input
                  type="checkbox"
                  checked={data[c.key]}
                  onChange={(e) => onChange({ ...data, [c.key]: e.target.checked })}
                  className="mt-1 h-5 w-5 shrink-0 accent-emerald-800"
                />
                <span><strong>{c.title}:</strong> {c.text}</span>
              </label>
            ))}
          </div>
        </details>

        <p className="text-sm text-stone-600">نوشته‌ها خودکار در همین مرورگر ذخیره می‌شوند.</p>
        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={() => window.print()} className="btn-quiet"><Printer size={16} /> چاپ یا PDF</button>
          <button type="button" onClick={exportJson} className="btn-quiet"><Download size={16} /> خروجی داده (JSON)</button>
          <button type="button" onClick={clear} className="btn-quiet"><RotateCcw size={16} /> پاک‌کردن</button>
        </div>
      </div>

      <div className="hidden space-y-3 print:block">
        {PRINTED.map((f) => (
          <div key={f.key}>
            <strong>{f.label}</strong>
            <p className="whitespace-pre-wrap">
              {(f.options ? f.options.find((o) => o.value === data[f.key])?.label : data[f.key]) || '-'}
            </p>
          </div>
        ))}
        <ul>
          {CHECKS.map((c) => <li key={c.key}>{data[c.key] ? '☑' : '☐'} {c.title}</li>)}
        </ul>
      </div>
    </>
  );
};

export default WorksheetForm;
