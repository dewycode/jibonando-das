export type NavSection =
  | 'home'
  | 'biography'
  | 'poems'
  | 'essays'
  | 'project'
  | 'about';

export interface NavItem {
  id: NavSection;
  label: string;
  path: string;
}

export interface RouteState {
  section: NavSection;
  poemSlug: string | null;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'হোম', path: '/' },
  { id: 'poems', label: 'নির্বাচিত কবিতা', path: '/poems' },
  { id: 'biography', label: 'জীবন ও সাহিত্য', path: '/biography' },
  { id: 'essays', label: 'প্রবন্ধ ও আলোচনা', path: '/essays' },
  { id: 'about', label: 'তথ্যসূত্র', path: '/about' },
];

const HASH_TO_SECTION: Record<string, NavSection> = {
  '#hero-section': 'home',
  '#poems-section': 'poems',
  '#biography-section': 'biography',
  '#essays-section': 'essays',
  '#about-section': 'about',
};

export function buildPath(
  section: NavSection,
  poemSlug: string | null = null
): string {
  if (section === 'poems' && poemSlug) {
    return `/poems/${encodeURIComponent(poemSlug)}`;
  }
  switch (section) {
    case 'home':
      return '/';
    case 'poems':
      return '/poems';
    case 'biography':
      return '/biography';
    case 'essays':
      return '/essays';
    case 'about':
    case 'project':
      return '/about';
    default:
      return '/';
  }
}

export function parseLocation(
  pathname: string,
  hash: string = '',
  validPoemSlugs: ReadonlySet<string> | null = null
): RouteState {
  const cleanedPath = pathname.replace(/\/+$/, '') || '/';

  if (cleanedPath === '/') {
    const hashSection = HASH_TO_SECTION[hash];
    if (hashSection) {
      return { section: hashSection, poemSlug: null };
    }
    return { section: 'home', poemSlug: null };
  }

  if (cleanedPath === '/poems') {
    return { section: 'poems', poemSlug: null };
  }

  if (cleanedPath.startsWith('/poems/')) {
    const rawSlug = decodeURIComponent(cleanedPath.slice('/poems/'.length));
    if (
      rawSlug &&
      (!validPoemSlugs || validPoemSlugs.has(rawSlug))
    ) {
      return { section: 'poems', poemSlug: rawSlug };
    }
    return { section: 'poems', poemSlug: null };
  }

  if (cleanedPath === '/biography') {
    return { section: 'biography', poemSlug: null };
  }

  if (cleanedPath === '/essays') {
    return { section: 'essays', poemSlug: null };
  }

  if (cleanedPath === '/about' || cleanedPath === '/project') {
    return { section: 'about', poemSlug: null };
  }

  return { section: 'home', poemSlug: null };
}
