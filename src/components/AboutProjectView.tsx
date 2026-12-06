import React from 'react';
import { ArrowRight, ExternalLink, Heart } from 'lucide-react';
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
      aria-label="প্রকল্প সম্পর্কে ও তথ্যসূত্র"
      className="bg-[#121617] min-h-[calc(100vh-140px)] py-12 sm:py-16"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12 space-y-16">
        {/* Header & Mission */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-5 max-w-3xl">
            <div className="flex items-center gap-3 mb-2">
              <span className="w-8 h-px bg-[#cbb792]/60" aria-hidden="true" />
              <span className="font-bengali-sans text-xs text-[#cbb792]">
                স্বেচ্ছাসেবী সাহিত্য উদ্যোগ
              </span>
            </div>
            <h1 className="font-bengali-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#d6c39c] leading-[1.3]">
              প্রকল্প সম্পর্কে
            </h1>
            {PROJECT_INFO.description.map((para, idx) => (
              <p
                key={idx}
                className="font-bengali-sans text-[15px] sm:text-base text-[#d8d4cb]/90 leading-[1.9]"
              >
                {para}
              </p>
            ))}

            {/* Editorial Policy */}
            <div className="pt-6 border-t border-[#e9e5dc]/10">
              <h2 className="font-bengali-serif text-xl sm:text-2xl font-semibold text-[#ebe3d1] mb-4">
                সম্পাদনা ও পাঠ যাচাই নীতি
              </h2>
              <ul className="space-y-3 font-bengali-sans text-sm sm:text-[15px] text-[#d8d4cb]/85 leading-[1.8]">
                {PROJECT_INFO.editorialPolicy.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span
                      className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[#cbb792] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Volunteer Contribution Card */}
          <aside className="lg:col-span-5 parchment-surface rounded-[12px] p-6 sm:p-8 text-[#1c1b18] border border-[#d6c39c]/35 shadow-xl">
            <div className="relative z-10 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bengali-sans text-[#5c5548]">
                <Heart className="w-4 h-4 text-[#6b532e]" aria-hidden="true" />
                <span>{PROJECT_INFO.volunteerTitle}</span>
              </div>
              <h2 className="font-bengali-serif text-2xl font-bold text-[#1c1b18]">
                {PROJECT_INFO.volunteerSubtitle}
              </h2>
              <p className="font-bengali-sans text-sm text-[#2e2b24] leading-[1.8]">
                সাহিত্য সংরক্ষণ একটি সম্মিলিত সাংস্কৃতিক দায়িত্ব। এই সংগ্রহশালার মানোন্নয়নে পাঠক ও গবেষকদের সহযোগিতা আমাদের কাছে মূল্যবান:
              </p>
              <ul className="space-y-2.5 font-bengali-sans text-sm text-[#2e2b24] leading-[1.75]">
                {PROJECT_INFO.contributionNote.map((note, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 w-1.5 h-1.5 rounded-full bg-[#5c5548] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
              <p className="pt-3 border-t border-[#1c1b18]/12 font-bengali-serif italic text-sm text-[#4c463b]">
                {PROJECT_INFO.volunteerCaption}
              </p>
            </div>
          </aside>
        </div>

        {/* Selected Memorable Lines */}
        <section aria-label="নির্বাচিত পঙ্‌ক্তি">
          <div className="mb-6 pb-3 border-b border-[#e9e5dc]/10">
            <p className="font-bengali-sans text-xs text-[#cbb792] mb-1">
              উদ্ধৃতি সংগ্রহ
            </p>
            <h2 className="font-bengali-serif text-2xl sm:text-3xl font-semibold text-[#ebe3d1]">
              কবিতা ও প্রবন্ধ থেকে স্মরণীয় পঙ্‌ক্তি
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SELECTED_QUOTES.map((quote) => (
              <blockquote
                key={quote.id}
                className="rounded-[12px] bg-[#181d1f] border border-[#e9e5dc]/12 p-6 flex flex-col justify-between gap-4"
              >
                <p className="font-bengali-serif text-base sm:text-[17px] text-[#ebe3d1] leading-[1.85] whitespace-pre-line">
                  {quote.lines}
                </p>
                <footer className="pt-3 border-t border-[#e9e5dc]/10 flex items-center justify-between gap-2 text-xs font-bengali-sans text-[#9e9b93]">
                  <span>
                    {quote.poemTitle} · {quote.collection}
                  </span>
                  {quote.poemSlug && (
                    <button
                      type="button"
                      onClick={() => onReadPoem(quote.poemSlug!)}
                      className="inline-flex items-center gap-1 text-[#cbb792] hover:text-[#ebe3d1] transition-colors shrink-0"
                    >
                      <span>পড়ুন</span>
                      <ArrowRight className="w-3 h-3" aria-hidden="true" />
                    </button>
                  )}
                </footer>
              </blockquote>
            ))}
          </div>
        </section>

        {/* Verified Sources */}
        <section aria-label="তথ্যসূত্র">
          <div className="mb-6 pb-3 border-b border-[#e9e5dc]/10">
            <p className="font-bengali-sans text-xs text-[#cbb792] mb-1">
              গ্রন্থ ও ডিজিটাল আর্কাইভ সূত্র
            </p>
            <h2 className="font-bengali-serif text-2xl sm:text-3xl font-semibold text-[#ebe3d1]">
              তথ্যসূত্র
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SOURCES.map((source) => (
              <a
                key={source.url}
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-[12px] bg-[#181d1f] border border-[#e9e5dc]/12 hover:border-[#cbb792]/50 transition-colors flex items-start justify-between gap-4 group"
              >
                <div>
                  <h3 className="font-bengali-serif text-base font-semibold text-[#ebe3d1] group-hover:text-[#d6c39c] transition-colors mb-1">
                    {source.title}
                  </h3>
                  <p className="font-bengali-sans text-sm text-[#9e9b93] leading-[1.7]">
                    {source.description}
                  </p>
                </div>
                <ExternalLink
                  className="w-4 h-4 text-[#cbb792] shrink-0 mt-1"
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
