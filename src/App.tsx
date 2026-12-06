import React, { useEffect, useState } from 'react';
import { HERO_CONTENT, POEMS } from './data/literaryData';
import { SiteHeader, type NavSection } from './components/SiteHeader';
import { HeroSection } from './components/HeroSection';
import { HomeCuratedSection } from './components/HomeCuratedSection';
import { PoemsArchiveView } from './components/PoemsArchiveView';
import { PoemReaderView } from './components/PoemReaderView';
import { BiographyView } from './components/BiographyView';
import { EssaysView } from './components/EssaysView';
import { AboutProjectView } from './components/AboutProjectView';
import { SiteFooter } from './components/SiteFooter';

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSection>('home');
  const [activePoemSlug, setActivePoemSlug] = useState<string | null>(null);

  const featuredPoem =
    POEMS.find((p) => p.slug === HERO_CONTENT.featuredPoemSlug) || POEMS[0];

  const activePoem = activePoemSlug
    ? POEMS.find((p) => p.slug === activePoemSlug) || null
    : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeSection, activePoemSlug]);

  const handleNavigate = (section: NavSection) => {
    setActivePoemSlug(null);
    setActiveSection(section);
  };

  const handleReadPoem = (slug: string) => {
    setActiveSection('poems');
    setActivePoemSlug(slug);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#121617] text-[#d8d4cb]">
      <SiteHeader activeSection={activeSection} onNavigate={handleNavigate} />

      <main className="flex-1">
        {activeSection === 'home' && !activePoem && (
          <>
            <HeroSection
              featuredPoem={featuredPoem}
              onExplorePoems={() => handleNavigate('poems')}
              onReadPoem={handleReadPoem}
              onOpenAbout={() => handleNavigate('about')}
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
            onBackToArchive={() => setActivePoemSlug(null)}
            onSelectPoem={(slug) => setActivePoemSlug(slug)}
          />
        )}

        {activeSection === 'poems' && !activePoem && (
          <PoemsArchiveView poems={POEMS} onReadPoem={handleReadPoem} />
        )}

        {activeSection === 'biography' && <BiographyView />}

        {activeSection === 'essays' && (
          <EssaysView onReadPoem={handleReadPoem} />
        )}

        {activeSection === 'about' && (
          <AboutProjectView onReadPoem={handleReadPoem} />
        )}
      </main>

      <SiteFooter onNavigate={handleNavigate} />
    </div>
  );
}
