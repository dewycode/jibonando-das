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

  const decreaseFont = () => setFontSize((prevSize) => clampFontSize(prevSize - 2));
  const increaseFont = () => setFontSize((prevSize) => clampFontSize(prevSize + 2));

  return (
    <section
      aria-label={`কবিতা পাঠকক্ষ: ${poem.title}`}
      className="bg-[#121617] min-h-[calc(100vh-140px)] py-8 sm:py-12"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-8">
        {/* Reader Controls Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-4 border-b border-[#e9e5dc]/10">
          <button
            type="button"
            onClick={onBackToArchive}
            className="inline-flex items-center gap-2 font-bengali-sans text-sm text-[#d8d4cb] hover:text-[#cbb792] transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#cbb792] rounded px-1 py-1"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>কবিতা সংগ্রহে ফিরুন</span>
          </button>

          <div className="flex items-center gap-3">
            {/* Font Size Controls */}
            <div
              role="group"
              aria-label="অক্ষরের আকার পরিবর্তন"
              className="inline-flex items-center rounded-lg bg-[#1a2022] border border-[#e9e5dc]/15 p-1"
            >
              <button
                type="button"
                onClick={decreaseFont}
                aria-label="অক্ষর ছোট করুন"
                className="px-2.5 py-1 text-xs font-medium font-bengali-sans text-[#d8d4cb] hover:text-[#ebe3d1] hover:bg-white/[0.06] rounded transition-colors"
              >
                A-
              </button>
              <span
                className="px-2 text-xs text-[#9e9b93] tabular-nums select-none"
                aria-live="polite"
              >
                {fontSize}px
              </span>
              <button
                type="button"
                onClick={increaseFont}
                aria-label="অক্ষর বড় করুন"
                className="px-2.5 py-1 text-xs font-medium font-bengali-sans text-[#d8d4cb] hover:text-[#ebe3d1] hover:bg-white/[0.06] rounded transition-colors"
              >
                A+
              </button>
            </div>

            {/* Parchment / Dark Mode Toggle */}
            <button
              type="button"
              onClick={() =>
                setReaderTheme((t) => (t === 'parchment' ? 'dark' : 'parchment'))
              }
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#1a2022] border border-[#e9e5dc]/15 text-xs sm:text-sm font-bengali-sans text-[#d8d4cb] hover:border-[#cbb792]/50 transition-colors whitespace-nowrap"
            >
              {isParchment ? (
                <>
                  <Moon className="w-3.5 h-3.5 text-[#cbb792]" aria-hidden="true" />
                  <span>অন্ধকার পাঠ</span>
                </>
              ) : (
                <>
                  <Sun className="w-3.5 h-3.5 text-[#cbb792]" aria-hidden="true" />
                  <span>পার্চমেন্ট পাতা</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Reading Canvas */}
        <article
          className={`rounded-[14px] px-6 sm:px-12 md:px-16 py-10 sm:py-14 transition-colors duration-200 ${
            isParchment
              ? 'parchment-surface text-[#1c1b18] border border-[#d6c39c]/40 shadow-2xl'
              : 'bg-[#171b1d] text-[#e9e5dc] border border-[#e9e5dc]/12 shadow-2xl'
          }`}
        >
          <div className="relative z-10 max-w-2xl mx-auto">
            {/* Poem Header */}
            <header
              className={`text-center pb-8 mb-8 border-b ${
                isParchment ? 'border-[#1c1b18]/15' : 'border-[#e9e5dc]/12'
              }`}
            >
              <p
                className={`font-bengali-sans text-xs sm:text-sm mb-2 ${
                  isParchment ? 'text-[#5c5548]' : 'text-[#cbb792]'
                }`}
              >
                {poem.publicationDisplay}
                {poem.textStatus === 'excerpt-verified'
                  ? ' · নির্বাচিত অংশ'
                  : ''}
              </p>
              <h1
                className={`font-bengali-serif text-3xl sm:text-4xl font-bold leading-[1.35] mb-3 ${
                  isParchment ? 'text-[#1c1b18]' : 'text-[#d6c39c]'
                }`}
              >
                {poem.title}
              </h1>
              <p
                className={`font-bengali-serif text-sm ${
                  isParchment ? 'text-[#4c463b]' : 'text-[#9e9b93]'
                }`}
              >
                জীবনানন্দ দাশ
              </p>
            </header>

            {/* Poem Body */}
            <div className="my-8 sm:my-10">
              <div
                style={{ fontSize: `${fontSize}px` }}
                className={`w-fit max-w-full mx-auto font-bengali-serif leading-[1.95] whitespace-pre-line break-words ${
                  isParchment ? 'text-[#1c1b18]' : 'text-[#ebe3d1]'
                }`}
              >
                {poem.text}
              </div>
            </div>

            {/* Editorial Note (if excerpt-only) */}
            {poem.editorialNote && (
              <div
                className={`mt-8 p-4 sm:p-5 rounded-lg border text-sm font-bengali-sans leading-[1.75] ${
                  isParchment
                    ? 'bg-[#e2d7c0]/70 border-[#1c1b18]/15 text-[#38342d]'
                    : 'bg-[#1e2426] border-[#cbb792]/25 text-[#d8d4cb]'
                }`}
              >
                <p className="font-semibold mb-1">সম্পাদকীয় টীকা:</p>
                <p>{poem.editorialNote}</p>
              </div>
            )}

            {/* Context / Theme Note */}
            <aside
              className={`mt-10 pt-8 border-t ${
                isParchment ? 'border-[#1c1b18]/15' : 'border-[#e9e5dc]/12'
              }`}
            >
              <h2
                className={`font-bengali-sans text-xs font-semibold uppercase tracking-wide mb-2 ${
                  isParchment ? 'text-[#5c5548]' : 'text-[#cbb792]'
                }`}
              >
                সংক্ষিপ্ত মূলভাব ও পাঠ-প্রসঙ্গ
              </h2>
              <p
                className={`font-bengali-sans text-sm sm:text-[15px] leading-[1.85] mb-4 ${
                  isParchment ? 'text-[#2e2b24]' : 'text-[#d8d4cb]/90'
                }`}
              >
                {poem.introduction}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-bengali-sans">
                <span
                  className={isParchment ? 'text-[#5c5548]' : 'text-[#9e9b93]'}
                >
                  পাঠসূত্র: {poem.sourceEdition}
                </span>
                <a
                  href={poem.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 underline underline-offset-4 ${
                    isParchment
                      ? 'text-[#3d3528] hover:text-[#1c1b18]'
                      : 'text-[#cbb792] hover:text-[#ebe3d1]'
                  }`}
                >
                  <span>উৎস যাচাই করুন</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            </aside>
          </div>
        </article>

        {/* Previous / Next Poem Navigation */}
        <nav
          aria-label="কবিতা পরিবর্তন"
          className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          <div>
            {prev && (
              <button
                type="button"
                onClick={() => onSelectPoem(prev.slug)}
                className="w-full text-left p-4 rounded-[10px] bg-[#181d1f] border border-[#e9e5dc]/12 hover:border-[#cbb792]/45 transition-colors group"
              >
                <span className="inline-flex items-center gap-1.5 font-bengali-sans text-xs text-[#9e9b93] mb-1">
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>পূর্ববর্তী কবিতা</span>
                </span>
                <p className="font-bengali-serif text-lg font-semibold text-[#ebe3d1] group-hover:text-[#d6c39c] transition-colors">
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
                className="w-full text-left sm:text-right p-4 rounded-[10px] bg-[#181d1f] border border-[#e9e5dc]/12 hover:border-[#cbb792]/45 transition-colors group"
              >
                <span className="inline-flex items-center justify-end gap-1.5 font-bengali-sans text-xs text-[#9e9b93] mb-1">
                  <span>পরবর্তী কবিতা</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                <p className="font-bengali-serif text-lg font-semibold text-[#ebe3d1] group-hover:text-[#d6c39c] transition-colors">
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
