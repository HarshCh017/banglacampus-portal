# Phase 2 — SEO Implementation Report for IEM Kolkata

**Target URL:** `https://bengalcampus.in/colleges/iem-kolkata`  
**Implementation Date:** December 5, 2026  
**Scope:** Strictly scoped to `/colleges/iem-kolkata` (all other 28 college pages, homepage, and unrelated routes preserved unchanged).  
**Deployment Status:** Built and verified locally (`next build` + `tsx --test`). Not yet committed/pushed to production.

---

## 1. Files Modified / Created

| File | Action | Purpose |
|---|---|---|
| `src/components/college/IemKolkataPageView.tsx` | **Created** | Dedicated, single-H1, Server Component view for `/colleges/iem-kolkata` implementing all 11 audited sections, responsive TOC, reconciled fees/hostel/IEMJEE data, and 16 GSC FAQs (`IEM_KOLKATA_FAQS`). |
| `src/app/colleges/[slug]/page.tsx` | **Modified** | Updated `iem-kolkata` metadata (`title.absolute` + 2027 meta description), enriched `CollegeOrUniversity` JSON-LD, synced `FAQPage` JSON-LD with `IEM_KOLKATA_FAQS`, and routed `college.slug === 'iem-kolkata'` to `<IemKolkataPageView />` without altering any other college page. |
| `SEO_IMPLEMENTATION_IEM_KOLKATA.md` | **Created** | Phase 2 implementation report. |

---

## 2. Components Changed / Used

- **New:** `IemKolkataPageView` (`src/components/college/IemKolkataPageView.tsx`)
- **Reused (unchanged):** `LeadCaptureForm`, `CollegeCounsellingCard`, `CollegeDetailClient`, `CollegeGallery`, `CollegeCard`
- **Other 28 college pages:** Still render the existing `CollegeCampusBanner`, `CollegeHeaderEnquiry`, and `CollegeMobileHeroEnquiry` path untouched.

---

## 3. Metadata Implemented (`/colleges/iem-kolkata` only)

- **Title (`title: { absolute: ... }`):** `IEM Kolkata Fees 2027, Admission, Cutoff & Placements | BengalCampus`
- **Meta Description:** `Explore IEM Kolkata B.Tech fees for 4 years, 2027 admission process, eligibility, IEMJEE, WBJEE cutoff, placements, courses and campus details.`
- **Canonical URL:** `https://bengalcampus.in/colleges/iem-kolkata`
- **Open Graph & Twitter:** Matched title, description, `https://bengalcampus.in/images/colleges/iem-kolkata.jpg` (`1200×675`), `summary_large_image`, `locale: 'en_IN'`.
- **Robots:** `index: true`, `follow: true`, `max-image-preview: 'large'`, `max-snippet: -1`, `max-video-preview: -1`.

---

## 4. Content Sections Implemented

