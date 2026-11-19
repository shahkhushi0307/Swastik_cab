import { useState, useEffect } from 'react';
import { AuthProvider } from './lib/AuthContext';
import { AppConfigProvider, useAppConfig } from './lib/AppConfigContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { SeoGeoSections } from './components/SeoGeoSections';
import { FleetShowroom } from './components/FleetShowroom';
import { OutstationBento } from './components/OutstationBento';
import { SafetyTrust } from './components/SafetyTrust';
import { TariffTable } from './components/TariffTable';
import { GoogleReviewsSection } from './components/GoogleReviewsSection';
import { LocalityCoverageSection } from './components/LocalityCoverageSection';
import { LocationMapSection } from './components/LocationMapSection';
import { FaqSection } from './components/FaqSection';
import { DirectInquirySection } from './components/DirectInquirySection';
import { Footer } from './components/Footer';
import { PrivacyPolicy } from './components/PrivacyPolicy';
import { TermsAndConditions } from './components/TermsAndConditions';
import { NotFoundPage } from './components/NotFoundPage';
import { RouteDetailView } from './components/RouteDetailView';
import { CompareDetailView } from './components/CompareDetailView';
import { AreaDetailView } from './components/AreaDetailView';
import AboutPage from './app/about/page';
import ContactPage from './app/contact/page';
import { 
  PROGRAMMATIC_ROUTES, 
  PROGRAMMATIC_COMPARE_PAGES, 
  PROGRAMMATIC_AREAS,
  ProgrammaticRoutePage, 
  ProgrammaticComparePage,
  ProgrammaticAreaPage 
} from './data/programmaticSeoPages';
import { ProfileSettingsPage } from './components/ProfileSettingsPage';
import { AdminPanel } from './components/AdminPanel';
import { AuthModal } from './components/AuthModal';
import { CookieConsent } from './components/CookieConsent';
import { StickyMobileCTA } from './components/StickyMobileCTA';
import { JsonLdSchema } from './components/JsonLdSchema';

