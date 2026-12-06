import React from 'react';
import type { NavSection } from './SiteHeader';

interface SiteFooterProps {
  onNavigate: (section: NavSection) => void;
}

export function SiteFooter({ onNavigate }: SiteFooterProps) {
  return (
    <footer className="bg-[#0e1112] border-t border-[#e9e5dc]/10">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4 text-sm font-bengali-sans text-[#9e9b93]">
          <button
            type="button"
            onClick={() => onNavigate('poems')}
            className="hover:text-[#ebe3d1] transition-colors focus:outline-none focus-visible:underline"
          >
            কবিতা
          </button>
          <span className="text-[#cbb792]/40" aria-hidden="true">
            |
          </span>
          <button
            type="button"
            onClick={() => onNavigate('biography')}
            className="hover:text-[#ebe3d1] transition-colors focus:outline-none focus-visible:underline"
          >
            স্মৃতি
          </button>
          <span className="text-[#cbb792]/40" aria-hidden="true">
            |
          </span>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="hover:text-[#ebe3d1] transition-colors focus:outline-none focus-visible:underline"
          >
            অনন্ততা
          </button>
        </div>

        <p className="font-signature text-2xl sm:text-3xl text-[#cbb792]/85 tracking-wide select-none">
          Jibanananda Das
        </p>
      </div>
    </footer>
  );
}
