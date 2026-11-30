import React from 'react';
import Link from 'next/link';
import { BookOpen, ShieldCheck, GraduationCap, Award, FileText, CheckCircle2 } from 'lucide-react';

export function AdmissionHandbookSection() {
  return (
    <section className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-10 lg:p-12 shadow-xs">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EAF2FF] border border-[#BFDBFE] text-[#1455B8] text-xs font-bold uppercase tracking-wider mb-3">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Official Admissions &amp; Counselling Handbook 2027</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#102A56] leading-tight">
            Complete Guide to West Bengal Engineering Admissions &amp; WBJEE Counselling
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#64748B] leading-relaxed">
            Essential regulatory frameworks, domicile verification criteria, Tuition Fee Waiver rules, and algorithmic choice-filling methodologies compiled from the West Bengal Joint Entrance Examinations Board (WBJEEB) and the Department of Higher Education.
          </p>
        </div>

        {/* 2-Column Grid of Educational Articles */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 pt-2 border-t border-[#E2E8F0]">

          {/* Module 1: WBJEE Counselling Architecture */}
          <article className="space-y-3">
            <div className="flex items-center gap-2.5 text-[#102A56]">
              <div className="w-8 h-8 rounded-lg bg-[#EAF2FF] flex items-center justify-center text-[#1455B8] shrink-0 font-bold text-xs">
                01
              </div>
              <h3 className="text-lg font-bold text-[#102A56]">
                WBJEE Centralized Counselling Architecture
              </h3>
            </div>
            <p className="text-sm text-[#475569] leading-relaxed">
              Admission into undergraduate engineering (B.Tech / B.E.) programs across West Bengal is governed through a centralized, single-window e-counselling process administered by the WBJEEB. Candidates participate based on their General Merit Rank (GMR), while Pharmacy Merit Rank (PMR) applies strictly to pharmaceutical programs.
            </p>
            <p className="text-sm text-[#475569] leading-relaxed">
              The counselling cycle comprises three structured stages: Round 1 (Initial Allotment), Round 2 (Upgradation Round), and the decentralized Mop-Up Round. Candidates allotted seats in Round 1 must complete physical reporting at designated reporting centers, pay the seat acceptance fee of ₹5,000, and declare their choice of &quot;Yes-Upgradation&quot; or &quot;No-Upgradation&quot;. Selecting &quot;Yes-Upgradation&quot; preserves the current allotment while enabling the student to be considered for higher-preference choices in subsequent rounds without forfeiture risk.
            </p>
            <div className="pt-2">
              <Link href="/guides/wbjee-2026-counselling-choice-filling-guide" className="text-sm font-semibold text-[#1455B8] hover:underline inline-flex items-center gap-1">
                Read Detailed Choice-Filling Methodology &rarr;
              </Link>
            </div>
          </article>

          {/* Module 2: Domicile Rules & Proforma Standards */}
          <article className="space-y-3">
            <div className="flex items-center gap-2.5 text-[#102A56]">
              <div className="w-8 h-8 rounded-lg bg-[#EAF2FF] flex items-center justify-center text-[#1455B8] shrink-0 font-bold text-xs">
                02
              </div>
              <h3 className="text-lg font-bold text-[#102A56]">
                West Bengal Domicile Quota &amp; Proforma Formats
              </h3>
            </div>
            <p className="text-sm text-[#475569] leading-relaxed">
              State government engineering colleges and state universities in West Bengal reserve 100% of seats for state domicile candidates, with limited exceptions for all-India seats in select university faculties. Candidates must establish domicile eligibility through official proformas authenticated by designated gazetted officers:
            </p>
            <ul className="text-sm text-[#475569] space-y-2 list-disc list-inside">
              <li>
                <strong>Proforma A1:</strong> Applicable to applicants who have resided continuously in West Bengal for at least 10 consecutive years as of December 31 of the preceding year. Must be certified by a BDO, SDO, District Magistrate, or municipal commissioner.
              </li>
              <li>
                <strong>Proforma A2:</strong> For students who have resided continuously in West Bengal for 10 years and passed or appeared in their Higher Secondary (10+2) examination from a recognized institution within West Bengal. Certified by the school principal or headmaster.
              </li>
              <li>
                <strong>Proforma B:</strong> Applicable to applicants whose parents are permanent residents of West Bengal with valid land ownership deeds, residential certificates, or municipal registration records.
              </li>
            </ul>
            <div className="pt-2">
              <Link href="/guides/wbjee-domicile-rules-proforma-explained" className="text-sm font-semibold text-[#1455B8] hover:underline inline-flex items-center gap-1">
                Download Proforma Templates &amp; Verification Rules &rarr;
              </Link>
            </div>
          </article>

          {/* Module 3: Tuition Fee Waiver (TFW) Scheme */}
          <article className="space-y-3">
            <div className="flex items-center gap-2.5 text-[#102A56]">
              <div className="w-8 h-8 rounded-lg bg-[#EAF2FF] flex items-center justify-center text-[#1455B8] shrink-0 font-bold text-xs">
                03
              </div>
              <h3 className="text-lg font-bold text-[#102A56]">
                Tuition Fee Waiver (TFW) Scheme Guidelines
              </h3>
            </div>
            <p className="text-sm text-[#475569] leading-relaxed">
              The AICTE Tuition Fee Waiver (TFW) scheme provides supernumerary seats up to 5% of the total approved intake per course in all participating technical institutions. TFW seats are awarded strictly based on WBJEE GMR rank among eligible applicants whose total annual family income from all sources does not exceed ₹2,50,000 (Rupees Two Lakh Fifty Thousand only).
            </p>
            <p className="text-sm text-[#475569] leading-relaxed">
              Students admitted under the TFW category are completely exempt from tuition fees for all four years of their B.Tech curriculum. Other auxiliary expenses, such as university registration charges, laboratory development fees, and examination fees, remain payable according to the institution&apos;s standard schedule.
            </p>
            <div className="pt-2">
              <Link href="/cutoffs" className="text-sm font-semibold text-[#1455B8] hover:underline inline-flex items-center gap-1">
                View TFW Opening &amp; Closing Cutoffs by College &rarr;
              </Link>
            </div>
          </article>

          {/* Module 4: Institutional Categorization */}
          <article className="space-y-3">
            <div className="flex items-center gap-2.5 text-[#102A56]">
              <div className="w-8 h-8 rounded-lg bg-[#EAF2FF] flex items-center justify-center text-[#1455B8] shrink-0 font-bold text-xs">
                04
              </div>
              <h3 className="text-lg font-bold text-[#102A56]">
                Institutional Classification in West Bengal
              </h3>
            </div>
            <p className="text-sm text-[#475569] leading-relaxed">
              Engineering colleges participating in WBJEE admissions fall under distinct administrative categories, each with characteristic fee scales, faculty governance structures, and curriculum autonomy:
            </p>
            <ul className="text-sm text-[#475569] space-y-2 list-disc list-inside">
              <li>
                <strong>State Universities:</strong> Prestigious institutions such as Jadavpur University (FET) and Maulana Abul Kalam Azad University of Technology (MAKAUT In-Campus). Characterized by state-subsidized fees (₹10,000 total 4-year tuition at JU), high research output, and top-percentile GMR closing cutoffs.
              </li>
              <li>
                <strong>Government Engineering Colleges:</strong> State-funded institutions including Kalyani Government Engineering College (KGEC) and Jalpaiguri Government Engineering College (JGEC). Offer regulated fees (₹12,000 to ₹24,000 per year) and high return on investment.
              </li>
              <li>
                <strong>Autonomous Private Colleges:</strong> Established institutes such as IEM Kolkata, Heritage Institute of Technology, and Haldia Institute of Technology. Possess academic autonomy under MAKAUT to update course syllabi according to modern industry requirements.
              </li>
            </ul>
            <div className="pt-2">
              <Link href="/colleges" className="text-sm font-semibold text-[#1455B8] hover:underline inline-flex items-center gap-1">
                Explore Directory of All 20 Verified Institutions &rarr;
              </Link>
            </div>
          </article>

          {/* Module 5: Engineering Disciplines & Specializations */}
          <article className="space-y-3">
            <div className="flex items-center gap-2.5 text-[#102A56]">
              <div className="w-8 h-8 rounded-lg bg-[#EAF2FF] flex items-center justify-center text-[#1455B8] shrink-0 font-bold text-xs">
                05
              </div>
              <h3 className="text-lg font-bold text-[#102A56]">
                Branch Selection: Core vs. Computing Disciplines
              </h3>
            </div>
            <p className="text-sm text-[#475569] leading-relaxed">
              Selecting the appropriate engineering branch requires balancing individual academic aptitude, long-term industry demand, and postgraduate research ambitions. In West Bengal, Computer Science &amp; Engineering (CSE) and Information Technology (IT) command the most competitive WBJEE closing ranks, followed closely by Electronics &amp; Communication Engineering (ECE) and Electrical Engineering (EE).
            </p>
            <p className="text-sm text-[#475569] leading-relaxed">
              Emerging interdisciplinary specializations—including Artificial Intelligence &amp; Machine Learning (CSE-AIML), Data Science (CSE-DS), Cyber Security, and Internet of Things (IoT)—offer focused curricula designed for specialized technology roles. Traditional core disciplines such as Mechanical, Civil, and Chemical Engineering provide versatile foundations for public sector undertakings (PSUs), infrastructure development, and GATE-based higher studies.
            </p>
            <div className="pt-2">
              <Link href="/courses" className="text-sm font-semibold text-[#1455B8] hover:underline inline-flex items-center gap-1">
                Compare 50+ Engineering Programs &amp; Curricula &rarr;
              </Link>
            </div>
          </article>

          {/* Module 6: Accreditation & Quality Standards */}
          <article className="space-y-3">
            <div className="flex items-center gap-2.5 text-[#102A56]">
              <div className="w-8 h-8 rounded-lg bg-[#EAF2FF] flex items-center justify-center text-[#1455B8] shrink-0 font-bold text-xs">
                06
              </div>
              <h3 className="text-lg font-bold text-[#102A56]">
                Accreditation Standards: AICTE, NAAC &amp; NBA
              </h3>
            </div>
            <p className="text-sm text-[#475569] leading-relaxed">
              Before finalizing institutional choices, candidates must verify accreditation credentials across three statutory agencies:
            </p>
            <ul className="text-sm text-[#475569] space-y-2 list-disc list-inside">
              <li>
                <strong>AICTE Approval:</strong> Mandatory statutory authorization granting legal validity to technical degrees across India. All institutions listed on BengalCampus hold current AICTE Letters of Approval.
              </li>
              <li>
                <strong>NBA Tier-I &amp; Tier-II Accreditation:</strong> Program-specific accreditation. Tier-I programs adhere to the international Washington Accord, enabling global equivalence and international engineering license recognition.
              </li>
              <li>
                <strong>NAAC Grading:</strong> Institutional quality assessment ranging from A++ to C based on faculty qualifications, research citations, physical laboratories, and governance transparency.
              </li>
            </ul>
            <div className="pt-2">
              <Link href="/guides/how-to-verify-aicte-naac-nba-accreditation" className="text-sm font-semibold text-[#1455B8] hover:underline inline-flex items-center gap-1">
                Learn How to Verify Accreditation Gazettes &rarr;
              </Link>
            </div>
          </article>

          {/* Module 7: State Scholarships & Financial Aid */}
          <article className="space-y-3">
            <div className="flex items-center gap-2.5 text-[#102A56]">
              <div className="w-8 h-8 rounded-lg bg-[#EAF2FF] flex items-center justify-center text-[#1455B8] shrink-0 font-bold text-xs">
                07
              </div>
              <h3 className="text-lg font-bold text-[#102A56]">
                West Bengal Government Scholarships &amp; Credit Cards
              </h3>
            </div>
            <p className="text-sm text-[#475569] leading-relaxed">
              Eligible engineering students in West Bengal can access robust state-sponsored financial assistance frameworks:
            </p>
            <ul className="text-sm text-[#475569] space-y-2 list-disc list-inside">
              <li>
                <strong>Swami Vivekananda Merit-cum-Means (SVMCM):</strong> Provides ₹60,000 annually to meritorious students who achieve at least 60% aggregate marks in their 10+2 examinations and whose family income is below ₹2.5 Lakh per annum.
              </li>
              <li>
                <strong>West Bengal Student Credit Card (WBSCC):</strong> Offers collateral-free education financing up to ₹10 Lakhs at a concessional 4% simple interest rate, backed by the Government of West Bengal, with a 15-year repayment moratorium following graduation.
              </li>
              <li>
                <strong>OASIS &amp; Aikyashree:</strong> Dedicated post-matric scholarship programs for SC, ST, OBC, and minority scholars to support living expenses and laboratory fees.
              </li>
            </ul>
            <div className="pt-2">
              <Link href="/guides/wb-scholarships-svmcm-credit-card-guide" className="text-sm font-semibold text-[#1455B8] hover:underline inline-flex items-center gap-1">
                Complete SVMCM &amp; WBSCC Application Guide &rarr;
              </Link>
            </div>
          </article>

          {/* Module 8: Deterministic Choice Filling Strategy */}
          <article className="space-y-3">
            <div className="flex items-center gap-2.5 text-[#102A56]">
              <div className="w-8 h-8 rounded-lg bg-[#EAF2FF] flex items-center justify-center text-[#1455B8] shrink-0 font-bold text-xs">
                08
              </div>
              <h3 className="text-lg font-bold text-[#102A56]">
                Algorithmic Choice-Filling Principles &amp; Risk Mitigation
              </h3>
            </div>
            <p className="text-sm text-[#475569] leading-relaxed">
              A mathematically structured choice list eliminates common admission traps such as accidental seat locking or suboptimal seat allocation. BengalCampus recommends partitioning your preference sheet into three deterministic tiers:
            </p>
            <ul className="text-sm text-[#475569] space-y-2 list-disc list-inside">
              <li>
                <strong>Ambitious Tier (Top 20% of Choices):</strong> High-demand colleges and branches where previous closing ranks were 10% to 25% higher than your GMR rank. Provides exposure to potential cutoff shifts during decentralized mop-up rounds.
              </li>
              <li>
                <strong>Realistic Targets (Middle 50% of Choices):</strong> Colleges with historical closing cutoffs within ±10% of your merit score across Round 1 and Round 2 over the past three admission cycles.
              </li>
              <li>
                <strong>Safety Anchor (Bottom 30% of Choices):</strong> Established institutions where closing ranks have historically exceeded your rank by at least 1.25×, ensuring you secure an accredited admission seat regardless of annual candidate volume fluctuations.
              </li>
            </ul>
            <div className="pt-2">
              <Link href="/wbjee-predictor" className="text-sm font-semibold text-[#1455B8] hover:underline inline-flex items-center gap-1">
                Simulate Your Choices with the WBJEE Predictor &rarr;
              </Link>
            </div>
          </article>

          {/* Module 9: Reservation Quotas & Statutory Percentage Breakdown */}
          <article className="space-y-3">
            <div className="flex items-center gap-2.5 text-[#102A56]">
              <div className="w-8 h-8 rounded-lg bg-[#EAF2FF] flex items-center justify-center text-[#1455B8] shrink-0 font-bold text-xs">
                09
              </div>
              <h3 className="text-lg font-bold text-[#102A56]">
                Statutory Reservation Quotas &amp; Seat Distribution
              </h3>
            </div>
            <p className="text-sm text-[#475569] leading-relaxed">
              In government engineering colleges, state universities, and government-aided institutions across West Bengal, seat reservations comply strictly with Department of Higher Education statutory notifications:
            </p>
            <ul className="text-sm text-[#475569] space-y-2 list-disc list-inside">
              <li>
                <strong>Scheduled Caste (SC):</strong> 22% of approved intake in state-subsidized institutions. Candidates must present caste certificates issued by Sub-Divisional Officers or the District Welfare Officer (Kolkata).
              </li>
              <li>
                <strong>Scheduled Tribe (ST):</strong> 6% of seats reserved exclusively for ST candidates possessing certificates authenticated by competent district authorities.
              </li>
              <li>
                <strong>Other Backward Classes (OBC-A &amp; OBC-B):</strong> 10% for OBC-A and 7% for OBC-B categories, subject to valid Non-Creamy Layer (NCL) certificates issued in the financial year of admission.
              </li>
              <li>
                <strong>Persons with Disabilities (PwD) &amp; EWS:</strong> 5% horizontal reservation for benchmark disabilities and up to 10% for Economically Weaker Sections in designated participating institutions.
              </li>
            </ul>
            <div className="pt-2">
              <Link href="/admissions/eligibility" className="text-sm font-semibold text-[#1455B8] hover:underline inline-flex items-center gap-1">
                View Full State Eligibility &amp; Reservation Rules &rarr;
              </Link>
            </div>
          </article>

          {/* Module 10: Document Verification Checklist */}
          <article className="space-y-3">
            <div className="flex items-center gap-2.5 text-[#102A56]">
              <div className="w-8 h-8 rounded-lg bg-[#EAF2FF] flex items-center justify-center text-[#1455B8] shrink-0 font-bold text-xs">
                10
              </div>
              <h3 className="text-lg font-bold text-[#102A56]">
                Mandatory Physical Verification Document Checklist
              </h3>
            </div>
            <p className="text-sm text-[#475569] leading-relaxed">
              All candidates allotted a seat during WBJEE centralized counselling must report to designated physical Reporting Centers (RC) with original documents and self-attested photocopies:
            </p>
            <ul className="text-sm text-[#475569] space-y-2 list-disc list-inside">
              <li>
                <strong>WBJEE Rank Card &amp; Provisional Allotment Letter:</strong> Downloaded directly from the official wbjeeb.nic.in candidate portal.
              </li>
              <li>
                <strong>Age Proof &amp; Academic Marksheets:</strong> Class 10 Admit Card or Birth Certificate, along with Class 10 and Class 12 original mark sheets indicating mandatory physics, mathematics, and chemistry/technical subject scores.
              </li>
              <li>
                <strong>Domicile &amp; Income Proof:</strong> Original Proforma A1, A2, or B signed by designated officials, and Income Certificate issued on or after April 1 of the current financial year for TFW claimants.
              </li>
              <li>
                <strong>Seat Acceptance Voucher:</strong> Proof of ₹5,000 provisional seat acceptance fee payment processed via the official payment gateway.
              </li>
            </ul>
            <div className="pt-2">
              <Link href="/guides" className="text-sm font-semibold text-[#1455B8] hover:underline inline-flex items-center gap-1">
                Browse Complete Physical Verification Guidelines &rarr;
              </Link>
            </div>
          </article>

          {/* Module 11: Decentralized Mop-Up Counselling Dynamics */}
          <article className="space-y-3">
            <div className="flex items-center gap-2.5 text-[#102A56]">
              <div className="w-8 h-8 rounded-lg bg-[#EAF2FF] flex items-center justify-center text-[#1455B8] shrink-0 font-bold text-xs">
                11
              </div>
              <h3 className="text-lg font-bold text-[#102A56]">
                Decentralized &amp; Institutional Mop-Up Rounds
              </h3>
            </div>
            <p className="text-sm text-[#475569] leading-relaxed">
              Following the conclusion of centralized e-counselling rounds, individual state universities (including Jadavpur University and MAKAUT) and government engineering colleges publish vacancy matrices for decentralized spot rounds. These institutional rounds are conducted independently on campus grounds.
            </p>
            <p className="text-sm text-[#475569] leading-relaxed">
              Participation requires fresh registration on the respective college&apos;s administrative portal. Merit ordering remains strictly bound to WBJEE GMR ranks. Candidates who secured an earlier seat in private colleges often upgrade to top government institutions during these decentralized phases as unfulfilled seats are released.
            </p>
            <div className="pt-2">
              <Link href="/cutoffs" className="text-sm font-semibold text-[#1455B8] hover:underline inline-flex items-center gap-1">
                Analyze Historical Decentralized Cutoff Shifts &rarr;
              </Link>
            </div>
          </article>

          {/* Module 12: Autonomous vs Affiliated Academic Curricula */}
          <article className="space-y-3">
            <div className="flex items-center gap-2.5 text-[#102A56]">
              <div className="w-8 h-8 rounded-lg bg-[#EAF2FF] flex items-center justify-center text-[#1455B8] shrink-0 font-bold text-xs">
                12
              </div>
              <h3 className="text-lg font-bold text-[#102A56]">
                Academic Curricula: Autonomous vs. Affiliated
              </h3>
            </div>
            <p className="text-sm text-[#475569] leading-relaxed">
              A key distinction when selecting engineering colleges in West Bengal is the degree of curriculum autonomy:
            </p>
            <ul className="text-sm text-[#475569] space-y-2 list-disc list-inside">
              <li>
                <strong>UGC-Autonomous Colleges:</strong> Institutions such as IEM Kolkata, Heritage Institute of Technology, and Haldia Institute of Technology design their own academic syllabi, conduct continuous internal assessments, and introduce contemporary technical subjects (cloud computing, robotics, generative AI) without waiting for university-wide curriculum revisions.
              </li>
              <li>
                <strong>MAKAUT-Affiliated Colleges:</strong> Follow centralized academic schedules, unified semester examinations, and standard evaluation schemes established directly by Maulana Abul Kalam Azad University of Technology.
              </li>
              <li>
                <strong>Degree Conformance:</strong> Degrees for both categories are formally conferred under the seal of the affiliating university, ensuring universal recognition for postgraduate studies, GATE, UPSC, and overseas university admissions.
              </li>
            </ul>
            <div className="pt-2">
              <Link href="/guides/autonomous-vs-makaut-affiliated-colleges" className="text-sm font-semibold text-[#1455B8] hover:underline inline-flex items-center gap-1">
                Read Autonomous vs Affiliated Comparison Guide &rarr;
              </Link>
            </div>
          </article>

        </div>

        {/* Provenance & Regulatory Footnote */}
        <div className="mt-10 pt-6 border-t border-[#E2E8F0] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#64748B]">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#0F8B70] shrink-0" />
            <span>Compiled in compliance with WBJEEB 2026–2027 Information Bulletins &amp; AICTE Approval Process Handbooks.</span>
          </div>
          <div>
            <span>Official Central Portal: <a href="https://wbjeeb.nic.in" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#1455B8] hover:underline">wbjeeb.nic.in</a></span>
          </div>
        </div>

      </div>
    </section>
  );
}

export default AdmissionHandbookSection;
