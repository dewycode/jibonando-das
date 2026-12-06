import React from 'react';
import {
  BIBLIOGRAPHY_BOOKS,
  BIOGRAPHY_META,
  BIOGRAPHY_PARAGRAPHS,
  TIMELINE_EVENTS,
} from '../data/literaryData';

export function BiographyView() {
  return (
    <section
      aria-label="কবির জীবনী ও কালপঞ্জি"
      className="bg-[#121617] min-h-[calc(100vh-140px)] py-12 sm:py-16"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12 space-y-16">
        {/* Header + Core Facts */}
        <header className="max-w-4xl">
          <div className="flex items-center gap-3 mb-3">
            <span className="w-8 h-px bg-[#cbb792]/60" aria-hidden="true" />
            <span className="font-bengali-sans text-xs text-[#cbb792]">
              জীবন ও সাহিত্যপরিচিতি
            </span>
          </div>
          <h1 className="font-bengali-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#d6c39c] leading-[1.3] mb-6">
            জীবনানন্দ দাশের জীবনী
          </h1>

          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-5 rounded-[12px] bg-[#181d1f] border border-[#e9e5dc]/12">
            <div>
              <dt className="font-bengali-sans text-xs text-[#9e9b93] mb-1">
                জন্ম
              </dt>
              <dd className="font-bengali-serif text-base font-semibold text-[#ebe3d1]">
                {BIOGRAPHY_META.birthDate}
              </dd>
            </div>
            <div>
              <dt className="font-bengali-sans text-xs text-[#9e9b93] mb-1">
                প্রয়াণ
              </dt>
              <dd className="font-bengali-serif text-base font-semibold text-[#ebe3d1]">
                {BIOGRAPHY_META.deathDate}
              </dd>
            </div>
            <div>
              <dt className="font-bengali-sans text-xs text-[#9e9b93] mb-1">
                জন্মস্থান
              </dt>
              <dd className="font-bengali-serif text-base font-semibold text-[#ebe3d1]">
                {BIOGRAPHY_META.birthPlace}
              </dd>
            </div>
            <div>
              <dt className="font-bengali-sans text-xs text-[#9e9b93] mb-1">
                সাহিত্যিক স্বীকৃতি
              </dt>
              <dd className="font-bengali-serif text-sm font-medium text-[#d6c39c]">
                {BIOGRAPHY_META.recognition}
              </dd>
            </div>
          </dl>
        </header>

        {/* Main Biography & Timeline Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Editorial Biography Prose */}
          <div className="lg:col-span-7 space-y-5 max-w-3xl">
            <h2 className="font-bengali-serif text-2xl font-semibold text-[#ebe3d1] pb-3 border-b border-[#e9e5dc]/10">
              জীবনবৃত্তান্ত
            </h2>
            {BIOGRAPHY_PARAGRAPHS.map((paragraph, index) => (
              <p
                key={index}
                className={`font-bengali-sans text-[15px] sm:text-base text-[#d8d4cb]/90 leading-[1.9] ${
                  index === 0
                    ? 'first-letter:font-bengali-serif first-letter:text-4xl first-letter:font-bold first-letter:text-[#d6c39c] first-letter:float-left first-letter:mr-2.5 first-letter:leading-none'
                    : ''
                }`}
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Chronological Timeline */}
          <aside className="lg:col-span-5 rounded-[12px] bg-[#181d1f] border border-[#e9e5dc]/12 p-6 sm:p-8">
            <h2 className="font-bengali-serif text-2xl font-semibold text-[#ebe3d1] mb-6">
              জীবন ও কাব্যযাত্রার কালপঞ্জি
            </h2>
            <ol className="space-y-6 border-l border-[#cbb792]/30 pl-6 ml-1">
              {TIMELINE_EVENTS.map((event) => (
                <li key={event.year} className="relative">
                  <span
                    className="absolute -left-[29px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#cbb792] ring-4 ring-[#181d1f]"
                    aria-hidden="true"
                  />
                  <p className="font-bengali-sans text-xs font-semibold text-[#cbb792] mb-1 tabular-nums">
                    {event.year}
                  </p>
                  <h3 className="font-bengali-serif text-lg font-semibold text-[#ebe3d1] mb-1">
                    {event.title}
                  </h3>
                  <p className="font-bengali-sans text-sm text-[#d8d4cb]/80 leading-[1.75] mb-1">
                    {event.description}
                  </p>
                  <p className="font-bengali-sans text-xs text-[#9e9b93]">
                    সূত্র: {event.source}
                  </p>
                </li>
              ))}
            </ol>
          </aside>
        </div>

        {/* Chronological Bibliography */}
        <section aria-label="প্রধান কাব্যগ্রন্থের তালিকা">
          <div className="mb-8 pb-3 border-b border-[#e9e5dc]/10">
            <p className="font-bengali-sans text-xs text-[#cbb792] mb-1">
              গ্রন্থপঞ্জি
            </p>
            <h2 className="font-bengali-serif text-2xl sm:text-3xl font-semibold text-[#ebe3d1]">
              প্রধান কাব্যগ্রন্থের কালানুক্রমিক তালিকা
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {BIBLIOGRAPHY_BOOKS.map((book) => (
              <article
                key={book.id}
                className="parchment-surface rounded-[12px] p-5 text-[#1c1b18] border border-[#d6c39c]/30 flex flex-col justify-between"
              >
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-2 text-xs font-bengali-sans text-[#5c5548] mb-2">
                    <span className="tabular-nums font-semibold">
                      {book.publicationYear}
                    </span>
                    <span>{book.status}</span>
                  </div>
                  <h3 className="font-bengali-serif text-xl font-bold text-[#1c1b18] mb-2 leading-[1.35]">
                    {book.title}
                  </h3>
                  <p className="font-bengali-sans text-sm text-[#35322b] leading-[1.75]">
                    {book.note}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
