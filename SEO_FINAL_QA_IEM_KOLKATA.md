# Phase 3 — Final SEO Validation, QA & Google Indexing Readiness Report

**Project:** `https://bengalcampus.in`  
**Target URL:** `https://bengalcampus.in/colleges/iem-kolkata`  
**QA Date:** December 5, 2026  
**Deployment Status:** Verified locally (`next build` + `tsx --test` + `next lint` + built-HTML audit). **Not yet pushed/deployed to Vercel production** (live `https://bengalcampus.in/colleges/iem-kolkata` still serves the pre-Phase-2 build until pushed).

---

## A. Implementation Summary

Phase 2 and post-review refinements updated `/colleges/iem-kolkata` and its supporting guides while keeping all other 28 college pages, the homepage, and global branding untouched:

1. **Dedicated Single-H1 Page View (`src/components/college/IemKolkataPageView.tsx`)**:
   - Replaced the dual-H1 desktop/mobile split with a **single unified `<h1>`** (`IEM Kolkata: Admission 2027, Fees, Cutoff, Courses & Placements`), full-width campus hero, Answer-First summary, and 4 quick-answer snapshot cards.
   - Added a responsive sticky Table of Contents (`top-20` below the `80px` header) linking to all 11 sections (`#overview`, `#courses`, `#admission-process`, `#fees-structure`, `#wbjee-cutoff`, `#placements`, `#campus`, `#hostel`, `#eligibility`, `#scholarships`, `#faqs`).
   - Resolved all Phase 1 factual contradictions: reconciled `₹9,45,000` 4-year tuition (`Year 1: ₹2,55,000`; `Years 2–4: ₹2,30,000/yr`), corrected IEMJEE 2027 to **90 MCQs (+4/−1, 360 marks, ₹0 fee, April 3, 2027 offline date)**, separated institution-facilitated off-campus hostels from private Sector V/New Town PGs (`₹8,000–₹12,000/month`), disclosed unverified campus acreage transparently, and added all **16 GSC-driven FAQs** (`IEM_KOLKATA_FAQS`).
   - Removed the non-functional `Student Toolkit` (`CollegeDetailClient` bookmarking requires staff auth) and matched the 2-column split height (`#overview` left | `IEM Kolkata Counselling` form right, with `order-first` on mobile so the form sits at the top on mobile and zero right-side blank space appears on desktop). Added mid-page and bottom `CollegeCounsellingCard` CTAs.
2. **Scoped Metadata & JSON-LD (`src/app/colleges/[slug]/page.tsx`)**:
   - Set `title: { absolute: 'IEM Kolkata Fees 2027, Admission, Cutoff & Placements | BengalCampus' }` and the 144-char meta description for `iem-kolkata` only.
   - Enriched `CollegeOrUniversity` JSON-LD (`foundingDate`, `email`, `telephone`) and synced `FAQPage` JSON-LD with `IEM_KOLKATA_FAQS`.
3. **Form UI Fixes (`src/components/LeadCaptureForm.tsx`)**:
   - Fixed the invisible submit button caused by undefined `bg-brandBlue-600` classes (replaced with `#1455B8` / `#0E4496`), stacked the `Aggregate` / `PCM` radio group to stop overlap, and wrapped the SLA footer row.
4. **Supporting IEM & WBJEE Resource Guides (`src/data/resources.ts`, `src/app/resources/[slug]/page.tsx`)**:
   - Added `iem-kolkata-placements-reality-check-2027` and `wbjee-tfw-scheme-complete-guide-fee-waiver-colleges` (now 7 static `/resources/[slug]` routes total), with unique `title.absolute`, `canonical`, `openGraph`, `twitter`, `Article` + `BreadcrumbList` JSON-LD, and internal links.

---

## B. SEO Validation (Built HTML & Live Probe)

*Inspected directly against `.next/server/app/colleges/iem-kolkata.html` after `npm run build` (`117/117` static pages):*

| Check | Result | Observed Output |
|---|---|---|
| **Live URL HTTP Status** | **PASS (pre-deploy)** | `curl -sI https://bengalcampus.in/colleges/iem-kolkata` → `HTTP/1.1 200 OK` (`Server: Vercel`) |
| **robots.txt** | **PASS** | `Allow: /colleges/*`, `Disallow: /api/`, `Disallow: /admin`; does not block `/colleges/iem-kolkata` |
| **Robots Meta Tag** | **PASS** | `<meta name="robots" content="index, follow" />` (no accidental `noindex`) |
| **Title Tag** | **PASS (1 tag)** | `IEM Kolkata Fees 2027, Admission, Cutoff & Placements | BengalCampus` |
| **Meta Description** | **PASS (1 tag)** | `Explore IEM Kolkata B.Tech fees for 4 years, 2027 admission process, eligibility, IEMJEE, WBJEE cutoff, placements, courses and campus details.` (144 chars) |
| **Canonical URL** | **PASS** | `https://bengalcampus.in/colleges/iem-kolkata` |
| **Open Graph & Twitter** | **PASS** | `og:title`, `og:description`, `og:image` (`https://bengalcampus.in/images/colleges/iem-kolkata.jpg`), `twitter:card` (`summary_large_image`) |
| **Primary H1** | **PASS (exactly 1)** | `IEM Kolkata: Admission 2027, Fees, Cutoff, Courses & Placements` |
| **H2 Structure** | **PASS (17 H2s)** | Logical hierarchy covering all 11 content sections + Counselling & Related Guides |
| **TOC Anchor IDs & Duplicate IDs** | **PASS** | All 11 anchors (`#overview` … `#faqs`) present; **0 duplicate IDs** |
| **Internal Links** | **PASS** | 48 unique internal paths checked; **0 broken static page links** |
| **Sitemap (`src/app/sitemap.ts`)** | **PASS** | Emits **82 URLs** including `/colleges/iem-kolkata` (`priority: 0.95`) and all 7 `/resources/[slug]` guides |
| **JSON-LD Blocks** | **PASS (5 valid blocks)** | `WebSite`, `EducationalOrganization`, `CollegeOrUniversity,EducationalOrganization`, `BreadcrumbList`, `FAQPage` (16 FAQs); **0 fake ratings/reviews** |

