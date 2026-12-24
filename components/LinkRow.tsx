import React from 'react';
import { ChevronLeft } from 'lucide-react';

interface LinkRowProps {
  href: string;
  title: string;
  desc: string;
  mark?: React.ReactNode;
}

const LinkRow: React.FC<LinkRowProps> = ({ href, title, desc, mark }) => (
  <a href={href} className="card flex items-center gap-4 p-4 transition-colors hover:border-brand">
    {mark && (
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 font-bold text-brand">
        {mark}
      </span>
    )}
    <span className="min-w-0 flex-1">
      <span className="block font-bold">{title}</span>
      <span className="block text-sm text-stone-600">{desc}</span>
    </span>
    <ChevronLeft size={18} className="shrink-0 text-stone-400" aria-hidden />
  </a>
);

export default LinkRow;
