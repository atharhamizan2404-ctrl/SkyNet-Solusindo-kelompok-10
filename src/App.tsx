import React, { useState, useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { IntroScreen } from './components/IntroScreen';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { AdvantagesSection } from './components/AdvantagesSection';
import { WorkProcessSection } from './components/WorkProcessSection';
import { PortfolioSection } from './components/PortfolioSection';
import { PriceEstimatorSection } from './components/PriceEstimatorSection';
import { FAQSection } from './components/FAQSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { initSmoothScroll, destroySmoothScroll } from './utils/smoothScroll';

export const App: React.FC = () => {
  const [isIntroComplete, setIsIntroComplete] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return sessionStorage.getItem('skynet_intro_seen') === 'true';
  });

  useEffect(() => {
    // Initialize lightweight, responsive smooth scrolling
    initSmoothScroll();

    return () => {
      destroySmoothScroll();
    };
  }, []);

  return (
    <ThemeProvider>
      {/* Intro Screen (shows once per session, 800-1100ms) */}
      <IntroScreen onComplete={() => setIsIntroComplete(true)} />

      <div className="min-h-screen flex flex-col bg-[#F4F0E8] dark:bg-[#101010] text-[#171717] dark:text-[#F4F0E8] transition-colors duration-200 overflow-x-hidden">
        <Navbar />
        <main className="flex-1">
          {/* 1. Hero with entrance coordinated after intro */}
          <HeroSection isIntroComplete={isIntroComplete} />

          {/* 2. About Us */}
          <AboutSection />

          {/* 3. Services */}
          <ServicesSection />

          {/* 4. Why Choose Us */}
          <AdvantagesSection />

          {/* 5. Work Process */}
          <WorkProcessSection />

          {/* 6. Portfolio */}
          <PortfolioSection />

          {/* 7. Price Estimator */}
          <PriceEstimatorSection />

          {/* 8. FAQ */}
          <FAQSection />

          {/* 9. Contact & Consultation */}
          <ContactSection />
        </main>
        
        {/* 10. Footer */}
        <Footer />
      </div>
    </ThemeProvider>
  );
};

export default App;
