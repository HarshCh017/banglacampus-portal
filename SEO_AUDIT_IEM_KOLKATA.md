# Phase 1 — Complete SEO Audit & Implementation Plan for IEM Kolkata

**Target URL:** `https://bengalcampus.in/colleges/iem-kolkata`  
**Audit Date:** December 5, 2026  
**Scope:** Audit & Implementation Blueprint ONLY (No source files modified in Phase 1)  
**Primary Objective:** Increase qualified organic traffic, search visibility, CTR, and verified student counselling enquiries for Institute of Engineering & Management (IEM), Kolkata without sacrificing factual accuracy or BengalCampus visual identity.

---

## 1. Repository Architecture

| Layer | Observed Implementation | File / Location |
|---|---|---|
| **Framework & Runtime** | Next.js `^15.2.0` (App Router), React `^19.0.0`, TypeScript `^5.7.3` | `package.json` |
| **Routing Mechanism** | Next.js App Router file-system routing; dynamic college route at `/colleges/[slug]` with `params: Promise<{ slug: string }>` | `src/app/colleges/[slug]/page.tsx` |
| **Rendering Strategy** | **SSG (Static Site Generation)** via `generateStaticParams()` over `VERIFIED_COLLEGES` (29 colleges pre-rendered at build time) + Client Components for interactive forms, comparison toggles, and modals (`'use client'`) | `src/app/colleges/[slug]/page.tsx`, `CollegeDetailClient.tsx`, `CollegeCampusBanner.tsx`, `CollegeHeaderEnquiry.tsx`, `CollegeMobileHeroEnquiry.tsx` |
| **Metadata Generation** | Dynamic `generateMetadata()` in `src/app/colleges/[slug]/page.tsx` with custom overrides for `iem-kolkata`, `haldia-institute-of-technology`, and `asansol-engineering-college`, inheriting `metadataBase` from `src/app/layout.tsx` | `src/app/colleges/[slug]/page.tsx`, `src/app/layout.tsx` |
| **Data Layer** | Static TypeScript modules (`VERIFIED_COLLEGES`, `VERIFIED_CUTOFFS`, `FAQ_DATA`, `RESOURCE_ARTICLES`, `VERIFIED_ARTICLES`, `VERIFIED_BRANCHES`) | `src/data/colleges.ts`, `src/data/cutoffs.ts`, `src/types/college.ts` |
| **Reusable Components** | `CollegeCampusBanner`, `CollegeHeaderEnquiry`, `CollegeMobileHeroEnquiry`, `CollegeCounsellingCard`, `CollegeGallery`, `CollegeCard`, `CollegeDetailClient`, `JsonLd` | `src/components/`, `src/components/college/`, `src/components/seo/JsonLd.tsx` |
| **SEO Utilities & Schema** | `<JsonLd />` helper (`src/components/seo/JsonLd.tsx`); inline JSON-LD `<script type="application/ld+json">` inside `src/app/colleges/[slug]/page.tsx` (`CollegeOrUniversity`, `BreadcrumbList`, `FAQPage`) and `src/app/layout.tsx` (`WebSite`, `Organization`) | `src/app/colleges/[slug]/page.tsx`, `src/components/seo/JsonLd.tsx` |
| **Image Storage & Optimization** | Local JPEGs in `public/images/colleges/` (`iem-kolkata.jpg`, `iem-kolkata-2.jpg`, `iem-kolkata-3.jpg`, `iem-kolkata-4.jpg`). **`images: { unoptimized: true }` is enabled globally**, disabling Next.js automatic WebP/AVIF conversion and responsive `srcset` resizing. | `next.config.mjs`, `public/images/colleges/` |
| **Design System & Breakpoints** | Tailwind CSS `^3.4.17` with custom breakpoints (`xs: 360px`, `sm: 640px`, `md: 768px`, `lg: 1024px`, `xl: 1200px`, `2xl: 1440px`), Navy `#102A56`, Sapphire `#1455B8`, Verified Green `#0B7A62` / `#0F8B70`, `Plus Jakarta Sans` + `Inter` via `next/font/google`. Note: `lenis` (`^1.3.27`) is listed in `package.json` dependencies. | `tailwind.config.ts`, `src/app/globals.css`, `package.json` |
| **Internal Linking** | Sticky anchor nav (`#overview`, `#programs`, `#cutoffs`, `#fees`, `#placements`, `#gallery`, `#facilities`, `#roadmap`, `#related`), `/iemjee`, `/cutoffs`, `/compare/iem-kolkata-vs-heritage`, `/compare?colleges=...` (`rel="nofollow"`), `/counselling-simulator?...` (`rel="nofollow"`), 3 related `CollegeCard` links | `src/app/colleges/[slug]/page.tsx`, `src/components/Footer.tsx` |
| **Sitemap & Robots** | Dynamic `src/app/sitemap.ts` (emits `/colleges/iem-kolkata` at priority `0.95`, `lastModified` from `provenance.fees.retrievedAt` = `2026-09-18`); `src/app/robots.ts` allows `/colleges/*`, disallows `/api/`, `/admin`, `/dashboard`, `/*?*`, declares `Sitemap: https://bengalcampus.in/sitemap.xml`. | `src/app/sitemap.ts`, `src/app/robots.ts` |

