import React from 'react';
import { BookMarked } from 'lucide-react';
import {
  buildPath,
  NAV_ITEMS,
  type NavSection,
} from '../utils/navigation';

interface NavbarProps {
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
}

function isPlainLeftClick(event: React.MouseEvent<HTMLAnchorElement>): boolean {
  return (
    event.button === 0 &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.shiftKey &&
    !event.altKey
  );
}

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const isHome = activeSection === 'home';

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    section: NavSection
  ) => {
    if (!isPlainLeftClick(event)) {
      return;
    }
    event.preventDefault();
    onNavigate(section);
  };

  return (
    <header
      className={`site-navbar ${
        isHome ? 'site-navbar--home' : 'site-navbar--sticky'
      }`}
    >
      <div className="site-navbar__inner">
        <a
          href={buildPath('home')}
          onClick={(event) => handleLinkClick(event, 'home')}
          className="site-navbar__brand"
          aria-label="জীবনানন্দ দাশ — হোম"
        >
          <img
            src="/branding/jibanananda-primary-logo.png"
            alt="জীবনানন্দ দাশ"
            width={1024}
            height={1024}
            decoding="async"
            className="site-navbar__brand-logo"
          />
        </a>

        <nav aria-label="প্রধান নেভিগেশন" className="site-navbar__nav">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.id === 'about'
                ? activeSection === 'about' || activeSection === 'project'
                : activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.path}
                onClick={(event) => handleLinkClick(event, item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`site-navbar__link ${
                  isActive ? 'is-active' : ''
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="site-navbar__actions">
          <a
            href={buildPath('about')}
            onClick={(event) => handleLinkClick(event, 'about')}
            aria-label="সহযোগিতা ও ভুল সংশোধন"
            className="site-navbar__cta"
          >
            <BookMarked className="site-navbar__cta-icon" aria-hidden="true" />
            <span>সহযোগিতা ও ভুল সংশোধন</span>
          </a>
        </div>
      </div>
    </header>
  );
}
