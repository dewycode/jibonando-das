# জীবনানন্দ দাশ — Digital Literary Archive
## AI Website Builder: Complete Content & Implementation Brief

> **Project type:** Minimalist Bengali literary tribute / digital archive  
> **Primary subject:** Poet Jibanananda Das (জীবনানন্দ দাশ)  
> **Language:** Standard Bengali (প্রমিত বাংলা), with concise English metadata where useful  
> **Core objective:** Build a calm, credible, readable literary archive—not a generic portfolio or decorative landing page.

---

## 1. Project identity

**Working title:** জীবনানন্দ দাশ  
**Descriptor:** DIGITAL LITERARY ARCHIVE  
**Purpose:** Preserve and present the poet’s life, works, literary context, and selected poetry through a carefully edited, accessible digital experience.

The website should feel like a quiet literary reading room. Content accuracy and Bengali typography take priority over visual effects.

### Editorial principles
- Use standard Bengali spelling and punctuation.
- Preserve original wording in quotations and poem excerpts. Never modernize, paraphrase, or silently “correct” poetic language.
- Do not invent poem lines, publication facts, dates, awards, quotations, or bibliographic details.
- Distinguish verified facts from editorial interpretation.
- Do not claim that every poem or every line has been fully verified.
- Where an authoritative edition is unavailable, show a clear verification note or omit the text.
- Treat poems as literary works, not as decorative background text.

---

## 2. Visual direction

### Overall atmosphere
A restrained, atmospheric 2D editorial design with:
- Muted charcoal and near-black backgrounds
- Misty slate-grey secondary surfaces
- Soft parchment / warm off-white reading surfaces
- Subtle paper grain, used lightly
- Generous negative space
- Calm, contemplative pacing
- Crisp Bengali text with carefully preserved vowel marks and conjuncts

### Suggested palette
Use these as starting tokens; adjust only when needed for contrast and readability.

| Role | Suggested color |
|---|---|
| Main background | `#17191B` |
| Secondary background | `#22272B` |
| Muted slate | `#687078` |
| Parchment | `#EEE9DD` |
| Main light text | `#E9E5DC` |
| Main dark text | `#292A28` |
| Muted text | `#A7A69F` |
| Fine borders | `rgba(238,233,221,0.14)` |

Do not use neon colors, glossy gradients, excessive glow, or visually noisy effects.

### Typography
- Choose a high-quality Bengali typeface with reliable conjunct and diacritic rendering.
- Keep poetic text comfortably readable; do not use ultra-thin weights.
- Use a restrained display face for headings and a highly legible face for body text.
- Provide adequate line-height and paragraph spacing.
- Test at mobile widths: Bengali line wrapping and যুক্তাক্ষর rendering must remain clean.
- Avoid letter-spacing that damages Bengali word shapes.

### Layout
- Editorial grid, not dashboard cards.
- Wide margins on desktop; comfortable side padding on mobile.
- Clear hierarchy between title, author metadata, poem title, body, and notes.
- Use a parchment-colored poetry panel as the primary reading surface.
- Keep navigation compact and unobtrusive.
- Use subtle transitions only where they improve orientation or reading flow.

### Avoid
- Heavy 3D scenes or WebGL
- Busy particle effects
- Large decorative illustrations that compete with text
- Too many cards, badges, or floating elements
- Tiny Bengali text
- Autoplay audio or animation
- Fake archive statistics or invented visitor counts

---

## 3. Information architecture

Build the site around these sections:

1. **Hero / পরিচিতি**
2. **জীবন ও সময়** — biography and timeline
3. **কবিতা** — selected works and poem reading pages
4. **কাব্যগ্রন্থ** — bibliography / collections
5. **প্রবন্ধ** — short editorial essays
6. **উদ্ধৃতি** — verified quotation selections
7. **প্রকল্প সম্পর্কে** — project purpose and volunteer contribution note
8. **তথ্যসূত্র ও সম্পাদনা-নীতি** — sources, verification, copyright and edition notes

Navigation labels should be short and in Bengali wherever practical.

---

## 4. Hero section

### Main title
**জীবনানন্দ দাশ**

### Descriptor
**DIGITAL LITERARY ARCHIVE**

### Introductory copy
জীবনানন্দ দাশের জীবন, কবিতা ও সাহিত্যজগৎকে ঘিরে একটি সংযত ডিজিটাল সংকলন। তাঁর কবিতার ভাষা, নিসর্গ, স্মৃতি ও নিঃসঙ্গতার স্বতন্ত্র জগতে প্রবেশের একটি পাঠকেন্দ্র।