---

## 2. Current Page SEO Audit (`/colleges/iem-kolkata`)

### 2.1 On-Page & Technical Findings

| Element | Current State (Observed) | Severity | Diagnosis & Impact |
|---|---|---|---|
| **Title Tag** | `IEM Kolkata (Salt Lake): B.Tech Admission 2027, Fees, Cutoff & Placements [Audited] \| BengalCampus` (94 chars) | **High** | Exceeds the ~55–60 character SERP display limit. Google truncates `"Fees, Cutoff & Placements [Audited] \| BengalCampus"`, hiding the high-intent fee/cutoff keywords that drive clicks. Note also `layout.tsx` defines `template: '%s \| BengalCampus'`, and `metaTitle` manually appends `\| BengalCampus`. |
| **Meta Description** | `Comprehensive 2026–27 guide to IEM Kolkata (Salt Lake Sector V): B.Tech fees structure (₹9.45L total), WBJEE & JEE Main cutoffs, IEMJEE exam, NIRF placement report (₹6 LPA median), direct admission & hostel PG info.` (216 chars) | **High** | Exceeds ~155–160 chars and gets truncated before `"direct admission & hostel PG info"`. Still references `"2026–27"` instead of `"2027"` and leads with generic `"Comprehensive 2026–27 guide"` filler. |
| **H1 & Heading Hierarchy** | **TWO `<h1>` tags in the HTML DOM:**<br>1. `CollegeCampusBanner.tsx` (line 79, `hidden lg:block`): `Institute of Engineering & Management (IEM Kolkata) — Salt Lake Sector V`<br>2. `CollegeMobileHeroEnquiry.tsx` (line 161, `lg:hidden`): `Institute of Engineering & Management (IEM), Kolkata Review: Fees, Placements & Admission Guidance` | **Critical** | Googlebot sees two conflicting `<h1>` elements in SSR HTML. Neither `<h1>` includes `"2027"` or `"Fees"` cleanly in the desktop version, and the mobile `<h1>` has `"Review"` framing rather than core informational intent. |
| **Duplicate Overview Copy** | `src/app/colleges/[slug]/page.tsx` lines 530–541 render `{college.overview}` twice back-to-back: once as `<p>` and immediately again inside the blue-bordered "Answer-First" box. | **High** | Looks repetitive to users and dilutes the Answer-First snippet box, which should be a concise 45–60 word direct summary rather than a copy-paste of the full paragraph. |
| **Missing / Thin Intent Coverage** | Missing explicit **Campus Area in Acres** section, **IEM Salt Lake vs New Town** campus clarity, **Direct Admission / Zero-Donation** clarity in `#roadmap`, and **Hostel vs PG** consistency. | **High** | Directly explains 0% CTR on ranking queries like `iem kolkata campus area in acres` (pos 4.71), `iem salt lake sector 5` (pos 3.86), `iem kolkata admission process` (pos 2.34). |
| **Internal Contradictions** | 1. **IEMJEE pattern:** Page FAQ #7 (line 282) says **120 MCQs (30P/30C/60M)**, contradicting `/iemjee` (**90 MCQs: 30P/30C/30M, +4/−1, 360 marks**).<br>2. **Hostel:** `#facilities` (line 1846) and Sidebar (line 2179) say **"Separate residential hostels for men and women with dining mess"** (`hostelAvailable: true`), contradicting FAQ #10 (line 297) and `#fees` (line 1156) which state **IEM Kolkata does not maintain internal residential hostels**.<br>3. **Fees:** Top cards show `₹2,30,000 – ₹2,55,000` / yr and `₹9,20,000 – ₹10,20,000` (4-yr), contradicting the `₹9,45,000` table directly below.<br>4. **Admission without Exam:** `branchFees` marks `admissionWithoutExam: true` ("YES" / "Direct: YES"), contradicting FAQ #5/#8 ("must clear IEMJEE").<br>5. **85% vs 80% CSE PCM:** `colleges.ts` / FAQ #5 say `85%`, while `/iemjee` says `80%+`. | **Critical** | Contradictory numbers on the same URL hurt user trust, reduce dwell time, and confuse Google's entity/AI Overview extraction. |
| **Images & Alt Text** | `CollegeCampusBanner` renders `iem-kolkata.jpg` (`priority`). Wait: `colleges.ts` only sets `campusImageUrl: '/images/colleges/iem-kolkata.jpg'` and does NOT populate `campusImagesGallery` even though `iem-kolkata-2.jpg`, `-3.jpg`, `-4.jpg` exist in `public/images/colleges/`. | **Medium** | Missing multi-photo gallery on IEM Kolkata (users searching `show me the campus` / `photo bhejna` see only 1 image), and `images: { unoptimized: true }` serves uncompressed ~176 KB JPEGs instead of WebP/AVIF. |
| **Canonical, OG, Twitter** | Canonical `https://bengalcampus.in/colleges/iem-kolkata` is valid. OG `type: 'website'`, `width: 1200, height: 675`, Twitter `summary_large_image`. | **Low** | OG/Twitter inherit the truncated 94-char `metaTitle` and outdated `2026–27` description. |
| **Structured Data** | `CollegeOrUniversity` + `EducationalOrganization`, `BreadcrumbList`, `FAQPage` (12 FAQs). | **Medium** | `FAQPage` Question #7 embeds the wrong 120-MCQ claim; `CollegeOrUniversity` lacks `telephone`, `email`, and `foundingDate`, and `BreadcrumbList` item 3 uses `college.shortName` (`IEM Kolkata`) which is fine. |
| **Client-Rendered Hero** | `CollegeCampusBanner` and `CollegeMobileHeroEnquiry` are `'use client'` components. | **Medium** | While Next.js SSRs their initial HTML, moving static hero/H1/overview markup to Server Components reduces client JS hydration payload and improves Mobile INP/LCP. |
| **CTA & Conversion UX** | Desktop has `CollegeHeaderEnquiry` right below banner + sidebar `CollegeCounsellingCard` + bottom banner. Mobile puts the full 6-field lead form *above* the fold inside `CollegeMobileHeroEnquiry`. | **Medium** | On mobile, the 6-field dark form pushes all informational answers (Fees, Admission Process, Cutoffs) below the fold—high bounce risk for informational searchers (`iem kolkata fees`, `iem kolkata admission process`) who haven't decided to enquire yet. |

