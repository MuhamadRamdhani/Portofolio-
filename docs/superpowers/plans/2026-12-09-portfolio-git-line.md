# Git Line Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking. **Owner's choice for this project: execute INLINE (superpowers:executing-plans), no per-task subagents.**

**Goal:** Rebuild the portfolio as the "Git Line" site (real git history drives the visuals), generate ATS CV PDFs (EN/ID) from the same data, and produce paste-ready LinkedIn copy.

**Architecture:** One typed data module (`lib/history.ts`: lanes, segments, milestones, and pure geometry helpers) plus one bilingual dictionary (`lib/content.ts`) feed every surface: the Three.js hero, the scroll-grown SVG graph, the `/work/[slug]` pages and the `/cv/[lang]` print pages. A Playwright script prints the CV routes to PDF. Animation is GSAP + ScrollTrigger only; Three.js is loaded dynamically, client-side.

**Tech Stack:** Next.js 14 App Router, TypeScript, Tailwind 3, three, gsap, Vitest, @playwright/test.

**Spec:** `docs/superpowers/specs/2026-12-09-portfolio-git-line-design.md`

**Reference mockup (look, motion, geometry):** https://claude.ai/artifact/PYj4BV8zgFpfN2nqngTHGG. Local copy: `C:\Users\Name\AppData\Local\Temp\claude\C--Users-Name\22e3f260-f1ac-45ca-8eac-e8ff88f9d257\scratchpad\portfolio-gitline.html`. Port its 3D ribbon code and SVG path logic; don't reinvent them.

## Global Constraints

- **No product names** in any copy: ROSA, KlipFlow, Kosalla, ITAM, BI-Fast/BIFAST, Superset, Konekin, POTT, Promokan.
- **No client names, no company-site links or brand names:** CCBI, KLH, Kemenlh, Eprisi, NeuronCDC, Vivantech, viriyadb.com. (The employer name "PT Viriya Teknologi Data" IS allowed.)
- **Never "disaster recovery"/"DR".** Never "open to freelance", "available for work" or "tersedia untuk bekerja". Never "solo". No phone number anywhere on the site (CV PDFs only).
- **Production count is "5 systems I build or run in production".**
- **Commit total shown is "1,900+"**, derived, not hard-coded.
- **Dark only:** remove next-themes and the theme toggle. Remove framer-motion. GSAP + Three.js are the only motion libraries.
- **Keep Next.js 14** (no upgrade). Default language `en`, with `id` available.
- **Tokens:**
  - bg `#0f1114`; ink `#e9ebee` / `#a6adb7` / `#6c7480`; rules `rgba(233,235,238,.10)`.
  - Lane colours in order: `#6ea8ff #ff7a59 #3fc1b0 #58d68d #b48cff #f5c451 #9aa5b1 #ff9ec4`.
  - Fonts: Schibsted Grotesk and Martian Mono.
- **Site URL** default `https://muhamadramdhani.vercel.app`. Logo text `~/ramdhani`.
- **Quality:**
  - LCP < 2.5 s and CLS < 0.05 (mobile Lighthouse).
  - No horizontal page scroll at 360 px.
  - `prefers-reduced-motion` = static, fully drawn, content visible.
  - Content never rests at opacity 0.
- **Branch `feat/git-line`.** Never push to or merge into `main` (it auto-deploys); the owner reviews first.
- **Commits:** plain messages. No Claude/AI co-author lines, no "Generated with" footers.

## Review Focus

1. **Saved language preference:** a visitor with `lang=id` in localStorage should get Indonesian with no hydration error and no visible layout jump. Tested in Task 9 (e2e `lang persists`).
2. **WebGL unavailable or blocked:** the hero should show the static SVG poster of the year, with no blank box and no console crash. Tested in Task 4 (`Year3D falls back when WebGL fails`).
3. **Narrow phones (320–360 px):** no horizontal page scroll, and no lane label clipped with "…". Tested in Task 9 (e2e overflow at 360 and 320).
4. **The 6-month update adds a lane that ends after Dec 2026:** the timeline end should come from the data, not a hard-coded date. Tested in Task 1 (`timelineRange extends to latest segment`).
5. **JS disabled or slow:** every project section, its facts and the contact email are readable in the server HTML. Tested in Task 9 (e2e with `javaScriptEnabled: false`).

