import React, { useState } from 'react';
import { Heart, Menu, X } from 'lucide-react';
import { QuillIcon } from './BotanicalIllustrations';

export type NavSection = 'home' | 'poems' | 'biography' | 'essays' | 'about';

interface SiteHeaderProps {
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
}

const NAV_ITEMS: { id: NavSection; label: string }[] = [
  { id: 'home', label: 'হোম' },
  { id: 'poems', label: 'কবিতা' },
  { id: 'biography', label: 'জীবন' },
  { id: 'essays', label: 'প্রবন্ধ' },
  { id: 'about', label: 'প্রকল্প সম্পর্কে' },
];

export function SiteHeader({ activeSection, onNavigate }: SiteHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (section: NavSection) => {
    onNavigate(section);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#121617]/88 backdrop-blur-md border-b border-[#e9e5dc]/10">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12 h-[72px] flex items-center justify-between gap-4">
        {/* Left: Quill + Brand Title + Thin Divider + Subtitle */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center gap-3 text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#cbb792] rounded-md py-1 shrink-0"
          aria-label="জীবনানন্দ দাশ — হোম"
        >
          <QuillIcon className="w-7 h-7 text-[#cbb792] transition-transform duration-200 group-hover:-rotate-6 shrink-0" />
          <div className="flex items-center gap-2.5 whitespace-nowrap">
            <span className="font-bengali-serif text-lg sm:text-xl font-semibold text-[#e9e5dc] tracking-normal">
              জীবনানন্দ দাশ
            </span>
            <span
              className="hidden sm:inline-block h-4 w-px bg-[#cbb792]/30"
              aria-hidden="true"
            />
            <span className="hidden sm:inline-block text-xs sm:text-[13px] text-[#9e9b93] font-bengali-sans">
              এক অনন্তের কবি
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
                className={`relative py-1.5 text-[15px] font-bengali-sans whitespace-nowrap shrink-0 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#cbb792] rounded ${
                  isActive
                    ? 'text-[#ebe3d1] font-medium'
                    : 'text-[#9e9b93] hover:text-[#e9e5dc]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#cbb792]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Volunteer Project Pill Action + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('about')}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 text-[13px] font-bengali-sans text-[#d8d4cb] hover:border-[#cbb792]/70 hover:text-[#ebe3d1] hover:bg-white/[0.04] transition-all duration-200 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#cbb792]"
          >
            <Heart className="w-3.5 h-3.5 text-[#cbb792] fill-[#cbb792]/80" aria-hidden="true" />
            <span>একটি স্বেচ্ছাসেবী প্রকল্প</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/15 text-[#d8d4cb] hover:text-[#ebe3d1] hover:border-[#cbb792]/50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#cbb792]"
            aria-label={mobileMenuOpen ? 'মেনু বন্ধ করুন' : 'নেভিগেশন মেনু খুলুন'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="মোবাইল নেভিগেশন"
          className="lg:hidden bg-[#14191b] border-t border-[#e9e5dc]/10 px-4 py-4 space-y-1"
        >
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
                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#cbb792]" aria-hidden="true" />
                )}
              </button>
            );
          })}
          <div className="pt-2 border-t border-white/10">
            <button
              type="button"
              onClick={() => handleNav('about')}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-white/20 text-sm text-[#d8d4cb] hover:border-[#cbb792]/60"
            >
              <Heart className="w-3.5 h-3.5 text-[#cbb792] fill-[#cbb792]/80" aria-hidden="true" />
              <span>একটি স্বেচ্ছাসেবী প্রকল্প</span>
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
