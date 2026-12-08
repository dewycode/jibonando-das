import React, { useState } from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { ESSAYS } from '../data/literaryData';

interface EssaysViewProps {
  onReadPoem: (slug: string) => void;
}

export function EssaysView({ onReadPoem }: EssaysViewProps) {
  const [selectedSlug, setSelectedSlug] = useState(ESSAYS[0].slug);
  const activeEssay =
    ESSAYS.find((e) => e.slug === selectedSlug) || ESSAYS[0];

  return (
    <section
      id="essays-section"
      aria-label="প্রবন্ধ ও সাহিত্য-বিশ্লেষণ"
      className="bg-charcoal min-h-screen py-14 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10">
        <header className="max-w-3xl mb-12">
          <div className="flex items-center gap-3 mb-3">
            <span className="w-8 h-px bg-brass/65" aria-hidden="true" />
            <span className="font-bengali-sans text-xs font-medium text-brass">
              সাহিত্য-বিশ্লেষণ
            </span>
          </div>
          <h1 className="font-bengali-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-brass-light leading-snug mb-3.5">
            প্রবন্ধ ও কাব্য-আলোচনা
          </h1>
          <p className="font-bengali-sans text-nav sm:text-base text-fog/90 leading-bengali-prose">
            জীবনানন্দ দাশের নিসর্গচেতনা, ইতিহাসবোধ এবং আধুনিক বাংলা কবিতায় তাঁর গভীর প্রভাব নিয়ে সংকলিত বিশ্লেষণ।
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <aside className="lg:col-span-4 space-y-3.5">
            {ESSAYS.map((essay, idx) => {
              const isSelected = essay.slug === activeEssay.slug;
              return (
                <button
                  key={essay.slug}
                  type="button"
                  onClick={() => setSelectedSlug(essay.slug)}
                  aria-current={isSelected ? 'true' : undefined}
                  className={`w-full text-left p-5 rounded-xl border transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brass ${
                    isSelected
                      ? 'bg-charcoal-well border-brass/65 text-parchment'
                      : 'bg-charcoal-card border-paper/12 text-ash hover:border-paper/30 hover:text-fog'
                  }`}
                >
                  <p className="font-bengali-sans text-xs font-medium text-brass mb-1.5 tabular-nums">
                    প্রবন্ধ {idx === 0 ? '১' : '২'} · {essay.readingTime}
                  </p>
                  <h2 className="font-bengali-serif text-lg font-semibold leading-snug mb-1.5">
                    {essay.title}
                  </h2>
                  <p className="font-bengali-sans text-xs text-ash leading-bengali-ui">
                    {essay.subtitle}
                  </p>
                </button>
              );
            })}
          </aside>

          <article className="lg:col-span-8 parchment-surface rounded-2xl px-6 sm:px-10 md:px-14 py-10 sm:py-12 text-ink border border-brass-light/35 shadow-2xl">
            <div className="relative z-10 max-w-2xl">
              <p className="font-bengali-sans text-xs font-medium text-sepia mb-2 tabular-nums">
                সাহিত্য-সমালোচনা · {activeEssay.readingTime}
              </p>
              <h2 className="font-bengali-serif text-2xl sm:text-3xl font-bold text-ink leading-snug mb-2">
                {activeEssay.title}
              </h2>
              <p className="font-bengali-sans text-sm text-sepia leading-bengali-ui mb-6 pb-6 border-b border-ink/15">
                {activeEssay.subtitle}
              </p>

              <blockquote className="my-6 py-4 border-y border-ink/15 text-center">
                <p className="font-bengali-serif text-lg sm:text-xl italic text-ink-soft leading-bengali-verse">
                  “{activeEssay.pullQuote}”
                </p>
              </blockquote>

              <div className="space-y-6 mt-7">
                {activeEssay.paragraphs.map((para, i) => (
                  <p
                    key={i}
                    className={`font-bengali-sans text-nav sm:text-base text-ink-soft leading-bengali-prose ${
                      i === 0
                        ? 'first-letter:font-bengali-serif first-letter:text-4xl first-letter:font-bold first-letter:text-ink first-letter:float-left first-letter:mr-2.5 first-letter:leading-none'
                        : ''
                    }`}
                  >
                    {para}
                  </p>
                ))}
              </div>

              <div className="mt-10 pt-6 border-t border-ink/15">
                <p className="font-bengali-sans text-xs font-semibold text-sepia mb-3 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>প্রবন্ধে উল্লিখিত কবিতাসমূহ পড়ুন:</span>
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {activeEssay.citedPoems.map((poem) => (
                    <button
                      key={poem.slug}
                      type="button"
                      onClick={() => onReadPoem(poem.slug)}
                      className="group inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-charcoal-well text-parchment font-bengali-sans text-xs sm:text-sm hover:bg-charcoal transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-parchment"
                    >
                      <span>{poem.label}</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