1. **Hero & Opening Answer-First Overview** — Single `<h1>` (`IEM Kolkata: Admission 2027, Fees, Cutoff, Courses & Placements`), concise intro answering what IEM Kolkata is, location, courses, admission route, and quick-answer snapshot cards (`₹9,45,000` 4-year tuition, `IEMJEE 2027`, `₹6.00 LPA` NIRF median, `UEM / AICTE`).
2. **Responsive Sticky Table of Contents** — `top-20` below the `80px` header with horizontal scroll on mobile and `scroll-mt-36` targets for all 11 anchor IDs (`#overview`, `#courses`, `#admission-process`, `#fees-structure`, `#wbjee-cutoff`, `#placements`, `#campus`, `#hostel`, `#eligibility`, `#scholarships`, `#faqs`).
3. **`#overview`** — History (est. 1989), accreditations, explicit **IEM Salt Lake vs UEM New Town** distinction, and summary `<table>`.
4. **`#courses`** — Verified B.Tech branches (mobile cards + desktop `<table>` with duration, estimated intake, NBA/AICTE accreditation, IEMJEE 2027 route, UEM Kolkata degree authority) + allied PG/UG summary.
5. **`#admission-process`** — `IEM Kolkata Admission Process 2027`: IEMJEE 2027 (90 MCQs, +4/−1, 360 marks, ₹0 fee, April 3, 2027 offline date), WBJEE Code #104 & JEE Main context, 6-step process, zero-donation policy, and explicit distinction between official `iem.edu.in` / `exam.iem.edu.in` portals and BengalCampus independent counselling.
6. **`#fees-structure`** — `IEM Kolkata Fees Structure 2027`: Reconciled `₹9,45,000` 8-semester schedule (`Sem 1: ₹1,40,000` including `₹25,000` admission + `₹10,000` caution deposit; `Sems 2–8: ₹1,15,000 × 7`), explicit Year 1 (`₹2,55,000`) vs Years 2–4 (`₹2,30,000/yr`) framing, separate compulsory/optional charges (exam fees, uniform `₹6,500`, medical `₹1,000`, seat booking `₹50,000` / `₹1,40,000`), and confirmation note via `iemcrp.com`.
7. **`#wbjee-cutoff`** — `IEM Kolkata WBJEE Cutoff`: Historical Code #104 + JEE Main CRL closing ranks rendered as mobile cards and desktop `<table>`, explicitly marked historical (not guaranteed for 2027).
8. **`#placements`** — `IEM Kolkata Placements`: Distinguishes NIRF 2026 median (`₹6.00 LPA`, `787/907` = `86.8%` placed), CSE/IT average (`₹6.80 LPA`), isolated peak offer (`₹72 LPA` international / `₹32 LPA` domestic), 3-year NIRF cohort table (2022–23, 2023–24, 2024–25), and verified recruiters.
9. **`#campus`** — Salt Lake Sector V buildings (Ashram, Management House, Gurukul), compact vertical layout (noting exact acreage is **not officially published**), facilities, and lazy-loaded `CollegeGallery` (`iem-kolkata-2.jpg`, `-3.jpg`, `-4.jpg`).
10. **`#hostel`** — Clearly separates institution-facilitated off-campus hostels (exact 2027 Salt Lake charge requires official confirmation) from private Salt Lake / Karunamoyee / New Town PGs (`₹8,000–₹12,000/month`).
11. **`#eligibility`, `#scholarships` & `#faqs`** — Branch-wise Class 10/12 PCM thresholds (`80%+` CSE Core [up to 85% in select circulars], `75%+` AI&ML, `70%+` IT/AI, `60%+` others), SVMCM/WBSCC/TFW/Pragati/merit waivers, and all **16 GSC-driven FAQs**.

---

## 5. Verified Facts & Sources

| Fact | Verified Value | Source |
|---|---|---|
| Institution & Location | Ashram Building, GN-34/2, Sector V, Salt Lake, Kolkata – 700091 (est. 1989) | `iem.edu.in` |
| Degree Conferral | Autonomous; degrees conferred via UEM Kolkata | `iem.edu.in` |
| IEMJEE 2027 Exam | ₹0 fee (`exam.iem.edu.in`); 90 MCQs (30P/30C/30M), +4/−1, 360 marks; Online CBT & Offline April 3, 2027 | `iem.edu.in/iemjee-2027/` |
| Published B.Tech Tuition | `₹9,45,000` total (`Sem 1: ₹1,40,000`, `Sems 2–8: ₹1,15,000 × 7`); Year 1 `₹2.55L`, Yrs 2–4 `₹2.30L/yr` | `iem.edu.in/admission/fees-structure/` |
| Placements (NIRF 2026) | `₹6.00 LPA` median, `787/907` (`86.8%`) placed, `102` higher studies | `iem.edu.in/placements/` / NIRF 2026 |
| WBJEE Historical Cutoffs | Code `#104` historical closing ranks across CSE, IT, ECE, EE, ME, TFW, JEE Main | `wbjeeb.nic.in` archive (`src/data/cutoffs.ts`) |

---

## 6. Unverified Facts Still Requiring Official Confirmation

