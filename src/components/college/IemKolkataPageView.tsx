import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { College } from '@/types/college';
import { CollegeCutoffRecord } from '@/data/cutoffs';
import { CollegeGallery } from '@/components/CollegeGallery';
import { CollegeCard } from '@/components/CollegeCard';
import { CollegeCounsellingCard } from '@/components/college/CollegeCounsellingCard';
import { LeadCaptureForm } from '@/components/LeadCaptureForm';
import {
  MapPin,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
  AlertCircle,
  BookOpen,
  ArrowRight,
  ChevronRight,
  Home,
  Coins,
  Award,
  Building2,
  Library,
  Wifi,
  HelpCircle,
  Calendar,
  Phone,
  Mail,
  GraduationCap,
} from 'lucide-react';

export interface IemFaqItem {
  question: string;
  answer: string;
}

export const IEM_KOLKATA_FAQS: IemFaqItem[] = [
  {
    question: 'What is the four-year B.Tech fee at IEM Kolkata?',
    answer:
      'Based on the published B.Tech fee schedule for IEM Kolkata, total 4-year (8-semester) institutional tuition is ₹9,45,000. Semester 1 is ₹1,40,000 (including ₹25,000 one-time admission fee and ₹10,000 refundable caution deposit), and Semesters 2 through 8 are ₹1,15,000 per semester. Year 1 totals ₹2,55,000 and Years 2–4 are ₹2,30,000/year. University examination fees, uniform (₹6,500), medical fee (₹1,000), and optional hostel/PG charges are separate. Students should confirm the final 2027 payable amount on their official iemcrp.com demand letter.',
  },
  {
    question: 'What is the IEM Kolkata CSE fee?',
    answer:
      'For B.Tech Computer Science & Engineering (CSE) and allied computing specializations, the published 4-year institutional fee is ₹9,45,000 (₹1,40,000 in Semester 1 and ₹1,15,000 per semester from Semesters 2 to 8), excluding examination fees, uniform, and accommodation.',
  },
  {
    question: 'How can I get admission to IEM Kolkata?',
    answer:
      'B.Tech admission at IEM Kolkata is governed by merit through the IEMJEE entrance examination (free registration at exam.iem.edu.in) alongside meeting Class 10 and Class 12 PCM eligibility thresholds. Historical WBJEE Code #104 and JEE Main quota benchmarks are also referenced, and high WBJEE/JEE Main rankers may qualify for merit tuition-fee waivers. All applications and admissions must be completed through official IEM channels.',
  },
  {
    question: 'What is the IEM Kolkata admission process for 2027?',
    answer:
      'The 2027 admission workflow involves: (1) verifying Class 10/12 PCM branch eligibility, (2) registering for free at exam.iem.edu.in for IEMJEE 2027, (3) appearing in Online CBT rolling slots or the Offline pen-and-paper exam (scheduled April 3, 2027 in Kolkata), (4) receiving rank/scorecard, (5) attending institutional counselling and document verification at Ashram Building, Salt Lake Sector V, and (6) paying the Semester 1 / seat booking fee via official banking channels.',
  },
  {
    question: 'Does IEM Kolkata accept WBJEE?',
    answer:
      'IEM Kolkata holds WBJEEB Institute Code 104 and has extensive historical WBJEE closing rank archives. For the 2027 B.Tech cycle, seat allotment is conducted primarily via IEMJEE 2027, while high WBJEE ranks qualify eligible candidates for merit-based tuition fee waivers and scholarships. Candidates should verify any state counselling participation directly on wbjeeb.nic.in and iem.edu.in.',
  },
  {
    question: 'Does IEM Kolkata accept JEE Main?',
    answer:
      'Yes, IEM Kolkata references NTA JEE Main ranks for its All-India quota / merit scholarship evaluation alongside IEMJEE 2027. Historical JEE Main CRL closing ranks for CSE have ranged between ~28,000 and ~36,000.',
  },
  {
    question: 'What is IEMJEE?',
    answer:
      'IEMJEE (IEM Joint Entrance Examination) is the official entrance exam conducted by the IEM-UEM Group for B.Tech and B.Tech Lateral Entry admissions. Registration at exam.iem.edu.in carries ₹0 application fee. For 2027, the exam pattern comprises 90 MCQs (30 Physics, 30 Chemistry, 30 Mathematics) with +4/−1 marking for a total of 360 marks, conducted in Online CBT (2 hours) and Offline (April 3, 2027, 3 hours) modes.',
  },
  {
    question: 'What is the WBJEE cutoff for IEM Kolkata?',
    answer:
      'In historical WBJEE centralized e-counselling archives (Institute Code 104), General category closing ranks ranged around 2,914 (Round 1) to 4,620 (Final Round) for CSE, ~4,280–6,100 for CSE (AI & ML), ~5,240–7,835 for IT, ~6,820–9,850 for ECE, and ~1,450–1,850 for CSE (TFW). Historical ranks are for reference only and do not guarantee future cutoffs.',
  },
  {
    question: 'What are the placement opportunities at IEM Kolkata?',
    answer:
      'According to the NIRF 2026 statutory filing (2024–25 graduating UG 4-year cohort), 787 out of 907 graduates were placed (86.8%) with an audited median package of ₹6.00 LPA, while 102 opted for higher studies. Core CSE/IT average salary is reported around ₹6.80 LPA, while headline peak offers (up to ₹72 LPA international / ₹32 LPA domestic) represent isolated individual outliers. Key recruiters include TCS, Cognizant, PwC India, Oracle, Adobe, Infosys, Capgemini, and Wipro.',
  },
  {
    question: 'Does IEM Kolkata provide hostel facilities?',
    answer:
      'IEM Kolkata does not have on-campus residential hostel buildings inside its compact Salt Lake Sector V academic complex (Ashram Building). The institution facilitates separate off-campus residential hostel arrangements for boys and girls (exact current Salt Lake hostel charges require confirmation from the IEM office), and most outstation students also choose private PGs and external student hostels within 1–3 km in Salt Lake Sector V, Karunamoyee, and New Town (typically ₹8,000–₹12,000/month with meals).',
  },
  {
    question: 'Where is IEM Salt Lake located?',
    answer:
      'IEM Kolkata is located at Ashram Building, GN-34/2, Sector V, Salt Lake Electronics Complex, Kolkata – 700091, West Bengal (alongside Management House at D-1, Sector V and the Gurukul campus). It sits inside Kolkata’s primary IT hub near Sector V Metro and Karunamoyee.',
  },
  {
    question: 'Is IEM Kolkata a private or government college?',
    answer:
      'IEM Kolkata is an AICTE-approved, UGC-autonomous private engineering institution established in 1989. It is not a government-funded state engineering college.',
  },
  {
    question: 'Which university is associated with IEM Kolkata?',
    answer:
      'IEM Kolkata operates as an autonomous institution with degrees conferred via the University of Engineering & Management (UEM), Kolkata (having transitioned from its historical MAKAUT affiliation).',
  },
  {
    question: 'What courses are available at IEM Kolkata?',
    answer:
      'IEM Kolkata offers 4-year B.Tech programs in CSE, CSE (AI & ML), CSE (AI), CSE (Data Science), CSE (IoT), CSE (Cyber Security), CSBS, IT, ECE, EE, and Mechanical Engineering, as well as M.Tech, MBA, MCA, BBA, and BCA programs.',
  },
  {
    question: 'What is the campus area of IEM Kolkata?',
    answer:
      'IEM Kolkata operates as a compact, multi-building urban vertical campus in Salt Lake Sector V (Ashram Building, Management House, and Gurukul). Exact official campus acreage is not published on iem.edu.in and therefore cannot be verified as a single official acre figure; unlike large suburban residential campuses, its footprint is built vertically inside the IT corridor.',
  },
  {
    question: 'What is the difference between IEM and UEM?',
    answer:
      'IEM Salt Lake (est. 1989) is the flagship autonomous engineering and management campus located in Salt Lake Sector V, Kolkata. UEM Kolkata is a State Private University located in New Town, Action Area III. Both belong to the IEM-UEM educational group; UEM serves as the degree-conferring university while specific B.Tech specializations and seats are distributed across the Salt Lake and New Town campuses.',
  },
];