---

## 3. Google Search Console (GSC) Analysis

**Export Period:** November 26, 2026 – December 4, 2026 (9 days)  
**Target Page (`Pages.csv`):** `https://bengalcampus.in/colleges/iem-kolkata`

### 3.1 Dimension-Level Totals & Reconciliation Note
GSC exports differ across report dimensions due to Google's privacy/anonymized query filtering:
- **Page-level (`Pages.csv` & `Chart.csv`):** **1,237 Impressions | 8 Clicks | 0.65% CTR | Avg Position 9.19**
- **Device-level (`Devices.csv`):** **378 Impressions | 8 Clicks** — Mobile: `292 imp, 4 clicks, 1.37% CTR, pos 4.92`; Desktop: `83 imp, 4 clicks, 4.82% CTR, pos 30.76`; Tablet: `3 imp, 0 clicks, pos 3.33`
- **Country-level (`Countries.csv`):** **378 Impressions | 8 Clicks** — India: `367 imp (97.1%), 8 clicks, 2.18% CTR, pos 10.2`; International (`Brazil`, `Bangladesh`, `Vietnam`, `UK`, `Nepal`, `Germany`, `South Africa`): `11 imp, 0 clicks`
- **Search Appearance (`Search appearance.csv`):** `Translated results` accounted for `147 imp, 1 click, 0.68% CTR, pos 5.78` (matching Bengali query `আইইএম কলকাতা`: 2 imp, 1 click).
- **Query-level (`Queries.csv`):** 57 visible queries totaling **306 impressions, 8 clicks** (remaining ~931 impressions are anonymized long-tail queries).

### 3.2 Key Diagnostic Findings
1. **Severe CTR Crisis on Top-4 Positions:** Queries ranking at **positions 1.0 to 3.86** (`iem kolkata admission process`, `iem kolkata fees`, `iem kolkata fees for 4 years btech`, `iem salt lake sector 5`, `how to get admission in iem kolkata`, `iem kolkata cse fees`, `iem wbjee cut off`) generated **155+ impressions and 0 clicks**.
   - **Cause:** Overlong title tag (truncated before `Fees, Cutoff`), unappealing `"Comprehensive 2026–27 guide..."` meta description, and Google rewriting/truncating snippets instead of showing crisp fee/admission numbers (`₹9.45L`, `IEMJEE 2027`, `WBJEE Code 104`).
2. **Mobile-First Opportunity:** Mobile drives **77.2% of device impressions (292 vs 83)** at a strong **average position of 4.92**, yet converts at only **1.37% CTR** (vs **4.82%** on Desktop). Winning mobile SERP CTR + keeping mobile visitors engaged is the #1 traffic lever.
3. **Zero-Click Informational Queries:** `iem kolkata campus area in acres` (7 imp, pos 4.71, 0 clicks) and `iem kolkata tier 2 or 3` / `iem kolkata tier` (12 combined imp, pos 3–9.6, 0 clicks) represent unmet informational micro-intents.

---

## 4. Keyword Opportunity Table & Section Mapping

