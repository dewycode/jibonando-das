import React from 'react';
import type { NavSection } from '../utils/navigation';

interface SiteFooterProps {
  onNavigate: (section: NavSection) => void;
}

export function SiteFooter({ onNavigate }: SiteFooterProps) {
  return (
    <footer className="bg-charcoal-deep border-t border-paper/12">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10 py-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2">
          <p className="font-bengali-serif text-base text-parchment tabular-nums leading-bengali-ui">
            জীবনানন্দ দাশ (১৮৯৯–১৯৫৪) — বাংলা সাহিত্য সংগ্রহশালা
          </p>
          <p className="font-bengali-sans text-xs sm:text-kicker text-ash leading-bengali-ui tabular-nums">
            পাঠসূত্র: বাংলাপিডিয়া, বাংলা উইকিপিডিয়া ও বাংলা উইকিসংকলন · সর্বশেষ পাঠ-পর্যালোচনা: ২০২৬
          </p>
        </div>

        <nav
          aria-label="পাদটীকা নেভিগেশন"
          className="flex flex-wrap items-center gap-x-5 gap-y-2.5 text-sm font-bengali-sans text-ash"
        >
          <button
            type="button"
            onClick={() => onNavigate('poems')}
            className="hover:text-parchment transition-colors rounded px-1 py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-brass"
          >
            কবিতা সমগ্র
          </button>
          <button
            type="button"
            onClick={() => onNavigate('biography')}
            className="hover:text-parchment transition-colors rounded px-1 py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-brass"
          >
            জীবন ও সাহিত্য
          </button>
          <button
            type="button"
            onClick={() => onNavigate('essays')}
            className="hover:text-parchment transition-colors rounded px-1 py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-brass"
          >
            পাঠাগার
          </button>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="hover:text-parchment transition-colors rounded px-1 py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-brass"
          >
            তথ্যসূত্র ও সম্পাদনা নীতি
          </button>
        </nav>
      </div>
    </footer>
  );
}