interface IemKolkataPageViewProps {
  college: College;
  cutoffs: CollegeCutoffRecord[];
  relatedColleges: College[];
}

export function IemKolkataPageView({
  college,
  cutoffs,
  relatedColleges,
}: IemKolkataPageViewProps) {
  const tocItems = [
    { id: 'overview', label: 'Overview' },
    { id: 'courses', label: 'Courses' },
    { id: 'admission-process', label: 'Admission Process' },
    { id: 'fees-structure', label: 'Fees Structure' },
    { id: 'wbjee-cutoff', label: 'WBJEE Cutoff' },
    { id: 'placements', label: 'Placements' },
    { id: 'campus', label: 'Campus' },
    { id: 'hostel', label: 'Hostel' },
    { id: 'eligibility', label: 'Eligibility' },
    { id: 'scholarships', label: 'Scholarships' },
    { id: 'faqs', label: 'FAQs' },
  ];

  const primaryImage = college.campusImageUrl || '/images/colleges/iem-kolkata.jpg';
  const totalVerifiedIntake = college.programs.reduce((acc, p) => acc + (p.intakeEst || 0), 0);

  return (
    <div className="bg-[#FAFBFD] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-8 space-y-6">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#6a6a6a] overflow-x-auto no-scrollbar">
          <Link href="/" className="hover:text-[#1455B8] flex items-center gap-1 whitespace-nowrap">
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <Link href="/colleges" className="hover:text-[#1455B8] whitespace-nowrap">
            Colleges
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <span className="text-[#102A56] font-semibold whitespace-nowrap">IEM Kolkata</span>
        </nav>

        {/* Full-Width Hero Header (Campus Image + Single H1 + Answer-First Intro + Snapshot) */}
        <section
          style={{ borderRadius: '14px', border: '1px solid #dddddd' }}
          className="bg-white shadow-xs overflow-hidden"
        >
          <div className="relative h-48 sm:h-72 md:h-80 w-full bg-slate-900">
            <Image
              src={primaryImage}
              alt="Institute of Engineering and Management (IEM) Kolkata Salt Lake Sector V campus building"
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1200px"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#102A56]/80 via-[#102A56]/20 to-transparent" />
            <div className="absolute bottom-3 left-4 right-4 flex flex-wrap items-center justify-between gap-2 text-white text-xs">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/55 backdrop-blur-sm border border-white/20 font-medium">
                <MapPin className="w-3.5 h-3.5 text-sky-300 shrink-0" />
                <span>Salt Lake Sector V, Kolkata • WBJEE Code #{college.wbjeebCode}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0F8B70] text-white font-bold">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Verified 2027 Profile</span>
              </span>
            </div>
          </div>

          <div className="p-5 sm:p-7 space-y-5">
            <div className="space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#1455B8]">
                BengalCampus Independent College Guide · Est. 1989
              </p>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-extrabold text-[#102A56] tracking-tight leading-tight">
                IEM Kolkata: Admission 2027, Fees, Cutoff, Courses &amp; Placements
              </h1>
              <p className="text-sm sm:text-base text-[#3f3f3f] leading-relaxed max-w-4xl">
                The <strong>Institute of Engineering &amp; Management (IEM), Kolkata</strong> is an AICTE-approved, UGC-autonomous private engineering institute in Salt Lake Sector V, Kolkata, with degrees conferred via the University of Engineering &amp; Management (UEM), Kolkata. IEM offers 4-year B.Tech programs alongside MBA, MCA, BBA, and BCA degrees. Undergraduate B.Tech admissions for 2027 run primarily through the free{' '}
                <Link href="/iemjee" className="text-[#1455B8] font-semibold underline">
                  IEMJEE 2027
                </Link>{' '}
                entrance test, with historical WBJEE (Code #104) and JEE Main merit benchmarks.
              </p>
            </div>

            {/* Key Quick-Answer Snapshot Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="p-3.5 rounded-xl bg-[#FAFBFD] border border-[#E2E8F0]">
                <span className="text-[#6a6a6a] block font-medium">4-Year B.Tech Tuition</span>
                <strong className="text-base sm:text-lg font-extrabold text-[#1455B8] block mt-0.5">₹9,45,000</strong>
                <span className="text-[#6a6a6a] text-xs block">Yr 1: ₹2.55L · Yrs 2–4: ₹2.30L/yr</span>
              </div>
              <div className="p-3.5 rounded-xl bg-[#FAFBFD] border border-[#E2E8F0]">
                <span className="text-[#6a6a6a] block font-medium">2027 Admission Route</span>
                <strong className="text-base sm:text-lg font-extrabold text-[#102A56] block mt-0.5">IEMJEE 2027</strong>
                <span className="text-[#6a6a6a] text-xs block">₹0 Exam Fee · WBJEE #104</span>
              </div>
              <div className="p-3.5 rounded-xl bg-[#FAFBFD] border border-[#E2E8F0]">
                <span className="text-[#6a6a6a] block font-medium">NIRF Median Package</span>
                <strong className="text-base sm:text-lg font-extrabold text-[#0B7A62] block mt-0.5">₹6.00 LPA</strong>
                <span className="text-[#6a6a6a] text-xs block">NIRF 2026 (86.8% Placed)</span>
              </div>
              <div className="p-3.5 rounded-xl bg-[#FAFBFD] border border-[#E2E8F0]">
                <span className="text-[#6a6a6a] block font-medium">Degree &amp; Approval</span>
                <strong className="text-base sm:text-lg font-extrabold text-[#102A56] block mt-0.5">UEM / AICTE</strong>
                <span className="text-[#6a6a6a] text-xs block">Autonomous · NIRF 151–200</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="https://exam.iem.edu.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-slate-50 text-[#102A56] text-xs sm:text-sm font-bold border border-[#dddddd] transition-colors"
              >
                <span>Official IEMJEE Portal</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#1455B8]" />
              </a>
              <Link
                href="/compare/iem-kolkata-vs-heritage"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#EAF2FF] text-[#1455B8] text-xs sm:text-sm font-bold hover:bg-[#D8E6FF] transition-colors"
              >
                <span>Compare IEM vs Heritage</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Responsive Sticky Table of Contents */}
        <nav
          aria-label="Table of Contents"
          className="sticky top-20 z-20 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-2.5 bg-white/95 backdrop-blur-md border-y border-[#E2E8F0] shadow-xs"
        >
          <div className="max-w-7xl mx-auto flex items-center gap-2 overflow-x-auto no-scrollbar text-xs font-semibold text-[#3f3f3f]">
            <span className="text-[#102A56] font-bold whitespace-nowrap pr-1 hidden sm:inline">Contents:</span>
            {tocItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="px-3.5 py-2 rounded-lg bg-slate-50 hover:bg-[#EAF2FF] hover:text-[#1455B8] border border-slate-200/80 transition-colors whitespace-nowrap min-h-[36px] flex items-center"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>

        {/* 2-Column Split (Overview + Courses on Left | IEM Kolkata Counselling Form on Right; Mobile Form First) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Right Form Column (Mobile: Top Priority; Desktop: Right Column matched in height to Overview + Courses) */}
          <aside id="counselling-desk" className="lg:col-span-5 order-first lg:order-last scroll-mt-24">
            <LeadCaptureForm
              id="iem-counselling-top"
              sourceCtaId="iem-kolkata-profile-top"
              headline="IEM Kolkata Counselling"
              subheadline="Independent guidance on IEMJEE 2027, branch eligibility & WBJEE alternatives."
            />
          </aside>

          {/* Left Column (7 cols): Overview + Courses (matched height with form — zero blank space) */}
          <div className="lg:col-span-7 order-last lg:order-first space-y-8">
            {/* 1. OVERVIEW */}
            <section id="overview" className="bg-white rounded-2xl p-5 sm:p-7 border border-[#dddddd] shadow-xs space-y-5 scroll-mt-36">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#eeeeee] pb-3">
                <h2 className="font-heading font-extrabold text-xl text-[#102A56]">
                  IEM Kolkata Overview
                </h2>
                <a
                  href="https://iem.edu.in/about-iem/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#1455B8] hover:underline font-semibold inline-flex items-center gap-1"
                >
                  <span>Official iem.edu.in</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="space-y-3 text-sm text-[#3f3f3f] leading-relaxed">
                <p>
                  Established in 1989 in Salt Lake Electronics Complex (Sector V), IEM Kolkata is one of West Bengal’s oldest private autonomous engineering institutions. It holds AICTE approval, UGC autonomous status, NBA accreditation for core branches (CSE, IT, ECE, EE), and a NIRF 2024 Engineering placement in the 151–200 rank band.
                </p>
                <div className="p-4 rounded-xl bg-[#EAF2FF] border-l-4 border-[#1455B8] space-y-1.5 text-xs sm:text-sm">
                  <strong className="text-[#102A56] block font-bold">
                    IEM Salt Lake vs UEM New Town — Important Distinction
                  </strong>
                  <p className="text-[#222222] leading-relaxed">
                    <strong>IEM Salt Lake</strong> (Ashram Building GN-34/2 &amp; Management House D-1, Sector V, Kolkata 700091) is the flagship autonomous engineering and management campus established in 1989. <strong>UEM Kolkata</strong> (University of Engineering &amp; Management) is a State Private University situated in New Town (Action Area III). Both operate under the IEM-UEM Group; UEM Kolkata serves as the degree-conferring university for IEM Kolkata (replacing historical MAKAUT affiliation), while specific B.Tech branches and seats are split across the Salt Lake and New Town campuses.
                  </p>
                </div>
              </div>

              <div className="overflow-x-auto rounded-xl border border-[#dddddd]">
                <table className="w-full text-left text-xs sm:text-sm">
                  <tbody className="divide-y divide-[#eeeeee]">
                    <tr>
                      <th className="py-2.5 px-3.5 bg-[#FAFBFD] font-semibold text-[#102A56] w-2/5">Institution Type</th>
                      <td className="py-2.5 px-3.5 text-[#222222]">Private, UGC-Autonomous (Est. 1989)</td>
                    </tr>
                    <tr>
                      <th className="py-2.5 px-3.5 bg-[#FAFBFD] font-semibold text-[#102A56]">Degree Conferral &amp; Approval</th>
                      <td className="py-2.5 px-3.5 text-[#222222]">UEM Kolkata (previously MAKAUT) · AICTE Approved</td>
                    </tr>
                    <tr>
                      <th className="py-2.5 px-3.5 bg-[#FAFBFD] font-semibold text-[#102A56]">NAAC &amp; NIRF Status</th>
                      <td className="py-2.5 px-3.5 text-[#222222]">{college.naacGrade} · NIRF {college.nirfRankEngineering2024}</td>
                    </tr>
                    <tr>
                      <th className="py-2.5 px-3.5 bg-[#FAFBFD] font-semibold text-[#102A56]">WBJEEB Code</th>
                      <td className="py-2.5 px-3.5 font-mono font-bold text-[#1455B8]">#{college.wbjeebCode} (Archive &amp; Waiver Benchmark)</td>
                    </tr>
                    <tr>
                      <th className="py-2.5 px-3.5 bg-[#FAFBFD] font-semibold text-[#102A56]">Primary Location</th>
                      <td className="py-2.5 px-3.5 text-[#222222]">{college.address}, {college.city} - {college.pincode}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        </div>

        {/* Full-Width Sections Below (Zero Right-Side Blank Space on Desktop) */}
        <div className="space-y-8">
            {/* 2. COURSES AND BRANCHES */}
            <section id="courses" className="bg-white rounded-2xl p-5 sm:p-7 border border-[#dddddd] shadow-xs space-y-5 scroll-mt-36">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#eeeeee] pb-3">
                <div>
                  <h2 className="font-heading font-extrabold text-xl text-[#102A56]">
                    Courses and B.Tech Branches
                  </h2>
                  <p className="text-xs text-[#6a6a6a]">
                    Verified 4-year B.Tech disciplines ({totalVerifiedIntake.toLocaleString('en-IN')} listed Salt Lake core/allied intake) · Degrees conferred by UEM Kolkata
                  </p>
                </div>
                <Link href="/courses" className="text-xs font-bold text-[#1455B8] hover:underline">
                  Explore All B.Tech Courses →
                </Link>
              </div>

              {/* Mobile Cards */}
              <div className="space-y-3 md:hidden">
                {college.programs.map((prog) => (
                  <div key={prog.slug} className="p-3.5 rounded-xl border border-[#dddddd] bg-[#FAFBFD] space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-bold text-sm text-[#102A56] leading-snug">{prog.name}</h3>
                      <span
                        className={`text-xs font-bold px-2 py-0.5 rounded-full shrink-0 ${
                          prog.nbaAccredited
                            ? 'bg-[#0F8B70] text-white'
                            : 'bg-white text-[#6a6a6a] border border-[#dddddd]'
                        }`}
                      >
                        {prog.nbaAccredited ? 'NBA' : 'AICTE'}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs text-[#3f3f3f]">
                      <span>Duration: <strong>4 Years</strong></span>
                      <span>Est. Intake: <strong>{prog.intakeEst || 'Per AICTE'}</strong></span>
                      <span>Route: <strong>IEMJEE 2027</strong></span>
                      <span>Degree: <strong>UEM Kolkata</strong></span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Desktop Table */}
              <div className="hidden md:block overflow-x-auto rounded-xl border border-[#dddddd]">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#f7f7f7] border-b border-[#dddddd] text-[#102A56] uppercase font-bold">
                    <tr>
                      <th className="py-3 px-3.5">B.Tech Branch</th>
                      <th className="py-3 px-3.5">Duration</th>
                      <th className="py-3 px-3.5">Est. Intake</th>
                      <th className="py-3 px-3.5">Accreditation</th>
                      <th className="py-3 px-3.5">Admission Route</th>
                      <th className="py-3 px-3.5">Degree Authority</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#eeeeee] text-[#222222]">
                    {college.programs.map((prog) => (
                      <tr key={prog.slug} className="hover:bg-[#FAFBFD]">
                        <td className="py-3 px-3.5 font-semibold text-[#102A56]">
                          {['cse', 'it', 'cse-aiml', 'cse-ai', 'cse-ds', 'ece', 'ee', 'me'].includes(prog.slug) ? (
                            <Link href={`/courses/${prog.slug}`} className="hover:text-[#1455B8] hover:underline">
                              {prog.name}
                            </Link>
                          ) : (
                            prog.name
                          )}
                        </td>
                        <td className="py-3 px-3.5">4 Years (8 Sem)</td>
                        <td className="py-3 px-3.5 font-mono">{prog.intakeEst ? `${prog.intakeEst} seats` : 'Per AICTE'}</td>
                        <td className="py-3 px-3.5">
                          <span
                            className={`inline-block text-xs font-bold px-2.5 py-0.5 rounded-full ${
                              prog.nbaAccredited
                                ? 'bg-[#E6F4EA] text-[#0B7A62] border border-[#A8DAB5]'
                                : 'bg-slate-100 text-[#3f3f3f]'
                            }`}
                          >
                            {prog.nbaAccredited ? 'NBA Accredited' : 'AICTE Approved'}
                          </span>
                        </td>
                        <td className="py-3 px-3.5">IEMJEE 2027 / Merit</td>
                        <td className="py-3 px-3.5">UEM Kolkata</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Allied UG/PG Note */}
              <div className="p-4 rounded-xl bg-[#FAFBFD] border border-[#E2E8F0] text-xs text-[#3f3f3f] leading-relaxed">
                <strong className="text-[#102A56]">Postgraduate &amp; Allied Programs at IEM:</strong> IEM Kolkata also offers <strong>M.Tech</strong> (CSE, IT, ECE via GATE / WBUT PGET), <strong>MBA</strong> (Management House via CAT/MAT/XAT/JEMAT/IEMCET), <strong>MCA</strong> (via WBJEE JECA / IEMCET), and <strong>BBA / BCA</strong> (via IEMCET).
              </div>
            </section>

            {/* 3. ADMISSION PROCESS 2027 */}
            <section id="admission-process" className="bg-white rounded-2xl p-5 sm:p-7 border border-[#dddddd] shadow-xs space-y-5 scroll-mt-36">
              <div className="border-b border-[#eeeeee] pb-3">
                <h2 className="font-heading font-extrabold text-xl text-[#102A56]">
                  IEM Kolkata Admission Process 2027
                </h2>
                <p className="text-xs text-[#6a6a6a] mt-0.5">
                  Step-by-step official 2027 admission workflow via IEMJEE, with WBJEE &amp; JEE Main context
                </p>
              </div>

              {/* Entrance Route Breakdown */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                <div className="p-4 rounded-xl bg-[#EAF2FF]/60 border border-[#BFDBFE] space-y-1.5">
                  <span className="font-bold text-[#1455B8] uppercase block">Primary Route: IEMJEE 2027</span>
                  <p className="text-[#222222] leading-relaxed">
                    Free entrance exam (<strong>₹0 fee</strong>) at{' '}
                    <a href="https://exam.iem.edu.in" target="_blank" rel="noopener noreferrer" className="text-[#1455B8] underline font-semibold">
                      exam.iem.edu.in
                    </a>
                    . <strong>90 MCQs</strong> (30 Physics, 30 Chemistry, 30 Maths), +4/−1 marking, 360 marks. Online CBT rolling slots (2 hrs) or Offline exam on <strong>April 3, 2027</strong> (3 hrs).
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#FAFBFD] border border-[#E2E8F0] space-y-1.5">
                  <span className="font-bold text-[#0B7A62] uppercase block">WBJEE 2027 (Code #104)</span>
                  <p className="text-[#3f3f3f] leading-relaxed">
                    WBJEEB Institute Code 104 provides historical state cutoff benchmarks. High WBJEE ranks qualify IEM applicants for merit-based tuition fee waivers; verify state seat matrix updates on{' '}
                    <a href="https://wbjeeb.nic.in" target="_blank" rel="noopener noreferrer" className="text-[#1455B8] underline">
                      wbjeeb.nic.in
                    </a>.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#FAFBFD] border border-[#E2E8F0] space-y-1.5">
                  <span className="font-bold text-[#102A56] uppercase block">JEE Main (All-India Quota)</span>
                  <p className="text-[#3f3f3f] leading-relaxed">
                    Outstation and All-India applicants may apply via IEMJEE 2027 or submit NTA JEE Main CRL scores for All-India quota &amp; merit scholarship consideration.
                  </p>
                </div>
              </div>

              {/* 6-Step Admission Workflow */}
              <ol className="space-y-3 text-xs sm:text-sm">
                {[
                  {
                    title: '1. Verify Academic Eligibility',
                    desc: 'Confirm you meet Class 10 & Class 12 PCM aggregate minimums for your target branch (60%–80%+ depending on specialization; minimum 45% statutory baseline).',
                  },
                  {
                    title: '2. Register for IEMJEE 2027 (Free — ₹0)',
                    desc: 'Submit your application on the official portal exam.iem.edu.in (Aadhaar required) and choose Online CBT or the April 3, 2027 Offline examination.',
                  },
                  {
                    title: '3. Appear in the Entrance Examination',
                    desc: 'Attempt the 90-MCQ Physics, Chemistry, and Mathematics paper (360 marks; +4 correct, −1 wrong) or submit qualifying WBJEE/JEE Main scores where applicable.',
                  },
                  {
                    title: '4. Counselling & Branch Allocation',
                    desc: 'Review your IEMJEE rank/scorecard and attend official IEM institutional counselling to select your branch across Salt Lake or New Town campuses.',
                  },
                  {
                    title: '5. Physical Document Verification',
                    desc: 'Report to the official admission office at Ashram Building (1st Floor, GN-34/2, Sector V, Salt Lake) with original Class 10/12 marksheets, rank card, and photo ID.',
                  },
                  {
                    title: '6. Official Fee Payment & Enrollment',
                    desc: 'Pay the seat booking / Semester 1 fee (₹50,000 appearing or ₹1,40,000 passed; confirm via iemcrp.com demand letter) strictly through IEM’s official banking channels.',
                  },
                ].map((step) => (
                  <li key={step.title} className="p-3.5 rounded-xl bg-[#FAFBFD] border border-[#E2E8F0] space-y-1">
                    <strong className="text-[#102A56] block">{step.title}</strong>
                    <p className="text-xs text-[#3f3f3f] leading-relaxed">{step.desc}</p>
                  </li>
                ))}
              </ol>
            </section>

            {/* 4. FEES STRUCTURE 2027 */}
            <section id="fees-structure" className="bg-white rounded-2xl p-5 sm:p-7 border border-[#dddddd] shadow-xs space-y-5 scroll-mt-36">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#eeeeee] pb-3">
                <div>
                  <h2 className="font-heading font-extrabold text-xl text-[#102A56]">
                    IEM Kolkata Fees Structure 2027
                  </h2>
                  <p className="text-xs text-[#6a6a6a]">
                    Verified 8-semester B.Tech fee schedule (2026–27 published circular; 2027–28 final challans subject to iemcrp.com confirmation)
                  </p>
                </div>
                <a
                  href="https://iem.edu.in/admission/fees-structure/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#0B7A62] hover:underline font-semibold inline-flex items-center gap-1"
                >
                  <span>Official Fee Circular</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Reconciled Summary Cards (Resolving 9.20L-10.20L vs 9.45L discrepancy) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-4 rounded-xl bg-[#FAFBFD] border border-[#E2E8F0] space-y-1">
                  <span className="text-[#6a6a6a] font-medium block">Annual Tuition Schedule</span>
                  <strong className="text-base font-extrabold text-[#102A56] block">₹2,55,000 (Year 1)</strong>
                  <span className="text-[#3f3f3f] block">₹2,30,000 / year (Years 2, 3 &amp; 4)</span>
                </div>
                <div className="p-4 rounded-xl bg-[#EAF2FF]/70 border border-[#BFDBFE] space-y-1">
                  <span className="text-[#1455B8] font-bold block">Total 4-Year Tuition (8 Sem)</span>
                  <strong className="text-lg font-extrabold text-[#1455B8] block">₹9,45,000</strong>
                  <span className="text-[#3f3f3f] block">₹1.40L (Sem 1) + 7 × ₹1.15L</span>
                </div>
                <div className="p-4 rounded-xl bg-[#FAFBFD] border border-[#E2E8F0] space-y-1">
                  <span className="text-[#6a6a6a] font-medium block">Included One-Time / Deposit</span>
                  <strong className="text-base font-extrabold text-[#102A56] block">₹35,000 (in Sem 1)</strong>
                  <span className="text-[#3f3f3f] block">₹25k admission + ₹10k caution deposit</span>
                </div>
              </div>

              {/* 8-Semester Breakdown Table */}
              <div className="overflow-x-auto rounded-xl border border-[#dddddd]">
                <table className="w-full text-left text-xs min-w-[520px]">
                  <thead className="bg-[#f7f7f7] border-b border-[#dddddd] text-[#102A56] font-bold uppercase">
                    <tr>
                      <th className="py-2.5 px-3">Semester</th>
                      <th className="py-2.5 px-3">Tuition &amp; Semester Dues</th>
                      <th className="py-2.5 px-3">Admission / Caution</th>
                      <th className="py-2.5 px-3">Total Payable</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#eeeeee] text-[#222222]">
                    <tr>
                      <td className="py-2.5 px-3 font-semibold">Semester 1 (Admission)</td>
                      <td className="py-2.5 px-3 font-mono">₹1,05,000</td>
                      <td className="py-2.5 px-3 font-mono text-[#0B7A62] font-semibold">₹35,000 (₹25k + ₹10k deposit)</td>
                      <td className="py-2.5 px-3 font-mono font-bold text-[#1455B8]">₹1,40,000</td>
                    </tr>
                    {[2, 3, 4, 5, 6, 7, 8].map((sem) => (
                      <tr key={sem}>
                        <td className="py-2.5 px-3 font-semibold">Semester {sem}</td>
                        <td className="py-2.5 px-3 font-mono">₹1,15,000</td>
                        <td className="py-2.5 px-3 font-mono text-slate-400">—</td>
                        <td className="py-2.5 px-3 font-mono font-bold text-[#1455B8]">₹1,15,000</td>
                      </tr>
                    ))}
                    <tr className="bg-[#FAFBFD] font-bold border-t-2 border-[#dddddd]">
                      <td className="py-3 px-3 text-[#102A56]">Total 4-Year Institutional Tuition</td>
                      <td className="py-3 px-3 font-mono">₹9,10,000</td>
                      <td className="py-3 px-3 font-mono">₹35,000</td>
                      <td className="py-3 px-3 font-mono text-sm text-[#1455B8]">₹9,45,000</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Separate Other Charges & How to Confirm */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="p-4 rounded-xl bg-[#FAFBFD] border border-[#E2E8F0] space-y-1.5">
                  <strong className="text-[#102A56] block font-bold">Separate Compulsory &amp; Optional Charges</strong>
                  <ul className="space-y-1 text-[#3f3f3f] list-disc pl-4">
                    <li><strong>University Examination Fees:</strong> Billed per semester separately as notified.</li>
                    <li><strong>Uniform &amp; Kit (One-time):</strong> ~₹6,500 at entry.</li>
                    <li><strong>Medical Fitness Record:</strong> ~₹1,000 one-time.</li>
                    <li><strong>Seat Booking Advance:</strong> ₹50,000 (Class 12 appearing) or ₹1,40,000 (passed), adjusted in Sem 1.</li>
                    <li><strong>Hostel / PG Accommodation:</strong> Optional, billed separately (see <a href="#hostel" className="text-[#1455B8] underline">Hostel section</a>).</li>
                  </ul>
                </div>
                <div className="p-4 rounded-xl bg-[#FAFBFD] border border-[#E2E8F0] space-y-1.5">
                  <strong className="text-[#102A56] block font-bold">How to Confirm Your Final Payable Amount</strong>
                  <p className="text-[#3f3f3f] leading-relaxed">
                    The ₹9,45,000 figure reflects the most recent verified B.Tech fee circular (2026–27). For 2027–28 enrollment, fees are subject to official confirmation on your personalized demand estimate letter generated via{' '}
                    <code className="bg-white px-1.5 py-0.5 rounded border border-[#dddddd]">iemcrp.com</code> or collected at the Ashram Building Accounts Desk. You can also estimate total 4-year living + tuition costs using our{' '}
                    <Link href="/fee-calculator" className="text-[#1455B8] font-semibold underline">
                      B.Tech Fee Calculator
                    </Link>.
                  </p>
                </div>
              </div>
            </section>

            {/* 5. WBJEE CUTOFF */}
            <section id="wbjee-cutoff" className="bg-white rounded-2xl p-5 sm:p-7 border border-[#dddddd] shadow-xs space-y-5 scroll-mt-36">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#eeeeee] pb-3">
                <div>
                  <h2 className="font-heading font-extrabold text-xl text-[#102A56]">
                    IEM Kolkata WBJEE Cutoff
                  </h2>
                  <p className="text-xs text-[#6a6a6a]">
                    Historical WBJEEB Code #104 &amp; JEE Main closing rank archives (for reference only — historical cutoffs do not guarantee 2027 ranks)
                  </p>
                </div>
                <Link href="/wbjee-predictor" className="text-xs font-bold text-[#1455B8] hover:underline">
                  Try WBJEE Rank Predictor →
                </Link>
              </div>

              {cutoffs.length > 0 && (
                <>
                  {/* Mobile Cutoff Cards */}
                  <div className="space-y-3 md:hidden">
                    {cutoffs.map((co, idx) => (
                      <div key={idx} className="p-3.5 rounded-xl border border-[#dddddd] bg-[#FAFBFD] space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-bold text-sm text-[#102A56]">{co.branchName}</h3>
                          <span className="text-xs font-bold px-2 py-0.5 rounded bg-white border border-[#dddddd] shrink-0">
                            {co.quota}
                          </span>
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div className="p-2 rounded bg-white border border-[#E2E8F0]">
                            <span className="text-[#6a6a6a] block">Round 1 Closing</span>
                            <strong className="font-mono text-[#0B7A62]">Rank {co.approxClosingRankRound1.toLocaleString('en-IN')}</strong>
                          </div>
                          <div className="p-2 rounded bg-white border border-[#E2E8F0]">
                            <span className="text-[#6a6a6a] block">Final / Mop-Up</span>
                            <strong className="font-mono text-[#1455B8]">Rank {co.approxClosingRankFinalRound.toLocaleString('en-IN')}</strong>
                          </div>
                        </div>
                        <p className="text-xs text-[#6a6a6a]">Source: {co.academicCycle} (wbjeeb.nic.in)</p>
                      </div>
                    ))}
                  </div>

                  {/* Desktop Cutoff Table */}
                  <div className="hidden md:block overflow-x-auto rounded-xl border border-[#dddddd]">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-[#f7f7f7] border-b border-[#dddddd] text-[#102A56] font-bold uppercase">
                        <tr>
                          <th className="py-3 px-3.5">Branch</th>
                          <th className="py-3 px-3.5">Category / Quota</th>
                          <th className="py-3 px-3.5">Round 1 Closing</th>
                          <th className="py-3 px-3.5">Final Round Closing</th>
                          <th className="py-3 px-3.5">Archive Source</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#eeeeee] text-[#222222]">
                        {cutoffs.map((co, idx) => (
                          <tr key={idx} className="hover:bg-[#FAFBFD]">
                            <td className="py-3 px-3.5 font-semibold text-[#102A56]">{co.branchName}</td>
                            <td className="py-3 px-3.5">{co.quota}</td>
                            <td className="py-3 px-3.5 font-mono font-bold text-[#0B7A62]">
                              {co.approxClosingRankRound1.toLocaleString('en-IN')}
                            </td>
                            <td className="py-3 px-3.5 font-mono font-bold text-[#1455B8]">
                              {co.approxClosingRankFinalRound.toLocaleString('en-IN')}
                            </td>
                            <td className="py-3 px-3.5 text-[#6a6a6a]">{co.academicCycle}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              )}
            </section>

            {/* Mid-Page Counselling Card */}
            <CollegeCounsellingCard
              college={college}
              variant="banner"
              id="mid-counselling-banner"
              title="Need Help Checking IEM Kolkata Fees & Cutoff Eligibility?"
              subtitle="Get 1-on-1 independent guidance on IEMJEE 2027, branch options & WBJEE alternatives"
            />

            {/* 6. PLACEMENTS */}
            <section id="placements" className="bg-white rounded-2xl p-5 sm:p-7 border border-[#dddddd] shadow-xs space-y-5 scroll-mt-36">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#eeeeee] pb-3">
                <div>
                  <h2 className="font-heading font-extrabold text-xl text-[#102A56]">
                    IEM Kolkata Placements
                  </h2>
                  <p className="text-xs text-[#6a6a6a]">
                    Verified NIRF statutory placement filings distinguishing median outcomes from outlier peak offers
                  </p>
                </div>
                <a
                  href="https://iem.edu.in/placements/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#0B7A62] hover:underline font-semibold inline-flex items-center gap-1"
                >
                  <span>iem.edu.in/placements</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-[#FAFBFD] border border-[#E2E8F0]">
                  <span className="text-[#6a6a6a] block">Median Package (NIRF)</span>
                  <strong className="text-base font-extrabold text-[#0B7A62] block mt-0.5">₹6.00 LPA</strong>
                  <span className="text-[#6a6a6a] block">NIRF 2026 (2024–25)</span>
                </div>
                <div className="p-3.5 rounded-xl bg-[#FAFBFD] border border-[#E2E8F0]">
                  <span className="text-[#6a6a6a] block">CSE / IT Average</span>
                  <strong className="text-base font-extrabold text-[#1455B8] block mt-0.5">₹6.80 LPA</strong>
                  <span className="text-[#6a6a6a] block">Institutional tech report</span>
                </div>
                <div className="p-3.5 rounded-xl bg-[#FAFBFD] border border-[#E2E8F0]">
                  <span className="text-[#6a6a6a] block">Placement Rate</span>
                  <strong className="text-base font-extrabold text-[#102A56] block mt-0.5">86.8%</strong>
                  <span className="text-[#6a6a6a] block">787 of 907 (2024–25)</span>
                </div>
                <div className="p-3.5 rounded-xl bg-[#FAFBFD] border border-[#E2E8F0]">
                  <span className="text-[#6a6a6a] block">Highest Offer (Outlier)</span>
                  <strong className="text-base font-extrabold text-[#102A56] block mt-0.5">₹72 LPA</strong>
                  <span className="text-[#6a6a6a] block">₹32L Domestic Peak</span>
                </div>
              </div>

              <div className="overflow-x-auto rounded-xl border border-[#dddddd]">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#f7f7f7] border-b border-[#dddddd] text-[#102A56] font-bold uppercase">
                    <tr>
                      <th className="py-2.5 px-3.5">Graduating Cohort</th>
                      <th className="py-2.5 px-3.5">Eligible Graduates</th>
                      <th className="py-2.5 px-3.5">Students Placed</th>
                      <th className="py-2.5 px-3.5">NIRF Median Salary</th>
                      <th className="py-2.5 px-3.5">Higher Studies</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#eeeeee] text-[#222222]">
                    <tr>
                      <td className="py-2.5 px-3.5 font-semibold">2024–25 (NIRF 2026)</td>
                      <td className="py-2.5 px-3.5">907</td>
                      <td className="py-2.5 px-3.5">787 (86.8%)</td>
                      <td className="py-2.5 px-3.5 font-mono font-bold text-[#0B7A62]">₹6,00,000</td>
                      <td className="py-2.5 px-3.5">102</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3.5 font-semibold">2023–24 (NIRF 2025)</td>
                      <td className="py-2.5 px-3.5">885</td>
                      <td className="py-2.5 px-3.5">774 (87.5%)</td>
                      <td className="py-2.5 px-3.5 font-mono font-bold text-[#0B7A62]">₹6,00,000</td>
                      <td className="py-2.5 px-3.5">85</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3.5 font-semibold">2022–23 (NIRF 2024)</td>
                      <td className="py-2.5 px-3.5">854</td>
                      <td className="py-2.5 px-3.5">742 (86.9%)</td>
                      <td className="py-2.5 px-3.5 font-mono font-bold text-[#0B7A62]">₹5,50,000</td>
                      <td className="py-2.5 px-3.5">92</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="space-y-2 text-xs">
                <strong className="text-[#102A56] block font-bold">Verified Corporate Recruiters:</strong>
                <div className="flex flex-wrap gap-2">
                  {['TCS (Digital & Ninja)', 'Cognizant', 'PwC India', 'Oracle', 'Adobe', 'Infosys', 'Capgemini', 'Wipro', 'Amazon India', 'LTIMindtree', 'SAP Labs', 'IBM India'].map((r) => (
                    <span key={r} className="px-2.5 py-1 rounded-lg bg-[#FAFBFD] border border-[#dddddd] text-[#222222] font-semibold">
                      {r}
                    </span>
                  ))}
                </div>
              </div>
            </section>

            {/* 7. CAMPUS & FACILITIES */}
            <section id="campus" className="bg-white rounded-2xl p-5 sm:p-7 border border-[#dddddd] shadow-xs space-y-5 scroll-mt-36">
              <div className="border-b border-[#eeeeee] pb-3">
                <h2 className="font-heading font-extrabold text-xl text-[#102A56]">
                  Campus &amp; Facilities (Salt Lake Sector V)
                </h2>
                <p className="text-xs text-[#6a6a6a]">
                  Ashram Building (GN-34/2), Management House (D-1) &amp; Gurukul Academic Complex, Salt Lake Sector V, Kolkata – 700091
                </p>
              </div>

              <p className="text-xs sm:text-sm text-[#3f3f3f] leading-relaxed">
                IEM Kolkata operates as a compact, multi-building urban vertical campus inside Kolkata’s Salt Lake Sector V IT corridor rather than a large suburban residential township. <strong>Exact campus area in acres is not officially published on iem.edu.in</strong> (unverified as a single official acre figure; candidates looking for a large green campus should compare{' '}
                <Link href="/compare/iem-kolkata-vs-heritage" className="text-[#1455B8] underline font-semibold">
                  IEM Kolkata vs Heritage Institute of Technology
                </Link>
                ). Key student infrastructure includes:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-[#FAFBFD] border border-[#E2E8F0] flex items-start gap-3">
                  <Library className="w-5 h-5 text-[#0B7A62] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#102A56] block">Central Library &amp; Digital Consortium</strong>
                    <p className="text-[#3f3f3f] mt-0.5">Engineering book banks, reading rooms, and IEEE / Springer / ScienceDirect journal access.</p>
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-[#FAFBFD] border border-[#E2E8F0] flex items-start gap-3">
                  <Wifi className="w-5 h-5 text-[#0B7A62] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#102A56] block">Departmental Labs &amp; Computing</strong>
                    <p className="text-[#3f3f3f] mt-0.5">AI/ML, IoT, electronics, electrical, and mechanical laboratories with campus optical-fiber Wi-Fi.</p>
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-[#FAFBFD] border border-[#E2E8F0] flex items-start gap-3">
                  <Building2 className="w-5 h-5 text-[#0B7A62] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#102A56] block">Smart Classrooms &amp; Attendance Culture</strong>
                    <p className="text-[#3f3f3f] mt-0.5">Multimedia classrooms with 75% mandatory attendance and formal weekday dress code.</p>
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-[#FAFBFD] border border-[#E2E8F0] flex items-start gap-3">
                  <GraduationCap className="w-5 h-5 text-[#0B7A62] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#102A56] block">Sector V Metro &amp; Tech Ecosystem</strong>
                    <p className="text-[#3f3f3f] mt-0.5">Walking distance to IT employers, Salt Lake Sector V Metro station, and Karunamoyee bus terminal.</p>
                  </div>
                </div>
              </div>

              {college.campusImagesGallery && college.campusImagesGallery.length > 0 && (
                <CollegeGallery
                  collegeName={college.name}
                  collegeShortName={college.shortName}
                  images={college.campusImagesGallery}
                  sourceName={college.imageAttribution?.sourceName}
                />
              )}
            </section>

            {/* 8. HOSTEL & ACCOMMODATION */}
            <section id="hostel" className="bg-white rounded-2xl p-5 sm:p-7 border border-[#dddddd] shadow-xs space-y-4 scroll-mt-36">
              <div className="border-b border-[#eeeeee] pb-3">
                <h2 className="font-heading font-extrabold text-xl text-[#102A56]">
                  Hostel and Accommodation
                </h2>
                <p className="text-xs text-[#6a6a6a]">
                  Clear distinction between institution-facilitated hostels and private Sector V PGs
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="p-4 rounded-xl bg-[#FAFBFD] border border-[#E2E8F0] space-y-1.5">
                  <strong className="text-[#102A56] block text-sm">Institution-Facilitated Hostels</strong>
                  <p className="text-[#3f3f3f] leading-relaxed">
                    IEM Kolkata does <strong>not</strong> operate residential hostel buildings inside its GN-34/2 Ashram academic complex. Separate off-campus boys and girls hostel arrangements are coordinated by the institution; <strong>exact 2027 Salt Lake hostel seat rent and mess charges require direct confirmation</strong> from the IEM Ashram office.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#FAFBFD] border border-[#E2E8F0] space-y-1.5">
                  <strong className="text-[#102A56] block text-sm">Private PGs &amp; External Hostels</strong>
                  <p className="text-[#3f3f3f] leading-relaxed">
                    Most outstation students stay in private student hostels and Paying Guest (PG) accommodations located within 1–3 km in <strong>Salt Lake Sector I/II/III/V, Karunamoyee, and New Town</strong>. Typical private PG rates range from <strong>₹8,000 to ₹12,000 per month</strong> (shared furnished rooms with 3 meals, Wi-Fi, and power).
                  </p>
                </div>
              </div>
            </section>

            {/* 9. ELIGIBILITY CRITERIA */}
            <section id="eligibility" className="bg-white rounded-2xl p-5 sm:p-7 border border-[#dddddd] shadow-xs space-y-4 scroll-mt-36">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#eeeeee] pb-3">
                <div>
                  <h2 className="font-heading font-extrabold text-xl text-[#102A56]">
                    Eligibility Criteria (Class 10 &amp; 12 PCM)
                  </h2>
                  <p className="text-xs text-[#6a6a6a]">
                    Minimum academic thresholds alongside IEMJEE 2027 qualification
                  </p>
                </div>
                <Link href="/resources/iem-kolkata-class-12-eligibility-criteria-2027" className="text-xs font-bold text-[#1455B8] hover:underline">
                  Full Eligibility Guide →
                </Link>
              </div>

              <div className="overflow-x-auto rounded-xl border border-[#dddddd]">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#f7f7f7] border-b border-[#dddddd] text-[#102A56] font-bold uppercase">
                    <tr>
                      <th className="py-2.5 px-3.5">B.Tech Branch Group</th>
                      <th className="py-2.5 px-3.5">Class 10 &amp; 12 (PCM) Threshold</th>
                      <th className="py-2.5 px-3.5">Entrance Requirement</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#eeeeee] text-[#222222]">
                    <tr>
                      <td className="py-2.5 px-3.5 font-semibold">CSE (Core)</td>
                      <td className="py-2.5 px-3.5 font-bold text-[#1455B8]">80%+ (up to 85% in select Salt Lake circulars)</td>
                      <td className="py-2.5 px-3.5">IEMJEE 2027</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3.5 font-semibold">CSE (AI &amp; ML)</td>
                      <td className="py-2.5 px-3.5 font-bold text-[#1455B8]">75%+ in Class 10 &amp; 12 PCM</td>
                      <td className="py-2.5 px-3.5">IEMJEE 2027</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3.5 font-semibold">CSE (AI) &amp; Information Technology (IT)</td>
                      <td className="py-2.5 px-3.5 font-bold text-[#1455B8]">70%+ in Class 10 &amp; 12 PCM</td>
                      <td className="py-2.5 px-3.5">IEMJEE 2027</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3.5 font-semibold">CSE (DS / IoT / Cyber), ECE, EE, ME</td>
                      <td className="py-2.5 px-3.5 font-bold text-[#1455B8]">60%+ in Class 10 &amp; 12 (45% statutory min)</td>
                      <td className="py-2.5 px-3.5">IEMJEE 2027</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* 10. SCHOLARSHIPS */}
            <section id="scholarships" className="bg-white rounded-2xl p-5 sm:p-7 border border-[#dddddd] shadow-xs space-y-4 scroll-mt-36">
              <div className="border-b border-[#eeeeee] pb-3">
                <h2 className="font-heading font-extrabold text-xl text-[#102A56]">
                  Scholarships and Education Loans
                </h2>
                <p className="text-xs text-[#6a6a6a]">
                  State, central, and institutional merit waivers applicable to eligible students
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-4 rounded-xl bg-[#FAFBFD] border border-[#E2E8F0] space-y-1">
                  <strong className="text-[#102A56] block">SVMCM Scholarship (₹60,000 / year)</strong>
                  <p className="text-[#3f3f3f]">West Bengal domicile students with ≥ 60% in 10+2 and family income ≤ ₹2.5 LPA (<a href="https://svmcm.wbhed.gov.in/" target="_blank" rel="noopener noreferrer" className="text-[#1455B8] underline">svmcm.wbhed.gov.in</a>).</p>
                </div>
                <div className="p-4 rounded-xl bg-[#FAFBFD] border border-[#E2E8F0] space-y-1">
                  <strong className="text-[#102A56] block">WB Student Credit Card (Up to ₹10 Lakh)</strong>
                  <p className="text-[#3f3f3f]">Collateral-free state education loan at 4% simple interest (<a href="https://wbscc.wb.gov.in/" target="_blank" rel="noopener noreferrer" className="text-[#1455B8] underline">wbscc.wb.gov.in</a>).</p>
                </div>
                <div className="p-4 rounded-xl bg-[#FAFBFD] border border-[#E2E8F0] space-y-1">
                  <strong className="text-[#102A56] block">Institutional Merit Fee Waivers</strong>
                  <p className="text-[#3f3f3f]">Top WBJEE / JEE Main rankers and high IEMJEE percentile holders qualify for merit tuition waivers subject to institutional policy.</p>
                </div>
                <div className="p-4 rounded-xl bg-[#FAFBFD] border border-[#E2E8F0] space-y-1">
                  <strong className="text-[#102A56] block">AICTE TFW &amp; Pragati Scholarship</strong>
                  <p className="text-[#3f3f3f]">AICTE Tuition Fee Waiver (income &lt; ₹8 LPA) and Pragati scheme for female engineering students (₹50,000/yr).</p>
                </div>
              </div>
            </section>

            {/* 11. FAQs */}
            <section id="faqs" className="bg-white rounded-2xl p-5 sm:p-7 border border-[#dddddd] shadow-xs space-y-4 scroll-mt-36">
              <div className="border-b border-[#eeeeee] pb-3">
                <h2 className="font-heading font-extrabold text-xl text-[#102A56]">
                  Frequently Asked Questions (IEM Kolkata)
                </h2>
                <p className="text-xs text-[#6a6a6a]">
                  Answers to top student queries on fees, IEMJEE 2027, WBJEE cutoffs, hostel, and campus
                </p>
              </div>
              <div className="space-y-2.5">
                {IEM_KOLKATA_FAQS.map((faq, idx) => (
                  <details
                    key={idx}
                    className="group rounded-xl bg-[#FAFBFD] border border-[#E2E8F0] overflow-hidden open:border-[#1455B8]"
                  >
                    <summary className="flex items-center justify-between gap-3 p-4 text-sm font-bold text-[#102A56] cursor-pointer list-none">
                      <span>{faq.question}</span>
                      <ChevronRight className="w-4 h-4 text-[#6a6a6a] group-open:rotate-90 transition-transform shrink-0" />
                    </summary>
                    <div className="px-4 pb-4 pt-1 text-xs sm:text-sm text-[#3f3f3f] leading-relaxed border-t border-[#eeeeee] bg-white">
                      <p>{faq.answer}</p>
                    </div>
                  </details>
                ))}
              </div>
            </section>

            {/* Contextual Internal Links */}
            <section className="bg-white rounded-2xl p-5 sm:p-7 border border-[#dddddd] shadow-xs space-y-4">
              <h2 className="font-heading font-extrabold text-lg text-[#102A56]">
                Related IEM Kolkata &amp; WBJEE Guides
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-semibold">
                <Link href="/iemjee" className="p-3.5 rounded-xl bg-[#FAFBFD] border border-[#E2E8F0] text-[#1455B8] hover:border-[#1455B8]">
                  IEMJEE 2027 Registration, Pattern &amp; Dates →
                </Link>
                <Link href="/resources/wbjee-vs-iemjee-admission-pathway" className="p-3.5 rounded-xl bg-[#FAFBFD] border border-[#E2E8F0] text-[#1455B8] hover:border-[#1455B8]">
                  WBJEE vs IEMJEE 2027 Admission Pathway →
                </Link>
                <Link href="/resources/iem-salt-lake-vs-iem-new-town-comparison" className="p-3.5 rounded-xl bg-[#FAFBFD] border border-[#E2E8F0] text-[#1455B8] hover:border-[#1455B8]">
                  IEM Salt Lake vs IEM New Town Campus Guide →
                </Link>
                <Link href="/compare/iem-kolkata-vs-heritage" className="p-3.5 rounded-xl bg-[#FAFBFD] border border-[#E2E8F0] text-[#1455B8] hover:border-[#1455B8]">
                  IEM Kolkata vs Heritage Institute Comparison →
                </Link>
                <Link href="/resources/iem-kolkata-placements-reality-check-2027" className="p-3.5 rounded-xl bg-[#FAFBFD] border border-[#E2E8F0] text-[#1455B8] hover:border-[#1455B8]">
                  IEM Kolkata Placements 2027 &amp; ROI Guide →
                </Link>
                <Link href="/resources/wbjee-tfw-scheme-complete-guide-fee-waiver-colleges" className="p-3.5 rounded-xl bg-[#FAFBFD] border border-[#E2E8F0] text-[#1455B8] hover:border-[#1455B8]">
                  WBJEE TFW Fee Waiver Scheme 2027 Guide →
                </Link>
                <Link href="/wbjee-predictor" className="p-3.5 rounded-xl bg-[#FAFBFD] border border-[#E2E8F0] text-[#102A56] hover:border-[#1455B8]">
                  WBJEE 2027 College Predictor →
                </Link>
                <Link href="/apply" className="p-3.5 rounded-xl bg-[#FAFBFD] border border-[#E2E8F0] text-[#102A56] hover:border-[#1455B8]">
                  IEM Kolkata Eligibility &amp; Fee Check Desk →
                </Link>
              </div>
            </section>

            {/* Official IEM Kolkata Contact & Direct Guidance Footer Row */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl p-6 border border-[#dddddd] shadow-xs space-y-3 text-xs text-[#3f3f3f]">
                <h3 className="font-heading font-bold text-base text-[#102A56] border-b border-[#eeeeee] pb-2">
                  Official IEM Kolkata Contact
                </h3>
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#1455B8] shrink-0 mt-0.5" />
                  <span>{college.contact.campusAddress}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#1455B8] shrink-0" />
                  <a href={`mailto:${college.contact.officialEmail}`} className="text-[#1455B8] hover:underline font-medium">
                    {college.contact.officialEmail}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#1455B8] shrink-0" />
                  <span>{college.contact.helplineMasked}</span>
                </div>
                <a
                  href="https://iem.edu.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-[#EAF2FF] hover:bg-[#D8E6FF] text-[#1455B8] font-bold transition-colors mt-1"
                >
                  <span>Visit Official IEM Website</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-[#dddddd] shadow-xs flex flex-col justify-between space-y-4 text-xs text-[#3f3f3f]">
                <div className="space-y-2">
                  <h3 className="font-heading font-bold text-base text-[#102A56] border-b border-[#eeeeee] pb-2">
                    Need Branch &amp; Fee Counselling?
                  </h3>
                  <p className="leading-relaxed">
                    Compare IEM Kolkata against peer West Bengal engineering colleges, check your WBJEE 2027 options, or request an independent callback within 15 minutes.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href="#counselling-desk"
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-[#1455B8] hover:bg-[#0E4496] text-white font-bold transition-colors"
                  >
                    <span>Open Counselling Form</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                  <Link
                    href="/fee-calculator"
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-[#FAFBFD] hover:bg-slate-100 text-[#102A56] border border-[#dddddd] font-bold transition-colors"
                  >
                    <span>4-Year Fee Calculator</span>
                  </Link>
                </div>
              </div>
            </section>
        </div>

        {/* Bottom Counselling Banner Above Footer (Visible on Mobile & Desktop) */}
        <section id="bottom-counselling" className="pt-4">
          <CollegeCounsellingCard
            college={college}
            variant="banner"
            id="bottom-counselling-banner"
            title="Get Free IEM Kolkata Admission & Branch Counselling"
            subtitle="Verified IEMJEE 2027 guidance, 4-year fee planning & WBJEE choice-filling support"
          />
        </section>

        {/* Similar Colleges */}
        {relatedColleges.length > 0 && (
          <section className="pt-6 border-t border-[#dddddd] space-y-4">
            <h2 className="text-xl font-heading font-extrabold text-[#102A56]">
              Explore Similar Engineering Colleges in West Bengal
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedColleges.map((rel) => (
                <CollegeCard key={rel.id} college={rel} layout="vertical" />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
