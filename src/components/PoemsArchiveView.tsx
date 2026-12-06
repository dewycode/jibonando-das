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
      aria-label="কবিতা সংগ্রহ"
      className="bg-[#121617] min-h-[calc(100vh-140px)] py-12 sm:py-16"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="max-w-3xl mb-10">
          <div className="flex items-center gap-3 mb-3">
            <span className="w-8 h-px bg-[#cbb792]/60" aria-hidden="true" />
            <span className="font-bengali-sans text-xs text-[#cbb792]">
              কবিতা সংকলন
            </span>
          </div>
          <h1 className="font-bengali-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#d6c39c] leading-[1.3] mb-3">
            নির্বাচিত কবিতা ও পাঠাগার
          </h1>
          <p className="font-bengali-sans text-[15px] sm:text-base text-[#d8d4cb]/80 leading-[1.8]">
            কবি জীবনানন্দ দাশের কালজয়ী কবিতাসমূহের শুদ্ধ পাঠ। যেকোনো কবিতায় ক্লিক করে মনোযোগী পাঠকক্ষে প্রবেশ করুন।
          </p>
        </div>

        {/* Search & Collection Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 mb-10 border-b border-[#e9e5dc]/10">
          {/* Search Input */}
          <div className="relative w-full lg:max-w-sm">
            <label htmlFor="poem-search-input" className="sr-only">
              কবিতা বা কাব্যগ্রন্থ অনুসন্ধান করুন
            </label>
            <Search
              className="w-4 h-4 text-[#9e9b93] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="poem-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="কবিতা, পঙ্‌ক্তি বা কাব্যগ্রন্থ খুঁজুন..."
              className="w-full pl-10 pr-9 py-2.5 rounded-lg bg-[#1a2022] border border-[#e9e5dc]/15 text-sm font-bengali-sans text-[#ebe3d1] placeholder:text-[#9e9b93] focus:outline-none focus:border-[#cbb792]/70 transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="অনুসন্ধান মুছুন"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#9e9b93] hover:text-[#ebe3d1] p-1"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Collection Filter Tabs */}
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
                  className={`px-3.5 py-1.5 rounded-lg text-[13px] font-bengali-sans whitespace-nowrap shrink-0 transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#cbb792] ${
                    isSelected
                      ? 'bg-[#cbb792] text-[#121617] font-semibold'
                      : 'bg-[#1a2022] text-[#d8d4cb] border border-[#e9e5dc]/12 hover:border-[#cbb792]/40'
                  }`}
                >
                  {collection}
                </button>
              );
            })}
          </div>
        </div>

        {/* Poem Grid */}
        {filteredPoems.length === 0 ? (
          <div className="rounded-[12px] bg-[#181d1f] border border-[#e9e5dc]/12 p-10 text-center max-w-xl mx-auto my-12">
            <p className="font-bengali-serif text-xl text-[#ebe3d1] mb-2">
              কোনো কবিতা পাওয়া যায়নি
            </p>
            <p className="font-bengali-sans text-sm text-[#9e9b93] mb-6">
              অনুসন্ধান শব্দ বা কাব্যগ্রন্থের বাছাই পরিবর্তন করে পুনরায় চেষ্টা করুন।
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-5 py-2 rounded-full border border-[#cbb792]/60 text-sm font-bengali-sans text-[#ebe3d1] hover:bg-[#cbb792] hover:text-[#121617] transition-colors"
            >
              সকল কবিতা দেখুন
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredPoems.map((poem) => (
              <article
                key={poem.slug}
                className="parchment-surface rounded-[12px] p-6 sm:p-7 text-[#1c1b18] border border-[#d6c39c]/35 shadow-xl overflow-hidden flex flex-col justify-between"
              >
                {/* Subtle botanical accent on cards without thumbnails */}
                {!poem.thumbnail && (
                  <KashfulArtwork className="hidden sm:block absolute -right-4 -bottom-4 w-44 h-36 pointer-events-none select-none opacity-45" />
                )}

                <div className="relative z-10 flex flex-col sm:flex-row gap-5 items-start">
                  {poem.thumbnail && (
                    <div className="shrink-0 w-full sm:w-28 md:w-32">
                      <div className="overflow-hidden rounded-[8px] border border-[#1c1b18]/20 bg-[#d8ceb8] aspect-[4/3] sm:aspect-[3/4]">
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
                    <p className="font-bengali-sans text-xs text-[#5c5548] mb-1.5">
                      {poem.collection} · {poem.publicationYear}
                      {poem.textStatus === 'excerpt-verified'
                        ? ' · নির্বাচিত অংশ'
                        : ''}
                    </p>
                    <h2 className="font-bengali-serif text-2xl font-bold text-[#1c1b18] leading-[1.35] mb-3">
                      {poem.title}
                    </h2>
                    <p className="font-bengali-serif text-[15px] text-[#2e2b24] leading-[1.85] whitespace-pre-line mb-4">
                      {poem.excerpt}
                    </p>
                  </div>
                </div>

                <div className="relative z-10 mt-4 pt-3.5 border-t border-[#1c1b18]/12 flex items-center justify-between gap-4">
                  <span className="font-bengali-sans text-xs text-[#5c5548] truncate">
                    {poem.publicationDisplay}
                  </span>
                  <button
                    type="button"
                    onClick={() => onReadPoem(poem.slug)}
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#222628] text-[#ebe3d1] font-bengali-sans text-xs sm:text-sm hover:bg-[#121617] transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1c1b18]"
                  >
                    <span>
                      {poem.textStatus === 'excerpt-verified'
                        ? 'পাঠ ও বিশ্লেষণ পড়ুন'
                        : 'সম্পূর্ণ কবিতা পড়ুন'}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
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
