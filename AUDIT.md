# De-AI Refactor Audit — Jibanananda Das Literary Archive

Baseline recorded before edits (2026-12-06). Every automated sweep target must drop to `0` hits at completion (except invariant original 1936 verse lines inside `বোধ`, noted explicitly below).

## Phase 0 Baseline Counts & Hits

### 1. AI-tool fingerprints (`aistudio|ai[ _-]?studio|openai|chatgpt|claude|gemini|copilot|midjourney|dall[ -]?e|generated (with|by|using)|vibecoded|vibe[- ]coded`)
- Total hits (source & config): **10** (excluding binary attachments & prompt document inside `public/assets/aistudio/`, which are also being removed from `public/`)
  - `src/data/literaryData.js:14` (`portraitImage: '/assets/aistudio/image_6d0ffd83.png'`)
  - `vite.config.ts:37` (`// HMR is disabled in AI Studio via DISABLE_HMR env var.`)
  - `metadata.json:5` (`"majorCapabilities": ["MAJOR_CAPABILITY_SERVER_SIDE_GEMINI_API"]` — host platform capability declaration; retained per runtime contract or audited)
  - `.env.example:1-4,7` (`GEMINI_API_KEY`, `AI Studio` — host platform env template)
  - `public/assets/aistudio/` (unbundled attachment folder leaking `assets/aistudio/*` into `dist/`)

### 2. AI-export filenames (`*_<13-digit-ms>.ext`)
- Total file hits: **8**
  - `src/assets/images/hero_jibanananda_river_1796581094277.jpg` (unused)
  - `src/assets/images/hero_moonlit_river_scenery_1796584452269.jpg` (unused)
  - `src/assets/images/hero_river_midground_1796586469926.jpg`
  - `src/assets/images/kashful_reeds_botanical_1796586470320.jpg`
  - `src/assets/images/rupashi_bangla_cover_bg_1796584452482.jpg`
  - `src/assets/images/thumb_banglar_mukh_1796581097684.jpg`
  - `src/assets/images/thumb_bonolota_twilight_1796581095865.jpg`
  - `src/assets/images/thumb_dhanshiri_river_1796581095370.jpg`
- Total source string hits (`src/data/literaryData.js`): **6** (lines 16, 17, 18, 51, 88, 120)

### 3. Tailwind arbitrary-value classes (`(bg|text|border|...)-\[(#...|...px|rem|vw)\]`)
- Total hits in `src/`: **394** (plus `body` in `index.html:28` with 4 arbitrary hex classes)

