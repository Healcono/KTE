import React from 'react';
import { Printer, RotateCcw } from 'lucide-react';
import { KTE_CATEGORIES, STRATEGIES } from '../data/strategy';
import { recommend, Selections } from '../lib/strategy';

interface Props {
  selections: Selections;
  onChange: (next: Selections) => void;
}

const StrategyChecklist: React.FC<Props> = ({ selections, onChange }) => {
  const result = recommend(selections);

  const toggle = (catId: number, optId: string, single: boolean) => {
    const next = { ...selections };
    if (single) {
      KTE_CATEGORIES.find((c) => c.id === catId)?.options.forEach((o) => (next[o.id] = false));
      next[optId] = true;
    } else {
      next[optId] = !next[optId];
    }
    onChange(next);
  };

  return (
    <div className="space-y-4">
      {KTE_CATEGORIES.map((cat) => (
        <fieldset key={cat.id} className="card p-4">
          <legend className="float-right mb-2 w-full font-bold">{cat.title}</legend>
          <div className="clear-both">
            {cat.options.map((opt) => (
              <label key={opt.id} className="flex min-h-[44px] cursor-pointer items-center gap-3 py-1">
                <input
                  type={cat.type}
                  name={`cat-${cat.id}`}
                  checked={!!selections[opt.id]}
                  onChange={() => toggle(cat.id, opt.id, cat.type === 'radio')}
                  className="h-5 w-5 shrink-0 accent-emerald-800"
                />
                <span>{opt.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
      ))}

      <div aria-live="polite" className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
        {result ? (
          <>
            <p className="text-sm text-stone-600">رویکرد پیشنهادی</p>
            <p className="text-lg font-black text-brand">
              <bdi>{STRATEGIES[result].title}</bdi>
            </p>
            <p className="mt-2">{STRATEGIES[result].desc}</p>
          </>
        ) : (
          <p>برای دیدن رویکرد پیشنهادی، دست‌کم پنج گزینه را انتخاب کنید.</p>
        )}
      </div>

      <div className="no-print flex flex-wrap gap-3">
        <button type="button" disabled={!result} onClick={() => window.print()} className="btn-quiet">
          <Printer size={16} /> چاپ یا PDF
        </button>
        <button type="button" onClick={() => onChange({})} className="btn-quiet">
          <RotateCcw size={16} /> از نو
        </button>
      </div>
    </div>
  );
};

export default StrategyChecklist;