| Query (GSC Exact) | Imp | Clicks | CTR | Avg Pos | Intent | Priority | Target Page Section (Anchor) |
|---|---|---|---|---|---|---|---|
| `iem kolkata` | 84 | 6 | 7.14% | 10.68 | Brand / Hub | **P0** | Title, H1, `#overview` |
| `iem kolkata admission process` | 41 | 0 | 0% | 2.34 | Admission Steps | **P0** | Meta Desc, `#admission-process` (`#roadmap`) |
| `iem kolkata fees` | 40 | 0 | 0% | 2.83 | Fees | **P0** | Title, Meta Desc, `#fees` |
| `iem kolkata fees for 4 years btech` | 23 | 0 | 0% | 3.26 | 4-Year Total Fee | **P0** | Answer-First Box, `#fees` 8-Sem Table |
| `iem salt lake sector 5` | 14 | 0 | 0% | 3.86 | Location / Campus | **P1** | H1 / `#overview`, `#campus-facilities` |
| `iem kolkata admission` | 8 | 0 | 0% | 1.00 | Admission Hub | **P0** | `#admission-process` |
| `iem admission process` | 7 | 0 | 0% | 3.71 | Admission Steps | **P1** | `#admission-process` |
| `iem kolkata campus area in acres` | 7 | 0 | 0% | 4.71 | Campus Size | **P1** | `#campus-facilities` (New explicit sub-block) |
| `institute of engineering and management kolkata` | 7 | 0 | 0% | 46.14 | Full Entity | **P2** | H1, `CollegeOrUniversity` Schema |
| `how to get admission in iem kolkata` | 6 | 0 | 0% | 1.00 | Admission Guide | **P0** | `#admission-process` + FAQ |
| `iem kolkata cse fees` | 6 | 0 | 0% | 1.00 | Branch Fee | **P0** | `#fees` Branch-Wise Fee Table |
| `iem wbjee cut off` | 6 | 0 | 0% | 1.00 | Cutoffs | **P0** | `#cutoffs` |
| `iem kolkata tier` / `tier 2 or 3` / `is which tier` | 14 | 0 | 0% | 1–11 | Reputation / Tier | **P2** | `#overview` + `#faq` |
| `iem direct admission fees` / `management quota fees` | 10 | 0 | 0% | 14–21.6 | Direct / Mgmt | **P1** | `#admission-process` + `#fees` + `#faq` |
| `iem kolkata admission 2026` / `iemjee 2027` | 4 | 0 | 0% | 3–14 | Cycle / Exam | **P1** | `#admission-process` (IEMJEE 2027) |
| `iem kolkata under which university` | 2 | 0 | 0% | 10.5 | Affiliation | **P1** | `#overview` + Quick Facts + `#faq` |
| `iem kolkata fees for 4 years btech with hostel` | 1 | 0 | 0% | 1.00 | Fee + Hostel | **P1** | `#fees` + `#hostel` |
| `iem kolkata cse average package` | 1 | 0 | 0% | 1.00 | Placements | **P1** | `#placements` |

---

## 5. Competitor & SERP Research

Live SERP analysis across `IEM Kolkata`, `IEM Kolkata fees`, `IEM Kolkata BTech fees 4 years`, `IEM Kolkata admission process`, `IEM Kolkata WBJEE cutoff`, and `IEM Kolkata placements`:

| Competitor | Ranking Pages & URL Patterns | Title & Snippet Patterns | Content & Table Formats | Gaps BengalCampus Can Win On |
|---|---|---|---|---|
| **Shiksha.com** | Separate intent URLs (`/fees`, `/cutoff`, `/placement`, `/courses`) | `IEM Kolkata: Fees, Courses, Cutoffs, Placements, Eligibility` — packs numbers directly in description (`₹9.45 Lakh`, `NIRF 151-200`) | Large tabular fee & cutoff matrices, student review stars, Q&A community | Bloated ads/popups, cluttered mobile tables, mixes old MAKAUT claims with UEM, mixes Salt Lake & New Town intake inconsistently. |
| **Collegedunia.com** | Multi-tab portal (`/college/...-iem-kolkata/courses-fees`) | `IEM Kolkata: Fees 2026-2027, Admission, Cutoff, Placements` — highlights `₹9.45 Lakhs` total B.Tech fee right in snippet | Clean sticky table of contents, year-wise (`Year 1: ₹2.55L`, `Year 2-4: ₹2.30L`) + semester-wise breakdown, hostel fee (`~₹1.05L/yr`) | Heavy affiliate lead walls, weak explanation of **why** `₹9.45L` differs from `₹2.30L × 4`, unclear on 5-district offline IEMJEE rule. |
| **Careers360.com** | Overview + sub-pages (`/colleges/institute-of-engineering-and-management-kolkata`) | `IEM Kolkata: Admission, Fees, Courses, Placements, Cutoff` | Summary highlight table (`Established 1989`, `NIRF 151-200`, `Private`), downloadable brochure gates | Paywalled cutoff/fee details, slow JS-heavy mobile UX. |
| **Official (`iem.edu.in` / `uem.edu.in`)** | `iem.edu.in`, `iem.edu.in/iemjee-2027/`, `exam.iem.edu.in` | Official institutional pages | Authoritative notices, free IEMJEE registration, April 3, 2027 offline exam schedule | Scattered across multiple subdomains (`iem.edu.in`, `exam.iem.edu.in`, `iemcrp.com`), no unified WBJEE archive comparison or PG living cost context. |

