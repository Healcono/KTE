import React, { useState } from 'react';
import { ChevronRight, Lightbulb } from 'lucide-react';

const Logo: React.FC = () => {
  const [failed, setFailed] = useState(false);
  return (
    <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-1 text-brand">
      {failed ? (
        <Lightbulb size={22} aria-hidden />
      ) : (
        <img
          src="https://hotimg.com/f/YheRD4Su.jpg"
          alt=""
          onError={() => setFailed(true)}
          className="h-full w-full object-contain"
        />
      )}
    </span>
  );
};

interface ShellProps {
  back?: { href: string; label: string };
  children: React.ReactNode;
}

const Shell: React.FC<ShellProps> = ({ back, children }) => (
  <div className="flex min-h-[100dvh] flex-col">
    <header className="no-print bg-brand text-white">
      <div className="mx-auto flex h-16 max-w-4xl items-center justify-between gap-3 px-4">
        <a href="#/" className="flex min-w-0 items-center gap-3">
          <Logo />
          <span className="min-w-0">
            <span className="block font-bold leading-6">ترجمان دانش</span>
            <span className="block truncate text-xs text-emerald-100">دانشکده علوم پزشکی تربیت مدرس</span>
          </span>
        </a>
        {back && (
          <a href={back.href} className="flex min-h-[44px] shrink-0 items-center gap-1 text-sm">
            <ChevronRight size={18} aria-hidden />
            {back.label}
          </a>
        )}
      </div>
    </header>
    <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col px-4 py-6 md:py-10">{children}</main>
    <footer className="no-print px-4 pb-6 text-center text-sm text-stone-600">
      <a href="#/about" className="inline-flex min-h-[44px] items-center px-3 underline underline-offset-4">
        دربارهٔ ما و تماس
      </a>
    </footer>
  </div>
);

export const PageTitle: React.FC<{ title: string; children?: React.ReactNode }> = ({ title, children }) => (
  <div className="mb-6">
    <h1 className="text-2xl font-black text-brand md:text-3xl">{title}</h1>
    {children && <p className="mt-2 text-stone-600">{children}</p>}
  </div>
);

export default Shell;
