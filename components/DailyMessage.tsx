import React, { useRef, useState } from 'react';
import { Check, Copy, X } from 'lucide-react';
import { DAILY_MESSAGES } from '../data/daily';

const todayIndex = (): number => {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  return Math.floor((now.getTime() - start.getTime()) / 86400000) % DAILY_MESSAGES.length;
};

const DailyMessage: React.FC = () => {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(todayIndex);
  const [copied, setCopied] = useState(false);
  const message = DAILY_MESSAGES[index];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`${message.title}\n\nمنبع:\n${message.citation}\n\nترجمان دانش (KTETMU)`);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setIndex(todayIndex());
          setCopied(false);
          dialog.current?.showModal();
        }}
        className="mx-auto block min-h-[44px] max-w-full truncate px-2 text-sm text-stone-600 hover:text-brand"
      >
        <span className="font-bold text-brand">پیام روز: </span>
        {DAILY_MESSAGES[todayIndex()].title}
      </button>
      <dialog
        ref={dialog}
        aria-labelledby="daily-title"
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        className="w-[calc(100%-2rem)] max-w-lg rounded-2xl p-0 text-stone-800 backdrop:bg-black/50"
      >
        <div className="p-6">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm text-stone-600">{message.category}</span>
            <button type="button" aria-label="بستن" onClick={() => dialog.current?.close()} className="-ml-2 p-3">
              <X size={20} />
            </button>
          </div>
          <h2 id="daily-title" className="text-lg font-bold">{message.title}</h2>
          <p dir="ltr" className="mt-4 text-left text-sm text-stone-600">{message.citation}</p>
          <div className="mt-6 flex gap-3">
            <button type="button" onClick={copy} className="btn flex-1">
              {copied ? <Check size={16} /> : <Copy size={16} />}
              {copied ? 'کپی شد' : 'کپی پیام'}
            </button>
            <button
              type="button"
              onClick={() => {
                setIndex((index + 1) % DAILY_MESSAGES.length);
                setCopied(false);
              }}
              className="btn-quiet flex-1"
            >
              پیام بعدی
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
};

export default DailyMessage;
