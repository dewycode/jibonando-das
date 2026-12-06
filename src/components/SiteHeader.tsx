import React, { useState } from 'react';
import { Heart, Menu, X } from 'lucide-react';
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
  { id: 'project', label: 'প্রকল্প' },
  { id: 'about', label: 'আমাদের সম্পর্কে' },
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
          ? 'absolute top-0 left-0 right-0 z-40 bg-gradient-to-b from-[#121617]/75 via-[#121617]/30 to-transparent'
          : 'sticky top-0 z-40 bg-[#121617]/95 backdrop-blur-md border-b border-[#e9e5dc]/10'
      }
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12 h-[78px] flex items-center justify-between gap-4">
        {/* Left: Quill + Stacked Brand Title & Subtitle */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center gap-3 text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#cbb792] rounded-md py-1 shrink-0"
          aria-label="জীবনানন্দ দাশ — হোম"
        >
          <QuillIcon className="w-8 h-8 text-[#cbb792] transition-transform duration-200 group-hover:-rotate-6 shrink-0" />
          <div className="flex flex-col">
            <span className="font-bengali-serif text-lg sm:text-[21px] font-medium text-[#e9e5dc] leading-[1.2] whitespace-nowrap">
              জীবনানন্দ দাশ
            </span>
            <span className="font-bengali-sans text-[11px] sm:text-xs text-[#9e9b93] tracking-[0.12em] leading-[1.3] whitespace-nowrap">
              কবিরে নিবেদন
            </span>
          </div>
        </button>

        {/* Center: Clean Horizontal Nav Links */}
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
                className={`relative py-1 text-[15px] font-bengali-sans whitespace-nowrap shrink-0 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#cbb792] rounded ${
                  isActive
                    ? 'text-[#ebe3d1] font-medium'
                    : 'text-[#d8d4cb]/80 hover:text-[#ebe3d1]'
                }`}
              >
                {item.label}
                {isActive && !isHome && (
                  <span
                    className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#cbb792]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Outlined Pill Action + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('project')}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#cbb792]/45 bg-[#121617]/35 text-[13px] font-bengali-sans text-[#e9e5dc] hover:border-[#cbb792] hover:bg-[#cbb792]/12 transition-all duration-200 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#cbb792]"
          >
            <Heart
              className="w-3.5 h-3.5 text-[#cbb792] fill-[#cbb792]"
              aria-hidden="true"
            />
            <span>স্বেচ্ছাসেবী হন</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/15 bg-[#121617]/60 text-[#d8d4cb] hover:text-[#ebe3d1] hover:border-[#cbb792]/50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#cbb792]"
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

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="মোবাইল নেভিগেশন"
          className="lg:hidden bg-[#14191b]/95 backdrop-blur-md border-t border-[#e9e5dc]/10 px-4 py-4 space-y-1"
        >
          <button
            type="button"
            onClick={() => handleNav('home')}
            aria-current={isHome ? 'page' : undefined}
            className={`w-full text-left px-4 py-2.5 rounded-lg text-[15px] font-bengali-sans transition-colors flex items-center justify-between ${
              isHome
                ? 'bg-[#cbb792]/15 text-[#ebe3d1] font-medium'
                : 'text-[#d8d4cb] hover:bg-white/[0.04]'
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
                className={`w-full text-left px-4 py-2.5 rounded-lg text-[15px] font-bengali-sans transition-colors flex items-center justify-between ${
                  isActive
                    ? 'bg-[#cbb792]/15 text-[#ebe3d1] font-medium'
                    : 'text-[#d8d4cb] hover:bg-white/[0.04]'
                }`}
              >
                <span>{item.label}</span>
              </button>
            );
          })}
          <div className="pt-2 border-t border-white/10">
            <button
              type="button"
              onClick={() => handleNav('project')}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-[#cbb792]/45 text-sm text-[#e9e5dc]"
            >
              <Heart
                className="w-3.5 h-3.5 text-[#cbb792] fill-[#cbb792]"
                aria-hidden="true"
              />
              <span>স্বেচ্ছাসেবী হন</span>
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
