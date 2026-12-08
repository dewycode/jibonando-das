import React from 'react';
import { ArrowRight } from 'lucide-react';
import {
  BIOGRAPHY_META,
  HERO_CONTENT,
  POEMS,
  SELECTED_QUOTES,
  TIMELINE_EVENTS,
  type Poem,
} from '../data/literaryData';

interface HomeCuratedSectionProps {
  onReadPoem: (slug: string) => void;
  onViewAllPoems: () => void;
  onViewBiography: () => void;
  onViewEssays: () => void;
}

export function HomeCuratedSection({
  onReadPoem,
  onViewAllPoems,
  onViewBiography,
  onViewEssays,
}: HomeCuratedSectionProps) {
  const curatedPoems: Poem[] = POEMS.filter(
    (p) => p.slug !== HERO_CONTENT.featuredPoemSlug
  ).slice(0, 3);

  const previewTimeline = TIMELINE_EVENTS.slice(0, 4);
  const openingQuote = SELECTED_QUOTES[0];

  return (
    <div className="bg-charcoal border-t border-paper/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10 py-16 sm:py-24 space-y-20 sm:space-y-24">
        <section
          aria-label="সাহিত্য-পরিচিতি"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
        >
          <div className="lg:col-span-7">
            <p className="font-bengali-sans text-xs font-medium text-brass mb-2.5">
              কবি পরিচিতি
            </p>
            <h2 className="font-bengali-serif text-2xl sm:text-3xl font-semibold text-parchment leading-snug mb-4">
              হেমন্ত, নিসর্গ ও উত্তর-রবীন্দ্র বাংলা কবিতা
            </h2>
            <p className="font-bengali-sans text-nav sm:text-base text-fog/90 leading-bengali-prose max-w-2xl">
              {HERO_CONTENT.introProse}
            </p>
          </div>
          <div className="lg:col-span-5 border-y border-brass/30 py-7 px-3">
            <blockquote className="font-bengali-serif text-xl sm:text-2xl text-brass-light leading-bengali-verse text-center">
              {openingQuote.lines}
            </blockquote>
            <p className="mt-3 text-center font-bengali-sans text-xs sm:text-kicker text-ash">
              — জীবনানন্দ দাশ ({openingQuote.poemTitle})
            </p>
          </div>
        </section>

        <section id="poems-section" aria-label="নির্বাচিত কবিতাগুচ্ছ">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-4 border-b border-paper/12">
            <div>
              <p className="font-bengali-sans text-xs font-medium text-brass mb-1.5">
                সংকলিত পাঠ
              </p>
              <h2 className="font-bengali-serif text-2xl sm:text-3xl font-semibold text-parchment">
                নির্বাচিত কবিতা
              </h2>
            </div>
            <button
              type="button"
              onClick={onViewAllPoems}
              className="group inline-flex items-center gap-2 font-bengali-sans text-sm text-brass hover:text-parchment transition-colors self-start sm:self-auto whitespace-nowrap rounded px-1.5 py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-brass"
            >
              <span className="tabular-nums">
                সকল কবিতা দেখুন ({POEMS.length.toLocaleString('bn-BD')}টি)
              </span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 max-w-2xl mx-auto lg:max-w-none">
            {curatedPoems.map((poem) => (
              <article
                key={poem.slug}
                className="parchment-surface editorial-card rounded-xl p-6 sm:p-7 text-ink border border-brass-light/35 hover:border-brass/65 flex flex-col justify-between shadow-lg"
              >
                <div className="relative z-10">
                  <p className="font-bengali-sans text-xs font-medium text-sepia mb-2 tabular-nums">
                    {poem.collection} · {poem.publicationYear}
                  </p>
                  <h3 className="font-bengali-serif text-xl sm:text-2xl font-bold text-ink mb-3.5 leading-snug">
                    {poem.title}
                  </h3>
                  <p className="font-bengali-serif text-base sm:text-reader-note text-ink-soft leading-bengali-verse whitespace-pre-line mb-6">
                    {poem.excerpt}
                  </p>
                </div>
                <div className="relative z-10 pt-3.5 border-t border-ink/12 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onReadPoem(poem.slug)}
                    className="group inline-flex items-center gap-2 font-bengali-sans text-sm font-medium text-ink hover:text-sepia-accent transition-colors rounded px-1 py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink"
                  >
                    <span>সম্পূর্ণ কবিতা পড়ুন</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          aria-label="জীবন ও প্রবন্ধ পরিচিতি"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pt-2"
        >
          <div
            id="biography-section"
            className="lg:col-span-7 rounded-xl bg-charcoal-card border border-paper/12 p-6 sm:p-8"
          >
            <div className="flex items-center justify-between gap-4 mb-6">
              <div>
                <p className="font-bengali-sans text-xs font-medium text-brass mb-1.5">
                  কালানুক্রমিক সংক্ষিপ্তসার
                </p>
                <h2 className="font-bengali-serif text-2xl font-semibold text-parchment tabular-nums">
                  জীবন ও সময় ({BIOGRAPHY_META.birthDate} – {BIOGRAPHY_META.deathDate})
                </h2>
              </div>
            </div>

            <div className="space-y-6 border-l border-brass/30 pl-5 ml-1">
              {previewTimeline.map((item) => (
                <div key={item.year} className="relative">
                  <span
                    className="absolute -left-6 top-2 w-2 h-2 rounded-full bg-brass"
                    aria-hidden="true"
                  />
                  <p className="font-bengali-sans text-xs font-semibold text-brass mb-1 tabular-nums">
                    {item.year}
                  </p>
                  <h3 className="font-bengali-serif text-base sm:text-lg font-semibold text-parchment mb-1.5 leading-snug">
                    {item.title}
                  </h3>
                  <p className="font-bengali-sans text-sm text-ash leading-bengali-prose">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-7 pt-4 border-t border-paper/10">
              <button
                type="button"
                onClick={onViewBiography}
                className="group inline-flex items-center gap-2 font-bengali-sans text-sm text-brass hover:text-parchment transition-colors rounded px-1 py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-brass"
              >
                <span>বিস্তারিত জীবনী ও কাব্যগ্রন্থ তালিকা দেখুন</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>

          <div
            id="essays-section"
            className="lg:col-span-5 rounded-xl bg-charcoal-card border border-paper/12 p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <p className="font-bengali-sans text-xs font-medium text-brass mb-1.5">
                সাহিত্য-বিশ্লেষণ
              </p>
              <h2 className="font-bengali-serif text-2xl font-semibold text-parchment mb-5">
                প্রবন্ধ ও আলোচনা
              </h2>
              <div className="space-y-6">
                <div className="pb-5 border-b border-paper/10">
                  <h3 className="font-bengali-serif text-lg font-medium text-brass-light mb-2 leading-snug">
                    জীবনানন্দের কবিতায় প্রকৃতি ও রূপসী বাংলা
                  </h3>
                  <p className="font-bengali-sans text-sm text-ash leading-bengali-prose">
                    হিজল, তমাল, ধানসিড়ি ও লোকায়ত পুরাণের মধ্য দিয়ে বাংলার নিসর্গ কীভাবে তাঁর কবিতায় জীবন্ত সত্তা হয়ে উঠেছে।
                  </p>
                </div>
                <div>
                  <h3 className="font-bengali-serif text-lg font-medium text-brass-light mb-2 leading-snug">
                    নির্জনতা, সময়চেতনা ও আধুনিক বাংলা কবিতা
                  </h3>
                  <p className="font-bengali-sans text-sm text-ash leading-bengali-prose">
                    ইতিহাসবোধ, অস্তিত্বের সংকট এবং রবীন্দ্রোত্তর বাংলা কাব্যভাষায় জীবনানন্দের সুদূরপ্রসারী প্রভাব।
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-7 pt-4 border-t border-paper/10">
              <button
                type="button"
                onClick={onViewEssays}
                className="group inline-flex items-center gap-2 font-bengali-sans text-sm text-brass hover:text-parchment transition-colors rounded px-1 py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-brass"
              >
                <span>প্রবন্ধ পাঠ করুন</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
