import React, { useMemo, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import type { Poem } from '../data/literaryData';
import {
  ALL_COLLECTIONS_FILTER,
  filterPoems,
  getUniqueCollections,
} from '../utils/archiveUtils';
import { KashfulArtwork } from './BotanicalIllustrations';

interface PoemsArchiveViewProps {
  poems: Poem[];
  onReadPoem: (slug: string) => void;
}

export function PoemsArchiveView({ poems, onReadPoem }: PoemsArchiveViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCollection, setSelectedCollection] = useState(
    ALL_COLLECTIONS_FILTER
  );

  const collections = useMemo(
    () => [ALL_COLLECTIONS_FILTER, ...getUniqueCollections(poems)],
    [poems]
  );

  const filteredPoems = useMemo(
    () => filterPoems(poems, searchQuery, selectedCollection),
    [poems, searchQuery, selectedCollection]
  );

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCollection(ALL_COLLECTIONS_FILTER);
  };

  return (
    <section
      id="poems-section"
      aria-label="কবিতা সংগ্রহ"
      className="bg-charcoal min-h-screen py-14 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10">
        <div className="max-w-3xl mb-10">
          <div className="flex items-center gap-3 mb-3">
            <span className="w-8 h-px bg-brass/65" aria-hidden="true" />
            <span className="font-bengali-sans text-xs font-medium text-brass">
              কবিতা সংকলন
            </span>
          </div>
          <h1 className="font-bengali-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-brass-light leading-snug mb-3.5">
            নির্বাচিত কবিতা ও পাঠাগার
          </h1>
          <p className="font-bengali-sans text-nav sm:text-base text-fog/90 leading-bengali-prose">
            জীবনানন্দ দাশের সংকলিত কবিতার পাঠ, রচনাকাল ও প্রকাশসূত্র। যেকোনো কবিতায় ক্লিক করে মূল পাঠ ও টীকা পড়ুন।
          </p>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 mb-10 border-b border-paper/12">
          <div className="relative w-full lg:max-w-sm">
            <label htmlFor="poem-search-input" className="sr-only">
              কবিতা বা কাব্যগ্রন্থ অনুসন্ধান করুন
            </label>
            <Search
              className="w-4 h-4 text-ash absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="poem-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="কবিতা, পঙ্‌ক্তি বা কাব্যগ্রন্থ খুঁজুন..."
              className="w-full pl-10 pr-9 py-2.5 rounded-lg bg-charcoal-card border border-paper/15 text-sm font-bengali-sans text-parchment placeholder:text-ash focus:outline-none focus:border-brass/75 focus:ring-2 focus:ring-brass/30 transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="অনুসন্ধান মুছুন"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-ash hover:text-parchment p-1 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-brass"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div
            role="group"
            aria-label="কাব্যগ্রন্থ অনুযায়ী বাছাই"
            className="flex flex-wrap items-center gap-2"
          >
            {collections.map((collection) => {
              const isSelected = selectedCollection === collection;
              return (
                <button
                  key={collection}
                  type="button"
                  onClick={() => setSelectedCollection(collection)}
                  aria-pressed={isSelected}
                  className={`px-3.5 py-2 rounded-lg text-kicker font-bengali-sans whitespace-nowrap shrink-0 transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-brass ${
                    isSelected
                      ? 'bg-brass text-charcoal font-semibold'
                      : 'bg-charcoal-card text-fog border border-paper/12 hover:border-brass/45'
                  }`}
                >
                  {collection}
                </button>
              );
            })}
          </div>
        </div>

        {filteredPoems.length === 0 ? (
          <div className="rounded-xl bg-charcoal-card border border-paper/12 p-10 text-center max-w-xl mx-auto my-12">
            <p className="font-bengali-serif text-xl text-parchment mb-2">
              কোনো কবিতা পাওয়া যায়নি
            </p>
            <p className="font-bengali-sans text-sm text-ash leading-bengali-prose mb-6">
              অনুসন্ধান শব্দ বা কাব্যগ্রন্থের বাছাই পরিবর্তন করে পুনরায় চেষ্টা করুন।
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-5 py-2.5 rounded-full border border-brass/65 text-sm font-bengali-sans text-parchment hover:bg-brass hover:text-charcoal transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brass"
            >
              সকল কবিতা দেখুন
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-7">
            {filteredPoems.map((poem) => (
              <article
                key={poem.slug}
                className="parchment-surface editorial-card rounded-xl p-6 sm:p-7 text-ink border border-brass-light/35 hover:border-brass/65 shadow-xl overflow-hidden flex flex-col justify-between"
              >
                {!poem.thumbnail && (
                  <KashfulArtwork className="hidden sm:block absolute -right-4 -bottom-4 w-44 h-36 pointer-events-none select-none opacity-45" />
                )}

                <div className="relative z-10 flex flex-col sm:flex-row gap-5 items-start">
                  {poem.thumbnail && (
                    <div className="shrink-0 w-full sm:w-28 md:w-32">
                      <div className="overflow-hidden rounded-lg border border-ink/20 bg-parchment-deep aspect-4/3 sm:aspect-3/4">
                        <img
                          src={poem.thumbnail}
                          alt={poem.thumbnailAlt || poem.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover grayscale contrast-110"
                        />
                      </div>
                    </div>
                  )}

                  <div className="flex-1 min-w-0">
                    <p className="font-bengali-sans text-xs font-medium text-sepia mb-1.5 tabular-nums">
                      {poem.collection} · {poem.publicationYear}
                      {poem.textStatus === 'excerpt-verified'
                        ? ' · নির্বাচিত অংশ'
                        : ''}
                    </p>
                    <h2 className="font-bengali-serif text-2xl font-bold text-ink leading-snug mb-3">
                      {poem.title}
                    </h2>
                    <p className="font-bengali-serif text-base text-ink-soft leading-bengali-verse whitespace-pre-line mb-4">
                      {poem.excerpt}
                    </p>
                  </div>
                </div>

                <div className="relative z-10 mt-4 pt-3.5 border-t border-ink/12 flex items-center justify-between gap-4">
                  <span className="font-bengali-sans text-xs text-sepia truncate tabular-nums">
                    {poem.publicationDisplay}
                  </span>
                  <button
                    type="button"
                    onClick={() => onReadPoem(poem.slug)}
                    className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-charcoal-well text-parchment font-bengali-sans text-xs sm:text-sm hover:bg-charcoal transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-parchment"
                  >
                    <span>
                      {poem.textStatus === 'excerpt-verified'
                        ? 'পাঠ ও বিশ্লেষণ পড়ুন'
                        : 'সম্পূর্ণ কবিতা পড়ুন'}
                    </span>
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
