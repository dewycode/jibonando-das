import React, { useCallback, useEffect, useState } from 'react';
import { HERO_CONTENT, POEMS } from './data/literaryData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { HomeCuratedSection } from './components/HomeCuratedSection';
import { PoemsArchiveView } from './components/PoemsArchiveView';
import { PoemReaderView } from './components/PoemReaderView';
import { BiographyView } from './components/BiographyView';
import { EssaysView } from './components/EssaysView';
import { AboutProjectView } from './components/AboutProjectView';
import { SiteFooter } from './components/SiteFooter';
import {
  buildPath,
  parseLocation,
  type NavSection,
  type RouteState,
} from './utils/navigation';

const BASE_TITLE = 'জীবনানন্দ দাশ — জীবন, নির্বাচিত কবিতা ও সাহিত্য সংগ্রহশালা';
const VALID_POEM_SLUGS = new Set(POEMS.map((poem) => poem.slug));

export default function App() {
  const [route, setRoute] = useState<RouteState>(() =>
    parseLocation(
      window.location.pathname,
      window.location.hash,
      VALID_POEM_SLUGS
    )
  );

  const activeSection = route.section;
  const activePoem = route.poemSlug
    ? POEMS.find((p) => p.slug === route.poemSlug) || null
    : null;

  useEffect(() => {
    const handlePopState = () => {
      const nextRoute = parseLocation(
        window.location.pathname,
        window.location.hash,
        VALID_POEM_SLUGS
      );
      setRoute(nextRoute);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (activeSection === 'poems' && activePoem) {
      document.title = `${activePoem.title} | জীবনানন্দ দাশ`;
      return;
    }
    switch (activeSection) {
      case 'poems':
        document.title = 'নির্বাচিত কবিতা ও পাঠাগার | জীবনানন্দ দাশ';
        break;
      case 'biography':
        document.title = 'জীবনানন্দ দাশের জীবনী | জীবনানন্দ দাশ';
        break;
      case 'essays':
        document.title = 'প্রবন্ধ ও কাব্য-আলোচনা | জীবনানন্দ দাশ';
        break;
      case 'about':
      case 'project':
        document.title = 'তথ্যসূত্র ও সংগ্রহশালা | জীবনানন্দ দাশ';
        break;
      default:
        document.title = BASE_TITLE;
    }
  }, [activeSection, activePoem]);

  const navigateTo = useCallback(
    (section: NavSection, poemSlug: string | null = null) => {
      const normalizedSection: NavSection =
        section === 'project' ? 'about' : section;
      const nextPath = buildPath(normalizedSection, poemSlug);
      const currentPath =
        window.location.pathname.replace(/\/+$/, '') || '/';

      if (currentPath !== nextPath || window.location.hash) {
        window.history.pushState(
          { section: normalizedSection, poemSlug },
          '',
          nextPath
        );
      }

      setRoute({ section: normalizedSection, poemSlug });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  const handleNavigate = useCallback(
    (section: NavSection) => {
      navigateTo(section, null);
    },
    [navigateTo]
  );

  const handleReadPoem = useCallback(
    (slug: string) => {
      navigateTo('poems', slug);
    },
    [navigateTo]
  );

  return (
    <div className="min-h-screen flex flex-col bg-charcoal text-fog relative">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-charcoal-card focus:text-parchment focus:border focus:border-brass focus:outline-none font-bengali-sans text-sm shadow-lg"
      >
        মূল পাঠ্যাংশে যান
      </a>
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      <main id="main-content" className="flex-1">
        <div
          key={`${activeSection}:${activePoem ? activePoem.slug : ''}`}
          className="view-transition"
        >
          {activeSection === 'home' && !activePoem && (
            <>
              <HeroSection
                onStartReading={() =>
                  handleReadPoem(HERO_CONTENT.featuredPoemSlug)
                }
                onNavigateArchiveSection={handleNavigate}
              />
              <HomeCuratedSection
                onReadPoem={handleReadPoem}
                onViewAllPoems={() => handleNavigate('poems')}
                onViewBiography={() => handleNavigate('biography')}
                onViewEssays={() => handleNavigate('essays')}
              />
            </>
          )}

          {activeSection === 'poems' && activePoem && (
            <PoemReaderView
              poem={activePoem}
              allPoems={POEMS}
              onBackToArchive={() => handleNavigate('poems')}
              onSelectPoem={handleReadPoem}
            />
          )}

          {activeSection === 'poems' && !activePoem && (
            <PoemsArchiveView poems={POEMS} onReadPoem={handleReadPoem} />
          )}

          {activeSection === 'biography' && <BiographyView />}

          {activeSection === 'essays' && (
            <EssaysView onReadPoem={handleReadPoem} />
          )}

          {(activeSection === 'about' || activeSection === 'project') && (
            <AboutProjectView onReadPoem={handleReadPoem} />
          )}
        </div>
      </main>

      <SiteFooter onNavigate={handleNavigate} />
    </div>
  );
}
