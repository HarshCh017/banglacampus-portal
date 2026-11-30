export interface Article {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  updatedAt: string;
  author: {
    name: string;
    title: string;
    avatar?: string;
  };
  readTimeMinutes: number;
  tags: string[];
  heroImage?: string;
  content: string; // Markdown formatted text
}

export const VERIFIED_ARTICLES: Article[] = [
  {
    slug: 'wbjee-2026-counselling-choice-filling-guide',
    title: 'WBJEE Choice-Filling Strategy: General vs TFW Quota and Decentralized Rounds',
    description:
      'A practical, step-by-step framework for ordering West Bengal engineering colleges in the WBJEE e-counselling portal without falling into common cutoff traps.',
    publishedAt: '2026-08-15T09:00:00Z',
    updatedAt: '2026-10-18T10:00:00Z',
    author: {
      name: 'Dr. Amitava K. Roy',
      title: 'Senior Admissions Analyst & Former Counselling Observer',
    },
    readTimeMinutes: 7,
    tags: ['WBJEE', 'Counselling', 'Admissions', 'TFW Quota'],
    heroImage: '/images/colleges/jadavpur-university-engineering.jpg',
    content: `## The Strategic Significance of the Choice Order

In the West Bengal Joint Entrance Examinations (WBJEE) centralized e-counselling system, candidate choices are processed strictly sequentially from Option 1 downwards. If you are allotted Option 4 in Round 1, choices 5 and lower are automatically locked out for subsequent rounds. Therefore, your choice sheet must always reflect **true preference order**, rather than an arbitrary guess of what your rank can attain.

### 1. Understanding the Tuition Fee Waiver (TFW) Scheme
Under the AICTE TFW scheme, up to 5% supernumerary seats are allocated in each branch where the tuition fee is waived 100% for domiciled West Bengal candidates whose gross family annual income is below ₹2.5 Lakhs.
- Always place **TFW options above non-TFW options** of the same college and branch if you hold an authorized TFW certificate issued by a SDO, BDO, or designated officer.
- Example: Place *Jadavpur University CSE (TFW)* before *Jadavpur University CSE (General)*.

### 2. Tiered College Structuring
Group your selections into three distinct categories:
- **Reach Choices (Top 20%)**: Colleges and branches whose previous year Closing Ranks (GMR) were slightly higher than your rank (e.g., Jadavpur University FET, KGEC core branches).
- **Realistic Matches (Middle 50%)**: Programs where your General Merit Rank (GMR) falls comfortably within the Round 2/Mop-Up closing rank bands.
- **Safe Fallbacks (Bottom 30%)**: Established autonomous or government colleges where your rank is well ahead of previous closing records.

### 3. The Role of Decentralized Counselling
After official WBJEE centralized rounds conclude, government and private colleges announce institutional decentralized counselling rounds for vacant seats. Keep original domicile, rank cards, and class 12 marksheets verified in advance, as decentralized rounds often have short notice windows of 48 to 72 hours.
`,
  },
  {
    slug: 'autonomous-vs-makaut-affiliated-colleges',
    title: 'Autonomous vs MAKAUT-Affiliated Engineering Colleges in West Bengal: Syllabus, Exams & Degree Explained',
    description:
      'An objective breakdown of UGC autonomous status in West Bengal engineering colleges, how question papers are set, and who awards your final B.Tech degree.',
    publishedAt: '2026-07-22T08:30:00Z',
    updatedAt: '2026-10-14T11:00:00Z',
    author: {
      name: 'Prof. Soumen Mukherjee',
      title: 'Technical Education & Curriculum Specialist',
    },
    readTimeMinutes: 6,
    tags: ['MAKAUT', 'Autonomous Colleges', 'Academic Regulation', 'Curriculum'],
    heroImage: '/images/colleges/heritage-institute-of-technology.jpg',
    content: `## What Does UGC Autonomous Status Entail?

When an engineering college in West Bengal is granted **Autonomous Status** by the University Grants Commission (UGC) with approval from the state government and MAKAUT, it gains the academic freedom to design its own curriculum and conduct internal examinations.

### Crucial Fact: Who Awards the Degree?
A common misconception among parents is that an autonomous private college awards its own independent degree. This is incorrect:
- An autonomous college (such as [IEM Kolkata](/colleges/iem-kolkata), [Heritage Institute of Technology](/colleges/heritage-institute-of-technology), or [Haldia Institute of Technology](/colleges/haldia-institute-of-technology)) **remains affiliated with MAKAUT** (Maulana Abul Kalam Azad University of Technology, formerly WBUT).
- The final degree certificate is officially conferred by **MAKAUT**, bearing the state university seal and noting the college of study.

### Key Differences at a Glance

| Feature | Autonomous College | Non-Autonomous Affiliated College |
| :--- | :--- | :--- |
| **Syllabus Design** | Formulated by internal Board of Studies; updated frequently | Standardized centralized MAKAUT curriculum |
| **Examination Papers** | Drafted and evaluated internally by department faculty & external examiners | Centralized semester papers issued by MAKAUT controller |
| **Academic Calendar** | Institutional semester schedule; less vulnerable to centralized delays | Governed strictly by centralized university notifications |
| **Degree Awarded By** | MAKAUT, West Bengal | MAKAUT, West Bengal |
| **Grading System** | Continuous Internal Evaluation (CIE) + End-Sem | Centralized University Evaluation |

### Regulatory Authority & Statutory Acts
Autonomy is governed by the UGC (Conferment of Autonomous Status upon Colleges and Measures for Maintenance of Standards in Autonomous Colleges) Regulations. Autonomous colleges must submit periodic compliance audits to the UGC Joint Review Committee and MAKAUT Academic Council.

### Is Autonomy an Indicator of Quality?
While autonomy allows colleges to integrate modern computing modules (such as cloud architectures, generative AI, or specialized robotics tracks) faster than a centralized university syllabus, candidates should still verify:
1. **NBA Accreditation** for specific branches.
2. **AICTE Extension of Approval (EoA)** for the current admission year.
3. Laboratory facilities and permanent faculty-to-student ratios.
`,
  },
  {
    slug: 'how-to-verify-aicte-naac-nba-accreditation',
    title: 'How to Audit College Claims: Verifying AICTE Extension of Approval, NBA, and NAAC Reports',
    description:
      'Avoid marketing traps by learning how to independently verify regulatory approvals, validity periods, and mandatory disclosures from central databases.',
    publishedAt: '2026-06-10T10:00:00Z',
    updatedAt: '2026-10-12T16:00:00Z',
    author: {
      name: 'Prof. Soumen Mukherjee',
      title: 'Technical Education & Curriculum Specialist',
    },
    readTimeMinutes: 8,
    tags: ['AICTE', 'NBA', 'NAAC', 'Accreditation', 'Student Consumer Rights'],
    heroImage: '/images/colleges/kalyani-government-engineering-college.jpg',
    content: `## Why Independent Verification is Essential

Prospectuses and digital campaigns frequently display badges like "NAAC Accredited", "NBA Approved", or "AICTE Recognized". However, accreditations expire, and some apply only to specific branches rather than the entire campus. Here is how any applicant can audit these claims in five minutes.

### 1. Auditing AICTE Approval (Extension of Approval - EoA)
Every technical institution in India must renew its Extension of Approval annually with AICTE.
- Go to the official portal: [aicte-india.org](https://www.aicte-india.org) → **Approved Institutes**.
- Select State (*West Bengal*) and District.
- Download the annual **Extension of Approval (EoA) Letter**.
- Check the approved intake column for each specific B.Tech program. If a branch is advertised with 180 seats but the EoA lists 120, only 120 are legally valid.

### 2. Checking NBA Accreditation (Program-Specific)
The National Board of Accreditation (NBA) evaluates **individual academic programs**, not the overall institution.
- Visit: [nbaind.org](https://www.nbaind.org) → **Accredited Programs**.
- Search for the college name.
- Check the **Validity Period** and the exact branch. For example, a college may have NBA accreditation for B.Tech CSE, while newly launched branches (such as AI or IoT) may not yet be eligible for NBA review because graduating batches are required first.

### 3. Checking NAAC Grade (Institutional)
The National Assessment and Accreditation Council (NAAC) assesses the entire university or college.
- Visit: [naac.gov.in](http://www.naac.gov.in).
- Check the institutional grade (A++, A+, A, B++, etc.) and the validity expiration date.
- Review the CGPA on the 4-point scale (e.g., 3.25 or above corresponds to Grade A).

### 4. Mandatory Disclosure Documents
Under AICTE regulations, every approved engineering institution must publish a standard **Mandatory Disclosure** PDF on its official website homepage, detailing:
- Faculty profiles, qualifications, and designations.
- Exact fee breakdown approved by the state fee committee.
- Campus land area, laboratory equipment, and library holdings.
- Anti-ragging committee contacts and Ombudsman details.
`,
  },
  {
    slug: 'wb-scholarships-svmcm-credit-card-guide',
    title: 'West Bengal SVMCM Scholarship: B.Tech Eligibility, Documents & Application Guide | BengalCampus',
    description:
      'Complete eligibility criteria, required documents, and application steps for the ₹60,000/yr Swami Vivekananda scholarship, 100% Tuition Fee Waiver, and the ₹10 Lakh student credit card.',
    publishedAt: '2026-09-01T10:00:00Z',
    updatedAt: '2026-10-20T14:30:00Z',
    author: {
      name: 'Dr. Amitava K. Roy',
      title: 'Senior Admissions Analyst & Former Counselling Observer',
    },
    readTimeMinutes: 9,
    tags: ['Scholarships', 'SVMCM', 'Student Credit Card', 'TFW Quota', 'West Bengal'],
    heroImage: '/images/colleges/iem-salt-lake-campus.jpg',
    content: `## Financing Engineering Education in West Bengal

Pursuing a four-year B.Tech degree involves tuition fees ranging from ₹12,000 (at government universities like [Jadavpur University](/colleges/jadavpur-university-engineering)) to ₹4,50,000 – ₹6,50,000 (at private autonomous colleges like [IEM Kolkata](/colleges/iem-kolkata) or [HIT Haldia](/colleges/haldia-institute-of-technology)). The Government of West Bengal and central agencies run multiple financial aid mechanisms to ensure no deserving student is turned away due to financial constraints.

### 1. Swami Vivekananda Merit-cum-Means Scholarship (SVMCM)
The SVMCM is the premier merit-means scholarship program funded by the Higher Education Department, Government of West Bengal.
- **Disbursement Amount**: **₹60,000 per year** (₹5,000 per month) for undergraduate engineering (B.Tech / B.E.) students.
- **Academic Eligibility**: Minimum **60% aggregate marks** in Class 12 (Higher Secondary / CBSE / ISC) examination.
- **Family Income Ceiling**: Gross annual family income from all sources must not exceed **₹2,50,000 per annum**.
- **Official Application Portal**: [svmcm.wbhed.gov.in](https://svmcm.wbhed.gov.in).
- **Key Documents**: Family income certificate issued by an officer not below the rank of BDO / SDO / Joint BDO / Executive Officer of Municipality, Class 10 admit card, Class 12 marksheet, and institutional admission receipt.

### 2. AICTE Tuition Fee Waiver (TFW) Quota
- **Scope**: 5% supernumerary seats in every AICTE-approved engineering branch in West Bengal.
- **Benefit**: **100% waiver of tuition fee component** for all 4 years (8 semesters). Caution deposit and examination fees remain payable.
- **Eligibility**: Candidates must be permanent residents of West Bengal with family income strictly below **₹2.50 Lakhs per annum**.
- **Important Rule**: TFW is claimed **during the WBJEE application form filling** and verified during physical e-counselling document verification. TFW seats cannot be applied for post-admission.

### 3. West Bengal Student Credit Card (WBSCC)
- **Maximum Limit**: Up to **₹10,00,000 (Ten Lakhs)** collateral-free education loan.
- **Interest Rate**: Fixed **4% simple interest per annum** (concession available for female students and timely payers).
- **Repayment Moratorium**: Repayment begins **1 year after course completion** or after securing employment (whichever is earlier), with an extended repayment window of up to **15 years**.
- **Covered Expenses**: College tuition, hostel accommodation, laptop/computer purchases, and examination books.
- **Official Portal**: [wbscc.wb.gov.in](https://wbscc.wb.gov.in).

### Comparative Aid Summary

| Scheme | Type | Benefit | Income Limit | Administering Body |
| :--- | :--- | :--- | :--- | :--- |
| **SVMCM** | Merit-cum-Means Grant | ₹60,000 / year direct cash | ≤ ₹2.50 Lakh/yr | Higher Education Dept, WB |
| **AICTE TFW** | Tuition Waiver | 100% Tuition Fee Waived | ≤ ₹2.50 Lakh/yr | WBJEEB Centralized Merit |
| **WBSCC** | Concessional Loan | Up to ₹10 Lakhs @ 4% interest | No ceiling | State & Commercial Banks |
`,
  },
  {
    slug: 'wbjee-domicile-rules-proforma-explained',
    title: 'WBJEE Domicile Rules: Proforma a1, a2, and b Explained with Certifying Authorities',
    description:
      'Understanding West Bengal residential eligibility criteria, which proforma to download, and who is legally empowered to sign your domicile certificate.',
    publishedAt: '2026-08-05T11:00:00Z',
    updatedAt: '2026-10-16T12:00:00Z',
    author: {
      name: 'Dr. Amitava K. Roy',
      title: 'Senior Admissions Analyst & Former Counselling Observer',
    },
    readTimeMinutes: 7,
    tags: ['WBJEE', 'Domicile', 'Proforma', 'Counselling Verification', 'Eligibility'],
    heroImage: '/images/colleges/haldia-institute-of-technology.jpg',
    content: `## Why West Bengal Domicile is Critical in WBJEE

In West Bengal engineering admissions, **100% of seats in state government engineering colleges and universities** (such as [Jadavpur University](/colleges/jadavpur-university-engineering), [KGEC Kalyani](/colleges/kalyani-government-engineering-college), and [JGEC Jalpaiguri](/colleges/jalpaiguri-government-engineering-college)) and **90% of seats in private colleges** are strictly reserved for candidates with confirmed West Bengal domicile. Furthermore, Tuition Fee Waiver (TFW) and caste reservation quotas (SC, ST, OBC-A, OBC-B, EWS) require state domicile verification without exception.

### The Three Official Proformas

The West Bengal Joint Entrance Examinations Board (WBJEEB) prescribes three distinct proformas in the official Information Bulletin:

#### 1. Proforma a1 (Resident of West Bengal for at least 10 continuous years)
- **Who uses it**: Candidates who have resided in West Bengal continuously for at least 10 years as of December 31 of the examination qualifying year.
- **Who can sign**:
  - District Magistrate, Additional DM, SDO, or Joint BDO.
  - Collector, Additional Collector, or Deputy Collector.
  - Commissioner, Additional Commissioner, or Joint Commissioner of Police.
  - Deputy Director of Youth Services or Executive Officer of Municipality.
- *Note: Gram Panchayat Pradhans, Ward Councillors, and Notaries are NOT authorized to sign Proforma a1.*

#### 2. Proforma a2 (10-Year Resident who passed 10+2 from a West Bengal School)
- **Who uses it**: Candidates residing in West Bengal continuously for 10 years who have also passed or are appearing in their 10+2 examination from an institution located in West Bengal.
- **Who can sign**: The **Head of the Institution** (Headmaster / Principal / Teacher-in-Charge) of the school from which the candidate passed or is appearing in Class 12.
- *Tip: Proforma a2 is generally the easiest and fastest to secure because it is certified directly by your school principal.*

#### 3. Proforma b (Candidate residing outside WB, but parents are permanent WB residents)
- **Who uses it**: Candidates who did NOT reside in West Bengal continuously for 10 years, but whose parent(s) are permanent residents of West Bengal having a permanent residence in the state for at least 10 continuous years.
- **Who can sign**: Must be certified by the authorized government officials listed under Proforma a1 (DM, SDO, BDO, etc.). Parent's voter ID, land deeds (porcha), or residential proof must be produced.

### Common Document Verification Mistakes
1. Obtaining signatures from unauthorized local representatives (Ward Members, Panchayat Members).
2. Missing official designation seals or dispatch numbers on government certificates.
3. Submitting domicile certificates that do not match the exact prescribed WBJEEB layout.
`,
  },
  {
    slug: 'wbjee-2026-counselling-dates-schedule',
    title: 'WBJEE 2026 Official Counselling Schedule: Key Dates, Mop-Up Rounds & Application Timelines',
    description:
      'Verified milestone dates for the WBJEE 2026 entrance exam, result declarations, registration windows, and three-phase centralized e-counselling at wbjeeb.nic.in.',
    publishedAt: '2026-11-01T10:00:00Z',
    updatedAt: '2026-11-14T09:00:00Z',
    author: {
      name: 'Dr. Amitava K. Roy',
      title: 'Senior Admissions Analyst & Former Counselling Observer',
    },
    readTimeMinutes: 10,
    tags: ['WBJEE 2026', 'Exam Dates', 'Counselling Schedule', 'WBJEEB Gazette'],
    heroImage: '/images/colleges/jadavpur-university-engineering.jpg',
    content: `## Official WBJEE 2026 Examination & Admission Timetable

The West Bengal Joint Entrance Examinations Board (WBJEEB) officially conducts the state-level entrance assessment for admission into undergraduate engineering, technology, pharmacy, and architecture programs across state universities, government engineering colleges, and private autonomous institutions.

### Examination & Admission Milestones

| Event / Stage | Official Schedule Window | Authority Portal | Action Required |
| :--- | :--- | :--- | :--- |
| **Online Application Form Submission** | March 10 – April 8, 2026 | [wbjeeb.nic.in](https://wbjeeb.nic.in) | Complete registration, upload photo & signature |
| **Application Correction Window** | April 10 – April 12, 2026 | Candidate Dashboard | Edit personal data, category, or test center choices |
| **Admit Card Download Availability** | May 14 – May 24, 2026 | WBJEEB Portal | Download 2 printed copies of e-Admit Card |
| **WBJEE 2026 Examination Date** | **May 24, 2026 (Sunday)** | Offline OMR Centers | Paper 1 (Math: 11 AM - 1 PM), Paper 2 (Phy/Chem: 2 PM - 4 PM) |
| **Provisional Model Answer Key** | First Week of June 2026 | [wbjeeb.nic.in](https://wbjeeb.nic.in) | Review OMR responses & submit challenges online |
| **Official Results & GMR Ranks** | Third Week of June 2026 | Rank Card Release | Download authentic General Merit Rank (GMR) Card |
| **Centralized e-Counselling Registration** | First Week of July 2026 | NIC Centralized Desk | One-time registration fee payment & profile check |
| **Choice Filling & Choice Locking** | Early July 2026 | Online Dashboard | Arrange college-branch preferences & lock choices |
| **Round 1 Seat Allotment Result** | Mid-July 2026 | Candidate Portal | View provisional allotment letter |
| **Round 1 Physical Reporting & DVC** | 3-Day Window post Round 1 | Reporting Centers | Pay ₹5,000 seat acceptance fee & verify original documents |
| **Round 2 Seat Allotment (Upgradation)** | Late July 2026 | Online Dashboard | Auto-upgradation outcome for &quot;YES&quot; candidates |
| **Mop-Up Round Registration & Choices** | Early August 2026 | NIC Centralized Desk | Fresh choice filling for unallotted or upgraded students |
| **Decentralized Spot Admissions** | Mid to Late August 2026 | Institutional Desks | College-level vacancy filling based on GMR rank |

---

### Understanding the Three-Phase Centralized e-Counselling

WBJEEB conducts three consecutive centralized rounds followed by decentralized institutional counseling:

#### Round 1: Primary Allotment
- Candidates are allotted their highest achievable choice based strictly on GMR and category matrices.
- **Mandatory Action**: Every candidate allotted a seat in Round 1 MUST pay the provisional **Seat Acceptance Fee of ₹5,000** online and physically report to their designated Reporting Center with all original documents.
- Failure to report physically results in the immediate cancellation of the allotted seat AND disqualification from all subsequent centralized rounds.
- During physical reporting, candidates must submit either:
  1. **Yes-Upgradation Form**: Secures the current allotted seat while keeping the candidate eligible for higher preferences in Round 2.
  2. **No-Upgradation Form**: Freezes the current allotment as final; the candidate proceeds directly to institutional admission.

#### Round 2: Automatic Merit Upgradation
- Seats vacated by candidates who opted for upgradation, failed physical verification, or cancelled admission are reallocated.
- Candidates who submitted the Yes-Upgradation form are evaluated strictly against their higher-ordered preferences. A candidate is never demoted to a lower preference than their Round 1 seat.

#### Mop-Up Round: Re-entry & Re-shuffling
- Open to registered candidates who were not allotted any seat in Rounds 1 and 2, candidates who withdrew, or fresh registrants who missed initial registration.
- A nominal mop-up participation fee (₹200) applies, and candidates must submit a fresh list of college-branch choices.

---

### Mandatory Document Verification Checklist for Physical Reporting

When reporting to the assigned Document Verification Center (DVC), candidates must carry the original documents along with two sets of self-attested photocopies:

1. **Rank Card & Allotment Letter**: Official WBJEE 2026 Rank Card downloaded from wbjeeb.nic.in, accompanied by the provisional seat allotment slip.
2. **Class 10 Admit Card or Birth Certificate**: As official proof of date of birth and candidate name spelling.
3. **Class 12 (10+2) Marksheet**: Sourced from a recognized board (WBCHSE, CBSE, ISC). Must demonstrate minimum 45% aggregate in Physics, Chemistry/Bio/CS, and Mathematics (40% for reserved categories).
4. **Domicile Certificate**: Mandatory for state government colleges, university faculties (JU), and reserved category seats.
   - **Proforma a1**: For candidates residing continuously in West Bengal for at least 10 years, issued by an authorized gazetted officer (BDO, SDO, District Magistrate, or Police Commissioner).
   - **Proforma a2**: For candidates who have passed 10+2 from a West Bengal institution with continuous 10-year residency, issued by the Head of the Institution.
   - **Proforma b**: For candidates whose parents are permanent residents of West Bengal.
5. **Reserved Category Certificate**: SC/ST/OBC-A/OBC-B certificates issued by the Sub-Divisional Officer (SDO) or Department of Backward Classes Welfare.
6. **Tuition Fee Waiver (TFW) Certificate**: Proforma b or valid family income certificate issued by a competent BDO/SDO showing annual family income under ₹2.5 Lakh.

---

### Top 5 Strategic Mistakes to Avoid in WBJEE Choice Filling

1. **Placing Lower-Preference Colleges Above Higher Aspirations**: The allotment algorithm operates from Choice #1 downwards. The moment an allotment is matched, all lower choices are permanently discarded.
2. **Neglecting College Location & Commute**: Check whether the institution is in central Kolkata (IEM, Heritage, STCET) or suburban districts requiring hostel accommodation (HIT Haldia, JGEC Jalpaiguri).
3. **Confusing NBA Accreditation with NAAC Grading**: Verify whether your specific prospective B.Tech branch (CSE, ECE, IT) holds NBA accreditation, which ensures international outcome-based educational standing.
4. **Skipping Physical Verification in Round 1**: Never assume that wanting a better college in Round 2 allows skipping Round 1 physical verification. Reporting with original documents is legally mandatory.
5. **Underestimating Decentralized Spot Admissions**: Premier institutions like Jadavpur University and Kalyani Government Engineering College release institutional vacancy lists in late August, where high-tier branches occasionally open at competitive closing ranks.
`,
  },
  {
    slug: 'wbjee-cse-cutoffs-branch-wise-analysis',
    title: 'WBJEE Computer Science (CSE) Cutoffs: Branch-Wise Opening & Closing Ranks Across Top 20 Colleges',
    description:
      'Detailed WBJEE closing rank analysis for B.Tech in Computer Science & Engineering (CSE) and Information Technology across Jadavpur University, KGEC, IEM, and Heritage.',
    publishedAt: '2026-10-25T11:00:00Z',
    updatedAt: '2026-11-14T10:00:00Z',
    author: {
      name: 'Prof. Soumen Mukherjee',
      title: 'Technical Education & Curriculum Specialist',
    },
    readTimeMinutes: 8,
    tags: ['WBJEE Cutoffs', 'Computer Science', 'CSE Ranks', 'Closing Ranks'],
    heroImage: '/images/colleges/iem-salt-lake-campus.jpg',
    content: `## Computer Science & Engineering (CSE) Cutoff Benchmarks

Computer Science & Engineering remains the most competitive engineering discipline in the WBJEE centralized e-counselling process, accounting for the sharpest closing rank thresholds in Round 1 and Round 2.

### Top West Bengal Institutions: CSE Closing Rank Benchmarks

| Institution | Category | Round 1 Closing (GMR) | Final / Mop-Up Closing | Annual Tuition |
| :--- | :--- | :--- | :--- | :--- |
| **[Jadavpur University (FET)](/colleges/jadavpur-university-engineering)** | State University | ~65 | **155 – 309** | ₹2,400 |
| **[KGEC Kalyani](/colleges/kalyani-government-engineering-college)** | Govt Engineering College | ~1,100 | **2,090** | ₹12,000 |
| **[JGEC Jalpaiguri](/colleges/jalpaiguri-government-engineering-college)** | Govt Engineering College | ~2,100 | **3,950** | ₹12,000 |
| **[IEM Kolkata](/colleges/iem-kolkata)** | Autonomous Private | ~2,950 | **6,400** | ₹1,75,000 |
| **[Heritage Institute of Tech (HITK)](/colleges/heritage-institute-of-technology)** | Autonomous Private | ~3,800 | **5,906** | ₹1,40,000 |
| **[Techno Main Salt Lake (TMSL)](/colleges/techno-main-salt-lake)** | Private College | ~5,100 | **8,900** | ₹1,25,000 |
| **[Haldia Institute of Tech (HIT)](/colleges/haldia-institute-of-technology)** | Autonomous Private | ~6,600 | **13,800** | ₹1,18,000 |
| **GCELT Kolkata** | Govt Engineering College | ~3,200 | **5,850** | ₹12,000 |

### Key Observations
- Candidates holding ranks under 1,000 have near-certain allocation into premier state university faculties (JU, KGEC).
- For ranks between 2,500 and 7,000, autonomous private colleges (IEM, Heritage) provide top-tier computing infrastructure with strong corporate recruitment footprints.
`,
  },
  {
    slug: 'jadavpur-university-vs-iem-kolkata-engineering',
    title: 'Jadavpur University (FET) vs IEM Kolkata: Engineering Cutoffs, Fees, Campus & Placement Comparison',
    description:
      'An objective, data-backed comparative analysis between West Bengals premier state engineering faculty and the top-ranked autonomous private engineering institute.',
    publishedAt: '2026-11-05T08:00:00Z',
    updatedAt: '2026-11-14T11:00:00Z',
    author: {
      name: 'Dr. Amitava K. Roy',
      title: 'Senior Admissions Analyst & Former Counselling Observer',
    },
    readTimeMinutes: 9,
    tags: ['JU vs IEM', 'College Comparison', 'Jadavpur University', 'IEM Kolkata'],
    heroImage: '/images/colleges/jadavpur-university-engineering.jpg',
    content: `## Jadavpur University FET vs IEM Kolkata: Head-to-Head

Choosing between [Jadavpur University Faculty of Engineering & Technology (FET)](/colleges/jadavpur-university-engineering) and [Institute of Engineering & Management (IEM Kolkata)](/colleges/iem-kolkata) is one of the most common decision points for high-ranking WBJEE students.

### Comparative Evaluation Matrix

| Metric | Jadavpur University (FET) | IEM Kolkata |
| :--- | :--- | :--- |
| **Institution Type** | State University Faculty (Autonomous) | UGC-Autonomous Private College (MAKAUT Affiliated) |
| **Campus Location** | Jadavpur & Salt Lake Campus, Kolkata | Sector V, Salt Lake Electronics Complex, Kolkata |
| **WBJEE Counselling Code** | **Code #001** | **Code #104** |
| **NIRF Engineering 2024** | **#10 in India** | **Rank Band 151–200 in India** |
| **NAAC Grade** | NAAC Grade A | NAAC Grade A |
| **Annual Tuition Fee** | **₹2,400 / year** (IT: ₹30,000/yr) | **₹1,75,000 / year** |
| **CSE Closing Rank (WBJEE)** | Round 1: ~65 \| Final: ~309 | Round 1: ~2,950 \| Final: ~6,400 |
| **Highest Reported Package** | ₹85.0 LPA | ₹72.0 LPA |
| **Average Package (CSE/IT)** | ₹15.5 LPA | ₹6.5 LPA – ₹7.2 LPA |
| **Primary Domicile Quota** | 100% West Bengal Domicile (B.Tech) | 90% WBJEE Centralized + 10% JEE Main |

### Verdict & Recommendation
- **Academic Merit & ROI**: For candidates with WBJEE ranks under 500, Jadavpur University offers unmatched return on investment and institutional prestige.
- **Corporate IT Ecosystem**: For candidates with ranks in the 3,000 to 7,000 range, IEM Kolkata provides prime proximity to Kolkata's Sector V IT corridor with robust corporate training cells.
`,
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return VERIFIED_ARTICLES.find((a) => a.slug === slug);
}