**SERP Features Observed:** Featured Snippets / AI Overviews (triggered by direct 45–60 word answers + HTML `<table>`), People Also Ask (PAA) boxes (`Is IEM Kolkata good for CSE?`, `What is 4 year fee of IEM Kolkata?`, `Does IEM have hostel?`), Sitelinks, and Map Pack (`Ashram Building, Sector V`).

---

## 6. Fact-Verification Table

| Claim | Current Page Statement | Verified Information | Source URL | Confidence | Recommended Action |
|---|---|---|---|---|---|
| **4-Year B.Tech Tuition Total** | Summary cards say `₹9,20,000 – ₹10,20,000`; 8-sem table & disclaimer say `₹9,45,000` | **`₹9,45,000`** total 4-year B.Tech tuition (`Sem 1: ₹1,40,000` + `Sems 2–8: ₹1,15,000 × 7`). Year 1 = `₹2,55,000`; Years 2–4 = `₹2,30,000/yr`. | `https://iem.edu.in/admission/fees-structure/` | **High** | Remove `annualTuitionMin * 4` (`9.20L–10.20L`) range on IEM cards; display **`₹9,45,000` (4-Year Total)** and explain Year 1 (`₹2.55L`) vs Years 2–4 (`₹2.30L/yr`). |
| **Annual Fee Range (`₹2.30L–₹2.55L`)** | Displayed as an ambiguous range (`₹2,30,000 – ₹2,55,000 / year`) | Not a branch range: **Year 1 is `₹2,55,000`** (`₹1.40L + ₹1.15L`) and **Years 2–4 are `₹2,30,000/yr`** (`₹1.15L × 2`). | `https://iem.edu.in/admission/fees-structure/` | **High** | Label explicitly as `₹2,55,000 (Yr 1) · ₹2,30,000/yr (Yrs 2–4)` so users aren't confused. |
| **Degree Conferral / Affiliation** | `colleges.ts`: `University of Engineering & Management (UEM), Kolkata (Historically MAKAUT Affiliated)` | Autonomous; degrees conferred via **UEM Kolkata** (transitioned from MAKAUT). | `https://iem.edu.in/` | **High** | Keep UEM Kolkata clear in Quick Facts & FAQ; remove any residual MAKAUT confusion on IEM. |
| **IEMJEE 2027 Pattern & Dates** | Page FAQ #7 says **120 MCQs (30P/30C/60M)**; `/iemjee` says **90 MCQs (30P/30C/30M), +4/−1, 360 marks** | **90 MCQs** (30 Physics, 30 Chemistry, 30 Maths), 360 marks, ₹0 fee. Online CBT rolling slots; Offline exam scheduled **April 3, 2027 (11 AM–2 PM)** in Kolkata. | `https://iem.edu.in/iemjee-2027/` | **High** | Fix FAQ #7 in `src/app/colleges/[slug]/page.tsx` from 120 MCQs to **90 MCQs (30P/30C/30M), 360 marks, ₹0 fee**. |
| **WBJEE / JEE Main Role (2027)** | Page shows WBJEE Code `#104` cutoffs + "Admission without JEE: YES" (`branchFees`) | WBJEE Code `#104` historical cutoffs exist as benchmarks; for 2027 B.Tech seats, **IEMJEE** (`exam.iem.edu.in`) is the primary route alongside merit criteria (WBJEE/JEE Main ranks also support merit fee waivers / quotas). | `https://iem.edu.in/iemjee-2027/` | **High** | Clarify `IEMJEE 2027` as primary route, label WBJEE `#104` clearly as historical/waiver benchmark, and remove misleading `"Admission without JEE: YES"` green badge in favor of `"IEMJEE Required"`. |
| **CSE Class 12 Eligibility** | `colleges.ts` / FAQ #5 say **85%** for CSE Salt Lake; `/iemjee` says **80%+** | Official sources cite **60%–80%** (up to 80–85% for CSE Core depending on cycle circular) in Class 10 & 12 PCM. | `https://iem.edu.in/` | **Medium** | Standardize to **`80%+` (check official demand circular for cycle-specific cutoff)** across `colleges.ts`, `page.tsx`, and `/iemjee` so the site never contradicts itself. |
| **Hostel Availability** | `#facilities` & Sidebar say **"Separate residential hostels... on-campus"** (`hostelAvailable: true`), while FAQ #10 & `#fees` say **"no internal hostel in Sector V"** | **Salt Lake Sector V** academic buildings (Ashram/Gurukul/Mgmt House) are urban non-residential blocks; IEM provides/coordinates **separate off-campus boys/girls residential hostels** (`~₹1,05,000–₹1,10,000/yr`) plus nearby private PGs (`₹8,000–₹12,000/mo`) in Salt Lake/New Town. | `https://iem.edu.in/` | **Medium** | Fix the internal contradiction: clearly distinguish **institution-managed/affiliated off-campus hostels (`~₹1.05L–₹1.10L/yr`)** from **private Salt Lake/New Town PGs (`₹8,000–₹12,000/mo`)**. |
| **Management Quota / Direct Admission** | FAQ #8 & `#cutoffs` state strict merit admission with **zero donation / capitation fee** | Strictly merit-based through IEMJEE + Class 10/12 PCM thresholds; zero capitation/donation authorized. | `https://iem.edu.in/` | **High** | Keep explicit **Zero-Donation Policy** warning against unauthorized brokers. |
| **Placements (NIRF)** | NIRF 2026 filing (2024–25 cohort): `787/907` placed (`86.8%`), **`₹6.00 LPA` median**, `₹72 LPA` highest (`₹32L` domestic peak) | Confirmed: NIRF UG 4-year median salary is **`~₹6.00 LPA`**. | `https://iem.edu.in/placements/` | **High** | Keep **NIRF Median (`₹6.00 LPA`)** prominent and contextualize `₹72 LPA` as an isolated peak outlier. |
| **Campus Area in Acres** | **Not mentioned anywhere on the page** | Compact urban vertical campus across Ashram, Gurukul & Management House in Salt Lake Sector V (~3–4 acres per aggregator estimates; **exact official acreage is UNVERIFIED on `iem.edu.in`**). | `UNVERIFIED on iem.edu.in` | **Low (Unverified)** | Explicitly explain that IEM Sector V is a **compact, multi-building urban vertical campus** (Ashram, Gurukul, Management House) without a sprawling suburban acreage; mark exact acreage **not officially published** rather than guessing. |

