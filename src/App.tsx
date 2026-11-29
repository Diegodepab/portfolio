import { lazy, Suspense, useEffect, useState, useCallback } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { Layout } from './components/layout/Layout';
import { TourProvider } from './hooks/useTour';
import { projectSummaries } from './data/projectsSummary';
import { siteConfig } from './data/config';
import { ensureAccessibleAccent, pokePalettes } from './utils/palettes';
import type { Palette } from './utils/palettes';
import './styles/global.css';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import { ThinkingOrbOverrideContext } from './context/ThinkingOrbContext';
import type { ThinkingOrbProps } from './components/ui/thinking-orbs/types';

const HomePage = lazy(() => import('./components/pages/HomePage').then((module) => ({ default: module.HomePage })));
const ExperienceSection = lazy(() => import('./components/sections/Experience').then((module) => ({ default: module.Experience })));
const ChatWidget = lazy(() => import('./components/chat/ChatWidget').then((module) => ({ default: module.ChatWidget })));
const BlogList = lazy(() => import('./components/blog/BlogList').then((module) => ({ default: module.BlogList })));
const BlogPost = lazy(() => import('./components/blog/BlogPost').then((module) => ({ default: module.BlogPost })));
const ProjectsPage = lazy(() => import('./components/pages/ProjectsPage').then((module) => ({ default: module.ProjectsPage })));
const ProjectDetailPage = lazy(() => import('./components/pages/ProjectDetailPage').then((module) => ({ default: module.ProjectDetailPage })));
const NotFoundPage = lazy(() => import('./components/pages/NotFoundPage').then((module) => ({ default: module.NotFoundPage })));
const AvatarGuide = lazy(() => import('./components/ui/AvatarGuide').then((module) => ({ default: module.AvatarGuide })));

export interface RouteOverrides {
  HomePage?: React.ComponentType<any>;
  ProjectsPage?: React.ComponentType<any>;
  ProjectDetailPage?: React.ComponentType<any>;
  BlogList?: React.ComponentType<any>;
  BlogPost?: React.ComponentType<any>;
  NotFoundPage?: React.ComponentType<any>;
  Experience?: React.ComponentType<any>;
  ThinkingOrb?: React.ComponentType<ThinkingOrbProps>;
}

const FAVORITE_PALETTE_CHANCE = 0.4;

const pickPalette = (excludedName?: string): Palette => {
  const available = pokePalettes.filter((palette) => palette.name !== excludedName);
  const favorites = available.filter((palette) => palette.favorite);
  const catalog = available.filter((palette) => !palette.favorite);
  const useFavorite = Math.random() < FAVORITE_PALETTE_CHANCE;
  const pool = useFavorite
    ? (favorites.length > 0 ? favorites : catalog)
    : (catalog.length > 0 ? catalog : favorites);

  return pool[Math.floor(Math.random() * pool.length)];
};

const DEFAULT_PALETTE = pokePalettes[0];
const getInitialPalette = (): Palette => {
  try {
    // Remove legacy persistent key to prevent getting stuck on a single pokemon
    localStorage.removeItem('portfolio-palette');
    localStorage.removeItem('portfolio-palette-date');
    const saved = sessionStorage.getItem('portfolio-palette');
    if (saved) {
      const found = pokePalettes.find((palette) => palette.name === saved);
      if (found) return found;
    }
  } catch {
    /* Optional persistence */
  }
  return pickPalette();
};

const ScrollHandler = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      const scrollToHash = () => {
        try {
          const el = document.getElementById(id);
          if (el) {
            el.scrollIntoView();
            window.dispatchEvent(new Event('scroll'));
          }
        } catch {
          // Ignore malformed URL fragments instead of breaking route rendering.
        }
      };
      scrollToHash();
      const timer = window.setTimeout(scrollToHash, 50);
      return () => window.clearTimeout(timer);
    }
    if (typeof window !== 'undefined' && window.scrollY > 0) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname, hash]);
  
  return null;
};

const SiteMetadata = () => {
  const { lang } = useLanguage();
  const { pathname } = useLocation();
  const project = pathname.startsWith('/projects/') ? projectSummaries.find(project => project.id === pathname.split('/')[2]) : undefined;
  const title = project ? `${project.name[lang]} | ${siteConfig.name}` : pathname === '/projects' ? `${lang === 'es' ? 'Explorador de proyectos' : 'Project explorer'} | ${siteConfig.name}` : `${siteConfig.name} | ${siteConfig.title[lang]}`;
  const description = project?.description[lang] || siteConfig.description[lang];
  const canonicalUrl = `${siteConfig.url}${pathname}`;

  return (
    <Helmet title={title} htmlAttributes={{ lang }}>
      <meta name="description" content={description} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={`${siteConfig.url}/images/portraits/diego-formal.webp`} />
      <meta name="twitter:card" content="summary_large_image" />
      <link rel="canonical" href={canonicalUrl} />
    </Helmet>
  );
};

