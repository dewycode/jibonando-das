import React from 'react';
import { ArrowRight, BookMarked, ExternalLink } from 'lucide-react';
import {
  PROJECT_INFO,
  SELECTED_QUOTES,
  SOURCES,
} from '../data/literaryData';

interface AboutProjectViewProps {
  onReadPoem: (slug: string) => void;
}

export function AboutProjectView({ onReadPoem }: AboutProjectViewProps) {
  return (
    <section
      id="about-section"
      aria-label="এই সংগ্রহশালা সম্পর্কে ও তথ্যসূত্র"
      className="bg-charcoal min-h-screen py-14 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10 space-y-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-5 max-w-3xl">
            <div className="flex items-center gap-3 mb-2">
              <span className="w-8 h-px bg-brass/65" aria-hidden="true" />
              <span className="font-bengali-sans text-xs font-medium text-brass">
                সংকলন ও সম্পাদনা
              </span>
            </div>
            <h1 className="font-bengali-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-brass-light leading-snug">
              {PROJECT_INFO.title}
            </h1>
            {PROJECT_INFO.description.map((para, idx) => (
              <p
                key={idx}
                className="font-bengali-sans text-nav sm:text-base text-fog/95 leading-bengali-prose"
              >
                {para}
              </p>
            ))}

            <div className="pt-6 border-t border-paper/12">
              <h2 className="font-bengali-serif text-xl sm:text-2xl font-semibold text-parchment mb-4">
                সম্পাদনা ও পাঠ যাচাই নীতি
              </h2>
              <ul className="space-y-3.5 font-bengali-sans text-sm sm:text-nav text-fog/90 leading-bengali-prose">
                {PROJECT_INFO.editorialPolicy.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span
                      className="mt-2.5 w-1.5 h-1.5 rounded-full bg-brass shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="lg:col-span-5 parchment-surface rounded-xl p-6 sm:p-8 text-ink border border-brass-light/35 shadow-xl">
            <div className="relative z-10 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-medium font-bengali-sans text-sepia">
                <BookMarked
                  className="w-4 h-4 text-sepia-accent"
                  aria-hidden="true"
                />
                <span>{PROJECT_INFO.volunteerTitle}</span>
              </div>
              <h2 className="font-bengali-serif text-2xl font-bold text-ink">
                {PROJECT_INFO.volunteerSubtitle}
              </h2>
              <p className="font-bengali-sans text-sm text-ink-soft leading-bengali-prose">
                মূল সংস্করণের পাঠ বা তথ্যসূত্র সংশোধনে নিম্নোক্ত ক্ষেত্রে তথ্যগত সংশোধনী গ্রহণ করা হয়:
              </p>
              <ul className="space-y-3 font-bengali-sans text-sm text-ink-soft leading-bengali-prose">
                {PROJECT_INFO.contributionNote.map((note, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 w-1.5 h-1.5 rounded-full bg-sepia shrink-0"
                      aria-hidden="true"
                    />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
              <p className="pt-3 border-t border-ink/12 font-bengali-serif text-sm text-sepia leading-bengali-ui">
                {PROJECT_INFO.volunteerCaption}
              </p>
            </div>
          </aside>
        </div>

        <section aria-label="নির্বাচিত পঙ্‌ক্তি">
          <div className="mb-6 pb-3 border-b border-paper/12">
            <p className="font-bengali-sans text-xs font-medium text-brass mb-1.5">
              উদ্ধৃতি সংগ্রহ
            </p>
            <h2 className="font-bengali-serif text-2xl sm:text-3xl font-semibold text-parchment">
              কবিতা ও প্রবন্ধ থেকে স্মরণীয় পঙ্‌ক্তি
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {SELECTED_QUOTES.map((quote) => (
              <blockquote
                key={quote.id}
                className="editorial-card rounded-xl bg-charcoal-card border border-paper/12 hover:border-brass/40 p-6 flex flex-col justify-between gap-4"
              >
                <p className="font-bengali-serif text-base sm:text-reader-note text-parchment leading-bengali-verse whitespace-pre-line">
                  {quote.lines}
                </p>
                <footer className="pt-3 border-t border-paper/10 flex items-center justify-between gap-2 text-xs font-bengali-sans text-ash">
                  <span>
                    {quote.poemTitle} · {quote.collection}
                  </span>
                  {quote.poemSlug && (
                    <button
                      type="button"
                      onClick={() => onReadPoem(quote.poemSlug!)}
                      className="group inline-flex items-center gap-1 text-brass hover:text-parchment transition-colors shrink-0 rounded px-1 py-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-brass"
                    >
                      <span>পড়ুন</span>
                      <ArrowRight
                        className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </button>
                  )}
                </footer>
              </blockquote>
            ))}
          </div>
        </section>

        <section aria-label="তথ্যসূত্র">
          <div className="mb-6 pb-3 border-b border-paper/12">
            <p className="font-bengali-sans text-xs font-medium text-brass mb-1.5">
              গ্রন্থ ও ডিজিটাল আর্কাইভ সূত্র
            </p>
            <h2 className="font-bengali-serif text-2xl sm:text-3xl font-semibold text-parchment">
              তথ্যসূত্র
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5">
            {SOURCES.map((source) => (
              <a
                key={source.url}
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-card p-5 rounded-xl bg-charcoal-card border border-paper/12 hover:border-brass/55 transition-all duration-200 flex items-start justify-between gap-4 group focus:outline-none focus-visible:ring-2 focus-visible:ring-brass"
              >
                <div>
                  <h3 className="font-bengali-serif text-base font-semibold text-parchment group-hover:text-brass-light transition-colors mb-1.5 leading-snug">
                    {source.title}
                  </h3>
                  <p className="font-bengali-sans text-sm text-ash leading-bengali-prose">
                    {source.description}
                  </p>
                </div>
                <ExternalLink
                  className="w-4 h-4 text-brass shrink-0 mt-1 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
