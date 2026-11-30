import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { LeadCaptureForm } from '@/components/LeadCaptureForm';
import { ChevronRight, ShieldCheck, Sparkles, ExternalLink, Calendar, CheckCircle2, AlertCircle, FileText, Phone } from 'lucide-react';

export const metadata: Metadata = {
  title: 'IEMJEE 2027 Registration, Exam Dates & Syllabus | IEM Kolkata Entrance Test',
  description:
    'Complete guide to IEMJEE 2027. Zero examination fee, 90 MCQs (Physics + Chemistry + Maths), +4/−1 marking, 360 marks. Online CBT from Nov 2026; Offline April 2027 for Kolkata & nearby districts.',
  keywords: [
    'IEMJEE',
    'IEMJEE 2027',
    'IEMJEE 2027 exam date',
    'IEMJEE 2027 registration',
    'IEMJEE 2027 syllabus',
    'IEMJEE 2027 exam pattern',
    'IEMJEE 2027 offline exam date',
    'IEMJEE 2027 online exam',
    'IEMJEE 2027 cutoff',
    'IEMJEE 2027 counselling',
    'IEMCET 2027',
    'IEMCET 2027 exam date registration',
    'IEMCET 2027 bba bca mca mtech',
    'IEM Kolkata lateral entry 2027',
    'IEM Kolkata JELET admission 2027',
    'IEM entrance exam',
    'IEM college exam',
    'IEM Kolkata admission test',
  ],
  alternates: {
    canonical: 'https://bengalcampus.in/iemjee',
  },
  openGraph: {
    title: 'IEMJEE 2027 Exam Dates, Pattern & Syllabus | IEM Kolkata',
    description: '100% free registration, exam pattern (90 MCQs, 360 marks), syllabus, and dates for IEM Kolkata B.Tech admission 2027.',
    url: 'https://bengalcampus.in/iemjee',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'IEMJEE 2027 Exam Dates & Syllabus | BengalCampus',
    description: 'Free entrance test — 90 MCQs, 360 marks, +4/−1 marking. IEM Kolkata B.Tech admissions 2027.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Does IEM Kolkata accept WBJEE 2027 ranks for B.Tech admission?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. B.Tech seat allotment at IEM Kolkata is conducted exclusively via IEMJEE 2027. WBJEE 2027 and JEE Main 2027 ranks qualify top rankers only for merit-based tuition fee waivers, not for seat allotment.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the exam pattern for IEMJEE 2027?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'IEMJEE 2027 has 90 MCQs — 30 Physics, 30 Chemistry, and 30 Mathematics. The marking scheme is +4 marks for each correct answer and -1 for each wrong answer, totalling 360 marks. Duration is 2 hours for Online CBT and 3 hours for Offline mode.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is there an application fee for IEMJEE 2027?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. IEMJEE 2027 registration is completely free (INR 0). Aadhaar card is mandatory for registration at exam.iem.edu.in.',
      },
    },
    {
      '@type': 'Question',
      name: 'Who must take the offline IEMJEE exam?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Candidates residing in Kolkata, North 24 Parganas, South 24 Parganas, Howrah, and Hooghly must appear for the offline pen-and-paper IEMJEE exam held in April 2027. All other candidates can take the Online CBT from rolling slots from November 2026.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the Class 12 PCM eligibility for IEM Kolkata CSE?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'CSE Core requires 80%+ in Class 10 and 12 PCM. CSE AI&ML requires 75%+. CSE-AI and IT require 70%+. CSE Data Science, IoT, ECE, EE, and ME require 60%+ in Class 10 and 12.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the seat booking amount for IEM Kolkata 2027?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Class 12 appearing candidates (2027 batch) pay INR 50,000 as seat booking. Class 12 passed candidates pay INR 1,40,000 (the full Semester 1 fee). Total 4-year B.Tech tuition at IEM Kolkata is INR 9,45,000.',
      },
    },
  ],
};

