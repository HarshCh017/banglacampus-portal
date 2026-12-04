# IEM Kolkata — Final Content Accuracy Verification Report

**Target Page:** `https://bengalcampus.in/colleges/iem-kolkata`  
**Audit & Correction Date:** December 5, 2026  
**Files Updated:** `src/data/colleges.ts` (scoped to `iem-kolkata`), `src/components/college/IemKolkataPageView.tsx`  
**Build Status:** `npm run build` passed (`117/117` static pages), `npm test` passed (`45/45`), `npm run lint` passed (`0` errors in modified files).

---

## 1. Corrected Claims & Official Sources

| Area | Previous Statement / Issue | Corrected Implementation | Official Source URL |
|---|---|---|---|
| **1. Fees — Tuition vs Total & Cycle Labeling** | Hero card labeled `₹9,45,000` as `"4-Year B.Tech Tuition"` without cycle qualification, conflating pure tuition (`₹9,10,000`) with admission (`₹25,000`) and caution deposit (`₹10,000`). | Labeled explicitly as **`4-Year B.Tech Fee (2026–27)`**: `₹9,45,000` = `₹9,10,000` tuition (`Sem 1: ₹1,05,000` + `Sems 2–8: ₹1,15,000 × 7`) + `₹25,000` one-time admission + `₹10,000` refundable caution deposit. Reconciled Year 1 (`₹2,55,000`) vs Years 2–4 (`₹2,30,000/yr`). Marked **subject to 2027–28 official confirmation via `iemcrp.com`**. Separated exam fees, uniform/medical (`~₹7,500`), and optional hostel. | `https://iem.edu.in/admission/fees-structure/` |
| **2. Admission Routes (IEMJEE, WBJEE, JEE Main, JELET)** | Missing **JELET (Lateral Entry)** in `#admission-process`; `colleges.ts` `branchFees` had `admissionWithoutExam: true` (contradicting mandatory IEMJEE). | Added all 4 routes with official links: (1) **IEMJEE 2027** (`exam.iem.edu.in`, `₹0` fee, primary 1st-year B.Tech route), (2) **WBJEE Code #104** (historical archive & merit fee-waiver benchmark; verify state participation on `wbjeeb.nic.in`), (3) **JEE Main** (merit evaluation & syllabus benchmark), (4) **WBJEE JELET / IEMJEE Lateral Entry** (2nd-year B.Tech). Set `admissionWithoutExam: false` in `colleges.ts` and removed unsupported direct-admission-without-exam claims. | `https://iem.edu.in/iemjee-2027/`, `https://exam.iem.edu.in`, `https://wbjeeb.nic.in` |
| **3. Campus Identity (IEM Salt Lake vs UEM New Town)** | `colleges.ts` `iem-kolkata` `branchFees` mixed 7 `[Newtown Campus - UEM]` branches, and `programs` lacked explicit campus labels. | Removed all 7 `[Newtown Campus - UEM]` entries from `iem-kolkata` in `colleges.ts`. Scoped `programs` & `branchFees` strictly to **IEM Salt Lake (Sector V)** (`CSE`, `CSE (AI & ML)`, `IT`, `ECE`, `EE`, `ME` — `870` est. Salt Lake intake), added an explicit **Campus** column (`IEM Salt Lake (Sector V)`), and noted UEM New Town separately. | `https://iem.edu.in/about-iem/` |
| **4. Eligibility Standardization** | `colleges.ts` listed `85%` for CSE while `#eligibility` listed `80%+ (up to 85%)` without citing source or year. | Standardized to **2027–28** thresholds aligned with `iem.edu.in/iemjee-2027/`: CSE (`80%+` 10th & 12th PCM, confirm 2027 circular), CSE AI&ML (`75%+`), IT (`70%+`, min 50% PCM), ECE/EE/ME (`60%+`, min 45% PCM), all requiring **IEMJEE 2027**. | `https://iem.edu.in/iemjee-2027/` |
| **5. Hostel & Accommodation** | `#hostel` and FAQ #10 included unverified `₹8,000–₹12,000/month` PG rental estimates. | Removed unverified rental numbers. Explicitly states IEM Salt Lake has **no hostel inside its Sector V academic complex** (Ashram / Management House), institution-facilitated off-campus hostel fees are **unverified in 2027 circulars and require direct confirmation**, and private PGs/external hostels are **third-party accommodations (not college-owned or official charges)**. | `https://iem.edu.in/` |
| **6. Metadata & Unrelated Pages** | Preserved Phase 2 improved title & description; verified no unrelated pages altered. | Confirmed `<title>IEM Kolkata Fees 2027, Admission, Cutoff & Placements | BengalCampus</title>`, 144-char description, canonical `https://bengalcampus.in/colleges/iem-kolkata`, OG & Twitter tags. | `src/app/colleges/[slug]/page.tsx` |

---

## 2. Mathematical Consistency Check (Fee Schedule)

| Formula Check | Calculation | Result |
|---|---|---|
| **Semester 1 Breakdown** | `₹1,05,000` (tuition) + `₹25,000` (one-time admission) + `₹10,000` (refundable caution deposit) | **`₹1,40,000`** ✅ |
| **Semesters 2–8 Breakdown** | `7 semesters × ₹1,15,000` | **`₹8,05,000`** ✅ |
| **8-Semester Total (Tuition + Adm/Deposit)** | `₹1,40,000 + ₹8,05,000` = `₹9,10,000` (tuition) + `₹35,000` (adm/deposit) | **`₹9,45,000`** ✅ |
| **Year-Wise Reconciliation** | Year 1 (`₹1,40,000 + ₹1,15,000 = ₹2,55,000`) + Years 2–4 (`3 × ₹2,30,000 = ₹6,90,000`) | **`₹9,45,000`** ✅ |

---

## 3. Remaining Unverified Information (Explicitly Labeled on Page)

1. **Confirmed 2027–28 B.Tech Fee Circular & Semester Exam Fees:** Currently displays the published `2026–27` `₹9,45,000` schedule; final 2027–28 payable challans must be confirmed via `iemcrp.com`.
2. **Exact Salt Lake Campus Area in Acres:** Not officially published on `iem.edu.in`; labeled unverified.
3. **Exact 2027–28 Institution-Facilitated Hostel & Mess Charges:** Not published in an official 2027 circular; labeled as requiring direct confirmation from the IEM Ashram Building office.
4. **NAAC Accreditation Renewal Status:** Cycle ended Dec 31, 2024; labeled as renewal in process.
