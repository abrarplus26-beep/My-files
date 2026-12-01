import { lazy, Suspense, useEffect, useState } from 'react';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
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

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [isAdminRoute, setIsAdminRoute] = useState<boolean>(
    () => window.location.pathname === '/admin',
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
      setIsAdminRoute(window.location.pathname === '/admin');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (isAdminRoute) return;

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
  }, [isAdminRoute]);

  const openAdmin = () => {
    window.history.pushState({}, '', '/admin');
    setIsAdminRoute(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openPublic = () => {
    window.history.pushState({}, '', '/');
    setIsAdminRoute(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isAdminRoute) {
    return (
      <ErrorBoundary>
        <div className="relative min-h-screen">
          <BackgroundBlobs />
          <Suspense
            fallback={
              <div className="flex min-h-screen items-center justify-center p-6 text-[14px] text-[var(--text-secondary)]">
                Loading Admin Control Panel...
              </div>
            }
          >
            <AdminPanel onBackToPortfolio={openPublic} />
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
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-[12px] focus:bg-[var(--navy)] focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>

        <Navbar
          activeSection={activeSection}
          onNavigate={(id) => setActiveSection(id)}
        />

        {connectionOffline && (
          <div
            role="alert"
            className="mx-auto mt-3 w-full max-w-[1200px] px-4 sm:px-6 lg:px-8"
          >
            <div className="rounded-[12px] border border-[var(--border)] bg-[var(--pale-blue)] px-4 py-2.5 text-[13px] text-[var(--navy)]">
              Unable to reach Firestore right now. Check your network connection or Firebase configuration.
            </div>
          </div>
        )}

        <main id="main-content" className="flex-1">
          <HeroSection />
          <AboutSection />
          <ServicesSection />
          <WorkSection />
          <ContactBookingSection />
        </main>

        <Footer onOpenAdmin={openAdmin} />
      </div>
    </ErrorBoundary>
  );
}