*Note on Google Rich Results & Schema:* JSON-LD syntax is valid across all 5 blocks and consistent with visible page content. Per Google guidelines, valid schema makes the page eligible for rich features where supported, without guaranteeing rich results.

---

## C. Performance & Core Web Vitals Results

* **Test Environment & Date:** Local production build (`next build && node scripts/optimize-html.mjs`), December 5, 2026.
* **Measured Build Metrics:**
  - `/colleges/[slug]` route JS: **`14.3 kB`** (`165 kB` First Load JS; `103 kB` shared).
  - Post-build HTML optimizer: **`0` render-blocking scripts in `<head>`**.
  - Fonts: Self-hosted `Inter` and `Plus Jakarta Sans` via `next/font/google` (`display: 'swap'`), eliminating the prior `fonts.gstatic.com` 404 errors.
  - Hero image (`/images/colleges/iem-kolkata.jpg`): Rendered with `priority`, `loading="eager"`, `fetchpriority="high"`, explicit `width` and `height`.
* **Live PageSpeed Insights (`pagespeed.web.dev`):** **Not run** on the Phase 2 code because Phase 2 changes are not yet deployed to `https://bengalcampus.in`. Run PageSpeed Insights on `https://bengalcampus.in/colleges/iem-kolkata` immediately after Vercel deployment to record production LCP, INP, CLS, FCP, and TBT.
* **Known Optimization Opportunity:** `next.config.mjs` retains `images: { unoptimized: true }` globally (untouched to preserve single-page Phase 2 scope).

---

## D. Responsive & Mobile QA

*Note: Chrome DevTools remote debugging (`DevToolsActivePort`) was unavailable in this environment, so live automated browser screenshots across all 7 widths could not be executed here. Responsive behavior below is verified from Tailwind CSS breakpoints in `IemKolkataPageView.tsx` and `LeadCaptureForm.tsx` plus the user's local browser screenshots:*

| Viewport | Layout Behavior (Code-Verified) | Overflow / Tap / Readability |
|---|---|---|
| **360px / 375px / 390px / 414px** (Mobile) | Full-width hero → Horizontal scrollable sticky TOC (`top-20`) → `IEM Kolkata Counselling` form at top (`order-first`) → Overview → Mobile card layouts (`md:hidden`) for Courses & WBJEE Cutoffs → `overflow-x-auto` on 8-sem fee & eligibility tables → Mid-page & bottom counselling banners. | `overflow-x-auto` contains wide tables; `min-h-[36px]` TOC links & `min-h-[48px]` submit button; radio & SLA rows wrap cleanly (`flex-wrap`). |
| **768px** (Tablet) | Hero 4-card snapshot (`sm:grid-cols-4`); desktop tables (`md:block`) activate for Courses & Cutoffs; single-column Overview + Form stack cleanly. | No horizontal overflow; clean padding (`sm:p-7`). |
| **1024px / 1440px** (Desktop) | Full-width hero → Sticky TOC → `lg:grid-cols-12` split (`#overview` 7 cols left, `IEM Kolkata Counselling` form 5 cols right) → Full-width Courses, Admission Process, Fees, Cutoffs, Mid-banner, Placements, Campus, Hostel, Eligibility, Scholarships, FAQs, Related Guides, Contact row, Bottom banner, Related Colleges. | Eliminates right-hand blank space below the form; tables use full `max-w-7xl` width. |

*Recommended post-deploy check:* Spot-check `https://bengalcampus.in/colleges/iem-kolkata` in Chrome DevTools Device Toolbar at `360px`, `375px`, and `1440px` after Vercel deploys.

---

## E. Functional QA & Regression Testing