---

### Task 1: Data module, geometry helpers, tooling

**Files:**
- Create: `lib/history.ts`, `vitest.config.ts`, `tests/history.test.ts`, `.superpowers/sdd/progress.md` (ledger)
- Modify: `package.json` (scripts `test`, `test:e2e`, `cv`; deps: add `three`, `gsap`; dev: `vitest`, `@types/three`, `@playwright/test`; remove `framer-motion`, `next-themes`, `react-icons` once Task 3 has deleted its users. Do the removal in Task 3.)

**Interfaces:**
- Produces:
  ```ts
  export type LaneSlug = "ticketing"|"asset-saas"|"company-sites"|"creator-affiliate"|"public-service"|"certification"|"payment-middleware"|"coffee-store";
  export type Seg = { start: string; end: string | "open" };            // ISO dates
  export type Lane = { slug: LaneSlug; color: string; commits: number; segs: Seg[]; ops?: boolean };
  export type MilestoneKey = "diskominfo"|"joined"|"promoted"|"hackerrank";
  export type Milestone = { key: MilestoneKey; date: string };
  export const NOW: string;            // "2026-12-09"
  export const EXTRA_COMMITS: number;  // 14 (side projects not drawn)
  export const lanes: Lane[];          // values = spec §5.3 table, colours in Global Constraints order
  export const milestones: Milestone[];// diskominfo 2024-09-01, joined 2025-12-18, promoted 2026-07-01, hackerrank 2026-11-24
  export function toTime(iso: string | "open"): number;                       // "open" → NOW
  export function commitTotal(ls?: Lane[]): number;                           // Σ commits + EXTRA_COMMITS
  export function displayTotal(n: number): string;                            // floor to 100, en-US, "+"
  export function timelineRange(ls?: Lane[]): { t0: number; t1: number };     // t0 = 2025-12-01; t1 = last day of month of max(NOW, latest end)
  export function makeYOf(anchors: { t: number; y: number }[], bottom: number): (t: number) => number; // piecewise-linear, clamps
  export function segmentPath(o: { spineX: number; laneX: number; ya: number; yb: number; open: boolean; bottom: number }): string;
  export function dotTimes(lane: Lane, perDot?: number): number[];            // evenly over active time, count = round(commits/perDot), perDot default 12
  ```

- [ ] **Step 1:** `git checkout -b feat/git-line`. Commit the spec and this plan: `git add docs && git commit -m "docs: git line portfolio spec and plan"`.
- [ ] **Step 2:** Install `npm i three gsap && npm i -D vitest @types/three @playwright/test`. Add `vitest.config.ts` with `resolve.alias { "@": rootDir }`, `test.include ["tests/**/*.test.ts"]`. Add script `"test": "vitest run"`.
- [ ] **Step 3: Write failing tests** in `tests/history.test.ts`:
  ```ts
  test("commit total matches git history", () => { expect(commitTotal()).toBe(1942); });
  test("display total floors to hundreds", () => { expect(displayTotal(1942)).toBe("1,900+"); expect(displayTotal(2005)).toBe("2,000+"); });
  test("eight lanes in spec order with spec colours", () => {
    expect(lanes.map(l => l.slug)).toEqual(["ticketing","asset-saas","company-sites","creator-affiliate","public-service","certification","payment-middleware","coffee-store"]);
    expect(lanes[0].color).toBe("#6ea8ff"); expect(lanes[7].color).toBe("#ff9ec4");
  });
  test("only the bank lane is ops and has zero commits", () => {
    expect(lanes.filter(l => l.ops).map(l => l.slug)).toEqual(["payment-middleware"]);
  });
  test("open resolves to NOW", () => { expect(toTime("open")).toBe(toTime(NOW)); });
  test("timelineRange extends to latest segment", () => {
    const extra = [...lanes, { slug: "coffee-store", color: "#fff", commits: 1, segs: [{ start: "2027-03-01", end: "2027-05-20" }] } as Lane];
    expect(new Date(timelineRange(extra).t1).toISOString().slice(0,10)).toBe("2027-05-31");
    expect(new Date(timelineRange().t1).toISOString().slice(0,10)).toBe("2026-12-31");
  });
  test("makeYOf interpolates and clamps", () => {
    const y = makeYOf([{ t: 0, y: 0 }, { t: 100, y: 500 }], 800);
    expect(y(50)).toBe(250); expect(y(-10)).toBe(0); expect(y(1e9)).toBe(800);
  });
  test("segmentPath merges closed lanes back to the spine and runs open lanes to the bottom", () => {
    expect(segmentPath({ spineX: 12, laneX: 40, ya: 100, yb: 400, open: false, bottom: 900 })).toMatch(/12 400$/);
    expect(segmentPath({ spineX: 12, laneX: 40, ya: 100, yb: 400, open: true, bottom: 900 })).toMatch(/V900$/);
  });
  test("segmentPath enforces a minimum visible height of 70", () => {
    expect(segmentPath({ spineX: 12, laneX: 40, ya: 100, yb: 110, open: false, bottom: 900 })).toMatch(/12 170$/);
  });
  test("dotTimes count and range", () => {
    const l = lanes.find(x => x.slug === "asset-saas")!;
    const ts = dotTimes(l);
    expect(ts).toHaveLength(17);                       // round(206/12)
    expect(Math.min(...ts)).toBeGreaterThan(toTime("2026-03-10"));
    expect(Math.max(...ts)).toBeLessThan(toTime("2026-08-04"));
    expect(dotTimes(lanes.find(x => x.ops)!)).toEqual([]);
  });
  ```
