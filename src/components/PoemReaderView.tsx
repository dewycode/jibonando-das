import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Moon,
  Sun,
} from 'lucide-react';
import type { Poem } from '../data/literaryData';
import {
  clampFontSize,
  DEFAULT_READER_FONT_SIZE,
  getAdjacentPoems,
} from '../utils/archiveUtils';

interface PoemReaderViewProps {
  poem: Poem;
  allPoems: Poem[];
  onBackToArchive: () => void;
  onSelectPoem: (slug: string) => void;
}

export function PoemReaderView({
  poem,
  allPoems,
  onBackToArchive,
  onSelectPoem,
}: PoemReaderViewProps) {
  const [readerTheme, setReaderTheme] = useState<'parchment' | 'dark'>(
    'parchment'
  );
  const [fontSize, setFontSize] = useState<number>(DEFAULT_READER_FONT_SIZE);

  const { prev, next } = getAdjacentPoems(allPoems, poem.slug);
  const isParchment = readerTheme === 'parchment';

  const decreaseFont = () =>
    setFontSize((prevSize) => clampFontSize(prevSize - 2));
  const increaseFont = () =>
    setFontSize((prevSize) => clampFontSize(prevSize + 2));

  return (
    <section
      aria-label={`কবিতা পাঠকক্ষ: ${poem.title}`}
      className="bg-charcoal min-h-screen py-10 sm:py-14"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-4 border-b border-paper/12">
          <button
            type="button"
            onClick={onBackToArchive}
            className="group inline-flex items-center gap-2 font-bengali-sans text-sm text-fog hover:text-brass transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-brass rounded px-1.5 py-1.5"
          >
            <ArrowLeft
              className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1"
              aria-hidden="true"
            />
            <span>কবিতা সংগ্রহে ফিরুন</span>
          </button>

          <div className="flex items-center gap-3">
            <div
              role="group"
              aria-label="অক্ষরের আকার পরিবর্তন"
              className="inline-flex items-center rounded-lg bg-charcoal-card border border-paper/15 p-1"
            >
              <button
                type="button"
                onClick={decreaseFont}
                aria-label="অক্ষর ছোট করুন"
                className="px-2.5 py-1.5 text-xs font-medium font-bengali-sans text-fog hover:text-parchment hover:bg-paper/10 rounded transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brass"
              >
                A-
              </button>
              <span
                className="px-2 text-xs text-ash tabular-nums select-none"
                aria-live="polite"
              >
                {fontSize}px
              </span>
              <button
                type="button"
                onClick={increaseFont}
                aria-label="অক্ষর বড় করুন"
                className="px-2.5 py-1.5 text-xs font-medium font-bengali-sans text-fog hover:text-parchment hover:bg-paper/10 rounded transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brass"
              >
                A+
              </button>
            </div>

            <button
              type="button"
              onClick={() =>
                setReaderTheme((t) => (t === 'parchment' ? 'dark' : 'parchment'))
              }
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-charcoal-card border border-paper/15 text-xs sm:text-sm font-bengali-sans text-fog hover:border-brass/55 transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-brass"
            >
              {isParchment ? (
                <>
                  <Moon className="w-3.5 h-3.5 text-brass" aria-hidden="true" />
                  <span>অন্ধকার পাঠ</span>
                </>
              ) : (
                <>
                  <Sun className="w-3.5 h-3.5 text-brass" aria-hidden="true" />
                  <span>পার্চমেন্ট পাতা</span>
                </>
              )}
            </button>
          </div>
        </div>

        <article
          className={`rounded-2xl px-6 sm:px-12 md:px-16 py-10 sm:py-14 transition-colors duration-200 ${
            isParchment
              ? 'parchment-surface text-ink border border-brass-light/40 shadow-2xl'
              : 'bg-charcoal-nav text-paper border border-paper/12 shadow-2xl'
          }`}
        >
          <div className="relative z-10 max-w-2xl mx-auto">
            <header
              className={`text-center pb-8 mb-8 border-b ${
                isParchment ? 'border-ink/15' : 'border-paper/12'
              }`}
            >
              <p
                className={`font-bengali-sans text-xs sm:text-sm mb-2.5 tabular-nums ${
                  isParchment ? 'text-sepia' : 'text-brass'
                }`}
              >
                {poem.publicationDisplay}
                {poem.textStatus === 'excerpt-verified'
                  ? ' · নির্বাচিত অংশ'
                  : ''}
              </p>
              <h1
                className={`font-bengali-serif text-3xl sm:text-4xl font-bold leading-snug mb-3 ${
                  isParchment ? 'text-ink' : 'text-brass-light'
                }`}
              >
                {poem.title}
              </h1>
              <p
                className={`font-bengali-serif text-sm ${
                  isParchment ? 'text-sepia' : 'text-ash'
                }`}
              >
                জীবনানন্দ দাশ
              </p>
            </header>

            <div className="my-8 sm:my-10">
              <div
                style={{ fontSize: `${fontSize}px` }}
                className={`w-fit max-w-full mx-auto font-bengali-serif leading-bengali-verse whitespace-pre-line break-words ${
                  isParchment ? 'text-ink' : 'text-parchment'
                }`}
              >
                {poem.text}
              </div>
            </div>

            {poem.editorialNote && (
              <div
                className={`mt-8 p-4 sm:p-5 rounded-lg border text-sm font-bengali-sans leading-bengali-prose ${
                  isParchment
                    ? 'bg-parchment-deep/75 border-ink/15 text-ink-soft'
                    : 'bg-charcoal-well border-brass/25 text-fog'
                }`}
              >
                <p className="font-semibold mb-1.5">সম্পাদকীয় টীকা:</p>
                <p>{poem.editorialNote}</p>
              </div>
            )}

            <aside
              className={`mt-10 pt-8 border-t ${
                isParchment ? 'border-ink/15' : 'border-paper/12'
              }`}
            >
              <h2
                className={`font-bengali-sans text-xs font-semibold tracking-wide mb-2.5 ${
                  isParchment ? 'text-sepia' : 'text-brass'
                }`}
              >
                সংক্ষিপ্ত মূলভাব ও পাঠ-প্রসঙ্গ
              </h2>
              <p
                className={`font-bengali-sans text-sm sm:text-nav leading-bengali-prose mb-5 ${
                  isParchment ? 'text-ink-soft' : 'text-fog/95'
                }`}
              >
                {poem.introduction}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-bengali-sans tabular-nums">
                <span className={isParchment ? 'text-sepia' : 'text-ash'}>
                  পাঠসূত্র: {poem.sourceEdition}
                </span>
                <a
                  href={poem.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 underline underline-offset-4 rounded px-1 py-0.5 focus:outline-none focus-visible:ring-2 ${
                    isParchment
                      ? 'text-ink-soft hover:text-ink focus-visible:ring-ink'
                      : 'text-brass hover:text-parchment focus-visible:ring-brass'
                  }`}
                >
                  <span>উৎস যাচাই করুন</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            </aside>
          </div>
        </article>

        <nav
          aria-label="কবিতা পরিবর্তন"
          className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          <div>
            {prev && (
              <button
                type="button"
                onClick={() => onSelectPoem(prev.slug)}
                className="w-full text-left p-5 rounded-xl bg-charcoal-card border border-paper/12 hover:border-brass/50 transition-all duration-200 group focus:outline-none focus-visible:ring-2 focus-visible:ring-brass"
              >
                <span className="inline-flex items-center gap-1.5 font-bengali-sans text-xs text-ash mb-1.5">
                  <ArrowLeft
                    className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-1"
                    aria-hidden="true"
                  />
                  <span>পূর্ববর্তী কবিতা</span>
                </span>
                <p className="font-bengali-serif text-lg font-semibold text-parchment group-hover:text-brass-light transition-colors">
                  {prev.title}
                </p>
              </button>
            )}
          </div>

          <div className="sm:text-right">
            {next && (
              <button
                type="button"
                onClick={() => onSelectPoem(next.slug)}
                className="w-full text-left sm:text-right p-5 rounded-xl bg-charcoal-card border border-paper/12 hover:border-brass/50 transition-all duration-200 group focus:outline-none focus-visible:ring-2 focus-visible:ring-brass"
              >
                <span className="inline-flex items-center justify-end gap-1.5 font-bengali-sans text-xs text-ash mb-1.5">
                  <span>পরবর্তী কবিতা</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
                <p className="font-bengali-serif text-lg font-semibold text-parchment group-hover:text-brass-light transition-colors">
                  {next.title}
                </p>
              </button>
            )}
          </div>
        </nav>
      </div>
    </section>
  );
}
