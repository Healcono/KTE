import React from 'react';
import { Check, Printer, RotateCcw, X } from 'lucide-react';
import { DOMAINS, EVALUATION_CRITERIA } from '../data/criteria';
import { toFa, useStored } from '../lib/hooks';

export type Answers = Record<number, 'yes' | 'no' | null>;

export const useAnswers = () => useStored<Answers>('kte_impact_answers', {});

export const isComplete = (answers: Answers): boolean => EVALUATION_CRITERIA.every((c) => answers[c.id]);

const verdict = (score: number) => {
  if (score >= 12)
    return {
      label: 'قابل‌قبول',
      text: 'اثر از استانداردهای کلیدی ترجمان دانش برخوردار است و آماده انتشار و بهره‌برداری توسط مخاطبان هدف می‌باشد.',
      style: 'border-emerald-300 bg-emerald-50',
    };
  if (score >= 8)
    return {
      label: 'نیازمند بهبود',
      text: 'اثر دارای نقاط قوت مناسبی است، اما برای ارتقای اثربخشی لازم است معیارهای دارای پاسخ «خیر» بازنگری و تکمیل شوند.',
      style: 'border-amber-300 bg-amber-50',
    };
  return {
    label: 'ضعیف',
    text: 'اثر در وضعیت فعلی استانداردهای لازم ترجمان دانش را برآورده نمی‌کند و نیازمند بازطراحی پیام، قالب یا مشارکت ذی‌نفعان است.',
    style: 'border-rose-300 bg-rose-50',
  };
};

const ImpactChecklist: React.FC = () => {
  const [answers, setAnswers] = useAnswers();
  const total = EVALUATION_CRITERIA.length;
  const answered = EVALUATION_CRITERIA.filter((c) => answers[c.id]).length;
  const score = EVALUATION_CRITERIA.filter((c) => answers[c.id] === 'yes').length;
  const toRevise = EVALUATION_CRITERIA.filter((c) => answers[c.id] === 'no');
  const result = answered === total ? verdict(score) : null;

  const answer = (id: number, choice: 'yes' | 'no') =>
    setAnswers({ ...answers, [id]: answers[id] === choice ? null : choice });

  const choiceButton = (id: number, choice: 'yes' | 'no') => {
    const active = answers[id] === choice;
    const Icon = choice === 'yes' ? Check : X;
    const on = choice === 'yes' ? 'border-brand bg-brand text-white' : 'border-rose-700 bg-rose-700 text-white';
    return (
      <button
        type="button"
        aria-pressed={active}
        onClick={() => answer(id, choice)}
        className={`flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl border px-4 text-sm font-bold transition-colors sm:flex-none ${
          active ? on : 'border-stone-300 bg-white text-stone-700 hover:border-stone-500'
        }`}
      >
        <Icon size={16} aria-hidden />
        {choice === 'yes' ? 'بله' : 'خیر'}
      </button>
    );
  };

  return (
    <div>
      <div className="no-print sticky top-0 z-10 -mx-4 mb-4 border-b border-line bg-paper px-4 py-3">
        <div className="mb-2 flex justify-between text-sm">
          <span>{toFa(answered)} از {toFa(total)} پاسخ</span>
          <span className="font-bold text-brand">امتیاز {toFa(score)}</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-stone-200">
          <div className="h-full bg-brand transition-all" style={{ width: `${(answered / total) * 100}%` }} />
        </div>
      </div>

      <div className="space-y-8">
        {DOMAINS.map((domain) => {
          const items = EVALUATION_CRITERIA.filter((c) => c.domain === domain);
          return (
            <section key={domain}>
              <h2 className="mb-3 flex justify-between font-bold text-brand">
                {domain}
                <span className="text-sm font-normal text-stone-600">
                  {toFa(items.filter((c) => answers[c.id] === 'yes').length)} از {toFa(items.length)}
                </span>
              </h2>
              <ul className="card divide-y divide-line">
                {items.map((c) => (
                  <li key={c.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
                    <span>{toFa(c.id)}. {c.text}</span>
                    <span role="group" aria-label={`پاسخ معیار ${toFa(c.id)}`} className="flex shrink-0 gap-2">
                      {choiceButton(c.id, 'yes')}
                      {choiceButton(c.id, 'no')}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>

      <div aria-live="polite" className={`mt-8 rounded-2xl border p-5 ${result ? result.style : 'border-line bg-white'}`}>
        {result ? (
          <>
            <p className="text-lg font-black">
              {result.label}، {toFa(score)} از {toFa(total)}
            </p>
            <p className="mt-1">{result.text}</p>
            {toRevise.length > 0 && (
              <>
                <p className="mt-4 font-bold">برای بازنگری:</p>
                <ul className="mt-1 list-inside list-disc">
                  {toRevise.map((c) => <li key={c.id}>{c.text}</li>)}
                </ul>
              </>
            )}
          </>
        ) : (
          <p>با پاسخ به {toFa(total - answered)} معیار باقی‌مانده، نتیجه را این‌جا می‌بینید.</p>
        )}
      </div>

      <div className="no-print mt-4 flex flex-wrap gap-3">
        <button type="button" onClick={() => window.print()} className="btn-quiet">
          <Printer size={16} /> چاپ یا PDF
        </button>
        <button type="button" disabled={answered === 0} onClick={() => setAnswers({})} className="btn-quiet">
          <RotateCcw size={16} /> پاک‌کردن پاسخ‌ها
        </button>
      </div>
    </div>
  );
};

export default ImpactChecklist;
