import React from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { HERO_CONTENT, PROJECT_INFO, type Poem } from '../data/literaryData';
import { KashfulArtwork } from './BotanicalIllustrations';

interface HeroSectionProps {
  featuredPoem: Poem;
  onExplorePoems: () => void;
  onReadPoem: (slug: string) => void;
  onOpenAbout: () => void;
}

export function HeroSection({
  featuredPoem,
  onExplorePoems,
  onReadPoem,
  onOpenAbout,
}: HeroSectionProps) {
  return (
    <section
      aria-label="প্রাথমিক পরিচিতি"
      className="relative overflow-hidden bg-[#121617] paper-grain-dark"
    >
      {/* Full-bleed atmospheric river + poet portrait artwork */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <img
          src={HERO_CONTENT.portraitImage}
          alt={HERO_CONTENT.portraitAlt}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-right lg:object-[80%_25%] opacity-90"
        />
        {/* Left charcoal radial & linear vignette for effortless Bengali legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #121617 0%, rgba(18,22,23,0.92) 34%, rgba(18,22,23,0.58) 58%, rgba(18,22,23,0.22) 82%, rgba(18,22,23,0.38) 100%)',
          }}
        />
        {/* Top and bottom soft charcoal vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(18,22,23,0.55) 0%, rgba(18,22,23,0.05) 35%, rgba(18,22,23,0.45) 75%, #121617 100%)',
          }}
        />
        {/* Mobile readability scrim so portrait details don't compete behind text on narrow screens */}
        <div className="absolute inset-0 bg-[#121617]/65 lg:hidden" />
      </div>

      {/* Hero Editorial Content */}
      <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12 pt-10 sm:pt-14 lg:pt-16 pb-8 sm:pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-h-[380px] lg:min-h-[430px]">
          {/* Left Column: Text & CTA */}
          <div className="lg:col-span-7 max-w-2xl">
            {/* Eyebrow with flanking rules */}
            <div className="flex items-center gap-3.5 mb-4">
              <span className="w-9 h-px bg-[#cbb792]/60" aria-hidden="true" />
              <span className="font-bengali-sans text-xs sm:text-[13px] tracking-wide text-[#cbb792]">
                {HERO_CONTENT.eyebrow}
              </span>
              <span className="w-9 h-px bg-[#cbb792]/60" aria-hidden="true" />
            </div>

            {/* Display Heading */}
            <h1 className="font-bengali-serif text-4xl sm:text-5xl lg:text-[64px] font-bold text-[#d6c39c] leading-[1.2] mb-3 drop-shadow-[0_2px_18px_rgba(0,0,0,0.65)]">
              {HERO_CONTENT.title}
            </h1>

            {/* Subtitle */}
            <p className="font-bengali-sans text-base sm:text-lg text-[#d8d4cb]/90 leading-[1.7] mb-6">
              {HERO_CONTENT.subtitle}
            </p>

            {/* Featured Poetic Quote */}
            <blockquote className="mb-8 w-fit max-w-full">
              <p className="font-bengali-serif text-lg sm:text-[21px] text-[#ebe3d1] leading-[1.85]">
                <span className="text-[#cbb792]/80 mr-1">“</span>
                {HERO_CONTENT.quoteLines[0]}
                <br />
                {HERO_CONTENT.quoteLines[1]}
                <span className="text-[#cbb792]/80 ml-1">”</span>
              </p>
              <footer className="mt-2 text-right font-bengali-serif text-sm text-[#cbb792]">
                {HERO_CONTENT.quoteAttribution}
              </footer>
            </blockquote>

            {/* Outlined Pill CTA */}
            <div>
              <button
                type="button"
                onClick={onExplorePoems}
                className="inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full border border-[#cbb792]/65 bg-[#121617]/50 text-[#ebe3d1] font-bengali-sans text-[15px] hover:bg-[#cbb792] hover:text-[#121617] hover:border-[#cbb792] transition-all duration-200 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#cbb792]"
              >
                <span>{HERO_CONTENT.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right column reserved for portrait breathing space on desktop */}
          <div className="hidden lg:block lg:col-span-5" aria-hidden="true" />
        </div>

        {/* Bottom Hero Dock: Wide Parchment Card + Volunteer Initiative Card */}
        <div className="mt-8 lg:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left/Center Wide Parchment Card */}
          <article className="lg:col-span-8 parchment-surface rounded-[12px] p-5 sm:p-6 shadow-[0_18px_48px_rgba(0,0,0,0.45)] border border-[#d6c39c]/30 overflow-hidden flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-6">
            {/* Botanical Kashful Line-Art Illustration on right */}
            <KashfulArtwork className="hidden sm:block absolute right-0 bottom-0 w-56 h-44 pointer-events-none select-none opacity-80" />

            {/* Framed Grayscale Landscape Thumbnail */}
            <div className="relative z-10 shrink-0 w-full sm:w-36 md:w-40">
              <div className="overflow-hidden rounded-[8px] border border-[#1c1b18]/20 bg-[#d8ceb8] shadow-sm aspect-[4/3] sm:aspect-[4/4]">
                <img
                  src={featuredPoem.thumbnail}
                  alt={featuredPoem.thumbnailAlt || featuredPoem.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale contrast-110"
                />
              </div>
            </div>

            {/* Thin Vertical Divider */}
            <div
              className="hidden sm:block relative z-10 w-px self-stretch bg-[#1c1b18]/15"
              aria-hidden="true"
            />

            {/* Card Text & Interactive Action */}
            <div className="relative z-10 flex-1 min-w-0 pr-0 sm:pr-20">
              <p className="font-bengali-sans text-xs font-medium text-[#5c5548] mb-1">
                তাঁরই কবিতা
              </p>
              <h2 className="font-bengali-serif text-2xl sm:text-[28px] font-bold text-[#1c1b18] leading-[1.3] mb-1.5">
                {featuredPoem.title}
              </h2>
              <p className="font-bengali-sans text-xs text-[#5c5548] mb-3">
                {featuredPoem.publicationDisplay}
              </p>
              <p className="font-bengali-serif text-sm sm:text-[15px] text-[#2e2b24] leading-[1.8] whitespace-pre-line mb-4">
                {featuredPoem.excerpt}
              </p>
              <button
                type="button"
                onClick={() => onReadPoem(featuredPoem.slug)}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#222628] text-[#ebe3d1] font-bengali-sans text-sm hover:bg-[#121617] transition-colors duration-200 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1c1b18]"
              >
                <span>সম্পূর্ণ কবিতা পড়ুন</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </article>

          {/* Right Side Volunteer Initiative Card */}
          <button
            type="button"
            onClick={onOpenAbout}
            className="lg:col-span-4 text-center rounded-[12px] bg-[#171c1e]/85 backdrop-blur-md border border-[#e9e5dc]/15 hover:border-[#cbb792]/45 p-6 flex flex-col items-center justify-center gap-3.5 transition-all duration-200 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#cbb792]"
          >
            <span className="font-bengali-sans text-sm text-[#cbb792] tracking-normal">
              {PROJECT_INFO.volunteerTitle}
            </span>
            <div className="w-12 h-12 rounded-full border border-[#cbb792]/35 bg-[#cbb792]/5 flex items-center justify-center text-[#d6c39c] group-hover:scale-105 transition-transform duration-200">
              <BookOpen className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <p className="font-bengali-serif text-[17px] font-medium text-[#ebe3d1] leading-[1.5]">
                {PROJECT_INFO.volunteerSubtitle}
              </p>
              <p className="font-bengali-serif italic text-xs text-[#9e9b93]">
                {PROJECT_INFO.volunteerCaption}
              </p>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
