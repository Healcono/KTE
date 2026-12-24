import React, { useState } from 'react';
import { BookA } from 'lucide-react';
import LinkRow from '../components/LinkRow';
import { PageTitle } from '../components/Shell';
import { ARTICLES } from '../data/articles';
import { Article, CHAPTERS, GUIDES } from '../data/content';
import { TERMS } from '../data/glossary';
import { toFa } from '../lib/hooks';

export const LearnPage: React.FC = () => (
  <>
    <PageTitle title="یاد بگیرم">چهار فصل کوتاه، به ترتیب. اگر تازه شروع می‌کنید، از فصل ۱ بخوانید.</PageTitle>
    <div className="space-y-3">
      {CHAPTERS.map((c, i) => (
        <LinkRow key={c.slug} href={`#/learn/${c.slug}`} mark={toFa(i + 1)} title={c.title} desc={`${c.desc} · ${c.minutes} دقیقه`} />
      ))}
    </div>
    <div className="mt-8">
      <LinkRow href="#/glossary" mark={<BookA size={20} />} title="واژه‌نامه" desc={`${toFa(TERMS.length)} اصطلاح ترجمان دانش، با جستجو`} />
    </div>
  </>
);

export const ChapterPage: React.FC<{ chapter: Article }> = ({ chapter }) => {
  const i = CHAPTERS.indexOf(chapter);
  const next = CHAPTERS[i + 1];
  return (
    <>
      <PageTitle title={`فصل ${toFa(i + 1)}: ${chapter.title}`} />
      <article className="reader card p-4 md:p-8">{ARTICLES[chapter.slug]}</article>
      <a href={next ? `#/learn/${next.slug}` : '#/path'} className="btn mt-6 self-start">
        {next ? `فصل بعد: ${next.title}` : 'حالا پژوهشم را به پیام تبدیل کنم'}
      </a>
    </>
  );
};

export const GuidePage: React.FC<{ guide: (typeof GUIDES)[number] }> = ({ guide }) => (
  <>
    <PageTitle title={guide.title} />
    <article className="reader card p-4 md:p-8">{ARTICLES[guide.slug]}</article>
  </>
);

// «ی» و «ک» عربی و نیم‌فاصله نباید جستجو را بی‌نتیجه کند.
const normalize = (s: string): string =>
  s.toLowerCase().replace(/ي/g, 'ی').replace(/ك/g, 'ک').replace(/[\u200c\s]+/g, '');

export const GlossaryPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const q = normalize(query);
  const found = TERMS.filter((t) => normalize(t.fa + t.en + t.def).includes(q));
  return (
    <>
      <PageTitle title="واژه‌نامه" />
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="جستجو در واژه‌نامه"
        placeholder="جستجوی فارسی یا انگلیسی"
        className="field mb-4"
      />
      {found.length === 0 && <p className="text-stone-600">اصطلاحی با این عبارت پیدا نشد.</p>}
      <div className="space-y-3">
        {found.map((t) => (
          <details key={t.en} className="card p-4">
            <summary className="cursor-pointer">
              <span className="font-bold">{t.fa}</span>
              <span dir="ltr" className="block text-right text-sm text-stone-600">{t.en}</span>
            </summary>
            <p className="mt-3">{t.def}</p>
            {t.simple && <p className="mt-2 text-stone-600"><strong>به زبان ساده:</strong> {t.simple}</p>}
          </details>
        ))}
      </div>
    </>
  );
};