### Featured lines
Use only as short, attributed excerpts. Verify punctuation and wording against the chosen authoritative edition before publication.

- “আবার আসিব ফিরে ধানসিড়িটির তীরে—এই বাংলায়”
- “হাজার বছর ধ’রে আমি পথ হাঁটিতেছি পৃথিবীর পথে,”
- “বাংলার মুখ আমি দেখিয়াছি, তাই আমি পৃথিবীর রূপ”
- “হায় চিল, সোনালি ডানার চিল...”
- “আলো-অন্ধকারে যাই—মাথার ভিতরে / স্বপ্ন নয়, কোন্ এক বোধ কাজ করে;”

**Important:** Do not combine lines from different poems into a single poem block. Each excerpt must link to its correct poem and source edition.

### Primary action
**কবিতা পড়ুন**

Secondary action, if needed:
**জীবন ও সময় জানুন**

---

## 5. Biography: জীবন ও সময়

### Section heading
**জীবন ও সময়**

### Core biographical facts
- **জন্ম:** ১৭ ফেব্রুয়ারি ১৮৯৯
- **মৃত্যু:** ২২ অক্টোবর ১৯৫৪
- **জন্মস্থান:** বরিশাল
- **পরিচয়:** বাংলা ভাষার কবি ও প্রাবন্ধিক

Write a concise, source-checked biography in standard Bengali. Cover:
- His family and educational background, only where supported by reliable sources
- His development as a poet
- His literary career and major publications
- His distinctive treatment of nature, time, memory, history, solitude, and Bengal
- His posthumous literary recognition

Do not invent personal anecdotes or psychological explanations. Avoid presenting interpretive claims as objective facts.

### Timeline
Create a vertical timeline with verified dates and short descriptions. The following entries are a starting structure; confirm every date and event against reliable references before publishing.

| Date / year | Event |
|---|---|
| ১৮৯৯ | বরিশালে জন্ম |
| ১৯২৭ | প্রথম কাব্যগ্রন্থ *ঝরা পালক* প্রকাশ — edition/source verification required |
| ১৯৩৬ | *ধূসর পাণ্ডুলিপি* প্রকাশ — verify edition details |
| ১৯৪২ | *বনলতা সেন* প্রকাশ — verify publication details and edition |
| ১৯৪৪ | *মহাপৃথিবী* প্রকাশ |
| ১৯৫৪ | মৃত্যু; *শ্রেষ্ঠ কবিতা* প্রকাশের বছর হিসেবেও উল্লেখিত — verify publisher/edition |
| ১৯৫৫ | সাহিত্য অকাদেমি পুরস্কার — verify award record |

**Timeline rule:** If a date or event cannot be verified, omit it or mark it as requiring editorial verification. Do not silently fill gaps.

---

## 6. Selected poetry

Create a poetry index with title, collection, publication / composition metadata where verified, and a short editorial introduction. The poem reader should prioritize the text.

### Selected works to include in the archive

1. **বনলতা সেন**
2. **আবার আসিব ফিরে**
3. **বাংলার মুখ আমি দেখিয়াছি**
4. **হায় চিল**
5. **বোধ**
6. **আট বছর আগের একদিন**

### Known collection associations / editorial notes
These are editorial leads, not a substitute for checking the exact edition:
- **হায় চিল** — *মহাপৃথিবী* (১৯৪৪)
- **বোধ** — *ধূসর পাণ্ডুলিপি* (১৯৩৬)
- **রূপসী বাংলা** — composed in ১৯৩২; published posthumously in ১৯৫৭
- **শ্রেষ্ঠ কবিতা** — ১৯৫৪; সাহিত্য অকাদেমি পুরস্কার in ১৯৫৫

### Text integrity rules
- Do not generate missing poem text from memory.
- Do not reconstruct full poems from search snippets.
- Do not merge variants from different editions.
- Preserve line breaks, punctuation, spelling, and archaic forms from the selected edition.
- Attach a source / edition note to every complete poem.
- If only an excerpt is verified, label it **নির্বাচিত অংশ** rather than presenting it as the complete poem.
- If the complete text cannot be legally or reliably reproduced, provide metadata, a short verified excerpt where permitted, and an original editorial note instead.

### Special handling: “আট বছর আগের একদিন”
Do not reproduce the full poem in this project package. The poem includes explicit self-harm imagery. If included, use a restrained literary analysis that avoids reproducing or describing those details. Focus on its place in the poet’s work, themes, tone, and critical reception without sensationalism.

