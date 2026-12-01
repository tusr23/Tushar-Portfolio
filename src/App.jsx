import React, { useState, useCallback } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Work from './components/Work';
import Projects from './components/Projects';
import Articles from './components/Articles';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Preloader from './components/Preloader';
import BackgroundCanvas from './components/BackgroundCanvas';
import { LanguageProvider } from './context/LanguageContext';

function MainContent() {
  const [loading, setLoading] = useState(true);
  const [isRevealed, setIsRevealed] = useState(false);

  const handleExitStart = useCallback(() => setIsRevealed(true), []);
  const handleFinish = useCallback(() => setLoading(false), []);

  return (
    <div className="min-h-screen bg-[#0c0d10] text-[#9da3af] relative selection:bg-white/20 selection:text-white overflow-x-clip">
      <BackgroundCanvas />

      {loading && (
        <Preloader
          onExitStart={handleExitStart}
          onFinish={handleFinish}
        />
      )}

      <div
        className={`relative z-10 max-w-[1400px] mx-auto px-6 sm:px-10 md:px-14 lg:px-16 py-4 sm:py-6 ${
          loading
            ? `transition-all duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] delay-150 ${
                isRevealed
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-2'
              }`
            : ''
        }`}
      >
        <Navbar />
        <main>
          <Hero />
          <About />
          <Work />
          <Projects />
          <Articles />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <MainContent />
    </LanguageProvider>
  );
}
