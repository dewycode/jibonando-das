export type PoemTextStatus = 'complete-verified' | 'excerpt-verified';

export interface Poem {
  slug: string;
  title: string;
  collection: string;
  compositionYear?: string;
  publicationYear: string;
  publicationDisplay: string;
  excerpt: string;
  introduction: string;
  textStatus: PoemTextStatus;
  text: string;
  sourceEdition: string;
  sourceUrl: string;
  editorialNote?: string;
  thumbnail?: string;
  thumbnailAlt?: string;
}

export interface BookEntry {
  id: number;
  title: string;
  publicationYear: string;
  compositionYear?: string;
  status: 'জীবদ্দশায় প্রকাশিত' | 'মরণোত্তর প্রকাশিত';
  note: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  source: string;
}

export interface Essay {
  slug: string;
  title: string;
  subtitle: string;
  readingTime: string;
  pullQuote: string;
  paragraphs: string[];
  citedPoems: { slug: string; label: string }[];
}

export interface LiteraryQuote {
  id: number;
  lines: string;
  poemTitle: string;
  poemSlug?: string;
  collection: string;
}

export interface SourceReference {
  title: string;
  description: string;
  url: string;
}

export interface HeroContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  quoteLines: string[];
  quoteAttribution: string;
  ctaLabel: string;
  introProse: string;
  featuredPoemSlug: string;
  portraitImage: string;
  portraitAlt: string;
  backdropImage: string;
  foregroundBushesImage: string;
  bookCoverImage: string;
  kashfulImage: string;
}

export interface ProjectInfo {
  title: string;
  badgeText: string;
  volunteerTitle: string;
  volunteerSubtitle: string;
  volunteerCaption: string;
  description: string[];
  editorialPolicy: string[];
  contributionNote: string[];
}

export declare const HERO_CONTENT: HeroContent;
export declare const POEMS: Poem[];
export declare const BIOGRAPHY_META: {
  birthDate: string;
  deathDate: string;
  birthPlace: string;
  identity: string;
  recognition: string;
};
export declare const BIOGRAPHY_PARAGRAPHS: string[];
export declare const TIMELINE_EVENTS: TimelineEvent[];
export declare const BIBLIOGRAPHY_BOOKS: BookEntry[];
export declare const ESSAYS: Essay[];
export declare const SELECTED_QUOTES: LiteraryQuote[];
export declare const PROJECT_INFO: ProjectInfo;
export declare const SOURCES: SourceReference[];