export function AppContent() {
  const [currentPage, setCurrentPage] = useState<'home' | 'privacy' | 'terms' | 'profile' | 'admin' | '404' | 'route-detail' | 'compare-detail' | 'area-detail' | 'about' | 'contact'>('home');
  const [activeRoute, setActiveRoute] = useState<ProgrammaticRoutePage | null>(null);
  const [activeComparePage, setActiveComparePage] = useState<ProgrammaticComparePage | null>(null);
  const [activeArea, setActiveArea] = useState<ProgrammaticAreaPage | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'signup' | 'forgot'>('login');
  const { trackEvent } = useAppConfig();

  // Check URL path or hash on initial load
  useEffect(() => {
    const checkPath = () => {
      const path = window.location.pathname.toLowerCase().replace(/\/$/, '') || '/';
      const hash = window.location.hash.toLowerCase();

      // Programmatic route matches
      if (path.startsWith('/routes/')) {
        const slug = path.replace('/routes/', '');
        const matched = PROGRAMMATIC_ROUTES.find((r) => r.slug === slug);
        if (matched) {
          setActiveRoute(matched);
          setCurrentPage('route-detail');
          return;
        }
      }

      if (path.startsWith('/compare/')) {
        const slug = path.replace('/compare/', '');
        const matched = PROGRAMMATIC_COMPARE_PAGES.find((c) => c.slug === slug);
        if (matched) {
          setActiveComparePage(matched);
          setCurrentPage('compare-detail');
          return;
        }
      }

      if (path.startsWith('/areas/')) {
        const slug = path.replace('/areas/', '');
        const matched = PROGRAMMATIC_AREAS.find((a) => a.slug === slug);
        if (matched) {
          setActiveArea(matched);
          setCurrentPage('area-detail');
          return;
        }
      }

      // Explicit custom routing logic
      if (path === '/admin' || hash === '#admin') {
        setCurrentPage('admin');
      } else if (path === '/about') {
        setCurrentPage('about');
      } else if (path === '/contact') {
        setCurrentPage('contact');
      } else if (path === '/privacy-policy') {
        setCurrentPage('privacy');
      } else if (path === '/terms-and-conditions') {
        setCurrentPage('terms');
      } else if (path === '/profile') {
        setCurrentPage('profile');
      } else if (path === '/book') {
        // If user visits /book, smoothly anchor to inquiry / booking section on home
        setCurrentPage('home');
        setTimeout(() => {
          const el = document.getElementById('inquiry');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else if (path === '/' || path === '') {
        setCurrentPage('home');
      } else {
        // Any unknown path (e.g. /unknown, /test-404, /random) renders our branded 404 page
        setCurrentPage('404');
      }
    };
    checkPath();
    window.addEventListener('popstate', checkPath);
    window.addEventListener('hashchange', checkPath);
    return () => {
      window.removeEventListener('popstate', checkPath);
      window.removeEventListener('hashchange', checkPath);
    };
  }, []);

  const openAuth = (mode: 'login' | 'signup' | 'forgot' = 'login') => {
    setAuthModalMode(mode);
    setAuthModalOpen(true);
  };

  const handleNavClick = (target: string) => {
    if (target === 'about') {
      window.history.pushState({}, '', '/about');
      setCurrentPage('about');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (target === 'contact') {
      window.history.pushState({}, '', '/contact');
      setCurrentPage('contact');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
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
    if (target === 'profile') {
      setCurrentPage('profile');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (target === 'admin') {
      window.history.pushState({}, '', '#admin');
      setCurrentPage('admin');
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
      
      {/* Dynamic JSON-LD Structured Data for Search Engine & AI Overviews */}
      <JsonLdSchema />
      
      {/* 1. Header with Clickable Logo, Phone, WhatsApp, and Profile/Auth */}
      <Header 
        onNavClick={handleNavClick} 
        currentPage={currentPage} 
        onOpenAuth={() => openAuth('login')} 
      />

      {/* 2. Page Router */}
      {currentPage === 'about' && (
        <AboutPage />
      )}

      {currentPage === 'contact' && (
        <ContactPage />
      )}

      {currentPage === 'privacy' && (
        <PrivacyPolicy onBack={() => handleNavClick('home')} />
      )}

      {currentPage === 'terms' && (
        <TermsAndConditions onBack={() => handleNavClick('home')} />
      )}

      {currentPage === 'profile' && (
        <ProfileSettingsPage 
          onBack={() => handleNavClick('home')} 
          onOpenAuth={() => openAuth('login')} 
        />
      )}

      {currentPage === 'admin' && (
        <AdminPanel onGoHome={() => handleNavClick('home')} />
      )}

      {currentPage === 'route-detail' && activeRoute && (
        <RouteDetailView 
          route={activeRoute} 
          onGoHome={() => handleNavClick('home')} 
        />
      )}

      {currentPage === 'compare-detail' && activeComparePage && (
        <CompareDetailView 
          page={activeComparePage} 
          onGoHome={() => handleNavClick('home')} 
        />
      )}

      {currentPage === 'area-detail' && activeArea && (
        <AreaDetailView 
          area={activeArea} 
          onGoHome={() => handleNavClick('home')} 
        />
      )}

      {currentPage === '404' && (
        <NotFoundPage 
          onGoHome={() => handleNavClick('home')} 
          onNavigate={(target) => handleNavClick(target)}
        />
      )}

      {currentPage === 'home' && (
        <main>
          <Hero 
            onExploreFleet={() => handleNavClick('fleet')} 
            onInquireClick={() => handleNavClick('inquiry')} 
          />
          <SeoGeoSections />
          <FleetShowroom />
          <OutstationBento />
          <SafetyTrust />
          <TariffTable />
          <GoogleReviewsSection />
          <LocalityCoverageSection />
          <LocationMapSection />
          <FaqSection />
          <DirectInquirySection />
        </main>
      )}

      {/* 3. Enterprise Footer */}
      <Footer 
        onNavClick={handleNavClick} 
        onOpenAuth={() => openAuth('login')} 
      />

      {/* 4. Login / Signup / Forgot Password Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        initialMode={authModalMode}
        onSuccess={() => {
          trackEvent(authModalMode === 'signup' ? 'signup' : 'login', `User ${authModalMode} successfully`);
          if (currentPage === 'profile') {
            handleNavClick('profile');
          }
        }}
      />

      {/* 5. Cookie Consent Banner */}
      <CookieConsent onLearnMore={() => handleNavClick('privacy')} />

      {/* 6. Mobile Sticky CTA */}
      <StickyMobileCTA onInquireClick={() => handleNavClick('inquiry')} />
    </div>
  );
}

export function App() {
  return (
    <AuthProvider>
      <AppConfigProvider>
        <AppContent />
      </AppConfigProvider>
    </AuthProvider>
  );
}

export default App;