- [ ] **Step 4:** Run `npm test`. Expected: FAIL (module not found).
- [ ] **Step 5:** Implement `lib/history.ts`. The path shape is the mockup's: `M spineX ya C spineX ya+18 laneX ya+8 laneX ya+28` then `V bottom` (open), or `V yb-28 C laneX yb-8 spineX yb-18 spineX yb` (closed). `yb` is raised to `ya+70` when shorter.
- [ ] **Step 6:** Run `npm test`. Expected: all PASS. Run `npx tsc --noEmit`. Expected: no errors.
- [ ] **Step 7:** Create the ledger `.superpowers/sdd/progress.md` with a Task 1 ✅ line. Commit: `git add -A && git commit -m "feat: history data module and timeline geometry"`.

### Task 2: Bilingual content, honesty lint

**Files:**
- Modify: `lib/content.ts` (rewrite), `lib/data.ts` (rewrite)
- Test: `tests/content.test.ts`

**Interfaces:**
- Consumes: `LaneSlug`, `MilestoneKey` from Task 1.
- Produces:
  ```ts
  export type Lang = "en" | "id";
  export type LaneCopy = { title: string; branch: string; status: string; one: string; facts: [string, string][]; stack: string;
    detail: { context: string; did: string[]; result: string[]; next: string } };
  export type Dict = {
    meta: { title: string; description: string };
    top: { cmd: string; cv: string; lang: string };
    hero: { eyebrow: string; lines: [string, string, string]; lede: string; stats: { commits: string; branches: string; months: string }; axis: string[] };
    about: { heading: string; paragraphs: string[] };
    story: { heading: string; milestones: Record<MilestoneKey, string>; gapNote: string; opsNote: string };
    lanes: Record<LaneSlug, LaneCopy>;
    toolbox: { heading: string; groups: { name: string; items: string[] }[] };
    credentials: { heading: string; certs: { name: string; issuer: string; date: string; id?: string }[]; education: string[] };
    contact: { heading: string; body: string; copy: string; copied: string; production: string };
    work: { back: string; context: string; did: string; result: string; next: string; stack: string };
  };
  export const dict: Record<Lang, Dict>;
  // lib/data.ts
  export const site: { logo: "~/ramdhani"; url: string; photo: "/FotoRamdhani.jpeg"; cv: { en: string; id: string } };
  export const contact: { email: string };                 // no phone
  export const socials: { linkedin: string; github: string; upwork?: string };  // upwork undefined until owner supplies it
  ```
- **Copy source:** spec §4.1–4.5, §10. The `production` string = "5 systems I build or run in production". `toolbox.groups` = spec §4.5 exactly (6 groups). Certs in spec order with HackerRank ID `BCC66E825044`. Education: "D3 (A.Md.) Information Technology, Universitas Brawijaya · 2022–2025 · GPA 3.58/4.00". The Indonesian text is a faithful translation; the owner proofreads it.