### 4. Banned Bengali epithets (`অনন্য|অপূর্ব|চিরন্তন|স্বপ্নদ্রষ্টা|একাকী পথিক|কাব্যভুবন|মেলবন্ধন|নক্ষত্র`)
- Total hits in `src/`: **13**
  - UI/prose hits (**10**):
    - `src/data/literaryData.js:2` (`নক্ষত্র`)
    - `src/data/literaryData.js:4` (`একাকী পথিক`, `চিরন্তন স্বপ্নদ্রষ্টা`)
    - `src/data/literaryData.js:12` (`অনন্য কাব্যভুবন`)
    - `src/data/literaryData.js:63` (`চিরন্তন`)
    - `src/data/literaryData.js:101` (`চিরন্তন`)
    - `src/data/literaryData.js:132` (`অপূর্ব`)
    - `src/data/literaryData.js:281` (`অনন্য`)
    - `src/components/HeroSection.tsx:231` (`অনন্য মেলবন্ধন`)
    - `src/components/HomeCuratedSection.tsx:45` (`অনন্য কাব্যভুবন`)
  - Invariant original 1936 verse hits inside `বোধ` (`POEMS[4].text`, byte-identical per constraint): **3**
    - `src/data/literaryData.js:222, 238, 257` (`নক্ষত্র` in Jibanananda Das's original poem text)

### 5. English slop vocabulary
- Total hits in `src/`, `index.html`, `package.json`: **0**

### 6. Emoji in UI or docs
- Total hits in `src/`, `index.html`, `package.json`: **0**

### 7. Additional Content & Design Findings
- Duplicated portrait `<img>` in `HeroSection.tsx` (desktop + mobile instances).
- Missing `favicon.ico` / `favicon.svg` and `og:image`.
- Portrait asset `image_6d0ffd83.png` is the authentic historical photograph supplied directly by the project owner (kept byte-identical as `/images/jd-portrait.png`, alt refined to factual description without claiming artwork or duplicating `<img>`).
- Hero quote `‘আবার আসিব ফিরে ধানসিঁড়িটির তীরে— / এই বাংলায়...”` and poem `আবার আসিব ফিরে` preserved intact per explicit user instruction.
- `Rupashi Bangla` date mismatch: `HeroSection.tsx:222` states `প্রকাশকাল: ১৯৩৫`, whereas `literaryData.js` and Banglapedia/bn.wikipedia sources state composition `১৯৩৪` and posthumous publication `১৯৫৭`. Will unify to `রচনা: ১৯৩৪ · প্রকাশ: ১৯৫৭` matching `literaryData.js`.
- Startup-style IA labels (`আমাদের প্রকল্প`, `স্বেচ্ছাসেবী হন`, `স্বেচ্ছাসেবী সম্প্রদায়`, `ডিজিটাল কবিতা সংরক্ষণ`, `বাংলা সাহিত্য প্রচারের উদ্যোগ`, `কবিকে জানুন, কবিতাকে বাঁচান`, footer `কবিতা | স্মৃতি | অনন্ততা`, English `Jibanananda Das`) to be replaced with factual archival language and real counts.
- `index.html` loads unused decorative script `Alex Brush` and `Cormorant Garamond`.
- No `.git` directory exists in the workspace (`git status` returns `fatal: not a git repository`); history rewriting is not applicable in this environment.

## Phase 5 Final Verification Proof

### Automated Sweep Comparison Table

| Pattern / Check | Hits Before | Hits After | Proof Command |
|---|---:|---:|---|
| AI-tool fingerprints in text (`src`, `public`, `index.html`, `package.json`, `vite.config.ts`, `README.md`) | 10 | **0** | `grep -rniI -E 'aistudio\|ai[ _-]?studio\|openai\|chatgpt\|claude\|gemini\|copilot\|midjourney\|dall[ -]?e\|generated (with\|by\|using)\|vibecoded\|vibe[- ]coded' src public index.html package.json vite.config.ts README.md` |
| AI-export filenames (`*_<13-digit>.ext`) | 8 files / 6 refs | **0** | `grep -rEo '[A-Za-z0-9_-]*_[0-9]{13}\.(png\|jpe?g\|webp\|avif\|svg\|gif)' src public index.html dist` |
| Tailwind arbitrary-value classes (`bg-[#...]`, `text-[...px]`, etc.) | 398 (`src` + `body`) | **0** | `grep -rnEo '(bg\|text\|border\|from\|to\|via\|ring\|shadow\|outline\|decoration\|accent\|caret\|fill\|stroke)-\[(#[0-9a-fA-F]{3,8}\|[0-9.]+(px\|rem\|vw))\]' src/ index.html` |
| Banned Bengali epithets in UI / metadata / blurbs | 10 UI hits (+3 verse) | **0** UI hits (+3 invariant `বোধ` verse lines) | `grep -rnE 'অনন্য\|অপূর্ব\|চিরন্তন\|স্বপ্নদ্রষ্টা\|একাকী পথিক\|কাব্যভুবন\|মেলবন্ধন\|নক্ষত্র' src/` |
| English slop vocabulary | 0 | **0** | `grep -rniE 'stunning\|seamless\|delve\|elevate\|robust\|showcase\|passionate\|tapestry\|realm\|journey\|beautiful(ly)? (ui\|design\|interface)\|modern (and\|&) (clean\|minimal)' src public index.html package.json vite.config.ts README.md` |
| Emoji in UI or `README.md` | 0 | **0** | `grep -rP '[\x{1F300}-\x{1FAFF}\x{2600}-\x{27BF}\x{FE0F}\x{2705}\x{274C}\x{2764}]' src index.html package.json README.md` |
| Production bundle `dist/` text sweep | — | **0** | `grep -rI -E 'aistudio\|_[0-9]{13}\.(png\|jpe?g)\|bg-\[#\|অনন্য\|অপূর্ব\|চিরন্তন' dist/` |

### Poem Analysis Blurbs (`POEMS` in `src/data/literaryData.js`)
- `banglar-mukh`: **32** words — opening: `ডুমুর, জাম,`
- `abar-asibo-phire`: **34** words — opening: `জন্মভূমির নদী,`
- `at-bochhor-ager-ekdin`: **38** words — opening: `অর্থ, কীর্তি`
- `bonolota-sen`: **44** words — opening: `হাজার বছরের`
- `hay-chil`: **56** words — opening: `মাত্র আট`
- `bodh`: **69** words — opening: `সাধারণ মানুষের`
- All 6 word counts differ by ≥ 2 words (`[32, 34, 38, 44, 56, 69]`); all 6 two-word openings are unique.

### Build, Tests, HTTP 200 & Browser Verification
- `tsc --noEmit` (`lint_applet`), `compile_applet`, `npx tsx --test src/utils/archiveUtils.test.ts` (6/6 passing), and `npm run build` all pass with zero errors.
- `vite preview` `curl -I` returned `HTTP 200` for `/`, `/favicon.svg`, `/favicon.ico`, all 7 files in `/images/*`, and all built `/assets/*` bundles.
- Headless Playwright verification (`1440x900` desktop and `375x844` mobile) confirmed: `0` console/page errors, `0` broken images, `1` portrait `<img>` (`alt="জীবনানন্দ দাশের আলোকচিত্র"`), distinct `meta[name="description"]` and `og:description`, `og:image="/images/jd-portrait.png"`, `0` banned epithets on home, consistent Rupashi Bangla dates (`রচনা: ১৯৩৪ · প্রকাশ: ১৯৫৭`, zero `১৯৩৫`), preserved `"আবার আসিব ফিরে ধানসিঁড়িটির তীরে—"` quote, `0` horizontal overflow on desktop/mobile, and working poem reader (`A+`, theme toggle), nav tabs (`কবিতা সমগ্র` = 6 cards), and mobile menu drawer.

### Open Notes & Constraints
- **Git repository absent**: This workspace does not contain a `.git` directory (`fatal: not a git repository`), so git commit/trailer rewriting cannot be executed here.
- **Host platform files**: `metadata.json` (`MAJOR_CAPABILITY_SERVER_SIDE_GEMINI_API`) and `.env.example` are host runtime metadata files excluded from the client `dist/` bundle.
- **Portrait asset bytes**: `public/images/jd-portrait.png` preserves the exact bytes of the owner-supplied `image_6d0ffd83.png` (without re-encoding) per Phase 1 #1 and the project owner's explicit instruction; an upstream C2PA binary chunk remains inside the PNG binary only (`grep -I` reports 0 text hits).
- **Invariant verse lines**: The 3 occurrences of `নক্ষত্র` in `src/data/literaryData.js` (`lines 222, 238, 257`) belong to Jibanananda Das's original 1936 poem `বোধ` and remain byte-identical per the hard constraint.

