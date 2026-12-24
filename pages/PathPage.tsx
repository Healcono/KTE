import React from 'react';
import { Check } from 'lucide-react';
import ImpactChecklist, { isComplete, useAnswers } from '../components/ImpactChecklist';
import LinkRow from '../components/LinkRow';
import { PageTitle } from '../components/Shell';
import StrategyChecklist from '../components/StrategyChecklist';
import WorksheetForm from '../components/WorksheetForm';
import { AUDIENCES, FORMATS, GUIDES } from '../data/content';
import { toFa, useStored } from '../lib/hooks';
import { recommend, Selections } from '../lib/strategy';
import { useWorksheet } from '../lib/worksheet';

export const STEPS = [
  { title: 'مخاطب را بشناسم', desc: 'پیام برای چه کسی است؟' },
  { title: 'رویکرد را انتخاب کنم', desc: 'هفت پرسش کوتاه و یک پیشنهاد' },
  { title: 'پیام را بنویسم', desc: 'کاربرگ تدوین پیام و خبر پژوهشی' },
  { title: 'قالب را انتخاب کنم', desc: 'خلاصهٔ سیاستی، اینفوگرافیک، ویدئو و ...' },
  { title: 'پیش از انتشار بسنجم', desc: 'چک‌لیست ۱۵ معیاری' },
];

const guide = (slug: string) => GUIDES.find((g) => g.slug === slug)!;

const GuideLink: React.FC<{ slug: string }> = ({ slug }) => (
  <LinkRow href={`#/guide/${slug}`} title={guide(slug).title} desc={guide(slug).desc} />
);

interface RadioListProps {
  name: string;
  legend: string;
  options: { value: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
}

const RadioList: React.FC<RadioListProps> = ({ name, legend, options, value, onChange }) => (
  <fieldset className="card">
    <legend className="sr-only">{legend}</legend>
    <div className="divide-y divide-line">
    {options.map((o) => (
      <label key={o.value} className="flex min-h-[56px] cursor-pointer items-center gap-3 px-4 py-2">
        <input
          type="radio"
          name={name}
          checked={value === o.value}
          onChange={() => onChange(o.value)}
          className="h-5 w-5 shrink-0 accent-emerald-800"
        />
        {o.label}
      </label>
    ))}
    </div>
  </fieldset>
);

const PathPage: React.FC<{ step?: number }> = ({ step }) => {
  const [sheet, setSheet] = useWorksheet();
  const [selections, setSelections] = useStored<Selections>('kte_strategy_selections', {});
  const [answers] = useAnswers();

  const done = [
    !!sheet.targetAudience,
    !!recommend(selections),
    !!sheet.mainMessage.trim(),
    !!sheet.mediaFormat,
    isComplete(answers),
  ];

  if (!step) {
    const firstOpen = done.indexOf(false);
    return (
      <>
        <PageTitle title="از پژوهش تا پیام">
          پنج قدم، به ترتیب. هر جا رها کنید، کارتان در همین مرورگر می‌ماند.
        </PageTitle>
        <div className="space-y-3">
          {STEPS.map((s, i) => (
            <LinkRow
              key={s.title}
              href={`#/path/${i + 1}`}
              mark={done[i] ? <Check size={20} aria-label="انجام شد" /> : toFa(i + 1)}
              title={s.title}
              desc={s.desc}
            />
          ))}
        </div>
        <a href={`#/path/${firstOpen < 0 ? 1 : firstOpen + 1}`} className="btn mt-6 self-start">
          {firstOpen === 0 ? 'شروع از قدم ۱' : firstOpen < 0 ? 'مرور دوباره' : `ادامه از قدم ${toFa(firstOpen + 1)}`}
        </a>
      </>
    );
  }

  return (
    <>
      <p className="mb-1 text-sm text-stone-600">قدم {toFa(step)} از ۵</p>
      <PageTitle title={STEPS[step - 1].title}>{STEPS[step - 1].desc}</PageTitle>

      {step === 1 && (
        <div className="space-y-6">
          <RadioList
            name="audience"
            legend="مخاطب اصلی"
            options={AUDIENCES}
            value={sheet.targetAudience}
            onChange={(targetAudience) => setSheet({ ...sheet, targetAudience })}
          />
          <div>
            <p className="mb-2 text-sm text-stone-600">اگر چند گروه درگیرند:</p>
            <GuideLink slug="stakeholders" />
          </div>
        </div>
      )}

      {step === 2 && <StrategyChecklist selections={selections} onChange={setSelections} />}

      {step === 3 && (
        <>
          <WorksheetForm data={sheet} onChange={setSheet} />
          <div className="no-print mt-6">
            <p className="mb-2 text-sm text-stone-600">برای کوتاه کردن پیام:</p>
            <GuideLink slug="model-1-3-25" />
          </div>
        </>
      )}

      {step === 4 && (
        <div className="space-y-6">
          <RadioList
            name="format"
            legend="قالب خروجی"
            options={FORMATS}
            value={sheet.mediaFormat}
            onChange={(mediaFormat) => setSheet({ ...sheet, mediaFormat })}
          />
          <div className="space-y-3">
            <p className="text-sm text-stone-600">راهنمای ساخت:</p>
            <GuideLink slug="policy-brief" />
            <GuideLink slug="toolkit" />
          </div>
        </div>
      )}

      {step === 5 && <ImpactChecklist />}

      <div className="no-print mt-8 flex justify-between gap-3 border-t border-line pt-5">
        {step > 1 ? <a href={`#/path/${step - 1}`} className="btn-quiet">قدم قبل</a> : <span />}
        {step < 5 ? (
          <a href={`#/path/${step + 1}`} className="btn">قدم بعد</a>
        ) : (
          <a href="#/path" className="btn">پایان مسیر</a>
        )}
      </div>
    </>
  );
};

export default PathPage;
