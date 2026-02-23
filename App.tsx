
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import EducationSection from './components/EducationSection';
import FrameworkSection from './components/FrameworkSection';
import ProjectsSection from './components/ProjectsSection';
import DigitalLibrary from './components/DigitalLibrary';
import WorkshopsSection from './components/WorkshopsSection';
import FormsSection from './components/FormsSection';
import GlossarySection from './components/GlossarySection';
import AboutSection from './components/AboutSection';
import Footer from './components/Footer';
import BackToTop from './components/ui/BackToTop';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <EducationSection />
        <FrameworkSection />
        <ProjectsSection />
        <DigitalLibrary />
        <WorkshopsSection />
        <FormsSection />
        <GlossarySection />
        <AboutSection />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
};

export default App;
