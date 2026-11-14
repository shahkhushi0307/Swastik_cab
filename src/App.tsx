import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { FleetShowroom } from './components/FleetShowroom';
import { OutstationBento } from './components/OutstationBento';
import { SafetyTrust } from './components/SafetyTrust';
import { TariffTable } from './components/TariffTable';
import { GoogleReviewsSection } from './components/GoogleReviewsSection';
import { LocationMapSection } from './components/LocationMapSection';
import { TestimonialsFAQ } from './components/TestimonialsFAQ';
import { DirectInquirySection } from './components/DirectInquirySection';
import { Footer } from './components/Footer';
import { PrivacyPolicy } from './components/PrivacyPolicy';
import { TermsAndConditions } from './components/TermsAndConditions';
import { NotFoundPage } from './components/NotFoundPage';
import { CookieConsent } from './components/CookieConsent';
import { StickyMobileCTA } from './components/StickyMobileCTA';

export function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'privacy' | 'terms' | '404'>('home');

  const handleNavClick = (target: string) => {
    if (target === 'privacy') {
      setCurrentPage('privacy');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (target === 'terms') {
      setCurrentPage('terms');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (target === '404-test') {
      setCurrentPage('404');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (currentPage !== 'home') {
      setCurrentPage('home');
      setTimeout(() => {
        const el = document.getElementById(target);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 50);
    } else {
      if (target === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const el = document.getElementById(target);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 font-sans selection:bg-amber-400 selection:text-neutral-950 pb-16 sm:pb-0 overflow-x-hidden">
      
      {/* 1. Header with Clickable Logo, Phone, WhatsApp */}
      <Header onNavClick={handleNavClick} currentPage={currentPage} />

      {/* 2. Page Router */}
      {currentPage === 'privacy' && (
        <PrivacyPolicy onBack={() => handleNavClick('home')} />
      )}

      {currentPage === 'terms' && (
        <TermsAndConditions onBack={() => handleNavClick('home')} />
      )}

      {currentPage === '404' && (
        <NotFoundPage onGoHome={() => handleNavClick('home')} />
      )}

      {currentPage === 'home' && (
        <main>
          <Hero 
            onExploreFleet={() => handleNavClick('fleet')} 
            onInquireClick={() => handleNavClick('inquiry')} 
          />
          <FleetShowroom />
          <OutstationBento />
          <SafetyTrust />
          <TariffTable />
          <GoogleReviewsSection />
          <LocationMapSection />
          <TestimonialsFAQ />
          <DirectInquirySection />
        </main>
      )}

      {/* 3. Enterprise Footer with verified links and current year */}
      <Footer onNavClick={handleNavClick} />

      {/* 4. Cookie Consent Banner */}
      <CookieConsent onLearnMore={() => handleNavClick('privacy')} />

      {/* 5. Mobile Sticky CTA */}
      <StickyMobileCTA onInquireClick={() => handleNavClick('inquiry')} />
    </div>
  );
}

export default App;
