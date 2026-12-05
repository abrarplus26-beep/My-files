import { lazy, Suspense, useEffect, useState } from 'react';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { BookMeetingPage } from './components/pages/BookMeetingPage';
import { RealEstatePortfolioPage } from './components/pages/RealEstatePortfolioPage';
import { AboutSection } from './components/sections/AboutSection';
import { ContactBookingSection } from './components/sections/ContactBookingSection';
import { HeroSection } from './components/sections/HeroSection';
import { ServicesSection } from './components/sections/ServicesSection';
import { WorkSection } from './components/sections/WorkSection';
import { BackgroundBlobs } from './components/ui/BackgroundBlobs';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import { testFirestoreConnection } from './config/firebase';

const AdminPanel = lazy(() =>
  import('./components/admin/AdminPanel').then((mod) => ({
    default: mod.AdminPanel,
  })),
);

const SECTION_IDS = ['home', 'about', 'services', 'work', 'contact'] as const;

type AppRoute = 'home' | 'book' | 'real-estate' | 'admin';

function resolveRouteFromPath(pathname: string): AppRoute {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  if (normalized === '/admin') return 'admin';
  if (normalized === '/book') return 'book';
  if (normalized === '/portfolio/real-estate') return 'real-estate';
  return 'home';
}

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [route, setRoute] = useState<AppRoute>(() =>
    resolveRouteFromPath(window.location.pathname),
  );
  const [connectionOffline, setConnectionOffline] = useState<boolean>(false);

  useEffect(() => {
    void testFirestoreConnection().then((res) => {
      if (res.offline) {
        setConnectionOffline(true);
      }
    });
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(resolveRouteFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (route !== 'home') return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      {
        rootMargin: '-35% 0px -50% 0px',
        threshold: 0.05,
      },
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) {
        observer.observe(el);
      }
    }

    return () => observer.disconnect();
  }, [route]);

  const openAdmin = () => {
    window.history.pushState({}, '', '/admin');
    setRoute('admin');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openBook = () => {
    window.history.pushState({}, '', '/book');
    setRoute('book');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openRealEstate = () => {
    window.history.pushState({}, '', '/portfolio/real-estate');
    setRoute('real-estate');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openPublic = (sectionId?: string) => {
    if (route !== 'home') {
      const nextUrl = sectionId && sectionId !== 'home' ? `/#${sectionId}` : '/';
      window.history.pushState({}, '', nextUrl);
      setRoute('home');
      if (sectionId) {
        setActiveSection(sectionId);
        window.setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          });
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    if (sectionId) {
      setActiveSection(sectionId);
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (route === 'admin') {
    return (
      <ErrorBoundary>
        <div className="relative min-h-screen">
          <BackgroundBlobs />
          <Suspense
            fallback={
              <div className="flex min-h-screen items-center justify-center p-6 text-[14px] text-[#6e6e73]">
                Loading Admin Control Panel...
              </div>
            }
          >
            <AdminPanel onBackToPortfolio={() => openPublic()} />
          </Suspense>
        </div>
      </ErrorBoundary>
    );
  }

  return (
    <ErrorBoundary>
      <div className="relative min-h-screen flex flex-col">
        <BackgroundBlobs />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[#1d1d1f] focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>

        <Navbar
          activeSection={activeSection}
          isBookPage={route === 'book'}
          isRealEstatePage={route === 'real-estate'}
          onNavigate={(id) => openPublic(id)}
          onOpenBook={openBook}
        />

        {connectionOffline && (
          <div
            role="alert"
            className="mx-auto mt-3 w-full max-w-[1200px] px-4 sm:px-6 lg:px-8"
          >
            <div className="rounded-[12px] border border-black/10 bg-[#f5f5f7] px-4 py-2.5 text-[13px] text-[#1d1d1f]">
              Unable to reach Firestore right now. Check your network connection or Firebase configuration.
            </div>
          </div>
        )}

        {route === 'book' ? (
          <BookMeetingPage
            onBackToPortfolio={() => openPublic()}
            onGoToContact={() => openPublic('contact')}
          />
        ) : route === 'real-estate' ? (
          <RealEstatePortfolioPage
            onBackToPortfolio={() => openPublic()}
            onOpenBook={openBook}
            onGoToContact={() => openPublic('contact')}
          />
        ) : (
          <main id="main-content" className="flex-1">
            <HeroSection onOpenBook={openBook} />
            <AboutSection />
            <ServicesSection onOpenBook={openBook} />
            <WorkSection
              onOpenBook={openBook}
              onOpenRealEstate={openRealEstate}
            />
            <ContactBookingSection onOpenBook={openBook} />
          </main>
        )}

        <Footer
          onOpenAdmin={openAdmin}
          onOpenBook={openBook}
          onOpenRealEstate={openRealEstate}
          onNavigate={(id) => openPublic(id)}
        />
      </div>
    </ErrorBoundary>
  );
}

