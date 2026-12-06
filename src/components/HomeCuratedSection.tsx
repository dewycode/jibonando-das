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
    <div className="bg-[#121617] border-t border-[#e9e5dc]/10">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12 py-14 sm:py-20 space-y-16 sm:space-y-20">
        {/* Introductory Prose & Quiet Quote */}
        <section
          aria-label="সাহিত্য-পরিচিতি"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          <div className="lg:col-span-7">
            <p className="font-bengali-sans text-xs text-[#cbb792] mb-2">
              কবি পরিচিতি
            </p>
            <h2 className="font-bengali-serif text-2xl sm:text-3xl font-semibold text-[#ebe3d1] leading-[1.4] mb-4">
              হেমন্ত ও নির্জনতার এক অনন্য কাব্যভুবন
            </h2>
            <p className="font-bengali-sans text-[15px] sm:text-base text-[#d8d4cb]/85 leading-[1.85] max-w-2xl">
              {HERO_CONTENT.introProse}
            </p>
          </div>
          <div className="lg:col-span-5 border-y border-[#cbb792]/25 py-6 px-2">
            <blockquote className="font-bengali-serif text-xl sm:text-2xl text-[#d6c39c] leading-[1.7] text-center">
              {openingQuote.lines}
            </blockquote>
            <p className="mt-2.5 text-center font-bengali-sans text-xs text-[#9e9b93]">
              — জীবনানন্দ দাশ ({openingQuote.poemTitle})
            </p>
          </div>
        </section>

        {/* Curated Poems Preview */}
        <section aria-label="নির্বাচিত কবিতাগুচ্ছ">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-4 border-b border-[#e9e5dc]/10">
            <div>
              <p className="font-bengali-sans text-xs text-[#cbb792] mb-1">
                সংকলিত পাঠ
              </p>
              <h2 className="font-bengali-serif text-2xl sm:text-3xl font-semibold text-[#ebe3d1]">
                নির্বাচিত কবিতা
              </h2>
            </div>
            <button
              type="button"
              onClick={onViewAllPoems}
              className="inline-flex items-center gap-2 font-bengali-sans text-sm text-[#cbb792] hover:text-[#ebe3d1] transition-colors self-start sm:self-auto whitespace-nowrap"
            >
              <span>সকল কবিতা দেখুন ({POEMS.length}টি)</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {curatedPoems.map((poem) => (
              <article
                key={poem.slug}
                className="parchment-surface rounded-[12px] p-6 text-[#1c1b18] border border-[#d6c39c]/30 flex flex-col justify-between shadow-lg"
              >
                <div className="relative z-10">
                  <p className="font-bengali-sans text-xs text-[#5c5548] mb-2">
                    {poem.collection} · {poem.publicationYear}
                  </p>
                  <h3 className="font-bengali-serif text-xl sm:text-2xl font-bold text-[#1c1b18] mb-3 leading-[1.4]">
                    {poem.title}
                  </h3>
                  <p className="font-bengali-serif text-[15px] text-[#2e2b24] leading-[1.85] whitespace-pre-line mb-6">
                    {poem.excerpt}
                  </p>
                </div>
                <div className="relative z-10 pt-3 border-t border-[#1c1b18]/12 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onReadPoem(poem.slug)}
                    className="inline-flex items-center gap-2 font-bengali-sans text-sm font-medium text-[#1c1b18] hover:text-[#6b532e] transition-colors"
                  >
                    <span>সম্পূর্ণ কবিতা পড়ুন</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Brief Timeline & Essays Preview */}
        <section
          aria-label="জীবন ও প্রবন্ধ পরিচিতি"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4"
        >
          <div className="lg:col-span-7 rounded-[12px] bg-[#181d1f] border border-[#e9e5dc]/12 p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4 mb-6">
              <div>
                <p className="font-bengali-sans text-xs text-[#cbb792] mb-1">
                  কালানুক্রমিক সংক্ষিপ্তসার
                </p>
                <h2 className="font-bengali-serif text-2xl font-semibold text-[#ebe3d1]">
                  জীবন ও সময় ({BIOGRAPHY_META.birthDate} – {BIOGRAPHY_META.deathDate})
                </h2>
              </div>
            </div>

            <div className="space-y-5 border-l border-[#cbb792]/25 pl-5 ml-1">
              {previewTimeline.map((item) => (
                <div key={item.year} className="relative">
                  <span
                    className="absolute -left-[25px] top-2 w-2 h-2 rounded-full bg-[#cbb792]"
                    aria-hidden="true"
                  />
                  <p className="font-bengali-sans text-xs font-medium text-[#cbb792] mb-0.5 tabular-nums">
                    {item.year}
                  </p>
                  <h3 className="font-bengali-serif text-base font-semibold text-[#ebe3d1] mb-1">
                    {item.title}
                  </h3>
                  <p className="font-bengali-sans text-sm text-[#9e9b93] leading-[1.75]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-[#e9e5dc]/10">
              <button
                type="button"
                onClick={onViewBiography}
                className="inline-flex items-center gap-2 font-bengali-sans text-sm text-[#cbb792] hover:text-[#ebe3d1] transition-colors"
              >
                <span>বিস্তারিত জীবনী ও কাব্যগ্রন্থ তালিকা দেখুন</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Literary Essays Teaser */}
          <div className="lg:col-span-5 rounded-[12px] bg-[#181d1f] border border-[#e9e5dc]/12 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="font-bengali-sans text-xs text-[#cbb792] mb-1">
                সাহিত্য-বিশ্লেষণ
              </p>
              <h2 className="font-bengali-serif text-2xl font-semibold text-[#ebe3d1] mb-4">
                প্রবন্ধ ও আলোচনা
              </h2>
              <div className="space-y-5">
                <div className="pb-4 border-b border-[#e9e5dc]/10">
                  <h3 className="font-bengali-serif text-lg font-medium text-[#d6c39c] mb-1.5">
                    জীবনানন্দের কবিতায় প্রকৃতি ও রূপসী বাংলা
                  </h3>
                  <p className="font-bengali-sans text-sm text-[#9e9b93] leading-[1.75]">
                    হিজল, তমাল, ধানসিড়ি ও লোকায়ত পুরাণের মধ্য দিয়ে বাংলার নিসর্গ কীভাবে তাঁর কবিতায় জীবন্ত সত্তা হয়ে উঠেছে।
                  </p>
                </div>
                <div>
                  <h3 className="font-bengali-serif text-lg font-medium text-[#d6c39c] mb-1.5">
                    নির্জনতা, সময়চেতনা ও আধুনিক বাংলা কবিতা
                  </h3>
                  <p className="font-bengali-sans text-sm text-[#9e9b93] leading-[1.75]">
                    ইতিহাসবোধ, অস্তিত্বের সংকট এবং রবীন্দ্রোত্তর বাংলা কাব্যভাষায় জীবনানন্দের সুদূরপ্রসারী প্রভাব।
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#e9e5dc]/10">
              <button
                type="button"
                onClick={onViewEssays}
                className="inline-flex items-center gap-2 font-bengali-sans text-sm text-[#cbb792] hover:text-[#ebe3d1] transition-colors"
              >
                <span>প্রবন্ধ পাঠ করুন</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