- [ ] **Step 1: Write failing tests** `tests/content.test.ts`:
  ```ts
  const BANNED = [/\bROSA\b/, /klipflow/i, /kosalla/i, /\bITAM\b/, /bi-?fast/i, /superset/i, /konekin/i, /\bPOTT\b/, /promokan/i,
    /\bCCBI\b/, /\bKLH\b/, /kemenlh/i, /eprisi/i, /neuroncdc/i, /vivantech/i, /viriyadb\.com/i,
    /disaster.?recovery/i, /\bDR\b/, /open to freelance/i, /available for work/i, /tersedia untuk bekerja/i, /\bsolo\b/i, /857/];
  const strings = (o: unknown): string[] => typeof o === "string" ? [o] : Array.isArray(o) ? o.flatMap(strings) : o && typeof o === "object" ? Object.values(o).flatMap(strings) : [];
  const keys = (o: unknown, p = ""): string[] => o && typeof o === "object" && !Array.isArray(o) ? Object.entries(o).flatMap(([k, v]) => [p + k, ...keys(v, p + k + ".")]) : [];
  test("en and id have identical key structure", () => { expect(keys(dict.id)).toEqual(keys(dict.en)); });
  test("array lengths match between languages", () => { /* lanes facts/did/result, toolbox groups, certs: same lengths */ });
  test.each(["en", "id"] as const)("no banned words in %s copy", (l) => { for (const s of strings(dict[l])) for (const b of BANNED) expect(s).not.toMatch(b); });
  test("every lane has copy", () => { for (const l of lanes) { expect(dict.en.lanes[l.slug].title).toBeTruthy(); expect(dict.en.lanes[l.slug].facts).toHaveLength(3); } });
  test("site data has no phone and correct logo", () => { expect(JSON.stringify(contact)).not.toMatch(/\d{3}-\d{4}/); expect(site.logo).toBe("~/ramdhani"); });
  test("production wording", () => { expect(dict.en.contact.production).toBe("5 systems I build or run in production"); });
  ```
- [ ] **Step 2:** Run `npm test`. Expected: FAIL.
- [ ] **Step 3:** Rewrite `lib/content.ts` and `lib/data.ts` to the interfaces above.
- [ ] **Step 4:** Run `npm test`. Expected: PASS. (`tsc` will fail until Task 3 removes the old components. That is expected; note it in the ledger.)
- [ ] **Step 5:** Commit: `feat: bilingual git-line copy with honesty lint`.

### Task 3: Shell: fonts, tokens, top bar, remove old UI

**Files:**
- Modify: `app/layout.tsx`, `app/globals.css`, `tailwind.config.ts`, `components/LanguageProvider.tsx` (default `"en"`, hydrate from localStorage after mount, set `<html lang>`), `app/page.tsx` (temporary skeleton: TopBar + placeholder sections)
- Create: `components/TopBar.tsx` (logo, `t.top.cmd`, EN/ID toggle button, CV link to `site.cv[lang]`)
- Delete: `components/{Navbar,Hero,Stats,About,Experience,Projects,TechStack,Contact,ScrollProgress,SectionReveal,ThemeProvider,ThemeToggle,LanguageToggle}.tsx`, `public/cv-muhamad-ramdhani.pdf`, `public/profile.svg`
- Remove deps: `framer-motion`, `next-themes`, `react-icons`.

**Interfaces:** Consumes `dict`, `site` (Task 2). Produces CSS tokens `--bg --bg2 --ink --ink2 --ink3 --rule --l0…--l7 --display --mono` on `:root`, and Tailwind `fontFamily.display/mono` mapped to the `next/font` variables `--font-display` (Schibsted_Grotesk 400/500/700/900) and `--font-mono` (Martian_Mono, axes wdth).

- [ ] **Step 1:** Implement per the Interfaces. In metadata, `siteUrl` defaults to `https://muhamadramdhani.vercel.app`, `locale: "en_US"`, and the title/description come from `dict.en.meta`. `themeColor` is the single value `#0f1114`. `<html lang="en" className="dark">` keeps `suppressHydrationWarning` only if the lang effect needs it.
- [ ] **Step 2:** `npx tsc --noEmit && npm run build`. Expected: both succeed; the build has no warnings about missing modules.
- [ ] **Step 3:** `npm test`. Expected: PASS.
- [ ] **Step 4:** Commit: `refactor: dark git-line shell, drop theme and framer-motion`.

