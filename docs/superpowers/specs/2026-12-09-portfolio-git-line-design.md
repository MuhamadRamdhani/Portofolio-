# Personal branding refresh: "Git Line" portfolio, CV and LinkedIn

Date: 2026-12-09 · Owner: Muhamad Ramdhani · Status: draft for approval

## 1. Intent

The portfolio (muhamadramdhani.vercel.app), CV and LinkedIn have not been updated for about six months, and they undersell the work. They mention 2 projects. The real record is 7+ projects in 12 months, four of them in production. They also contain errors: wrong employer name, wrong dates, a placeholder CV PDF, and a headline typo. The current site also looks like a generic AI template.

Goal: after a 10-second scan, a recruiter or client should think "this person builds real systems and runs them in production", and every claim must survive a background check or a technical interview.

**Audience (both):** international Upwork clients and Indonesian tech recruiters. Default language is English, with Indonesian available.

**Cadence:** the owner refreshes CV and LinkedIn every 6 months. The next refresh is around June 2027. The design must make that refresh cheap.

### Goals
- One source of truth for career facts, used by the site and the CV so they never drift apart.
- A portfolio whose visual identity comes from the owner's own data (the Git Line concept below), not from a template.
- An ATS-friendly CV in English and Indonesian, replacing the placeholder PDF.
- Paste-ready LinkedIn copy.

### Non-goals
- No blog, no CMS, no analytics dashboard.
- No screenshots or links of client or employer systems.
- Deploying halimun-coffee is a separate small task, tracked under section 9.

### Anti-goals (failure even if it "works")
- Any inflated or unverifiable claim, or any credit for someone else's work. See section 3.
- Naming products, clients, banks or ministries.
- A page that would still make sense with someone else's name on it. That is the "generic" test.
- A heavy page: a slow first load or janky scroll on a mid-range phone.

## 2. Locked facts

| Item | Value |
|---|---|
| Name | Muhamad Ramdhani · Bogor, Indonesia |
| Employer | **PT Viriya Teknologi Data** (not "Sibernetik Integra Data") |
| Role 2 | Full-Stack Developer, contract (show as full-time on LinkedIn), **Jul 2026 – present** |
| Role 1 | Full-Stack Developer Intern, **Dec 2025 – Jun 2026** |
| Earlier | Frontend Developer Intern, **Diskominfo Kabupaten Malang**, **Sep 2024 – Feb 2025** |
| Education | **D3 (A.Md.) Teknologi Informasi, Universitas Brawijaya (Fakultas Vokasi)**, Aug 2022 – Jul 2025, GPA 3.58/4.00 |
| Certifications (in order) | HackerRank **Software Engineer** (role certification, 24 Nov 2026, ID BCC66E825044) · BNSP Junior Web Developer (2025) · IBM SkillsBuild Generative AI for Software Development (2025). **Drop** MS Office. |
| Organisation (CV only, 1–2 lines) | BEM Coordinating Minister of Youth (2024) · Staff, PSDM (2023) · Freelance facilitator, Kemendikbudristek scholarship event (Sep 2025) under "Other" |
| Languages | Indonesian (native), English (intermediate) |
| Contact | muhammadramdhani6417@gmail.com · linkedin.com/in/mramdhani12 |

## 3. Honesty rules (hard constraints for all copy)

- **No product names.** No ROSA, KlipFlow, Kosalla, ITAM, BI-Fast or Superset. Describe each system by what it is.
- **No client names, and no company-site links or brand names** until the companies approve. The owner decided this on 2026-12-09.
- **Never write "disaster recovery" or "DR".** The owner removed it.
- The Superset/banking analytics POC is **excluded everywhere**.
- Claims and their boundaries:
  - **IT asset SaaS:** say "primary developer", never "solo". A colleague did the initial Docker and CI/CD setup, so never claim those. The owner may claim SonarQube and the coverage work.
  - **Ministry platform:** say "second-largest contributor" or "core features". The architecture, CI/CD and GitOps belong to a colleague, so never claim them. Not confirmed live, so use "delivered", never "in production".
  - **Bank middleware:** ops work only (upgrade, server migration up to production, incident root-cause, alerting). Never claim its development.
  - **Company sites:** say "redesigned" or "built pages / maintain". The original viriyadb.com code was imported, the live NeuronCDC design is the mentor's, and the Vivantech CMS is a colleague's. NeuronCDC gets at most one line.
  - **Coverage %:** only for the IT asset SaaS (86% API, 84% web). No other project has a coverage report.
  - **Unmerged features** (automatic bank payouts, Xendit) are not claimed.