1. **Exact 2027–28 B.Tech tuition & semester exam fee circular** — Currently reflects the most recent published `₹9,45,000` schedule; students must verify final 2027 challans on `iemcrp.com`.
2. **Exact Salt Lake campus area in acres** — Not officially published on `iem.edu.in`; disclosed transparently rather than estimated.
3. **Exact 2027 institution-facilitated Salt Lake hostel fee** — Requires direct confirmation from the IEM Ashram office (distinguished from `₹8,000–₹12,000/mo` private PGs).
4. **NAAC Renewal Cycle Status** — Cycle ended Dec 31, 2024; renewal noted as in process.

---

## 7. Schema Implemented

- **`CollegeOrUniversity` + `EducationalOrganization`** (`src/app/colleges/[slug]/page.tsx`): Includes `name`, `alternateName`, `url`, `sameAs`, `foundingDate: "1989"`, `email`, `telephone`, `image`, `description`, `address`, and `identifier` (`104`).
- **`BreadcrumbList`**: `Home` → `Colleges` → `IEM Kolkata`.
- **`FAQPage`**: 16 questions/answers synced 1:1 with `IEM_KOLKATA_FAQS` (replacing the previous contradictory 120-MCQ and hostel answers).
- **`Article` schema:** Intentionally omitted as `/colleges/iem-kolkata` is an institutional directory profile, not an editorial news article.

---

## 8. Internal Links Added

Contextual links to `/iemjee`, `/apply`, `/wbjee-predictor`, `/fee-calculator`, `/courses`, `/courses/cse`, `/courses/it`, `/courses/cse-aiml`, `/courses/cse-ai`, `/courses/cse-ds`, `/courses/ece`, `/courses/ee`, `/courses/me`, `/compare/iem-kolkata-vs-heritage`, `/resources/wbjee-vs-iemjee-admission-pathway`, `/resources/iem-kolkata-class-12-eligibility-criteria-2027`, `/resources/iem-salt-lake-vs-iem-new-town-comparison`, plus 3 related West Bengal college cards.

---

## 9. Mobile & Performance Improvements

- **Single `<h1>`** across all viewports (eliminated duplicate desktop/mobile `<h1>` conflict).
- **Above-the-fold informational access on mobile:** Answer-first intro + 4 quick-fact cards + non-intrusive counselling anchor CTA appear immediately before the sidebar form (`#counselling-desk`).
- **Fixed Sticky TOC Overlap:** Changed sticky offset to `top-20` (`80px`) to sit cleanly below the `80px` `<header>`, with `scroll-mt-36` on every section.
- **Responsive Tables & Tap Targets:** Mobile card views for Programs and WBJEE Cutoffs; `overflow-x-auto` wrapper on the 8-semester fee table; `>= 12px` readable typography and `min-h-[36px]` TOC tap targets.
- **Image Priority & Lazy Loading:** Hero `iem-kolkata.jpg` uses `priority`; below-the-fold gallery images (`iem-kolkata-2/3/4.jpg`) are rendered inside `CollegeGallery` below `#campus`.

---

## 10. Build, Lint & Test Results

- `npm test` (`tsx --test tests/**/*.test.ts`): **45/45 tests passing** (0 failed, `2945.75ms`).
- `npm run lint` (`next lint`): **Exited with code 0** (only pre-existing `@next/next/next-script-for-ga` note in `src/app/layout.tsx`; zero warnings/errors in modified files).
- `npm run build` (`prepare-build.mjs && next build && optimize-html.mjs`): **Exited with code 0** — compiled in `38.4s`, **115/115 static pages generated** (`● /colleges/iem-kolkata` SSG `14.4 kB` / `165 kB` First Load JS), `0` render-blocking scripts in `<head>`.

---

## 11. Remaining Issues

- `next.config.mjs` still has `images: { unoptimized: true }` globally (kept unchanged to respect Phase 2's strict single-page scope restriction; can be addressed in a dedicated performance pass if approved).
- `iem-kolkata` record in `src/data/colleges.ts` still contains legacy `annualTuitionMin`/`Max` (`230000`–`255000`) and `hostelAvailable: true` fields for other components (e.g., comparison/directory filters); `IemKolkataPageView` overrides the display cleanly without breaking directory filtering.