### Recommended poem-page structure
- Poem title
- Collection / edition metadata
- Short introduction (original editorial prose)
- Verified poem text or clearly labeled excerpt
- Source / edition citation
- Related poems
- Back-to-index link

---

## 7. Bibliography: কাব্যগ্রন্থ

Create a chronological bibliography. Begin with the following known titles, but verify publication years, publishers, and edition details before displaying them as definitive.

- *ঝরা পালক* (১৯২৭)
- *ধূসর পাণ্ডুলিপি* (১৯৩৬)
- *বনলতা সেন* (১৯৪২; verify edition)
- *মহাপৃথিবী* (১৯৪৪)
- *সাতটি তারার তিমির* (১৯৪৮)
- *শ্রেষ্ঠ কবিতা* (১৯৫৪)
- *রূপসী বাংলা* (রচনাকাল ১৯৩২; মরণোত্তর প্রকাশ ১৯৫৭)

For each entry, show:
- Bengali title
- Publication year (only when verified)
- Publication status (during lifetime / posthumous)
- A short factual note
- Source reference

Do not imply that this is a complete bibliography unless it has been checked against a reliable bibliography.

---

## 8. Editorial essays: প্রবন্ধ

Include two short, original essays. These are interpretive editorial content, not quotations from the poet.

### Essay 1
**শিরোনাম: জীবনানন্দের কবিতায় বাংলার প্রকৃতি**

Discuss how rivers, fields, birds, trees, seasons, rural Bengal, and landscape function in his poetry. Avoid reducing the work to simple nature description; explain how landscape can carry memory, history, time, and emotional atmosphere.

### Essay 2
**শিরোনাম: নিঃসঙ্গতা, সময় ও স্মৃতির কবি**

Discuss the treatment of solitude, historical time, memory, mortality, and the human condition in his poetry. Keep the analysis measured and text-based. Do not diagnose the poet or make unsupported claims about his private mental state.

**Essay rules**
- Write in standard Bengali.
- Use original prose.
- Support literary claims with references to specific works.
- Clearly distinguish critical interpretation from biographical fact.
- Do not fabricate scholarly consensus.

---

## 9. Quotations: নির্বাচিত পঙ্‌ক্তি

Create a small quotation gallery, ideally five items. The recovered featured excerpts are:

1. “আবার আসিব ফিরে ধানসিড়িটির তীরে—এই বাংলায়”
2. “হাজার বছর ধ’রে আমি পথ হাঁটিতেছি পৃথিবীর পথে,”
3. “বাংলার মুখ আমি দেখিয়াছি, তাই আমি পৃথিবীর রূপ”
4. “হায় চিল, সোনালি ডানার চিল...”
5. “আলো-অন্ধকারে যাই—মাথার ভিতরে / স্বপ্ন নয়, কোন্ এক বোধ কাজ করে;”

For every quotation:
- Verify exact wording and punctuation against the source edition.
- Add the poem title and collection.
- Keep excerpts short.
- Do not attribute a line to a poem unless verified.
- Do not use quotation marks for original editorial summaries.

---

## 10. Project information

### Section heading
**প্রকল্প সম্পর্কে**

### Suggested copy
এই প্রকল্পের উদ্দেশ্য জীবনানন্দ দাশের সাহিত্যকর্ম ও জীবনপরিচয়কে একটি সহজপাঠ্য, নান্দনিক এবং তথ্যসূত্রনির্ভর ডিজিটাল আর্কাইভে উপস্থাপন করা। এটি একটি স্বেচ্ছাসেবী সাহিত্য-সংরক্ষণ উদ্যোগ; তথ্যের নির্ভুলতা, পাঠযোগ্যতা এবং মূল রচনার প্রতি শ্রদ্ধা এখানে অগ্রাধিকার পায়।

### Volunteer / contribution note
Use a modest note inviting readers and researchers to report:
- Typographical errors
- Incorrect bibliographic metadata
- Missing source information
- Edition differences

Do not invent a team, institution, partnership, sponsor, or endorsement.

---

## 11. SEO and metadata

### Bengali page title
জীবনানন্দ দাশ — জীবন, কবিতা ও সাহিত্য | Digital Literary Archive

### English page title
Jibanananda Das — Life, Poetry and Literary Archive

### Bengali meta description
জীবনানন্দ দাশের জীবন, কাব্যগ্রন্থ, নির্বাচিত কবিতা ও সাহিত্যভাবনা নিয়ে একটি তথ্যসূত্রনির্ভর বাংলা ডিজিটাল আর্কাইভ।