- AI usage is stated openly, with a disciplined framing: *"AI-assisted development with Claude Code: spec-driven workflow with TDD and code review."*
- **"In production" count = 5:** client ticketing, IT asset SaaS, creator-affiliate platform, certification & license portals, and bank middleware (ops). Wherever the count appears, it must be worded so the bank middleware isn't read as built by the owner, e.g. "5 systems I build or run in production".

## 4. Content (English master; Indonesian is a faithful translation)

### 4.1 Headline (draft for owner review)
LinkedIn: `Full-Stack Developer · Next.js, Node.js (Fastify), Laravel · I build web platforms and run them in production`
Site hero: "1,900+ commits. Every line is real." (from the approved mockup)

### 4.2 About (site and LinkedIn, about 3 short paragraphs)
Who: a full-stack developer at PT Viriya Teknologi Data. What: web platforms end to end, from interface to API, data, deployment and monitoring. Proof: two or three numbers. How: the AI-assisted, test-driven workflow. Close: a neutral "get in touch". No availability or freelance wording (section 10). Plain voice; no "passionate", no clichés.

### 4.3 Experience bullets (one line each, business-meaningful)
**Full-Stack Developer · PT Viriya Teknologi Data · Jul 2026 – Present**
- Built a creator-affiliate platform end-to-end with TikTok & Instagram integrations and automated pay-per-view commissions, live in production.
- Delivered core features for a government ministry's public-service platform built on microservices.
- Ran a national bank's payment-middleware upgrade and server migration up to production, and built its production alerting.
- Leading Phase 2 of the client ticketing system I first built as an intern.

**Full-Stack Developer Intern · PT Viriya Teknologi Data · Dec 2025 – Jun 2026**
- Built an ISO-aligned IT asset management SaaS from zero to production in 4 months, with 86% test coverage.
- Built a client ticketing and knowledge-base system (Laravel + Next.js), still in use a year later.

**Frontend Developer Intern · Diskominfo Kabupaten Malang · Sep 2024 – Feb 2025**
- Built the web interface of a Single Sign-On system, from prototype to backend integration.

### 4.4 Projects (site; each has a detail page)
Order and lane colour follow the Git Line data in section 5.3.

