import React from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Heart,
  Trees,
  Users,
} from 'lucide-react';
import { HERO_CONTENT } from '../data/literaryData';
import { KashfulArtwork } from './BotanicalIllustrations';

interface HeroSectionProps {
  onOpenBiography: () => void;
  onStartReading: () => void;
  onNavigateProjectAction: (
    target: 'poems' | 'project' | 'essays' | 'biography'
  ) => void;
}

export function HeroSection({
  onOpenBiography,
  onStartReading,
  onNavigateProjectAction,
}: HeroSectionProps) {
  return (
    <section
      aria-label="প্রাথমিক পরিচিতি"
      className="relative overflow-hidden bg-[#141819] paper-grain-dark"
    >
      {/* Layer 1: Moonlit Bengal river & top-left hanging foliage backdrop */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <img
          src={HERO_CONTENT.backdropImage}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center opacity-90"
        />
        {/* Left charcoal radial/linear scrim for text legibility while preserving moon & reflection */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(16,19,20,0.88) 0%, rgba(16,19,20,0.68) 32%, rgba(16,19,20,0.14) 56%, rgba(16,19,20,0.18) 78%, rgba(16,19,20,0.45) 100%)',
          }}
        />
        {/* Bottom & top atmospheric depth fade */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(14,17,18,0.45) 0%, rgba(14,17,18,0.0) 28%, rgba(18,22,23,0.42) 70%, #141819 100%)',
          }}
        />
        <div className="absolute inset-0 bg-[#141819]/60 lg:hidden" />
      </div>

      {/* Layer 2: Authentic historical portrait of Jibanananda Das integrated on the right above the bottom dock */}
      <div
        className="hidden lg:block absolute right-[2%] xl:right-[4%] top-[76px] xl:top-[72px] z-[5] pointer-events-none select-none w-[370px] xl:w-[420px]"
        aria-hidden="true"
      >
        <img
          src={HERO_CONTENT.portraitImage}
          alt={HERO_CONTENT.portraitAlt}
          referrerPolicy="no-referrer"
          className="w-full h-auto object-contain"
          style={{
            filter: 'grayscale(100%) contrast(1.08) brightness(0.92) sepia(12%)',
            WebkitMaskImage:
              'linear-gradient(to bottom, rgba(0,0,0,1) 52%, rgba(0,0,0,0.72) 74%, rgba(0,0,0,0) 94%)',
            maskImage:
              'linear-gradient(to bottom, rgba(0,0,0,1) 52%, rgba(0,0,0,0.72) 74%, rgba(0,0,0,0) 94%)',
          }}
        />
      </div>

      {/* Atmospheric charcoal ground fade behind the bottom dock so আমাদের প্রকল্প has crisp contrast */}
      <div
        className="hidden lg:block absolute inset-x-0 bottom-0 h-[310px] z-[8] pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(20,24,25,0) 0%, rgba(20,24,25,0.82) 38%, rgba(20,24,25,0.97) 75%, #141819 100%)',
        }}
        aria-hidden="true"
      />

      {/* Layer 3: Foreground Hero Typography + Bottom Dock */}
      <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12 pt-24 sm:pt-28 lg:pt-28 pb-8 sm:pb-10">
        {/* Hero Split Text Column */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center min-h-[320px] lg:min-h-[370px]">
          <div className="lg:col-span-7 max-w-2xl">
            {/* Eyebrow with flanking horizontal rules */}
            <div className="flex items-center gap-3.5 mb-3">
              <span className="w-10 h-px bg-[#cbb792]/55" aria-hidden="true" />
              <span className="font-bengali-sans text-sm text-[#cbb792]">
                {HERO_CONTENT.eyebrow}
              </span>
              <span className="w-10 h-px bg-[#cbb792]/55" aria-hidden="true" />
            </div>

            {/* Metallic Gold Gradient Display Heading */}
            <h1
              className="font-bengali-serif text-5xl sm:text-6xl lg:text-[74px] font-bold leading-[1.18] mb-4 bg-gradient-to-r from-[#eedcb4] via-[#d3b987] to-[#9c845b] bg-clip-text text-transparent drop-shadow-[0_4px_24px_rgba(0,0,0,0.6)]"
            >
              {HERO_CONTENT.title}
            </h1>

            {/* Mobile Portrait Inset */}
            <div className="lg:hidden my-5 flex justify-center">
              <div className="w-48 sm:w-56 overflow-hidden rounded-full border border-[#cbb792]/25 bg-[#1a2022]/60 pt-3">
                <img
                  src={HERO_CONTENT.portraitImage}
                  alt={HERO_CONTENT.portraitAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-contain grayscale contrast-110 brightness-95"
                />
              </div>
            </div>

            {/* Featured Quote */}
            <blockquote className="mb-7 max-w-xl">
              <p className="font-bengali-serif text-xl sm:text-[23px] text-[#ede9df] leading-[1.7] drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)]">
                “‘{HERO_CONTENT.quoteLines[0]}
                <br />
                {HERO_CONTENT.quoteLines[1]}”
              </p>
            </blockquote>

            {/* Outlined Pill CTA */}
            <div>
              <button
                type="button"
                onClick={onOpenBiography}
                className="inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full border border-[#cbb792]/60 bg-[#141819]/50 text-[#ebe3d1] font-bengali-sans text-[15px] hover:bg-[#cbb792] hover:text-[#121617] hover:border-[#cbb792] shadow-[0_0_24px_rgba(203,183,146,0.12)] transition-all duration-200 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#cbb792]"
              >
                <span>{HERO_CONTENT.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="hidden lg:block lg:col-span-5" aria-hidden="true" />
        </div>

        {/* Bottom Hero Dock: Wide Parchment Book Card (Left) + Borderless 2x2 Project Grid (Right) */}
        <div className="mt-8 lg:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-20">
          {/* Left/Center Wide Parchment Card: রূপসী বাংলা */}
          <article className="lg:col-span-8 parchment-surface rounded-[14px] p-5 sm:p-6 lg:px-7 lg:py-6 text-[#1c1b18] shadow-[0_24px_60px_rgba(0,0,0,0.65)] border border-[#d6c39c]/35 overflow-hidden relative flex flex-col sm:flex-row items-start sm:items-stretch gap-5 sm:gap-6">
            {/* Botanical Kashful Reeds on Lower-Right */}
            <KashfulArtwork className="hidden sm:block absolute right-0 bottom-0 w-72 md:w-80 h-44 pointer-events-none select-none" />

            {/* Vintage রূপসী বাংলা Book Cover (no divider line) */}
            <div className="relative z-10 shrink-0 w-28 sm:w-32 md:w-36 mx-auto sm:mx-0">
              <div className="relative aspect-[3/4] rounded-[4px] overflow-hidden shadow-[4px_8px_22px_rgba(0,0,0,0.35)] border border-[#736754]/30 bg-[#ddd2bc]">
                <img
                  src={HERO_CONTENT.bookCoverImage}
                  alt="রূপসী বাংলা কাব্যগ্রন্থের প্রচ্ছদ"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                {/* Crisp Bengali Cover Typography */}
                <div className="absolute inset-x-0 top-[14%] px-2 text-center pointer-events-none">
                  <p className="font-bengali-serif text-base sm:text-lg font-bold text-[#25211a] tracking-normal drop-shadow-[0_1px_1px_rgba(255,255,255,0.4)]">
                    রূপসী বাংলা
                  </p>
                  <p className="font-bengali-sans text-[9px] text-[#4e4639] mt-0.5">
                    জীবনানন্দ দাশ
                  </p>
                </div>
              </div>
            </div>

            {/* Book Card Content + Bottom-Right Floating Pill Button */}
            <div className="relative z-10 flex-1 min-w-0 flex flex-col justify-between">
              <div>
                <p className="font-bengali-sans text-xs font-medium text-[#696052] mb-1">
                  পাঠের জন্য নির্বাচিত
                </p>
                <h2 className="font-bengali-serif text-3xl sm:text-[34px] font-medium text-[#1e1c18] leading-[1.2] mb-1">
                  রূপসী বাংলা
                </h2>
                <p className="font-bengali-sans text-sm text-[#5d5548] mb-3">
                  জীবনানন্দ দাশ
                </p>

                {/* Inline Metadata Row with Crisp Line Icons */}
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-[13px] font-bengali-sans text-[#3a362e] mb-3.5">
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-[#4a4337]" aria-hidden="true" />
                    <span>কবিতা সংকলন</span>
                  </span>
                  <span className="text-[#8a806f]" aria-hidden="true">
                    |
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#4a4337]" aria-hidden="true" />
                    <span>প্রকাশকাল: ১৯৩৫</span>
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <p className="font-bengali-sans text-sm text-[#2c2923] leading-[1.65] max-w-xs sm:max-w-[300px]">
                  বাংলার প্রকৃতি, মানবজীবন ও নৈঃসঙ্গ্যের এক অনন্য মেলবন্ধন এই কাব্যগ্রন্থে।
                </p>

                <button
                  type="button"
                  onClick={onStartReading}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#242728] text-[#ebe3d1] font-bengali-sans text-sm hover:bg-[#121617] shadow-lg transition-colors duration-200 whitespace-nowrap shrink-0 self-start sm:self-end focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1c1b18]"
                >
                  <span>পড়তে শুরু করুন</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>

          {/* Right Side Borderless 2x2 Project Grid ("আমাদের প্রকল্প") */}
          <div className="lg:col-span-4 px-2 py-2">
            <h2 className="font-bengali-serif text-lg sm:text-xl font-medium text-[#e2ddd2] text-center mb-5">
              আমাদের প্রকল্প
            </h2>

            <div className="grid grid-cols-2 gap-x-5 gap-y-5 max-w-sm mx-auto">
              <button
                type="button"
                onClick={() => onNavigateProjectAction('poems')}
                className="flex flex-col items-center text-center gap-2 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#cbb792] rounded-lg p-1"
              >
                <span className="w-11 h-11 rounded-full border border-[#e9e5dc]/35 bg-[#1b2022]/55 flex items-center justify-center text-[#ebe3d1] group-hover:border-[#cbb792] group-hover:text-[#d6c39c] transition-colors">
                  <BookOpen className="w-5 h-5 stroke-[1.5]" aria-hidden="true" />
                </span>
                <span className="font-bengali-sans text-xs text-[#d8d4cb]/90 leading-[1.4]">
                  ডিজিটাল
                  <br />
                  কবিতা সংরক্ষণ
                </span>
              </button>

              <button
                type="button"
                onClick={() => onNavigateProjectAction('project')}
                className="flex flex-col items-center text-center gap-2 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#cbb792] rounded-lg p-1"
              >
                <span className="w-11 h-11 rounded-full border border-[#e9e5dc]/35 bg-[#1b2022]/55 flex items-center justify-center text-[#ebe3d1] group-hover:border-[#cbb792] group-hover:text-[#d6c39c] transition-colors">
                  <Users className="w-5 h-5 stroke-[1.5]" aria-hidden="true" />
                </span>
                <span className="font-bengali-sans text-xs text-[#d8d4cb]/90 leading-[1.4]">
                  স্বেচ্ছাসেবী
                  <br />
                  সম্প্রদায়
                </span>
              </button>

              <button
                type="button"
                onClick={() => onNavigateProjectAction('essays')}
                className="flex flex-col items-center text-center gap-2 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#cbb792] rounded-lg p-1"
              >
                <span className="w-11 h-11 rounded-full border border-[#e9e5dc]/35 bg-[#1b2022]/55 flex items-center justify-center text-[#ebe3d1] group-hover:border-[#cbb792] group-hover:text-[#d6c39c] transition-colors">
                  <Trees className="w-5 h-5 stroke-[1.5]" aria-hidden="true" />
                </span>
                <span className="font-bengali-sans text-xs text-[#d8d4cb]/90 leading-[1.4]">
                  বাংলা সাহিত্য
                  <br />
                  প্রচারের উদ্যোগ
                </span>
              </button>

              <button
                type="button"
                onClick={() => onNavigateProjectAction('biography')}
                className="flex flex-col items-center text-center gap-2 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#cbb792] rounded-lg p-1"
              >
                <span className="w-11 h-11 rounded-full border border-[#e9e5dc]/35 bg-[#1b2022]/55 flex items-center justify-center text-[#d6c39c] group-hover:border-[#cbb792] transition-colors">
                  <Heart className="w-5 h-5 fill-[#d6c39c]" aria-hidden="true" />
                </span>
                <span className="font-bengali-sans text-xs text-[#d8d4cb]/90 leading-[1.4]">
                  কবিকে জানুন,
                  <br />
                  কবিতাকে বাঁচান
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