function MainApp({ routeOverrides }: { routeOverrides?: RouteOverrides } = {}) {
  const ResolvedHomePage = routeOverrides?.HomePage ?? HomePage;
  const ResolvedProjectsPage = routeOverrides?.ProjectsPage ?? ProjectsPage;
  const ResolvedProjectDetailPage = routeOverrides?.ProjectDetailPage ?? ProjectDetailPage;
  const ResolvedBlogList = routeOverrides?.BlogList ?? BlogList;
  const ResolvedBlogPost = routeOverrides?.BlogPost ?? BlogPost;
  const ResolvedNotFoundPage = routeOverrides?.NotFoundPage ?? NotFoundPage;
  const ResolvedExperience = routeOverrides?.Experience ?? ExperienceSection;

  const [currentPalette, setCurrentPalette] = useState<Palette>(DEFAULT_PALETTE);
  const [enhanced, setEnhanced] = useState(false);
  useEffect(() => {
    setCurrentPalette(getInitialPalette());
    let idleId: number | undefined;
    const win = window as Window & { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void };
    const timer = window.setTimeout(() => {
      if (typeof win.requestIdleCallback === 'function') {
        idleId = win.requestIdleCallback(() => setEnhanced(true), { timeout: 600 });
      } else {
        setEnhanced(true);
      }
    }, 900);
    return () => {
      window.clearTimeout(timer);
      if (idleId !== undefined && typeof win.cancelIdleCallback === 'function') {
        win.cancelIdleCallback(idleId);
      }
    };
  }, []);
  const [chatForceOpen, setChatForceOpen] = useState(false);

  const handleOpenChat = useCallback(() => {
    setChatForceOpen(true);
  }, []);

  const handleChatOpened = useCallback(() => {
    // Reset force-open so subsequent opens are user-driven
    setChatForceOpen(false);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const { primary, secondary, tertiary, surfaceTint } = currentPalette.colors;
    root.style.setProperty('--color-accent-1', ensureAccessibleAccent(primary));
    root.style.setProperty('--color-accent-2', ensureAccessibleAccent(secondary));
    root.style.setProperty('--color-accent-3', ensureAccessibleAccent(tertiary));
    root.style.setProperty('--color-surface-tint', surfaceTint ?? 'transparent');
  }, [currentPalette]);

  const changePokemon = () => {
    setCurrentPalette((current) => {
      const next = pickPalette(current.name);
      try {
        sessionStorage.setItem('portfolio-palette', next.name);
      } catch {
        /* Optional persistence */
      }
      return next;
    });
  };

  const selectPokemon = useCallback((name: string) => {
    const found = pokePalettes.find((palette) => palette.name === name);
    if (found) {
      setCurrentPalette(found);
      try {
        sessionStorage.setItem('portfolio-palette', found.name);
      } catch {
        /* Optional persistence */
      }
    }
  }, []);

  return (
        <TourProvider>
        <SiteMetadata />
        <ScrollHandler />
        <Layout
          themeName={currentPalette.name}
          pokemon={currentPalette}
          onPokemonChange={changePokemon}
          onPokemonSelect={selectPokemon}
        >
          <ErrorBoundary><Suspense fallback={<div className="route-loading" role="status" aria-live="polite">Loading…</div>}>
            <Routes>
              <Route path="/" element={<ResolvedHomePage />} />
              <Route path="/projects" element={<ResolvedProjectsPage />} />
              <Route path="/projects/circlescope" element={<Navigate to="/projects" replace />} />
              <Route path="/projects/instagram-epic-tool" element={<Navigate to="/projects" replace />} />
              <Route path="/projects/metadataxtract" element={<Navigate to="/projects/edaan-data-space" replace />} />
              <Route path="/projects/metadatasearch" element={<Navigate to="/projects/edaan-data-space" replace />} />
              <Route path="/projects/:id" element={<ResolvedProjectDetailPage />} />
              <Route path="/experience" element={<main><Suspense fallback={null}><ResolvedExperience /></Suspense></main>} />
              <Route path="/blog" element={<main><ResolvedBlogList /></main>} />
              <Route path="/blog/:slug" element={<main><ResolvedBlogPost /></main>} />
              <Route path="*" element={<ResolvedNotFoundPage />} />
            </Routes>
          </Suspense></ErrorBoundary>
          {enhanced && <><ErrorBoundary><Suspense fallback={null}>
            <AvatarGuide onOpenChat={handleOpenChat} />
          </Suspense></ErrorBoundary>
          <Suspense fallback={null}><ChatWidget forceOpen={chatForceOpen} onOpen={handleChatOpened} /></Suspense></>}
        </Layout>
        </TourProvider>

  );
}

function App({ routeOverrides }: { routeOverrides?: RouteOverrides } = {}) {
  return (
    <LanguageProvider>
      <ThinkingOrbOverrideContext.Provider value={routeOverrides?.ThinkingOrb ?? null}>
        <MainApp routeOverrides={routeOverrides} />
      </ThinkingOrbOverrideContext.Provider>
    </LanguageProvider>
  );
}

export default App;
