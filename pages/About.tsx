import React from 'react';
import { PageTitle } from '../components/Shell';
import { CONTACT, MEMBERS, MISSIONS } from '../data/content';

const outside = { target: '_blank', rel: 'noopener noreferrer' };
const link = 'inline-flex min-h-[44px] items-center font-bold text-brand underline underline-offset-4';

const About: React.FC = () => (
  <>
    <PageTitle title="دربارهٔ کمیتهٔ ترجمان دانش">
      در نظام‌های سلامت مدرن، تولید دانش تنها نیمی از مسیر است؛ نیمه دوم و حیاتی‌تر، رساندن این دانش به دست کسانی است که می‌توانند از آن برای بهبود کیفیت زندگی انسان‌ها استفاده کنند. ما بر این باوریم که نتایج پژوهش‌های ارزشمند نباید در قفسه کتابخانه‌ها محدود بماند.
    </PageTitle>

    <section className="mb-10">
      <h2 className="mb-3 text-lg font-bold">تماس</h2>
      <dl className="card divide-y divide-line px-4">
        {[
          ['ایمیل', <a key="e" href={`mailto:${CONTACT.email}`} className={link}>{CONTACT.email}</a>],
          ['تلفن', <a key="p" href={`tel:${CONTACT.phone}`} dir="ltr" className={link}>{CONTACT.phone}</a>],
          ['بله', <a key="b" href={CONTACT.bale} {...outside} dir="ltr" className={link}>@ktetmu</a>],
          ['آپارات', <a key="a" href={CONTACT.aparat} {...outside} dir="ltr" className={link}>KTETMU</a>],
          ['لینکدین', <a key="l" href={CONTACT.linkedin} {...outside} className={link}>صفحهٔ ترجمان دانش</a>],
          ['نشانی', 'تهران، دانشگاه تربیت مدرس، دانشکده علوم پزشکی'],
        ].map(([name, value]) => (
          <div key={name as string} className="flex min-h-[52px] items-center gap-4 py-1">
            <dt className="w-16 shrink-0 text-sm text-stone-600">{name}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-sm text-stone-600">
        منبع تازه‌ای پیشنهاد می‌کنید؟ به <a href={`mailto:${CONTACT.suggestEmail}`} className="underline">{CONTACT.suggestEmail}</a> یا
        تلگرام <a href={`https://t.me/${CONTACT.telegram}`} {...outside} dir="ltr" className="underline">@{CONTACT.telegram}</a> بنویسید.
      </p>
    </section>

    <section className="mb-10">
      <h2 className="mb-3 text-lg font-bold">اعضای کمیته</h2>
      <ul className="card divide-y divide-line">
        {MEMBERS.map((m) => (
          <li key={m.name} className="p-4">
            <span className="font-bold">{m.name}</span>
            <span className="text-sm text-stone-600">، {m.role}</span>
            <p className="text-sm text-stone-600">{m.desc}</p>
          </li>
        ))}
      </ul>
    </section>

    <section>
      <h2 className="mb-3 text-lg font-bold">مأموریت و چشم‌انداز</h2>
      <ul className="space-y-2">
        {MISSIONS.map((m) => <li key={m.title}><strong>{m.title}:</strong> {m.desc}</li>)}
      </ul>
      <p className="mt-4 rounded-2xl bg-emerald-50 p-4">
        تبدیل شدن به مرجع علمی و اجرایی ترجمان دانش در سطح کشور، به گونه‌ای که هیچ تصمیم کلانی در حوزه سلامت بدون استناد به شواهد علمی متقن و ترجمه شده اتخاذ نگردد.
      </p>
    </section>
  </>
);

export default About;
