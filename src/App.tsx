import React, { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AchievementsSection } from './components/AchievementsSection';
import { AmbientBackground } from './components/AmbientBackground';
import { BackToTop } from './components/BackToTop';
import { ContactSection } from './components/ContactSection';
import { CustomCursor } from './components/CustomCursor';
import { DashboardSection } from './components/DashboardSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ExploringSection } from './components/ExploringSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { NotFoundPage } from './components/NotFoundPage';
import { ProjectsSection } from './components/ProjectsSection';
import { RoadmapSection } from './components/RoadmapSection';
import { SkillsSection } from './components/SkillsSection';
import { PortfolioProvider } from './context/PortfolioContext';

const THEME_KEY = 'jtk_theme';

export const App: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // Ignore
    }
    return 'dark';
  });

  const [is404, setIs404] = useState<boolean>(() => {
    const path = window.location.pathname;
    const hash = window.location.hash;
    return (path !== '/' && path !== '/index.html') || hash === '#/404';
  });

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 900);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Ignore
    }
  }, [theme]);

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#/404') {
        setIs404(true);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleReturnHome = () => {
    setIs404(false);
    if (window.location.pathname !== '/') {
      window.history.replaceState(null, '', '/');
    }
    if (window.location.hash === '#/404') {
      window.location.hash = '#hero';
    }
  };

  return (
    <PortfolioProvider>
      <LoadingScreen visible={loading} />
      <CustomCursor />
      <AmbientBackground />

      <div className="relative min-h-screen flex flex-col">
        <Navbar
          theme={theme}
          onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
          onNavigateHome={handleReturnHome}
        />

        <main className="flex-1">
          {is404 ? (
            <NotFoundPage onReturnHome={handleReturnHome} />
          ) : (
            <>
              <HeroSection />
              <DashboardSection />
              <AboutSection />
              <SkillsSection />
              <ProjectsSection />
              <AchievementsSection />
              <RoadmapSection />
              <ExperienceSection />
              <ExploringSection />
              <ContactSection />
            </>
          )}
        </main>

        <Footer
          onShow404={() => {
            window.location.hash = '#/404';
            setIs404(true);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
        <BackToTop />
      </div>
    </PortfolioProvider>
  );
};

export default App;