export default function IemjeePage() {
  const examHighlights = [
    { label: 'Application Fee', value: '₹0 (100% Free)', sub: 'Zero examination charge · Aadhaar mandatory' },
    { label: 'Mode of Exam', value: 'Online & Offline', sub: 'CBT from Nov 2026 · Offline April 2027' },
    { label: 'Question Format', value: '90 MCQs', sub: '30 Physics + 30 Chemistry + 30 Maths' },
    { label: 'Duration', value: '2 Hours (Online) / 3 Hours (Offline)', sub: '+4/−1 marking · 360 total marks' },
  ];

  return (
    <>
      {/* FAQPage JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Breadcrumb Bar */}
      <div className="bg-slate-100 border-b border-slate-200 py-2.5 px-4 text-xs text-slate-600">
        <div className="max-w-7xl mx-auto flex items-center gap-1.5">
          <Link href="/" className="hover:text-brandBlue-600 font-medium">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-slate-900 font-semibold">IEMJEE 2027 Guide</span>
        </div>
      </div>

      {/* Hero Header */}
      <section className="bg-navy-950 text-white py-14 md:py-18 engineering-grid relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-xs font-semibold text-emerald-300">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span>Official 2027 Entrance Examination</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-heading text-white tracking-tight leading-tight">
              IEMJEE 2027 Registration &amp; Examination Guide
            </h1>
            {/* Answer-First Summary Box */}
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
              IEMJEE 2027 is IEM Kolkata&apos;s free entrance exam for B.Tech admission. The test has 90 MCQs (Physics, Chemistry, Maths) with +4/−1 marking for a 360-mark total. Online CBT slots run from November 2026; offline paper exam is in April 2027 for candidates in Kolkata, North 24 Parganas, South 24 Parganas, Howrah, and Hooghly.
            </p>
            <div className="pt-2">
              <a
                href="https://exam.iem.edu.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 py-3 px-6 rounded-md bg-brandBlue-600 hover:bg-brandBlue-500 text-white text-xs font-bold shadow-md transition-colors"
              >
                <span>Visit Official IEMJEE Exam Portal (exam.iem.edu.in)</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Bar */}
      <section className="bg-white border-b border-slate-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {examHighlights.map((item, i) => (
              <div key={i} className="p-4 rounded-xl bg-slate-50 border border-slate-100 text-center">
                <span className="text-[11px] font-semibold text-slate-500 uppercase">{item.label}</span>
                <div className="text-lg sm:text-xl font-extrabold text-navy-900 font-heading mt-0.5">
                  {item.value}
                </div>
                <p className="text-[11px] text-slate-500 mt-1">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content & Guidance Form */}
      <section className="py-14 md:py-18 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            <div className="lg:col-span-7 space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 font-heading">
                  About IEMJEE 2027 Examination
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                  IEMJEE is conducted by the Institute of Engineering &amp; Management Group to assess conceptual knowledge in secondary science. Admission to IEM Kolkata B.Tech programs is exclusively via IEMJEE 2027. WBJEE and JEE Main ranks qualify top scorers only for merit-based tuition fee waivers — not for seat allotment.
                </p>
              </div>

              {/* IEMJEE 2027 Schedule & District Rules Table */}
              <div className="p-6 rounded-xl bg-white border border-slate-200 shadow-sm space-y-3 text-xs text-slate-700">
                <h3 className="text-base font-bold text-slate-900 font-heading flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-brandBlue-600" />
                  <span>IEMJEE 2027 Schedule &amp; District Rules</span>
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-xs">
                    <thead>
                      <tr className="bg-slate-100 text-slate-700">
                        <th className="text-left p-2.5 border border-slate-200 font-semibold">Mode</th>
                        <th className="text-left p-2.5 border border-slate-200 font-semibold">Districts</th>
                        <th className="text-left p-2.5 border border-slate-200 font-semibold">Date</th>
                        <th className="text-left p-2.5 border border-slate-200 font-semibold">Duration</th>
                        <th className="text-left p-2.5 border border-slate-200 font-semibold">Fee</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="hover:bg-slate-50">
                        <td className="p-2.5 border border-slate-200 font-medium text-brandBlue-700">Online CBT</td>
                        <td className="p-2.5 border border-slate-200">All except 5 districts listed below</td>
                        <td className="p-2.5 border border-slate-200">Rolling from Nov 2026</td>
                        <td className="p-2.5 border border-slate-200">2 Hours</td>
                        <td className="p-2.5 border border-slate-200 text-[#0B7A62] font-semibold">₹0 Free</td>
                      </tr>
                      <tr className="hover:bg-slate-50">
                        <td className="p-2.5 border border-slate-200 font-medium text-orange-700">Offline PPT</td>
                        <td className="p-2.5 border border-slate-200">Kolkata, N24PGS, S24PGS, Howrah, Hooghly</td>
                        <td className="p-2.5 border border-slate-200">April 2027</td>
                        <td className="p-2.5 border border-slate-200">3 Hours</td>
                        <td className="p-2.5 border border-slate-200 text-[#0B7A62] font-semibold">₹0 Free</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-[11px] text-slate-500">
                  Candidates in Kolkata, North 24 Parganas, South 24 Parganas, Howrah, and Hooghly are <strong>mandatorily required</strong> to appear in the Offline pen-and-paper exam in April 2027.
                </p>
              </div>

              {/* Syllabus Overview */}
              <div className="p-6 rounded-xl bg-white border border-slate-200 shadow-sm space-y-3 text-xs text-slate-700">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-slate-900 font-heading flex items-center gap-2">
                    <FileText className="w-4 h-4 text-brandBlue-600" />
                    <span>Subject &amp; Syllabus Distribution</span>
                  </h3>
                  <Link
                    href="/resources/iemjee-syllabus-preparation-strategy"
                    className="text-[11px] font-bold text-brandBlue-600 hover:underline"
                  >
                    Read Preparation Strategy →
                  </Link>
                </div>
                <p className="text-slate-600 leading-relaxed">
                  For B.Tech applicants, the examination consists of <strong>90 multiple-choice questions (360 marks total)</strong> with +4/−1 marking, aligned with CBSE and West Bengal Higher Secondary syllabi:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  <div className="p-3 bg-slate-50 rounded border border-slate-100 space-y-1">
                    <div className="flex items-center justify-between">
                      <strong className="text-slate-900 block font-semibold">Physics</strong>
                      <span className="text-[10px] font-bold text-[#1455B8] bg-blue-50 px-1.5 py-0.5 rounded">30 Questions</span>
                    </div>
                    <span className="text-slate-600 block text-[11px]">Mechanics, Thermodynamics, Electromagnetism, Optics, Modern Physics</span>
                  </div>
                  <div className="p-3 bg-slate-50 rounded border border-slate-100 space-y-1">
                    <div className="flex items-center justify-between">
                      <strong className="text-slate-900 block font-semibold">Chemistry</strong>
                      <span className="text-[10px] font-bold text-[#1455B8] bg-blue-50 px-1.5 py-0.5 rounded">30 Questions</span>
                    </div>
                    <span className="text-slate-600 block text-[11px]">Physical Chemistry, Organic Mechanisms, Inorganic Elements &amp; Periodic Trends</span>
                  </div>
                  <div className="p-3 bg-slate-50 rounded border border-slate-100 space-y-1">
                    <div className="flex items-center justify-between">
                      <strong className="text-slate-900 block font-semibold">Mathematics</strong>
                      <span className="text-[10px] font-bold text-[#1455B8] bg-blue-50 px-1.5 py-0.5 rounded">30 Questions</span>
                    </div>
                    <span className="text-slate-600 block text-[11px]">Calculus, Vectors &amp; 3D Geometry, Algebra, Coordinate Geometry</span>
                  </div>
                </div>
                <div className="pt-2 text-[11px] text-slate-500">
                  <em>Note on Rolling Phases:</em> IEMJEE Online CBT is conducted in rolling phases from November 2026 through early 2027. Confirm active slot availability at <a href="https://exam.iem.edu.in" target="_blank" rel="noopener noreferrer" className="text-brandBlue-600 underline font-medium">exam.iem.edu.in</a>.
                </div>
              </div>

              {/* Related College Link */}
              <div className="p-4 rounded-xl bg-slate-100/80 border border-slate-200 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <strong className="text-slate-900 block font-bold">Researching IEM Kolkata Admissions?</strong>
                  <p className="text-slate-600 text-[11px]">Explore verified fee structures, NBA-accredited B.Tech branches, and NIRF placement records.</p>
                </div>
                <Link
                  href="/colleges/iem-kolkata"
                  className="px-3 py-2 rounded-lg bg-[#102A56] hover:bg-[#1455B8] text-white font-bold text-center text-xs transition-colors shrink-0"
                >
                  View IEM Kolkata Profile
                </Link>
              </div>

              {/* IEMCET & B.Tech Lateral Entry (JELET) Information */}
              <div className="p-6 rounded-xl bg-white border border-slate-200 shadow-sm space-y-4 text-xs text-slate-700">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b border-slate-100 pb-2">
                  <h3 className="text-base font-bold text-slate-900 font-heading">
                    IEMCET 2026–2027 &amp; B.Tech Lateral Entry (JELET)
                  </h3>
                  <span className="text-[10px] font-bold text-purple-800 bg-purple-50 px-2 py-0.5 rounded border border-purple-200 self-start sm:self-auto">
                    Allied Admissions
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-3.5 bg-slate-50 rounded-lg border border-slate-100 space-y-1.5">
                    <strong className="text-slate-900 block font-semibold text-xs">IEMCET 2026–2027 (Non-B.Tech Courses)</strong>
                    <p className="text-slate-600 text-[11px] leading-relaxed">
                      IEM Common Entrance Test (IEMCET) evaluates candidates seeking admission to <strong>BBA, BCA, MCA, MBA, and M.Tech</strong> programmes across IEM Salt Lake and Newtown campuses. Online registrations and syllabus details are hosted at <a href="https://iemcet.uem.edu.in" target="_blank" rel="noopener noreferrer" className="text-brandBlue-600 underline font-medium">iemcet.uem.edu.in</a>.
                    </p>
                  </div>

                  <div className="p-3.5 bg-slate-50 rounded-lg border border-slate-100 space-y-1.5">
                    <strong className="text-slate-900 block font-semibold text-xs">B.Tech Lateral Entry via WBJEE JELET</strong>
                    <p className="text-slate-600 text-[11px] leading-relaxed">
                      Diploma in Engineering and B.Sc graduates can gain direct 2nd-year (3rd semester) lateral entry into B.Tech programmes via the <strong>WBJEE JELET examination</strong> or through institutional lateral entry evaluation at the Salt Lake Ashram campus.
                    </p>
                  </div>
                </div>
              </div>

              {/* How to Download Hall Ticket */}
              <div className="p-6 rounded-xl bg-white border border-slate-200 shadow-sm space-y-3 text-xs text-slate-700">
                <h3 className="text-base font-bold text-slate-900 font-heading">
                  Hall Ticket &amp; Results Process
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  Once registered on <code>exam.iem.edu.in</code>, candidates can download their digital Hall Ticket / Admit Card. Examination results and merit scorecards are issued directly on the exam portal.
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <a
                    href="https://exam.iem.edu.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 py-2 px-4 rounded bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold transition-colors"
                  >
                    <span>Download Hall Ticket</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="https://www.iemcrp.com/iemEn/jeeResult304.jsp"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 py-2 px-4 rounded bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold transition-colors"
                  >
                    <span>Check IEMJEE Results</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* FAQ Section */}
              <div className="p-6 rounded-xl bg-white border border-slate-200 shadow-sm space-y-4 text-xs text-slate-700">
                <h3 className="text-base font-bold text-slate-900 font-heading">IEMJEE 2027 — Frequently Asked Questions</h3>
                <div className="space-y-4">
                  {faqSchema.mainEntity.map((faq, i) => (
                    <div key={i} className="border-b border-slate-100 pb-3 last:border-0 last:pb-0">
                      <p className="font-semibold text-slate-900 text-xs mb-1">{faq.name}</p>
                      <p className="text-slate-600 text-[11px] leading-relaxed">{faq.acceptedAnswer.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Verified Helpline */}
              <div className="p-4 rounded-lg bg-blue-50 border border-blue-200 text-xs text-blue-900 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                <div>
                  <strong>Official IEMJEE Helpdesk:</strong>
                  <p className="mt-0.5 text-blue-800">For exam center inquiries, slot scheduling, or hall ticket support.</p>
                </div>
                <a
                  href="#iemjee-lead-form"
                  className="py-2.5 px-4 rounded-lg bg-brandBlue-600 text-white font-bold text-center shrink-0 hover:bg-brandBlue-700 transition-colors"
                >
                  Request Exam Help
                </a>
              </div>
            </div>

            {/* Right: Embedded Guidance Form (5 cols) */}
            <div className="lg:col-span-5 sticky top-24 w-full max-w-xl mx-auto lg:max-w-none">
              <LeadCaptureForm
                id="iemjee-lead-form"
                sourceCtaId="iemjee-guide-page"
                headline="Get IEMJEE Guidance"
                subheadline="Receive exam updates, sample test pattern &amp; branch cutoff counselling."
              />
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
