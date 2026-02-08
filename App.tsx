import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import EducationSection from './components/EducationSection';
import FrameworkSection from './components/FrameworkSection';
import WorkshopsSection from './components/WorkshopsSection';
import FormsSection from './components/FormsSection';
import AboutSection from './components/AboutSection';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <EducationSection />
        <FrameworkSection />
        <WorkshopsSection />
        <FormsSection />
        <AboutSection />
      </main>
      <Footer />
    </div>
  );
};

export default App;