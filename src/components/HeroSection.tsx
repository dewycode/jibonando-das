import React from 'react';
import { ArrowRight, BookOpen, Calendar } from 'lucide-react';
import {
  BIBLIOGRAPHY_BOOKS,
  ESSAYS,
  HERO_CONTENT,
  POEMS,
  SOURCES,
} from '../data/literaryData';
import type { NavSection } from '../utils/navigation';

interface HeroSectionProps {
  onStartReading: () => void;
  onNavigateArchiveSection: (target: NavSection) => void;
}

export function HeroSection({
  onStartReading,
  onNavigateArchiveSection,
}: HeroSectionProps) {
  return (
    <section
      id="hero-section"
      aria-label="প্রাথমিক পরিচিতি"
      className="relative overflow-hidden bg-charcoal-stage paper-grain-dark"
    >
      {/* Continuous atmospheric hero scene: sky, moon, river, right-bank tree, integrated portrait, foreground bushes */}
      <div className="relative pt-24 sm:pt-28 lg:pt-28 pb-4 sm:pb-6 lg:pb-12">
        {/* Layer 1–3: Rebuilt full-bleed moonlit river & right-bank tree scenery, mist, and contrast vignettes */}
        <div
          className="absolute inset-0 pointer-events-none select-none z-1 overflow-hidden"
          aria-hidden="true"
        >
          <img
            src={HERO_CONTENT.backdropImage}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full hero-backdrop-pos opacity-95"
          />
          <div className="hidden lg:block absolute inset-0 hero-vignette-horizontal" />
          <div className="lg:hidden absolute inset-0 hero-mobile-top-scrim" />
          <div className="absolute inset-0 hero-vignette-vertical" />
          <div className="absolute inset-0 hero-mist-band" />
        </div>

        {/* Layer 4 (text column, positioned left on desktop and cleanly above portrait on mobile) */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-start lg:min-h-104 xl:min-h-112">
            <div className="lg:col-span-6 max-w-xl lg:pb-12">
              <div className="flex items-center gap-3.5 mb-3">
                <span className="w-10 h-px bg-brass/65" aria-hidden="true" />
                <span className="font-bengali-sans text-xs sm:text-sm text-brass tabular-nums">
                  {HERO_CONTENT.eyebrow}
                </span>
                <span className="w-10 h-px bg-brass/65" aria-hidden="true" />
              </div>

              <h1 className="font-bengali-serif text-5xl sm:text-6xl lg:text-hero font-bold leading-tight mb-3 bg-gradient-to-r from-brass-glow via-brass-light to-brass-dark bg-clip-text text-transparent drop-shadow-md">
                {HERO_CONTENT.title}
              </h1>

              <p className="font-bengali-sans text-sm sm:text-base text-fog/95 leading-bengali-ui mb-5 drop-shadow">
                {HERO_CONTENT.subtitle}
              </p>

              <blockquote className="mb-7 max-w-md">
                <p className="font-bengali-serif text-lg sm:text-quote text-parchment leading-bengali-verse drop-shadow">
                  “{HERO_CONTENT.quoteLines[0]}
                  <br />
                  {HERO_CONTENT.quoteLines[1]}”
                </p>
                <footer className="mt-2 font-bengali-sans text-xs sm:text-kicker text-ash text-right max-w-xs">
                  {HERO_CONTENT.quoteAttribution}
                </footer>
              </blockquote>

              <div>
                <button
                  type="button"
                  onClick={() => onNavigateArchiveSection('poems')}
                  className="group inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full border border-brass/70 bg-charcoal-stage/70 text-parchment font-bengali-sans text-nav hover:bg-brass hover:text-charcoal-stage hover:border-brass shadow-md transition-all duration-200 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-brass focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal-stage"
                >
                  <span>{HERO_CONTENT.ctaLabel}</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Layer 5: Authentic portrait integrated directly into the landscape (no circle, no border) */}
        <div
          className="
            relative z-5 pointer-events-none select-none
            ml-auto mt-2 -mr-2 w-68 h-76
            sm:-mt-4 sm:mr-2 sm:w-84 sm:h-92
            lg:mt-0 lg:mr-0 lg:h-auto lg:absolute lg:right-6 xl:right-12 lg:top-16 xl:top-14 lg:w-112 xl:w-120
          "
        >
          <img
            src={HERO_CONTENT.portraitImage}
            alt={HERO_CONTENT.portraitAlt}
            referrerPolicy="no-referrer"
            className="w-full h-full lg:h-auto object-contain object-bottom hero-portrait-photo"
          />

          {/* Natural foreground riverside bushes tucking in the cropped lower-left shoulder edge */}
          <div
            className="absolute bottom-3 sm:bottom-4 lg:bottom-8 -left-28 sm:-left-32 lg:-left-40 xl:-left-44 w-56 sm:w-68 lg:w-88 xl:w-96 h-44 sm:h-52 lg:h-64 xl:h-68 z-2 pointer-events-none select-none"
            aria-hidden="true"
          >
            <img
              src={HERO_CONTENT.foregroundBushesImage}
              alt=""
              referrerPolicy="no-referrer"
              className="w-full h-full hero-left-shoulder-bushes"
            />
          </div>
        </div>

        {/* Layer 6: Photographic foreground riverbank bushes & reeds emerging gently over lower clothing */}
        <div
          className="absolute right-0 bottom-0 w-80 sm:w-104 lg:w-184 xl:w-204 h-44 sm:h-52 lg:h-68 z-7 pointer-events-none select-none overflow-hidden"
          aria-hidden="true"
        >
          <img
            src={HERO_CONTENT.foregroundBushesImage}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full hero-foreground-bushes opacity-95"
          />
        </div>

        <div
          className="absolute inset-x-0 bottom-0 h-16 lg:h-20 z-8 pointer-events-none hero-shoreline-fade"
          aria-hidden="true"
        />
      </div>

      {/* Feature Card & Archive Summary positioned cleanly along the shoreline */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-8 lg:px-10 -mt-8 sm:-mt-10 lg:-mt-12 pb-12 sm:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <article className="lg:col-span-8 parchment-surface editorial-card rounded-2xl p-6 sm:p-7 lg:px-8 lg:py-7 text-ink shadow-2xl border border-brass-light/40 hover:border-brass/65 overflow-hidden relative flex flex-col sm:flex-row items-start sm:items-stretch gap-5 sm:gap-7">
            <div
              className="hidden sm:block absolute right-0 bottom-0 w-72 md:w-84 h-full pointer-events-none select-none z-1"
              aria-hidden="true"
            >
              <img
                src={HERO_CONTENT.kashfulImage}
                alt=""
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-right-bottom mix-blend-multiply opacity-85"
                style={{
                  WebkitMaskImage:
                    'linear-gradient(to left, rgba(0,0,0,1) 35%, rgba(0,0,0,0.6) 65%, rgba(0,0,0,0) 95%)',
                  maskImage:
                    'linear-gradient(to left, rgba(0,0,0,1) 35%, rgba(0,0,0,0.6) 65%, rgba(0,0,0,0) 95%)',
                }}
              />
            </div>

            <div className="relative z-10 shrink-0 w-28 sm:w-32 md:w-36 mx-auto sm:mx-0">
              <div className="relative aspect-3/4 rounded overflow-hidden shadow-lg border border-sepia/30 bg-parchment-deep">
                <img
                  src={HERO_CONTENT.bookCoverImage}
                  alt="রূপসী বাংলা কাব্যগ্রন্থের প্রচ্ছদ"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 top-5 px-2 text-center pointer-events-none">
                  <p className="font-bengali-serif text-base sm:text-lg font-bold text-ink drop-shadow-xs">
                    রূপসী বাংলা
                  </p>
                  <p className="font-bengali-sans text-cover-sub text-sepia mt-0.5">
                    জীবনানন্দ দাশ
                  </p>
                </div>
              </div>
            </div>

            <div className="relative z-10 flex-1 min-w-0 flex flex-col justify-between">
              <div>
                <p className="font-bengali-sans text-xs font-medium text-sepia mb-1.5">
                  পাঠের জন্য নির্বাচিত
                </p>
                <h2 className="font-bengali-serif text-3xl sm:text-book font-medium text-ink leading-tight mb-1">
                  রূপসী বাংলা
                </h2>
                <p className="font-bengali-sans text-sm text-sepia mb-3.5">
                  জীবনানন্দ দাশ
                </p>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-kicker font-bengali-sans text-ink-soft mb-4 tabular-nums">
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen
                      className="w-3.5 h-3.5 text-sepia"
                      aria-hidden="true"
                    />
                    <span>কবিতা সংকলন</span>
                  </span>
                  <span className="text-sepia/70" aria-hidden="true">
                    |
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar
                      className="w-3.5 h-3.5 text-sepia"
                      aria-hidden="true"
                    />
                    <span>রচনা: ১৯৩৪ · প্রকাশ: ১৯৫৭</span>
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <p className="font-bengali-sans text-sm text-ink-soft leading-bengali-prose max-w-xs">
                  ১৯৩৪ সালে রচিত ও ১৯৫৭ সালে প্রকাশিত সনেট সংকলনে গ্রামবাংলার নদী, পাখি ও লোকায়ত অনুষঙ্গ উঠে এসেছে।
                </p>

                <button
                  type="button"
                  onClick={onStartReading}
                  className="group inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-charcoal-well text-parchment font-bengali-sans text-sm hover:bg-charcoal shadow-lg transition-all duration-200 whitespace-nowrap shrink-0 self-start sm:self-end focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-parchment"
                >
                  <span>পড়তে শুরু করুন</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </article>

          <div className="lg:col-span-4 px-2 py-2 lg:pt-8">
            <h2 className="font-bengali-serif text-lg sm:text-xl font-medium text-paper text-center mb-4">
              এই সংগ্রহশালা সম্পর্কে
            </h2>

            <div className="grid grid-cols-2 gap-x-5 gap-y-4 max-w-sm mx-auto text-center mb-5">
              <button
                type="button"
                onClick={() => onNavigateArchiveSection('poems')}
                className="rounded-lg py-2.5 px-2 hover:bg-paper/5 border border-transparent hover:border-brass/25 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brass"
              >
                <span className="block font-bengali-serif text-xl font-semibold text-brass-light tabular-nums">
                  {POEMS.length.toLocaleString('bn-BD')}টি
                </span>
                <span className="block font-bengali-sans text-xs text-fog/95 mt-0.5 leading-bengali-ui">
                  নির্বাচিত কবিতা
                </span>
              </button>

              <button
                type="button"
                onClick={() => onNavigateArchiveSection('biography')}
                className="rounded-lg py-2.5 px-2 hover:bg-paper/5 border border-transparent hover:border-brass/25 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brass"
              >
                <span className="block font-bengali-serif text-xl font-semibold text-brass-light tabular-nums">
                  {BIBLIOGRAPHY_BOOKS.length.toLocaleString('bn-BD')}টি
                </span>
                <span className="block font-bengali-sans text-xs text-fog/95 mt-0.5 leading-bengali-ui">
                  কাব্যগ্রন্থের তালিকা
                </span>
              </button>

              <button
                type="button"
                onClick={() => onNavigateArchiveSection('essays')}
                className="rounded-lg py-2.5 px-2 hover:bg-paper/5 border border-transparent hover:border-brass/25 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brass"
              >
                <span className="block font-bengali-serif text-xl font-semibold text-brass-light tabular-nums">
                  {ESSAYS.length.toLocaleString('bn-BD')}টি
                </span>
                <span className="block font-bengali-sans text-xs text-fog/95 mt-0.5 leading-bengali-ui">
                  প্রবন্ধ ও আলোচনা
                </span>
              </button>

              <button
                type="button"
                onClick={() => onNavigateArchiveSection('about')}
                className="rounded-lg py-2.5 px-2 hover:bg-paper/5 border border-transparent hover:border-brass/25 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brass"
              >
                <span className="block font-bengali-serif text-xl font-semibold text-brass-light tabular-nums">
                  {SOURCES.length.toLocaleString('bn-BD')}টি
                </span>
                <span className="block font-bengali-sans text-xs text-fog/95 mt-0.5 leading-bengali-ui">
                  প্রাথমিক তথ্যসূত্র
                </span>
              </button>
            </div>

            <div className="text-center">
              <button
                type="button"
                onClick={() => onNavigateArchiveSection('about')}
                className="group inline-flex items-center gap-1.5 font-bengali-sans text-xs text-brass hover:text-parchment transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brass rounded px-2 py-1"
              >
                <span>সম্পাদনা নীতি ও পাঠসূত্র</span>
                <ArrowRight
                  className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