### Task 4: Hero with the 3D year

**Files:**
- Create: `components/hero/Hero.tsx` (server-renderable text, legend list, month axis), `components/hero/Year3D.tsx` (`"use client"`; imports `three` dynamically inside `useEffect`), `components/hero/YearPoster.tsx` (static SVG of the same ribbons in 2D, used as the SSR poster and the fallback), `components/hero/useCounters.ts` (GSAP counters), `lib/year3d.ts` (pure: `ribbonOffset(index: number, count: number): { y: number; z: number }`, `xOfTime(t, range): number` mapping to −5…5)
- Test: `tests/year3d.test.ts`

**Interfaces:**
- Consumes: `lanes`, `milestones`, `timelineRange`, `toTime`, `dotTimes` (Task 1); `dict.hero` (Task 2).
- Produces: `<Hero />` with no props. `Year3D` props `{ hover: number; onReady?: () => void }`. Legend hover state lives in `Hero`.

- [ ] **Step 1: Failing tests** `tests/year3d.test.ts`:
  - `xOfTime(t0) === -5` and `xOfTime(t1) === 5`.
  - `ribbonOffset` gives distinct points for all 8 indices, each with radius between 1.0 and 1.7.
- [ ] **Step 2:** `npm test`. Expected: FAIL. Implement `lib/year3d.ts` (ring placement as in the mockup: `a = i/count*2π + .3`, `R = 1.05 + (i%3)*.28`). Expected: PASS.
- [ ] **Step 3: Implement the components.** Port the mockup's ribbon build:
  - one `TubeGeometry` per segment, with a growth `setDrawRange` driven by a GSAP tween of `p` 0→1 over 3.4 s `power2.inOut`
  - `Points` for the commit dots
  - pointer sway
  - render only while an IntersectionObserver reports it visible
  - pause when `document.hidden`
  - dispose geometries and renderer on unmount
  - `prefers-reduced-motion`: render one static frame with `p = 1`
  - WebGL failure: a `try/catch` around `new WebGLRenderer` keeps `YearPoster` visible

  `YearPoster` is always rendered underneath and fades out on `onReady`, so CLS stays 0 and the canvas box has a fixed `aspect-ratio: 1.35/1`. The headline line reveal uses expo.out with a 0.09 stagger; the counters show the final value in SSR HTML and animate from 0 after mount.
- [ ] **Step 4: Add a failing test, then the code**, for the WebGL fallback: in `tests/year3d.test.ts`, test `createRendererSafe(canvas)` from `lib/year3d.ts`. It returns `null` when the WebGL constructor throws (inject a constructor that throws).
- [ ] **Step 5:** `npm test && npm run build`. Expected: PASS. Then run `npm run dev` and open `/` in Chrome:
  - the ribbons grow
  - hovering the legend isolates a lane
  - no console errors
- [ ] **Step 6:** Commit: `feat: hero with 3D year ribbons and poster fallback`.

### Task 5: Story graph and sections

**Files:**
- Create:
  - `components/story/Story.tsx` (server component that renders the section list from `lanes` + `milestones` + `dict`, each `<article data-start data-lane>`)
  - `components/story/GitGraph.tsx` (`"use client"`; measures the sections and builds anchors → `makeYOf` → `segmentPath`/`dotTimes`; renders SVG; reveal clip height = `innerHeight*.72 − storyTop − 40`, updated on scroll with rAF throttling; recompute on ResizeObserver; reduced motion = full)
  - `components/sections/About.tsx`, `components/sections/Toolbox.tsx`, `components/sections/Credentials.tsx`, `components/sections/Contact.tsx` (email as text + copy button using `navigator.clipboard.writeText` in the click handler, with a select-text fallback; buttons CV/LinkedIn/GitHub, plus Upwork only if `socials.upwork`)
  - `components/motion/Reveal.tsx` (GSAP ScrollTrigger reveal of children, y 22, opacity .2→1, `once: true`; no-op under reduced motion)
- Modify: `app/page.tsx` (final order: TopBar, Hero, About, Story, Toolbox, Credentials, Contact)