---

## 7. Content Gaps

1. **No clear "Campus Area & Layout" answer:** Directly misses `iem kolkata campus area in acres` (pos 4.71) and `iem salt lake sector 5` (pos 3.86).
2. **No unified "Year 1 vs Years 2–4 vs Total ₹9,45,000" reconciliation:** Users searching `iem kolkata fees for 4 years btech` see conflicting `₹9.20L–10.20L` vs `₹9.45L` figures.
3. **No "IEM Kolkata Tier & Value" explainer:** Queries `iem kolkata tier` / `tier 2 or 3` (14 combined impressions) are unanswered on the page.
4. **No explicit "Fees with Hostel (4 Years)" total estimate:** `iem kolkata fees for 4 years btech with hostel` (pos 1, 0 clicks) needs a clean table row showing `₹9,45,000 tuition + ~₹4.20L–₹4.80L living/PG estimate`.
5. **Single image only (`iem-kolkata.jpg`):** `iem-kolkata-2.jpg`, `-3.jpg`, `-4.jpg` exist in `public/images/colleges/` but aren't wired into `campusImagesGallery` in `colleges.ts`.

---

## 8. Recommended Page Structure & Heading Hierarchy

### 8.1 Recommended H1 / H2 / H3 Hierarchy & TOC Anchor Map

* **`<h1>` (Single unified H1 rendered once for all viewports):**  
  `IEM Kolkata: B.Tech Fees 2027, Admission, Cutoff & Placements`

| TOC # | Anchor ID | Heading (`<h2>`) | Format |
|---|---|---|---|
| 1 | `#overview` | `IEM Kolkata Overview & Quick Facts` | 45–60 word **Answer-First Box** + 6-row Snapshot `<table>` |
| 2 | `#courses` | `Courses & B.Tech Branches (Seat Matrix)` | Card grid / Semantic `<table>` (Salt Lake vs New Town intake, NBA status) |
| 3 | `#admission-process` | `IEM Kolkata Admission Process 2027 (IEMJEE & Direct Merit)` | 5-Step roadmap + IEMJEE 2027 Schedule `<table>` (90 MCQs, ₹0 fee, Apr 3 offline) + Zero-donation notice |
| 4 | `#fees` | `IEM Kolkata Fees Structure 2027 (4-Year & Semester-Wise)` | Summary cards (`₹9,45,000` exact) + 8-Semester `<table>` + Branch fee `<table>` |
| 5 | `#cutoffs` | `WBJEE Cutoff Ranks (Code #104 Archive)` | Responsive cards (mobile) / `<table>` (desktop) for Round 1 & Final GMR/TFW |
| 6 | `#placements` | `IEM Kolkata Placements & ROI Analysis` | 4 KPI cards (`₹6.00 LPA` NIRF Median) + 3-Year NIRF trend cards + Recruiter pills |
| 7 | `#campus-facilities` | `Salt Lake Sector V Campus, Area & Facilities` | Explanatory text (urban multi-building layout, exact acreage disclosure) + Facility cards + `CollegeGallery` |
| 8 | `#hostel` | `Hostel & PG Accommodation (Salt Lake & New Town)` | Clear split: Institutional/affiliated hostel vs Private PGs (`₹8k–₹12k/mo`) |
| 9 | `#eligibility` | `Branch-Wise Eligibility Criteria (Class 10 & 12 PCM)` | Clean `<table>` (`80%+` CSE Core, `75%+` AI&ML, `70%+` IT/AI, `60%+` others) |
| 10 | `#scholarships` | `Scholarships & Education Loans (SVMCM, WBSCC, TFW)` | 4 Scheme cards with official links |
| 11 | `#faq` | `Frequently Asked Questions about IEM Kolkata` | `<details>` Accordion (12 verified FAQs, matching `FAQPage` JSON-LD) |