### English meta description
A Bengali literary archive exploring the life, poetry, books, and literary world of Jibanananda Das.

### Suggested keywords
- জীবনানন্দ দাশ
- Jibanananda Das
- বাংলা কবিতা
- বাংলা সাহিত্য
- বনলতা সেন
- রূপসী বাংলা
- ধূসর পাণ্ডুলিপি
- মহাপৃথিবী

Use semantic HTML, descriptive page titles, meaningful alt text, and share metadata. Do not keyword-stuff.

---

## 12. Sources and verification policy

The earlier research identified these as core reference starting points:
- **Banglapedia** — biographical and literary reference material
- **Bangla Wikisource** — digitized Bengali texts and editions
- **Established literary journals / scholarly publications** — critical context and bibliographic cross-checking

### Required source practice
- Prefer authoritative printed editions or scans of published editions for poem text.
- Use Banglapedia for baseline biographical verification.
- Treat Wikisource as a useful digital text source, but check the edition and transcription quality.
- Cross-check publication dates and award details with institutional or bibliographic records.
- Record the exact edition used for every poem.
- Add a sources section to the website with working links and access details.
- Never claim that a source verifies information it does not actually contain.

### Copyright and reuse
- Check the copyright status and applicable law before publishing complete poems.
- Do not assume that a text is free to reproduce merely because it appears online.
- Where rights are uncertain, use metadata, original commentary, and brief permitted excerpts rather than full text.
- Do not scrape or republish an entire third-party archive.

---

## 13. UX and technical requirements

### Responsive behavior
- Mobile-first reading experience.
- No horizontal overflow.
- Bengali text must remain legible at narrow widths.
- Poetry lines should preserve intentional line breaks.
- Navigation should collapse cleanly on mobile.

### Accessibility
- Strong text/background contrast.
- Keyboard-accessible navigation and controls.
- Visible focus states.
- Semantic headings in logical order.
- Descriptive link labels.
- Respect reduced-motion preferences.
- Do not encode important text inside images.

### Performance
- Keep the site lightweight.
- Optimize images and use modern formats.
- Avoid unnecessary animation libraries and large 3D assets.
- Load fonts efficiently; use appropriate fallbacks.
- Avoid layout shifts while Bengali fonts load.

### Suggested components
- `SiteHeader`
- `HeroSection`
- `BiographySection`
- `Timeline`
- `PoetryIndex`
- `PoemReader`
- `BookBibliography`
- `EssaySection`
- `QuoteGallery`
- `ProjectAbout`
- `SourcesAndEditorialPolicy`
- `SiteFooter`

### Suggested content model
Use structured content rather than hard-coding every poem page.

```ts
type Poem = {
  slug: string;
  title: string;
  collection?: string;
  compositionYear?: string;
  publicationYear?: string;
  introduction: string;
  textStatus: "complete-verified" | "excerpt-verified" | "metadata-only";
  text?: string;
  sourceEdition?: string;
  sourceUrl?: string;
  editorialNote?: string;
};

type Book = {
  title: string;
  publicationYear?: string;
  publicationStatus?: "during-lifetime" | "posthumous";
  note?: string;
  source?: string;
};

type TimelineEvent = {
  date: string;
  title: string;
  description: string;
  source: string;
};
```

Do not set `textStatus` to `complete-verified` unless the complete text has actually been checked against the named edition.

---

## 14. Final instructions to the AI website builder

Build a polished, responsive Bengali literary archive using the content and constraints in this document.

**Priority order:**
1. Bengali typography and reading comfort
2. Factual and textual accuracy
3. Clear editorial hierarchy
4. Responsive behavior and accessibility
5. Atmospheric visual refinement
6. Subtle motion, only if it improves the experience

Do not:
- Invent facts, sources, poems, quotations, dates, or awards.
- Fill missing content with AI-generated imitations of Jibanananda Das.
- silently alter original poem text.
- claim complete verification without edition-level checking.
- reproduce the full text of “আট বছর আগের একদিন.”
- add unrelated sections, fake statistics, or decorative clutter.
- sacrifice readability for visual effects.

When content is missing or uncertain, use an explicit editorial placeholder such as:
`[সম্পাদনাগত যাচাই প্রয়োজন]`
Do not display internal placeholders to public visitors; keep them in the content workflow until resolved.

**Definition of success:** A visitor can understand who Jibanananda Das was, explore his books and selected poetry, read comfortably in Bengali, and trace factual claims and poem texts to credible sources.
