import { lazy, Suspense, useEffect, useState } from 'react';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { BookMeetingPage } from './components/pages/BookMeetingPage';
import { ContactSection } from './components/sections/ContactSection';
import { FaqSection } from './components/sections/FaqSection';
import { FinalCtaSection } from './components/sections/FinalCtaSection';
import { HeroSection } from './components/sections/HeroSection';
import { HowItWorksSection } from './components/sections/HowItWorksSection';
import { ProblemSection } from './components/sections/ProblemSection';
import { ServicesSection } from './components/sections/ServicesSection';
import { TalkToMeSection } from './components/sections/TalkToMeSection';
import { WorkSection } from './components/sections/WorkSection';
import { BackgroundBlobs } from './components/ui/BackgroundBlobs';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import { Preloader } from './components/ui/Preloader';
import { ThemeChoiceModal } from './components/ui/ThemeChoiceModal';
import { testFirestoreConnection } from './config/firebase';

const AdminPanel = lazy(() =>
  import('./components/admin/AdminPanel').then((mod) => ({
    default: mod.AdminPanel,
  })),
);

const SECTION_IDS = [
  'home',
  'problem',
  'services',
  'how-it-works',
  'portfolio',
  'talk-to-me',
  'faq',
  'contact',
] as const;

type AppRoute = 'home' | 'book' | 'admin';
export type ThemeMode = 'dark' | 'light';

const THEME_STORAGE_KEY = 'abrar-theme';

function getSavedTheme(): ThemeMode | null {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
  } catch {
    // Ignore storage restrictions
  }
  return null;
}

function getInitialTheme(): ThemeMode {
  return getSavedTheme() ?? 'dark';
}

function resolveRouteFromPath(pathname: string): AppRoute {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  if (normalized === '/admin') return 'admin';
  if (normalized === '/book') return 'book';
  return 'home';
}

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [route, setRoute] = useState<AppRoute>(() =>
    resolveRouteFromPath(window.location.pathname),
  );
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [preloaderDone, setPreloaderDone] = useState<boolean>(false);
  const [showThemeModal, setShowThemeModal] = useState<boolean>(
    () => getSavedTheme() === null,
  );
  const [connectionOffline, setConnectionOffline] = useState<boolean>(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const persistThemeChoice = (nextTheme: ThemeMode) => {
    setTheme(nextTheme);
    setShowThemeModal(false);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {
      // Ignore storage restrictions
    }
  };

  const toggleTheme = () => {
    persistThemeChoice(theme === 'dark' ? 'light' : 'dark');
  };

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
              <div className="flex min-h-screen items-center justify-center p-6 text-[14px] text-[#52525B] dark:text-[#B4B4BD]">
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
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-[4px] focus:bg-[#FC5102] focus:px-4 focus:py-2 focus:font-semibold focus:text-[#FFFFFF]"
        >
          Skip to content
        </a>

        <Navbar
          activeSection={activeSection}
          isBookPage={route === 'book'}
          theme={theme}
          onToggleTheme={toggleTheme}
          onNavigate={(id) => openPublic(id)}
          onOpenBook={openBook}
        />

        {connectionOffline && (
          <div
            role="alert"
            className="mx-auto mt-3 w-full max-w-[1200px] px-4 sm:px-6 lg:px-8"
          >
            <div className="rounded-[12px] border border-black/15 dark:border-white/15 bg-white dark:bg-[#191A1F] px-4 py-2.5 text-[13px] text-[#121313] dark:text-[#F4F4F5]">
              Unable to reach Firestore right now. Check your network connection or Firebase configuration.
            </div>
          </div>
        )}

        {route === 'book' ? (
          <BookMeetingPage
            onBackToPortfolio={() => openPublic()}
            onGoToContact={() => openPublic('contact')}
          />
        ) : (
          <main id="main-content" className="flex-1">
            <HeroSection onOpenBook={openBook} />
            <ProblemSection />
            <ServicesSection />
            <HowItWorksSection />
            <WorkSection onOpenBook={openBook} />
            <TalkToMeSection onOpenBook={openBook} />
            <FaqSection />
            <ContactSection onOpenBook={openBook} />
            <FinalCtaSection onOpenBook={openBook} />
          </main>
        )}

        <Footer
          onOpenAdmin={openAdmin}
          onOpenBook={openBook}
          onNavigate={(id) => openPublic(id)}
        />

        {!preloaderDone && (
          <Preloader onComplete={() => setPreloaderDone(true)} />
        )}

        <ThemeChoiceModal
          open={preloaderDone && showThemeModal}
          currentTheme={theme}
          onSelectTheme={persistThemeChoice}
          onDismiss={() => persistThemeChoice(theme)}
        />
      </div>
    </ErrorBoundary>
  );
}