| # | Card title | Status | Key facts (cards: 3; detail page: more) |
|---|---|---|---|
| 1 | Client ticketing & knowledge base | In use · Phase 2 | Phase 1 Dec 2025 as an intern; Phase 2 from 7 Dec 2026, leading; CI, SonarQube; Laravel 12 + Next.js; ~75 API routes, 16 models |
| 2 | IT asset management SaaS | Production | ISO/IEC 19770-1; 4 months to production; 31 modules; 9 roles; 86%/84% coverage; Playwright E2E |
| 3 | Company profile websites | Live (no link) | Scroll-driven WebGL redesign, GSAP/Lenis, SEO audit, security headers + CSP, headless CMS pages |
| 4 | Creator-affiliate platform | Live | TikTok & Instagram APIs; pay-per-view commissions; 39 pages; 32 models; 25 modules; ~130 endpoints; 102 test files |
| 5 | Ministry public-service platform | Delivered | Features in 8 of 10 apps; event-driven microservices; second-largest contributor. (No audit-trail / PDP / encryption wording anywhere — owner's call.) |
| 6 | Certification & license portals | Live | 222 automated tests; CI + Docker; patched critical framework advisories |
| 7 | Bank payment middleware (ops) | Production | Upgrade + migration up to production on air-gapped servers; nightly outage root-caused; probe → Loki → Grafana alerting |
| 8 | Coffee roaster store (own project) | Own brand | 47 tests (unit to E2E); server-side data masking; GSAP; **the only project with real screenshots and a live link** once deployed |

Detail page template: Context (one paragraph, anonymised) → What I did (3–5 bullets) → Result / numbers → Stack → What I'd do next. No screenshots, except for #8.

### 4.5 Tech stack (locked)
- **Frontend:** Next.js, React, TypeScript, Tailwind CSS, GSAP, Three.js
- **Backend:** Node.js (Fastify), Laravel, Prisma, REST, OAuth (TikTok & Instagram APIs)
- **Data:** PostgreSQL, MySQL, Redis, RabbitMQ, MinIO/S3
- **DevOps:** Docker, GitHub Actions, Linux (Ubuntu), Nginx, Grafana, Loki
- **Testing:** Vitest, Playwright, SonarQube
- **AI:** Claude Code, LLM integration
- Excluded: Rocky, Kubernetes/Helm/ArgoCD, Keycloak, Postman, VS Code, Java ("learning").

## 5. Portfolio design: "Git Line" (approved concept)

Reference mockup: https://claude.ai/artifact/PYj4BV8zgFpfN2nqngTHGG. The production site keeps its look, structure and motion.

### 5.1 Concept
The page *is* the owner's git history. The visuals are built from real dates and commit counts, so no one else's page could look the same.

### 5.2 Page structure (single page + detail routes)
1. **Top bar:** `~/ramdhani $ git log --graph --all` · EN/ID toggle · CV button.
2. **Hero:** headline, one-line intro, counters (1,900+ commits · 8 branches · 12 months), and the **3D year**. The 3D year is a Three.js scene: a white career spine, one ribbon per project branching off and merging back on real dates, and commit dots. It grows Dec 2025 → now on load, sways with the pointer, and a legend hover isolates one lane. A month axis sits under the scene.
3. **About** (new, short).
4. **Story:** a vertical SVG commit graph in the left column that **grows with scroll**. Each project and milestone section sits at its branch-open point. Milestones: Diskominfo internship (new, before Dec 2025, so the time axis must start at **Sep 2024**, with a visually compressed gap), Joined as intern, Intern → Full-stack developer, HackerRank SE. The bank lane is **dashed** ("work lived on servers, not in a repo").
5. **Toolbox:** tech stack (4.5) grouped by layer, colour-keyed to the lanes where each tool was used.
6. **Credentials:** certifications (HackerRank first, with credential ID), education.
7. **HEAD → now:** contact. Email shown as copyable text, plus CV (EN/ID), LinkedIn, GitHub and Upwork buttons (Upwork hidden until its URL exists). No phone number on the site.
8. **`/work/[slug]`** detail pages (section 4.4 template), sharing the lane colour and a mini graph of that lane.

### 5.3 Data model (single source of truth)
`lib/history.ts`, typed:
- `lanes[]`: slug, title EN/ID, colour token, commit count, segments `[start, end]` as ISO dates, `open` (still active), `ops` (dashed, no repo), status, facts, stack, and detail-page copy.
- `milestones[]`: date and label EN/ID.

Real values (from git, 2026-12-09):

| Lane | Commits | Segments |
|---|---|---|
| ticketing | 281 | 2025-12-18→2026-01-07, 2026-06-10→2026-08-18, 2026-12-07→open |
| asset-saas | 206 | 2026-03-10→2026-08-04 |
| company-sites | 200 | 2026-05-26→2026-11-26 |
| creator-affiliate | 493 | 2026-08-11→open |
| public-service | 566 | 2026-09-15→open |
| certification | 134 | 2026-10-07→2026-10-23 |
| payment-middleware (ops) | 0 | 2026-10-28→open |
| coffee-store | 48 | 2026-11-26→2026-11-29 |

The total shown is "1,900+", derived from the data rounded down to the nearest 100 (currently 1,942 including guide-asisten's 14). Updating every 6 months means editing this file only.

### 5.4 Visual tokens (from the mockup)
- **Colours:** dark graphite `#0f1114` background; ink `#e9ebee` / `#a6adb7` / `#6c7480`; hairline rules at 10% ink; 8 lane colours (`#6ea8ff #ff7a59 #3fc1b0 #58d68d #b48cff #f5c451 #9aa5b1 #ff9ec4`).
- **Fonts:** Schibsted Grotesk (display/body) and Martian Mono (data, labels, branch names).
- **Theme:** dark only, by design. Remove the theme toggle. This is my call: the concept is a terminal/graph world.

### 5.5 Motion
- **Libraries:** GSAP + ScrollTrigger for reveals and counters; Three.js for the hero; the scroll-linked SVG reveal uses a clip that follows the reading line at about 72% of the viewport. Remove framer-motion, so there is one animation library.
- **Easing:** expo.out for headline line reveals, power3.out for content, power2.inOut for the 3D growth. Content reveals move from y 22 and opacity .2. Nothing ever rests at opacity 0.
- **Visibility:** Three.js renders only while visible (IntersectionObserver) and pauses in background tabs.
- **`prefers-reduced-motion`:** a static, fully drawn 3D frame and SVG graph; no counters running; content visible.

### 5.6 Quality bars
- **Performance:** LCP < 2.5 s and CLS < 0.05 on mobile (Lighthouse, Moto G-class). Three.js loads dynamically after first paint, with a static SVG/poster fallback for the 3D year.
- **No horizontal page scroll** at 360 px. At ≤600 px the graph column narrows (lane gap 9 px). Long lane labels never clip with "…": use short slugs.
- **Accessibility:** WCAG AA contrast; keyboard-reachable legend and toggles; canvases have text alternatives; the story content is fully readable without JS.
- **SEO:** per-language metadata, an OG image generated in the Git Line style, sitemap/robots (already present, to be updated), and JSON-LD Person.

## 6. Technology (existing repo)
- **Repo:** `C:/dev/Vercel` (GitHub `MuhamadRamdhani/Portofolio-`), Next.js 14 App Router, Tailwind 3, TypeScript, deployed on Vercel. Keep Next 14. Upgrading is out of scope.
- **Add:** `three` and `gsap` (npm). Remove `framer-motion` and `next-themes`.
- **i18n:** keep the existing `LanguageProvider` + `lib/content.ts` pattern, extended for the new sections, with default `en`.
- **Tests:** add Vitest for pure logic: the date→y mapping, lane segment geometry, the commit-total derivation, EN/ID dictionary parity (same keys), and an honesty lint (a test that fails if banned words appear in any copy: product names, client names, "disaster recovery"). Playwright smoke: the page renders, the toggle switches language, and there is no horizontal overflow at 360 px.
- **Workflow:** feature branch `feat/git-line`; commits per task. The owner reviews before anything reaches `main`, because `main` auto-deploys on Vercel.

## 7. CV deliverable
- **Source:** the same `lib/history.ts` + `lib/content.ts`, rendered by print-styled routes `/cv/en` and `/cv/id`. These are one column, ATS-friendly, system fonts, and fit 1–2 A4 pages.
- **Export:** a script (`npm run cv`) uses Playwright to print both routes to `public/cv-muhamad-ramdhani-en.pdf` and `-id.pdf`. It replaces the placeholder. This is my call: one source of truth, so the 6-month refresh is a data edit plus one command.
- **Content order:** header · Summary (3 lines) · Experience (section 4.3) · Selected projects (4 lines max) · Skills (section 4.5) · Certifications · Education · Organisation/Other (2 lines).

## 8. LinkedIn deliverable
`docs/linkedin.md` holds paste-ready text: headline, About, both Viriya roles (split into intern → contract under one company, so the promotion is visible), the Diskominfo internship with corrected title, location and dates, the certifications with credential ID, the Skills list, and a Featured suggestion (portfolio + HackerRank certificate). The owner pastes it manually; nothing is posted on their behalf.

## 9. Related small tasks (not part of the site build)
- Deploy halimun-coffee to Vercel, then add its screenshot and live link to lane #8.
- `docs/brag.md`: a monthly 5-minute achievement log template that feeds the 6-month refresh. An optional reminder is offered later.
- Move the `deploy_key` private key out of the viriyadb landing working folder. This is a security hygiene note for the owner.

## 10. Owner decisions (answered 2026-12-09)
1. **Domain:** keep `muhamadramdhani.vercel.app`. Don't show the "ramdhani.dev" text anywhere, because it implies a domain we don't own. The logo text becomes `~/ramdhani`.
2. **GitHub and Upwork:** show both. GitHub is `github.com/MuhamadRamdhani`. The Upwork profile URL is to be supplied by the owner during implementation; until then the button is hidden, never shown as a dead link.
3. **Phone number:** remove it from the public site. It stays on the CV PDFs only.
4. **Certification & license portals:** live. Card #6 status becomes "Live", and the production count becomes **5**: ticketing, IT asset SaaS, creator-affiliate, certification & license, and bank middleware (ops). Wording: "5 systems I build or run in production".
5. **Availability:** do **not** show "open to freelance" or "available for work" anywhere: not on the site, the About text, or LinkedIn. The CTA is a neutral "Get in touch".

## 11. Builder's calls (made by me; owner may override)
- Small profile photo in About. Indonesian recruiters expect one; the hero stays photo-free.
- CV maximum 2 A4 pages.
- The Diskominfo period (2024–25) is drawn as a compressed segment above Dec 2025 with a "gap" marker, not to scale.
- The Indonesian copy is a faithful translation; the owner proofreads it in the review.

## 12. Left to the builder
Component breakdown, exact breakpoints, the 3D camera framing, the dot spacing, and the copy wording inside the rules of section 3.
