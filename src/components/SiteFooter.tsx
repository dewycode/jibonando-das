import React from 'react';
import type { NavSection } from './SiteHeader';

interface SiteFooterProps {
  onNavigate: (section: NavSection) => void;
}

export function SiteFooter({ onNavigate }: SiteFooterProps) {
  return (
    <footer className="bg-charcoal-deep border-t border-paper/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10 py-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <p className="font-bengali-serif text-base text-parchment">
            জীবনানন্দ দাশ (১৮৯৯–১৯৫৪) — বাংলা সাহিত্য সংগ্রহশালা
          </p>
          <p className="font-bengali-sans text-xs text-ash leading-relaxed">
            পাঠসূত্র: বাংলাপিডিয়া, বাংলা উইকিপিডিয়া ও বাংলা উইকিসংকলন · সর্বশেষ পাঠ-পর্যালোচনা: ২০২৬
          </p>
        </div>

        <nav
          aria-label="পাদটীকা নেভিগেশন"
          className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-bengali-sans text-ash"
        >
          <button
            type="button"
            onClick={() => onNavigate('poems')}
            className="hover:text-parchment transition-colors focus:outline-none focus-visible:underline"
          >
            কবিতা সমগ্র
          </button>
          <button
            type="button"
            onClick={() => onNavigate('biography')}
            className="hover:text-parchment transition-colors focus:outline-none focus-visible:underline"
          >
            জীবন ও সাহিত্য
          </button>
          <button
            type="button"
            onClick={() => onNavigate('essays')}
            className="hover:text-parchment transition-colors focus:outline-none focus-visible:underline"
          >
            পাঠাগার
          </button>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="hover:text-parchment transition-colors focus:outline-none focus-visible:underline"
          >
            তথ্যসূত্র ও সম্পাদনা নীতি
          </button>
        </nav>
      </div>
    </footer>
  );
}
