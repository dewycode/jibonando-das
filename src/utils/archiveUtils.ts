import type { Poem } from '../data/literaryData';

export const ALL_COLLECTIONS_FILTER = 'সকল';
export const MIN_READER_FONT_SIZE = 16;
export const MAX_READER_FONT_SIZE = 28;
export const DEFAULT_READER_FONT_SIZE = 20;

export function getUniqueCollections(poems: Poem[]): string[] {
  const seen = new Set<string>();
  const collections: string[] = [];
  for (const poem of poems) {
    if (!seen.has(poem.collection)) {
      seen.add(poem.collection);
      collections.push(poem.collection);
    }
  }
  return collections;
}

export function filterPoems(
  poems: Poem[],
  searchQuery: string,
  collectionFilter: string
): Poem[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return poems.filter((poem) => {
    const matchesCollection =
      !collectionFilter ||
      collectionFilter === ALL_COLLECTIONS_FILTER ||
      poem.collection === collectionFilter;

    if (!matchesCollection) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      poem.title,
      poem.collection,
      poem.publicationYear,
      poem.excerpt,
      poem.introduction,
      poem.text,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

export function getAdjacentPoems(
  poems: Poem[],
  currentSlug: string
): { prev: Poem | null; next: Poem | null } {
  const index = poems.findIndex((p) => p.slug === currentSlug);
  if (index === -1) {
    return { prev: null, next: null };
  }
  return {
    prev: index > 0 ? poems[index - 1] : null,
    next: index < poems.length - 1 ? poems[index + 1] : null,
  };
}

export function clampFontSize(size: number): number {
  if (Number.isNaN(size)) return DEFAULT_READER_FONT_SIZE;
  return Math.min(MAX_READER_FONT_SIZE, Math.max(MIN_READER_FONT_SIZE, size));
}