**Interfaces:**
- Consumes: Task 1 helpers; `dict.story`, `dict.lanes`, `dict.about`, `dict.toolbox`, `dict.credentials`, `dict.contact`; `site`, `contact`, `socials`.
- Produces: section ids `#about #work #toolbox #credentials #contact`. Each lane article has the id `work-<slug>` and links to `/work/<slug>`.

- [ ] **Step 1: Failing test** `tests/story.test.ts` for a pure helper `orderStory(lanes, milestones): { kind: "lane"|"milestone"; key: string; date: string }[]` in `lib/history.ts`. It returns entries sorted by start date. Expected first key `diskominfo`, then `joined`, then `ticketing`. The `promoted` milestone sits between `company-sites` and `creator-affiliate`.
- [ ] **Step 2:** `npm test`. Expected: FAIL. Implement `orderStory`. Expected: PASS.
- [ ] **Step 3: Implement the components.**
  - The Diskominfo milestone renders above Dec 2025, with `dict.story.gapNote` and a dashed spine break (compressed, not to scale).
  - The bank lane path uses `stroke-dasharray="5 6"`, and its article shows `dict.story.opsNote`.
  - Lane labels use `dict.lanes[slug].branch` (short, e.g. `feat/asset-saas`), so nothing truncates.
  - About shows the small photo (`site.photo`, `next/image`, 96 px, rounded) beside the paragraphs.
  - Toolbox colour-keys each item with small dots in the colours of the lanes whose `stack` copy mentions it (string match on `dict.en.lanes[*].stack`).
  - At ≤600 px the graph column is 92 px wide with a lane gap of 9.
- [ ] **Step 4:** `npm run build`, then check in Chrome at 1440 px and 360 px:
  - the graph grows with scroll
  - each section aligns with its branch node
  - no horizontal scroll
  - the copy button copies the email
- [ ] **Step 5:** Commit: `feat: scroll-grown git graph story and sections`.

### Task 6: Project detail pages