* **Unit & Integration Test Suite (`npm test`):** **45/45 tests passing** (API routes, auth guards, catalog integrity, cutoffs catalog, Zod form validation, lead persistence, counselling simulator).
* **TypeScript Type-Check (`npx tsc --noEmit`):** **0 errors**.
* **ESLint (`npm run lint`):** **0 errors** in all modified files (only pre-existing `next/script` note in `src/app/layout.tsx`).
* **Production Build (`npm run build`):** **117/117 static pages compiled and optimized**.
* **Git Diff Scope (`git diff --stat`):** Only 4 existing files modified (`src/app/colleges/[slug]/page.tsx`, `src/components/LeadCaptureForm.tsx`, `src/data/resources.ts`, `src/app/resources/[slug]/page.tsx`) + `src/components/college/IemKolkataPageView.tsx` created.
* **Regression Check (`heritage-institute-of-technology.html`):** Other college pages still render their original layout and canonical URLs unaffected. *(Pre-existing issue observed on non-IEM `else` colleges in `page.tsx:85`: `metaTitle` appends `| BengalCampus` inside `layout.tsx`'s template, producing a double suffix on those pages — left untouched per Phase 3 scope.)*

---

## F. Content Verification — Unverified Claims Requiring Confirmation

1. **2027–28 Final Payable Fee Circular:** Current page displays the verified `₹9,45,000` schedule (2026–27) and explicitly states 2027–28 final challans must be confirmed via `iemcrp.com`.
2. **Exact Campus Area in Acres:** Not officially published on `iem.edu.in`; disclosed transparently as an unverified figure on the page.
3. **Institution-Facilitated Salt Lake Hostel Fee:** Exact 2027 fee is unverified; page directs students to confirm with the IEM Ashram office and distinguishes private Sector V PGs (`₹8,000–₹12,000/month`).
4. **NAAC Accreditation Renewal:** Cycle ended Dec 31, 2024; labeled `"Renewal in process"`.

---

## G. Deployment Checklist

1. Stop any local `next dev` server (`Ctrl+C`) if `.next` was touched during testing (`Remove-Item -Recurse -Force .next; npm run dev` if continuing locally).
2. Stage and push the Phase 2/3 changes (`src/`, `SEO_AUDIT_IEM_KOLKATA.md`, `SEO_IMPLEMENTATION_IEM_KOLKATA.md`, `SEO_FINAL_QA_IEM_KOLKATA.md`) to `origin/main`:
   ```powershell
   git add src SEO_AUDIT_IEM_KOLKATA.md SEO_IMPLEMENTATION_IEM_KOLKATA.md SEO_FINAL_QA_IEM_KOLKATA.md
   git commit -m "feat(seo): complete Phase 2-3 IEM Kolkata SEO overhaul, form UX & guides"
   git push
   ```
3. Wait for Vercel production deployment to reach **Ready** status.
4. Verify live URLs return `HTTP 200`:
   - `https://bengalcampus.in/colleges/iem-kolkata`
   - `https://bengalcampus.in/resources/iem-kolkata-placements-reality-check-2027`
   - `https://bengalcampus.in/resources/wbjee-tfw-scheme-complete-guide-fee-waiver-colleges`
5. Run [Google Rich Results Test](https://search.google.com/test/rich-results), [Schema Markup Validator](https://validator.schema.org/), and [PageSpeed Insights](https://pagespeed.web.dev/) on `https://bengalcampus.in/colleges/iem-kolkata`.

---

## H. Google Search Console (GSC) Post-Deployment Checklist

1. Open [Google Search Console](https://search.google.com/search-console) and select the `https://bengalcampus.in` property.
2. Paste `https://bengalcampus.in/colleges/iem-kolkata` into the top **URL Inspection** bar.
3. Review the **Google-selected canonical** and verify it matches `https://bengalcampus.in/colleges/iem-kolkata`.
4. Click **Test Live URL** to confirm `HTTP 200`, rendered HTML, mobile usability, and zero blocked resources.
5. Click **Request Indexing** (repeat for the 2 new `/resources/...` guide URLs if needed, or resubmit `https://bengalcampus.in/sitemap.xml` under **Sitemaps**).
6. Monitor **Indexing → Pages** and **Experience → Core Web Vitals** over 7–14 days.
7. Monitor **Performance → Search Results** filtered to `/colleges/iem-kolkata` for changes in **CTR, clicks, impressions, and average position** across priority queries (`iem kolkata`, `iem kolkata fees`, `iem kolkata admission process`, `iem kolkata fees for 4 years btech`).

---

## I. Remaining Risks

1. **Live Production Not Yet Deployed:** All Phase 2–3 improvements are verified locally; live `bengalcampus.in` will not reflect them until pushed to `origin/main` and deployed by Vercel.
2. **Global `images: { unoptimized: true }`:** Remains in `next.config.mjs` (pre-existing); enabling image optimization in a future site-wide pass will improve mobile LCP.
3. **Pre-existing Double Title Suffix on Non-IEM Colleges:** `src/app/colleges/[slug]/page.tsx` line 85 still appends `| BengalCampus` inside `layout.tsx`'s template for generic colleges (left untouched to honor Phase 2/3 single-page scope).
4. **Automated Chrome Viewport Screenshots Pending:** Live Chrome DevTools rendering at `360px`–`1440px` and PageSpeed Insights scores should be spot-checked immediately after Vercel deployment.