---

## 9. Metadata Recommendations

### 9.1 Evaluation of Proposed Title & Description
* **Proposed Title:** `IEM Kolkata Fees 2027, Admission, Cutoff & Placements | BengalCampus` (67 chars — or `IEM Kolkata Fees 2027, Admission, Cutoff & Placements` = **53 chars**, allowing `layout.tsx` template `'%s | BengalCampus'` or keeping total under 67 chars).
  * **Verdict:** **Strong improvement** over the current 94-char title. Places the exact top GSC keywords (`IEM Kolkata`, `Fees`, `2027`, `Admission`, `Cutoff`, `Placements`) in the first 53 characters so **zero key words are truncated on mobile SERPs**.
  * *Recommendation:* If `layout.tsx` uses `template: '%s | BengalCampus'`, return `'IEM Kolkata Fees 2027, Admission, Cutoff & Placements'` from `generateMetadata` (or include `| BengalCampus` only if bypassing template—note Next.js App Router applies `template` whenever `title` is a plain string!). Actually in `page.tsx` line 81, passing `'IEM Kolkata ... | BengalCampus'` as a string causes Next.js to render `... | BengalCampus | BengalCampus` unless `title: { absolute: '...' }` is used! Use **`title: { absolute: 'IEM Kolkata Fees 2027, Admission, Cutoff & Placements | BengalCampus' }`** (or shorten to `53` chars without the suffix so `layout.tsx` appends `| BengalCampus` once).
* **Proposed Description:** `Explore IEM Kolkata B.Tech fees for 4 years, 2027 admission process, eligibility, IEMJEE, WBJEE cutoff, placements, courses and campus details.` (**144 chars**)
  * **Verdict:** **Ideal length (144 chars, fits without truncation)** and directly mirrors the top GSC zero-click queries (`fees for 4 years`, `2027 admission process`, `WBJEE cutoff`, `placements`, `campus details`).
  * *Optional CTR boost:* Adding `₹9.45L` keeps it under 155 chars:  
    `Explore IEM Kolkata 4-year B.Tech fees (₹9.45L), 2027 IEMJEE admission process, eligibility, WBJEE cutoff, ₹6 LPA median placements & campus details.` (**152 chars**)

### 9.2 Canonical, Open Graph, Twitter & Image Metadata
* **Canonical:** Keep `https://bengalcampus.in/colleges/iem-kolkata`.
* **OG & Twitter:** Match the concise 2027 title & 152-char description; use `https://bengalcampus.in/images/colleges/iem-kolkata.jpg` (`1200×675`, `alt: "Institute of Engineering & Management (IEM) Kolkata Salt Lake Sector V Campus"`).

---

## 10. Schema Recommendations

1. **`CollegeOrUniversity` + `EducationalOrganization` (Keep & Enrich):**
   - Add `foundingDate: "1989"`, `email: "admissions@iem.edu.in"`, `telephone: "+91-33-2357-2059"`, and `department` / `address` for Salt Lake Sector V.
2. **`BreadcrumbList` (Keep):**
   - `Home` (`https://bengalcampus.in`) → `Colleges` (`https://bengalcampus.in/colleges`) → `IEM Kolkata` (`https://bengalcampus.in/colleges/iem-kolkata`).
3. **`FAQPage` (Fix & Sync):**
   - Sync FAQ #7 to **90 MCQs (30P/30C/30M), +4/−1, 360 marks, ₹0 fee**, FAQ #10 to clear off-campus hostel vs PG info, and ensure every question in JSON-LD matches the visible `#faq` accordion 1:1.
4. **`Article` Schema Evaluation:**
   - **Do NOT add `Article` schema** to `/colleges/iem-kolkata`. It is an institutional directory/entity profile (`CollegeOrUniversity`), not a news/editorial article; adding `Article` alongside `CollegeOrUniversity` mixes entity signals unnecessarily.

---

## 11. Mobile UX Recommendations

1. **Deduplicate `<h1>` & Unblock Above-the-Fold Content:**
   - Currently, mobile (`< 1024px`) shows `CollegeMobileHeroEnquiry` (`<h1>` + 6-field dark form) while desktop (`hidden lg:block`) hides a *second* `<h1>`.
   - **Fix:** Render a **single shared `<h1>`** + compact 45-word Answer-First summary + quick jump pills (`Fees`, `Admission`, `Cutoffs`) **above** a collapsed/compact CTA button (`Check Eligibility / Get Free Counselling`) on mobile, instead of forcing a full 6-field form over the first screen.
2. **Sticky TOC Bar (`top-16`):**
   - Header height is `80px` (`top-20`), whereas the sticky TOC bar uses `top-16` (`64px`), causing a **16px overlap under the sticky header** on scroll! Change to `top-20`.