**Files:**
- Create: `app/work/[slug]/page.tsx` (`generateStaticParams` from `lanes`; `generateMetadata` from `dict.en.lanes[slug]`; template: back link → title + status + branch → Context → What I did → Result → Stack → What I'd do next; mini SVG of that lane only, via `segmentPath`), `components/work/LaneMini.tsx`
- Test: `tests/work.test.ts`

**Interfaces:** Consumes `lanes`, `dict.lanes`, `dict.work`. Unknown slug → `notFound()`.

- [ ] **Step 1: Failing test:**
  - `generateStaticParams()` returns the 8 slugs.
  - Every `dict.{en,id}.lanes[slug].detail.did` has 3–5 items.
  - `coffee-store` is the only lane whose detail may reference a URL (pattern `https?://`); all others contain none.
- [ ] **Step 2:** `npm test`. Expected: FAIL. Implement. Expected: PASS.
- [ ] **Step 3:** `npm run build`. Expected: 8 static `/work/*` pages in the build output.
- [ ] **Step 4:** Commit: `feat: project detail pages`.

### Task 7: SEO: OG image, sitemap, JSON-LD

**Files:**
- Modify: `app/opengraph-image.tsx` (Git Line card: dark bg, the 8 lane strokes as simple horizontal branches, "Muhamad Ramdhani · Full-stack developer", "1,900+ commits" from `displayTotal(commitTotal())`, `~/ramdhani`; **no** availability pill), `app/sitemap.ts` (`/` + 8 `/work/*`), `app/robots.ts` (new default URL), `app/layout.tsx` (JSON-LD `Person`: name, jobTitle "Full-Stack Developer", worksFor "PT Viriya Teknologi Data", url, sameAs [linkedin, github], with no phone)
- Test: `tests/seo.test.ts`

- [ ] **Step 1: Failing test:**
  - `sitemap()` has 9 entries, all starting with `https://muhamadramdhani.vercel.app`.
  - `robots().sitemap` ends with `/sitemap.xml`.
  - `personJsonLd()` (export it from `lib/seo.ts`) has no `telephone` key and `sameAs` length 2.
- [ ] **Step 2:** `npm test`. Expected: FAIL. Implement. Expected: PASS. `npm run build`. Expected: success.
- [ ] **Step 3:** Commit: `feat: git-line OG image, sitemap and JSON-LD`.

### Task 8: CV routes and PDF export

**Files:**
- Create:
  - `lib/cv.ts` (CV-only data: organisation lines, languages; the phone is injected at export time from the untracked CV_PHONE value)
  - `app/cv/[lang]/page.tsx` (print layout: one column, system serif/sans, A4 margins 14 mm, sections in spec §7 order; `robots: noindex`)
  - `app/cv/[lang]/cv.css`
  - `scripts/export-cv.mjs` (runs `next start` on port 3100, or uses `CV_BASE_URL`; Playwright chromium `page.pdf({ format: "A4", printBackground: false })` for `en` and `id` → `public/cv-muhamad-ramdhani-en.pdf` / `-id.pdf`; fails if any PDF has more than 2 pages, counted from `/Type /Page\b` occurrences)
- Modify: `package.json` script `"cv": "node scripts/export-cv.mjs"`; `lib/data.ts` `site.cv` paths.

- [ ] **Step 1:** `npx playwright install chromium`.
- [ ] **Step 2: Failing test** `tests/cv.test.ts`. A `cvSections(lang)` helper in `lib/cv.ts` returns section titles in this order: Summary, Experience, Selected projects, Skills, Certifications, Education, Other (Indonesian equivalents for `id`). Experience has 3 roles, and the first role starts with "Full-Stack Developer".
- [ ] **Step 3:** `npm test`. Expected: FAIL. Implement. Expected: PASS.
- [ ] **Step 4:** `npm run build && npm run cv`. Expected: two PDFs written, each ≤ 2 pages. Read both PDFs and check that the dates, the employer name, D3 and the HackerRank ID are correct.
- [ ] **Step 5:** Commit: `feat: CV print routes and PDF export (EN/ID)` (include the generated PDFs).

### Task 9: End-to-end smoke and performance check

**Files:**
- Create: `playwright.config.ts` (webServer `npm run start -- -p 3100`, baseURL `http://localhost:3100`), `e2e/smoke.spec.ts`
- Modify: `package.json` `"test:e2e": "playwright test"`

- [ ] **Step 1: Write the tests:**
  - `home renders key sections`: the `#about #work #toolbox #credentials #contact` ids are visible, and the h1 contains "1,900+".
  - `language toggle`: click the toggle → the h1 or about text changes to Indonesian. Reload → still Indonesian (`lang persists`), and no console errors containing "Hydration".
  - `no horizontal overflow` at widths 360 and 320: `document.documentElement.scrollWidth <= innerWidth`.
  - `no JS fallback` (`javaScriptEnabled: false` context): all 8 lane titles and the email text are present.
  - `reduced motion` (`reducedMotion: "reduce"`): the h1 computed opacity is "1" immediately after load.
  - `work pages`: each `/work/<slug>` returns 200; `/work/unknown` returns 404.
  - `cv links`: the CV links resolve to a 200 PDF.
- [ ] **Step 2:** `npm run build && npm run test:e2e`. Expected: all pass. Fix any failures in the owning task's files.
- [ ] **Step 3:** Lighthouse mobile on `npm start` (Chrome DevTools): LCP < 2.5 s and CLS < 0.05. Record the numbers in the ledger.
- [ ] **Step 4:** Commit: `test: e2e smoke for git-line site`.

### Task 10: LinkedIn copy and brag log

**Files:**
- Create: `docs/linkedin.md` (spec §8: headline, About, two Viriya positions under one company with their employment types, the Diskominfo position with corrected title, location and dates, certifications with credential ID, Skills list = spec §4.5, Featured suggestion, and a field-by-field checklist of what to change on the live profile, including fixing the "Devoloper" typo and removing "Ex-…Intern at KOMINFO"), `docs/brag.md` (monthly template: date, what shipped, number, proof link or commit range, who benefited)
- Test: extend `tests/content.test.ts`: read `docs/linkedin.md` and run the same BANNED list against it. The headline line (first line after `## Headline`) is ≤ 220 characters.

- [ ] **Step 1:** Write the failing test. `npm test`. Expected: FAIL (file missing).
- [ ] **Step 2:** Write the docs. `npm test`. Expected: PASS.
- [ ] **Step 3:** Commit: `docs: LinkedIn copy and brag log template`. Push the branch: `git push -u origin feat/git-line` **only after asking the owner**. The owner reviews; Claude never merges into `main`.
