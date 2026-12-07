import React, { useState } from 'react';
import { BookMarked, Menu, X } from 'lucide-react';
import { QuillIcon } from './BotanicalIllustrations';

export type NavSection =
  | 'home'
  | 'biography'
  | 'poems'
  | 'essays'
  | 'project'
  | 'about';

interface SiteHeaderProps {
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
}

const NAV_ITEMS: { id: NavSection; label: string }[] = [
  { id: 'biography', label: 'জীবন ও সাহিত্য' },
  { id: 'poems', label: 'কবিতা সমগ্র' },
  { id: 'essays', label: 'পাঠাগার' },
  { id: 'project', label: 'সংগ্রহশালা' },
  { id: 'about', label: 'তথ্যসূত্র' },
];

export function SiteHeader({ activeSection, onNavigate }: SiteHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (section: NavSection) => {
    onNavigate(section);
    setMobileMenuOpen(false);
  };

  const isHome = activeSection === 'home';

  return (
    <header
      className={
        isHome
          ? 'absolute top-0 left-0 right-0 z-40 bg-gradient-to-b from-charcoal/75 via-charcoal/30 to-transparent'
          : 'sticky top-0 z-40 bg-charcoal/95 backdrop-blur-md border-b border-paper/10'
      }
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10 h-20 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center gap-3 text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-brass rounded-md py-1 shrink-0"
          aria-label="জীবনানন্দ দাশ — হোম"
        >
          <QuillIcon className="w-8 h-8 text-brass transition-transform duration-200 group-hover:-rotate-6 shrink-0" />
          <div className="flex flex-col">
            <span className="font-bengali-serif text-lg sm:text-brand font-medium text-paper leading-tight whitespace-nowrap">
              জীবনানন্দ দাশ
            </span>
            <span className="font-bengali-sans text-micro sm:text-xs text-ash tracking-widest leading-snug whitespace-nowrap">
              কবিরে নিবেদন
            </span>
          </div>
        </button>

        <nav
          aria-label="প্রধান নেভিগেশন"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-nav font-bengali-sans whitespace-nowrap shrink-0 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brass rounded ${
                  isActive
                    ? 'text-parchment font-medium'
                    : 'text-fog/80 hover:text-parchment'
                }`}
              >
                {item.label}
                {isActive && !isHome && (
                  <span
                    className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-brass"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('about')}
            aria-label="সহযোগিতা ও ভুল সংশোধন"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-brass/45 bg-charcoal/35 text-kicker font-bengali-sans text-paper hover:border-brass hover:bg-brass/12 transition-all duration-200 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-brass"
          >
            <BookMarked className="w-3.5 h-3.5 text-brass" aria-hidden="true" />
            <span>সহযোগিতা ও ভুল সংশোধন</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-paper/15 bg-charcoal/60 text-fog hover:text-parchment hover:border-brass/50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brass"
            aria-label={mobileMenuOpen ? 'মেনু বন্ধ করুন' : 'নেভিগেশন মেনু খুলুন'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="মোবাইল নেভিগেশন"
          className="lg:hidden bg-charcoal-nav/95 backdrop-blur-md border-t border-paper/10 px-4 py-4 space-y-1"
        >
          <button
            type="button"
            onClick={() => handleNav('home')}
            aria-current={isHome ? 'page' : undefined}
            className={`w-full text-left px-4 py-2.5 rounded-lg text-nav font-bengali-sans transition-colors flex items-center justify-between ${
              isHome
                ? 'bg-brass/15 text-parchment font-medium'
                : 'text-fog hover:bg-paper/5'
            }`}
          >
            <span>হোম</span>
          </button>
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full text-left px-4 py-2.5 rounded-lg text-nav font-bengali-sans transition-colors flex items-center justify-between ${
                  isActive
                    ? 'bg-brass/15 text-parchment font-medium'
                    : 'text-fog hover:bg-paper/5'
                }`}
              >
                <span>{item.label}</span>
              </button>
            );
          })}
          <div className="pt-2 border-t border-paper/10">
            <button
              type="button"
              onClick={() => handleNav('about')}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-brass/45 text-sm text-paper"
            >
              <BookMarked className="w-3.5 h-3.5 text-brass" aria-hidden="true" />
              <span>সহযোগিতা ও ভুল সংশোধন</span>
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