3. **Table & Card Overflow / Typography:**
   - The 8-semester fee table and comparison table use `overflow-x-auto` (good, prevents page-level horizontal scroll). Add subtle `"Scroll →"` hint on mobile or convert key 8-sem summary rows cleanly.
   - Ensure all mobile labels/badges meet `>= 12px` (`text-xs`) instead of `text-[9px]` / `text-[10px]` (`CollegeMobileHeroEnquiry` and `#fees` mobile cards currently use `text-[9px]` and `text-[10px]`).
4. **Image Optimization:**
   - Remove `images: { unoptimized: true }` from `next.config.mjs` (or pre-optimize `.webp` variants) so mobile receives properly sized responsive images, improving LCP.

---

## 12. Technical SEO Issues Summary

| Issue | Location | Impact |
|---|---|---|
| **Duplicate `<h1>` in DOM** | `CollegeCampusBanner.tsx:79` + `CollegeMobileHeroEnquiry.tsx:161` | Split heading relevance signal |
| **Title Double-Suffix Risk** | `src/app/colleges/[slug]/page.tsx:81` + `src/app/layout.tsx:26` | Overlong/truncated title (`| BengalCampus | BengalCampus` risk if template applies) |
| **Duplicate Overview Paragraph** | `src/app/colleges/[slug]/page.tsx:530-541` | Redundant text in `#overview` |
| **`images: { unoptimized: true }`** | `next.config.mjs:23` | Uncompressed JPEGs hurt Mobile LCP |
| **Sticky TOC `top-16` vs 80px Header** | `src/app/colleges/[slug]/page.tsx:437` + `Header.tsx:65` | Sticky TOC partially covered by navbar |
| **Outdated 120-MCQ & Hostel Contradictions** | `src/app/colleges/[slug]/page.tsx:282, 1846, 2179` & `src/data/colleges.ts:126-142` | Self-contradicting entity & schema signals |
| **Unused Gallery Photos** | `public/images/colleges/iem-kolkata-{2,3,4}.jpg` | Missing visual proof for campus searches |

---

## 13. Prioritized Implementation Roadmap & Phase 2 File Checklist

### Roadmap
* **P0 (Immediate CTR & Accuracy Fixes):**
  1. Fix duplicate `<h1>` (single shared `<h1>`), fix `metaTitle` (`absolute` or concise 53-char string) & 152-char `metaDesc` with `₹9.45L` and `2027`.
  2. Resolve all factual contradictions on `/colleges/iem-kolkata` (90-MCQ IEMJEE pattern, `₹9,45,000` exact fee reconciliation, off-campus hostel vs PG distinction, `IEMJEE Required` instead of `Direct: YES`).
  3. Replace duplicate `{college.overview}` box with a distinct 45–60 word Answer-First snippet.
* **P1 (Content Gap & Mobile UX Wins):**
  4. Add explicit **Campus Location, Multi-Building Layout & Acreage Disclosure** section + wire `iem-kolkata-2.jpg`, `-3.jpg`, `-4.jpg` into `campusImagesGallery`.
  5. Add **"IEM Kolkata Fees with Hostel (4 Years)"** & **"Tier & ROI"** clarity in `#fees` / `#faq`.
  6. Refactor mobile hero so Answer-First summary + key metrics sit cleanly above the fold, fix `top-20` sticky TOC offset, and bump `9px/10px` mobile text to `12px`.
* **P2 (Performance & Schema Polish):**
  7. Enable Next.js image optimization (remove `unoptimized: true` or verify remote/local sizing) and enrich `CollegeOrUniversity` JSON-LD (`telephone`, `email`, `foundingDate`).

### Checklist of Files Expected to Change in Phase 2
- [ ] `src/data/colleges.ts` (Update `iem-kolkata` record: fee clarification, `hostelAvailable` / hostel note, eligibility alignment, `campusImagesGallery` with `iem-kolkata-{2,3,4}.jpg`, `quickAnswerSummary`)
- [ ] `src/types/college.ts` (Add optional `quickAnswerSummary?: string` if needed)
- [ ] `src/app/colleges/[slug]/page.tsx` (Fix `generateMetadata` title/desc, deduplicate `<h1>` & overview box, fix FAQ #7 90-MCQ text, fix `₹9.45L` summary cards vs `9.20–10.20L`, fix hostel & pathway contradictions, add campus area/tier clarity, fix sticky TOC `top-20`, enrich `CollegeOrUniversity` JSON-LD)
- [ ] `src/components/CollegeCampusBanner.tsx` (Convert `<h1>` if unified in parent, or keep single `<h1>` architecture cleanly)
- [ ] `src/components/college/CollegeMobileHeroEnquiry.tsx` (Change mobile `<h1>` to `<h2>` or unify single `<h1>`, improve above-the-fold informational access, fix sub-12px font classes)
- [ ] `next.config.mjs` (Evaluate/enable Next.js image optimization for local college JPEGs)
