import React from 'react';
import { ExternalLink } from 'lucide-react';
import { PageTitle } from '../components/Shell';
import { CERTIFICATE_FORM, CONTACT, HELD_WORKSHOPS, NEXT_WORKSHOPS, VIDEOS } from '../data/content';

const outside = { target: '_blank', rel: 'noopener noreferrer' };

const Workshops: React.FC = () => (
  <>
    <PageTitle title="کارگاه‌ها و فیلم‌ها" />

    <section className="mb-10">
      <h2 className="mb-3 text-lg font-bold">فیلم‌ها</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {VIDEOS.map((v) => (
          <figure key={v.url} className="card overflow-hidden">
            <iframe src={v.url} title={v.title} loading="lazy" allowFullScreen className="aspect-video w-full bg-stone-200" />
            <figcaption className="p-3 text-sm font-bold">{v.title}</figcaption>
          </figure>
        ))}
      </div>
      <a href={CONTACT.aparat} {...outside} className="btn-quiet mt-4">
        کانال آپارات ترجمان دانش <ExternalLink size={16} aria-hidden />
      </a>
    </section>

    <section className="mb-10">
      <h2 className="mb-3 text-lg font-bold">کارگاه‌های برگزارشده</h2>
      <div className="space-y-3">
        {HELD_WORKSHOPS.map((w) => (
          <article key={w.title} className="card p-4 md:p-6">
            <p className="text-sm text-stone-600">{w.when}</p>
            <h3 className="mt-1 font-bold">{w.title}</h3>
            <p className="mt-2 text-sm">{w.people}</p>
            <p className="mt-1 text-sm text-stone-600">{w.host}</p>
            <a href={w.poster} {...outside} className="mt-2 inline-flex min-h-[44px] items-center text-sm font-bold text-brand underline underline-offset-4">
              دیدن پوستر
            </a>
          </article>
        ))}
      </div>
      <p className="mt-4 text-sm text-stone-600">به زودی: {NEXT_WORKSHOPS.join('، ')}.</p>
    </section>

    <section>
      <h2 className="mb-3 text-lg font-bold">گواهی حضور</h2>
      <div className="card p-4 md:p-6">
        <p>نام دقیق و وابستگی دانشگاهی خود را در فرم بنویسید. گواهی پس از تطبیق با فهرست حاضران کارگاه صادر می‌شود.</p>
        <a href={CERTIFICATE_FORM} {...outside} className="btn mt-4">
          فرم درخواست گواهی <ExternalLink size={16} aria-hidden />
        </a>
      </div>
    </section>
  </>
);

export default Workshops;
