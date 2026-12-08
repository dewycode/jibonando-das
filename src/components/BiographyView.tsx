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
      id="biography-section"
      aria-label="কবির জীবনী ও কালপঞ্জি"
      className="bg-charcoal min-h-screen py-14 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10 space-y-20">
        <header className="max-w-4xl">
          <div className="flex items-center gap-3 mb-3">
            <span className="w-8 h-px bg-brass/65" aria-hidden="true" />
            <span className="font-bengali-sans text-xs font-medium text-brass">
              জীবন ও সাহিত্যপরিচিতি
            </span>
          </div>
          <h1 className="font-bengali-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-brass-light leading-snug mb-6">
            জীবনানন্দ দাশের জীবনী
          </h1>

          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 p-6 rounded-xl bg-charcoal-card border border-paper/12">
            <div>
              <dt className="font-bengali-sans text-xs text-ash mb-1.5">
                জন্ম
              </dt>
              <dd className="font-bengali-serif text-base font-semibold text-parchment tabular-nums">
                {BIOGRAPHY_META.birthDate}
              </dd>
            </div>
            <div>
              <dt className="font-bengali-sans text-xs text-ash mb-1.5">
                প্রয়াণ
              </dt>
              <dd className="font-bengali-serif text-base font-semibold text-parchment tabular-nums">
                {BIOGRAPHY_META.deathDate}
              </dd>
            </div>
            <div>
              <dt className="font-bengali-sans text-xs text-ash mb-1.5">
                জন্মস্থান
              </dt>
              <dd className="font-bengali-serif text-base font-semibold text-parchment">
                {BIOGRAPHY_META.birthPlace}
              </dd>
            </div>
            <div>
              <dt className="font-bengali-sans text-xs text-ash mb-1.5">
                সাহিত্যিক স্বীকৃতি
              </dt>
              <dd className="font-bengali-serif text-sm font-medium text-brass-light leading-bengali-ui tabular-nums">
                {BIOGRAPHY_META.recognition}
              </dd>
            </div>
          </dl>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-6 max-w-3xl">
            <h2 className="font-bengali-serif text-2xl font-semibold text-parchment pb-3 border-b border-paper/12">
              জীবনবৃত্তান্ত
            </h2>
            {BIOGRAPHY_PARAGRAPHS.map((paragraph, index) => (
              <p
                key={index}
                className={`font-bengali-sans text-nav sm:text-base text-fog/95 leading-bengali-prose tabular-nums ${
                  index === 0
                    ? 'first-letter:font-bengali-serif first-letter:text-4xl first-letter:font-bold first-letter:text-brass-light first-letter:float-left first-letter:mr-2.5 first-letter:leading-none'
                    : ''
                }`}
              >
                {paragraph}
              </p>
            ))}
          </div>

          <aside className="lg:col-span-5 rounded-xl bg-charcoal-card border border-paper/12 p-6 sm:p-8">
            <h2 className="font-bengali-serif text-2xl font-semibold text-parchment mb-6">
              জীবন ও কাব্যযাত্রার কালপঞ্জি
            </h2>
            <ol className="space-y-6 border-l border-brass/30 pl-6 ml-1">
              {TIMELINE_EVENTS.map((event) => (
                <li key={event.year} className="relative">
                  <span
                    className="absolute -left-7 top-1.5 w-2.5 h-2.5 rounded-full bg-brass ring-4 ring-charcoal-card"
                    aria-hidden="true"
                  />
                  <p className="font-bengali-sans text-xs font-semibold text-brass mb-1 tabular-nums">
                    {event.year}
                  </p>
                  <h3 className="font-bengali-serif text-lg font-semibold text-parchment mb-1.5 leading-snug">
                    {event.title}
                  </h3>
                  <p className="font-bengali-sans text-sm text-fog/85 leading-bengali-prose mb-1.5">
                    {event.description}
                  </p>
                  <p className="font-bengali-sans text-xs text-ash leading-bengali-ui">
                    সূত্র: {event.source}
                  </p>
                </li>
              ))}
            </ol>
          </aside>
        </div>

        <section aria-label="প্রধান কাব্যগ্রন্থের তালিকা">
          <div className="mb-8 pb-3 border-b border-paper/12">
            <p className="font-bengali-sans text-xs font-medium text-brass mb-1.5">
              গ্রন্থপঞ্জি
            </p>
            <h2 className="font-bengali-serif text-2xl sm:text-3xl font-semibold text-parchment">
              প্রধান কাব্যগ্রন্থের কালানুক্রমিক তালিকা
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {BIBLIOGRAPHY_BOOKS.map((book) => (
              <article
                key={book.id}
                className="parchment-surface editorial-card rounded-xl p-6 text-ink border border-brass-light/35 hover:border-brass/65 flex flex-col justify-between"
              >
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-2 text-xs font-bengali-sans text-sepia mb-2.5">
                    <span className="tabular-nums font-semibold">
                      {book.publicationYear}
                    </span>
                    <span>{book.status}</span>
                  </div>
                  <h3 className="font-bengali-serif text-xl font-bold text-ink mb-2.5 leading-snug">
                    {book.title}
                  </h3>
                  <p className="font-bengali-sans text-sm text-ink-soft leading-bengali-prose">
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
