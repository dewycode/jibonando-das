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
      aria-label="প্রবন্ধ ও সাহিত্য-বিশ্লেষণ"
      className="bg-[#121617] min-h-[calc(100vh-140px)] py-12 sm:py-16"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Page Header */}
        <header className="max-w-3xl mb-10">
          <div className="flex items-center gap-3 mb-3">
            <span className="w-8 h-px bg-[#cbb792]/60" aria-hidden="true" />
            <span className="font-bengali-sans text-xs text-[#cbb792]">
              সাহিত্য-বিশ্লেষণ
            </span>
          </div>
          <h1 className="font-bengali-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#d6c39c] leading-[1.3] mb-3">
            প্রবন্ধ ও কাব্য-আলোচনা
          </h1>
          <p className="font-bengali-sans text-[15px] sm:text-base text-[#d8d4cb]/80 leading-[1.8]">
            জীবনানন্দ দাশের নিসর্গচেতনা, ইতিহাসবোধ এবং আধুনিক বাংলা কবিতায় তাঁর গভীর প্রভাব নিয়ে সংকলিত বিশ্লেষণ।
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Essay Selector Rail */}
          <aside className="lg:col-span-4 space-y-3">
            {ESSAYS.map((essay, idx) => {
              const isSelected = essay.slug === activeEssay.slug;
              return (
                <button
                  key={essay.slug}
                  type="button"
                  onClick={() => setSelectedSlug(essay.slug)}
                  aria-current={isSelected ? 'true' : undefined}
                  className={`w-full text-left p-5 rounded-[12px] border transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#cbb792] ${
                    isSelected
                      ? 'bg-[#1c2224] border-[#cbb792]/60 text-[#ebe3d1]'
                      : 'bg-[#161a1c] border-[#e9e5dc]/10 text-[#9e9b93] hover:border-[#e9e5dc]/25 hover:text-[#d8d4cb]'
                  }`}
                >
                  <p className="font-bengali-sans text-xs text-[#cbb792] mb-1.5">
                    প্রবন্ধ {idx === 0 ? '১' : '২'} · {essay.readingTime}
                  </p>
                  <h2 className="font-bengali-serif text-lg font-semibold leading-[1.45] mb-1">
                    {essay.title}
                  </h2>
                  <p className="font-bengali-sans text-xs text-[#9e9b93] leading-[1.6]">
                    {essay.subtitle}
                  </p>
                </button>
              );
            })}
          </aside>

          {/* Essay Reading Surface */}
          <article className="lg:col-span-8 parchment-surface rounded-[14px] px-6 sm:px-10 md:px-14 py-10 sm:py-12 text-[#1c1b18] border border-[#d6c39c]/35 shadow-2xl">
            <div className="relative z-10 max-w-2xl">
              <p className="font-bengali-sans text-xs text-[#5c5548] mb-2">
                সাহিত্য-সমালোচনা · {activeEssay.readingTime}
              </p>
              <h2 className="font-bengali-serif text-2xl sm:text-3xl font-bold text-[#1c1b18] leading-[1.35] mb-2">
                {activeEssay.title}
              </h2>
              <p className="font-bengali-sans text-sm text-[#4c463b] mb-6 pb-6 border-b border-[#1c1b18]/15">
                {activeEssay.subtitle}
              </p>

              {/* Pull Quote */}
              <blockquote className="my-6 py-4 border-y border-[#1c1b18]/15 text-center">
                <p className="font-bengali-serif text-lg sm:text-xl italic text-[#2e2b24] leading-[1.75]">
                  “{activeEssay.pullQuote}”
                </p>
              </blockquote>

              {/* Essay Paragraphs */}
              <div className="space-y-5 mt-6">
                {activeEssay.paragraphs.map((para, i) => (
                  <p
                    key={i}
                    className={`font-bengali-sans text-[15px] sm:text-base text-[#24221d] leading-[1.9] ${
                      i === 0
                        ? 'first-letter:font-bengali-serif first-letter:text-4xl first-letter:font-bold first-letter:text-[#1c1b18] first-letter:float-left first-letter:mr-2.5 first-letter:leading-none'
                        : ''
                    }`}
                  >
                    {para}
                  </p>
                ))}
              </div>

              {/* Cited Poems Links */}
              <div className="mt-10 pt-6 border-t border-[#1c1b18]/15">
                <p className="font-bengali-sans text-xs font-semibold text-[#5c5548] mb-3 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>প্রবন্ধে উল্লিখিত কবিতাসমূহ পড়ুন:</span>
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {activeEssay.citedPoems.map((poem) => (
                    <button
                      key={poem.slug}
                      type="button"
                      onClick={() => onReadPoem(poem.slug)}
                      className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#222628] text-[#ebe3d1] font-bengali-sans text-xs sm:text-sm hover:bg-[#121617] transition-colors"
                    >
                      <span>{poem.label}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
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
