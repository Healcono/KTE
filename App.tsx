import React from 'react';
import ImpactChecklist from './components/ImpactChecklist';
import Shell, { PageTitle } from './components/Shell';
import { CHAPTERS, GUIDES } from './data/content';
import { usePath } from './lib/hooks';
import About from './pages/About';
import { ChapterPage, GlossaryPage, GuidePage, LearnPage } from './pages/Learn';
import Lobby from './pages/Lobby';
import PathPage from './pages/PathPage';
import Workshops from './pages/Workshops';

const HOME = { href: '#/', label: 'خانه' };
const LEARN = { href: '#/learn', label: 'فصل‌ها' };
const PATH = { href: '#/path', label: 'قدم‌ها' };

// هر راهنما از یک قدم مسیر باز می‌شود و به همان قدم برمی‌گردد.
const GUIDE_STEP: Record<string, number> = { stakeholders: 1, 'model-1-3-25': 3, 'policy-brief': 4, toolkit: 4 };

const App: React.FC = () => {
  const [section, item] = usePath().split('/').slice(1);

  if (section === 'learn') {
    const chapter = CHAPTERS.find((c) => c.slug === item);
    return chapter ? (
      <Shell back={LEARN}><ChapterPage key={chapter.slug} chapter={chapter} /></Shell>
    ) : (
      <Shell back={HOME}><LearnPage /></Shell>
    );
  }
  if (section === 'glossary') return <Shell back={LEARN}><GlossaryPage /></Shell>;
  if (section === 'guide') {
    const guide = GUIDES.find((g) => g.slug === item);
    if (guide)
      return (
        <Shell back={{ href: `#/path/${GUIDE_STEP[guide.slug]}`, label: 'بازگشت به قدم' }}>
          <GuidePage guide={guide} />
        </Shell>
      );
  }
  if (section === 'path') {
    const step = ['1', '2', '3', '4', '5'].includes(item) ? Number(item) : undefined;
    return <Shell back={step ? PATH : HOME}><PathPage step={step} /></Shell>;
  }
  if (section === 'assess')
    return (
      <Shell back={HOME}>
        <PageTitle title="کارم را بسنجم">برای هر معیار «بله» یا «خیر» را بزنید. هر «بله» یک امتیاز دارد.</PageTitle>
        <ImpactChecklist />
      </Shell>
    );
  if (section === 'workshops') return <Shell back={HOME}><Workshops /></Shell>;
  if (section === 'about') return <Shell back={HOME}><About /></Shell>;
  return <Shell><Lobby /></Shell>;
};

export default App;
