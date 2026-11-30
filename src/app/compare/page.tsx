import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { CompareView } from './CompareView';
import { Loader2, ArrowRight, ShieldCheck, Scale, Award, BookOpen, TrendingUp, MapPin } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Compare Engineering Colleges in West Bengal 2027 | Side-by-Side Comparison',
  description:
    'Compare up to 3 West Bengal engineering colleges side by side. Audited tuition fees, WBJEE cutoffs, NIRF rankings, NAAC grades, and B.Tech branch matrices.',
  alternates: {
    canonical: 'https://bengalcampus.in/compare',
  },
  openGraph: {
    title: 'Compare Engineering Colleges in West Bengal | BengalCampus Matrix',
    description:
      'Compare West Bengal engineering colleges side by side with zero sponsored bias. Audited fees, cutoffs, and accreditations.',
    url: 'https://bengalcampus.in/compare',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Compare Engineering Colleges in West Bengal | BengalCampus',
    description: 'Side-by-side comparison matrix for WBJEE aspirants: cutoffs, fees, and rankings.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

const POPULAR_MATCHUPS = [
  {
    title: 'Jadavpur University vs IEM Kolkata',
    desc: 'Premier state university vs top autonomous private institute: fees, NIRF rank, and placement comparison.',
    slugs: ['jadavpur-university-engineering', 'iem-kolkata'],
  },
  {
    title: 'IEM Kolkata vs Heritage Institute of Tech',
    desc: 'The two premier private autonomous colleges in Kolkata compared on cutoffs, fees, and campus life.',
    slugs: ['iem-kolkata', 'heritage-institute-of-technology'],
  },
  {
    title: 'KGEC Kalyani vs JGEC Jalpaiguri',
    desc: 'Historic West Bengal state government engineering institutions compared on cutoffs and branch matrices.',
    slugs: ['kalyani-government-engineering-college', 'jalpaiguri-government-engineering-college'],
  },
  {
    title: 'Haldia Institute of Tech vs Techno Main',
    desc: 'Comparing modern suburban residential campus infrastructure with central Salt Lake tech-hub presence.',
    slugs: ['haldia-institute-of-technology', 'techno-main-salt-lake'],
  },
  {
    title: 'St. Thomas’ College vs Heritage Institute',
    desc: 'Comparing Kidderpore central Kolkata autonomous institution with Anandapur heritage campus.',
    slugs: ['st-thomas-college-of-engineering-and-technology', 'heritage-institute-of-technology'],
  },
  {
    title: 'GCELT Kolkata vs GCETTS Serampore',
    desc: 'Specialized state government technical colleges focusing on computing, leather technology, and textiles.',
    slugs: ['government-college-of-engineering-and-leather-technology', 'government-college-of-engineering-and-textile-technology-serampore'],
  },
];

const COMPARISON_FAQS = [
  {
    q: 'Can I compare government engineering colleges with autonomous private colleges?',
    a: 'Yes. Comparing government institutions (like JU, KGEC, JGEC) against premier autonomous colleges (like IEM, Heritage) allows you to weigh tuition savings against modern computing infrastructure, specialized industry electives, and campus proximity.',
  },
  {
    q: 'How reliable are WBJEE closing cutoffs when comparing colleges?',
    a: 'Closing cutoffs from previous rounds are deterministic historical benchmarks from WBJEEB. While cutoff ranks fluctuate based on annual candidate percentiles, the relative ordering of colleges remains remarkably consistent across admission cycles.',
  },
  {
    q: 'Should I choose a core branch in a government college or CSE in an autonomous private college?',
    a: 'This depends on your career objectives. If aiming for software engineering, IT product firms, and immediate campus placements, CSE in a top autonomous college is often advantageous. For GATE, IES, PSU recruitment, or subsidized higher education, a core branch in a government college is highly valuable.',
  },
  {
    q: 'How many colleges can I add to the comparison matrix simultaneously?',
    a: 'BengalCampus allows comparing up to 3 colleges simultaneously to ensure readable, structured side-by-side analysis across 10 statutory dimensions without visual crowding.',
  },
];

export default function ComparePage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: COMPARISON_FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Dynamic Interactive Comparison Workspace */}
      <Suspense
        fallback={
          <div className="min-h-[50vh] flex flex-col items-center justify-center gap-3">
            <Loader2 className="w-8 h-8 text-[#1455B8] animate-spin" />
            <p className="text-xs text-[#64748B] font-medium">Loading comparison matrix...</p>
          </div>
        }
      >
        <CompareView />
      </Suspense>

      {/* Static Pre-Rendered Editorial & Comparison Sections (Guarantees Full SEO Indexing) */}
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pb-16 space-y-14">
        
        {/* 1. Popular Engineering College Matchups */}
        <section className="space-y-6 pt-4 border-t border-[#E2E8F0]">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#102A56] font-heading">
              Popular Engineering College Comparisons in West Bengal
            </h2>
            <p className="text-xs sm:text-sm text-[#64748B] mt-1">
              Directly compare premier government universities and autonomous private institutions with verified parameters.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {POPULAR_MATCHUPS.map((pair, idx) => (
              <Link
                key={idx}
                href={`/compare?colleges=${pair.slugs.join(',')}`}
                className="p-5 rounded-2xl bg-white border border-[#E2E8F0] hover:border-[#1455B8] hover:shadow-xs transition-all space-y-2 group block"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-[#1455B8] uppercase tracking-wider">
                    Direct Comparison
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#64748B] group-hover:text-[#1455B8] group-hover:translate-x-0.5 transition-all" />
                </div>
                <h3 className="text-sm font-bold text-[#102A56] group-hover:text-[#1455B8] transition-colors">
                  {pair.title}
                </h3>
                <p className="text-xs text-[#64748B] leading-relaxed">
                  {pair.desc}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* 2. Strategic Comparison Framework Guide */}
        <section className="space-y-6">
          <div className="bg-[#FAFBFD] border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="max-w-3xl space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAF2FF] border border-[#BFDBFE] text-xs font-semibold text-[#1455B8]">
                <Scale className="w-3.5 h-3.5 text-[#1455B8]" />
                <span>Evidence-Based Decision Standard</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#102A56] font-heading">
                How to Objectively Compare Engineering Colleges in West Bengal
              </h2>
              <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                Choosing a four-year technical institution requires evaluating verifiable statutory metrics rather than marketing brochures. Use this six-dimension framework during your WBJEE counselling preparation:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 text-xs text-[#172033]">
              <div className="p-4 bg-white rounded-xl border border-[#E2E8F0] space-y-2">
                <div className="flex items-center gap-2 text-[#102A56] font-bold text-sm font-heading">
                  <BookOpen className="w-4 h-4 text-[#1455B8]" />
                  <span>1. 4-Year Tuition ROI</span>
                </div>
                <p className="text-[#64748B] leading-relaxed">
                  State university faculties (e.g. JU at ~₹10,000 for 4 years) and government colleges offer unmatched cost efficiency. Autonomous private colleges (₹4.5L–₹9.5L) require evaluating median placement outcomes against the overall financial investment.
                </p>
              </div>

              <div className="p-4 bg-white rounded-xl border border-[#E2E8F0] space-y-2">
                <div className="flex items-center gap-2 text-[#102A56] font-bold text-sm font-heading">
                  <TrendingUp className="w-4 h-4 text-[#1455B8]" />
                  <span>2. WBJEE Cutoff Closeness</span>
                </div>
                <p className="text-[#64748B] leading-relaxed">
                  Closing ranks across Round 1, Round 2, and decentralized mop-up rounds indicate real peer-group caliber. Colleges with consistently tight closing ranks (under 10,000 GMR) foster higher academic standards and competitive coding environments.
                </p>
              </div>

              <div className="p-4 bg-white rounded-xl border border-[#E2E8F0] space-y-2">
                <div className="flex items-center gap-2 text-[#102A56] font-bold text-sm font-heading">
                  <Award className="w-4 h-4 text-[#1455B8]" />
                  <span>3. Program-Specific NBA Status</span>
                </div>
                <p className="text-[#64748B] leading-relaxed">
                  NAAC evaluates the overall institution, but only NBA accreditation guarantees that a specific B.Tech branch (such as CSE, ECE, or IT) satisfies Tier-I or Tier-II outcome-based education benchmarks recognized globally under the Washington Accord.
                </p>
              </div>

              <div className="p-4 bg-white rounded-xl border border-[#E2E8F0] space-y-2">
                <div className="flex items-center gap-2 text-[#102A56] font-bold text-sm font-heading">
                  <ShieldCheck className="w-4 h-4 text-[#1455B8]" />
                  <span>4. Autonomous vs Affiliated Curricula</span>
                </div>
                <p className="text-[#64748B] leading-relaxed">
                  Autonomous colleges design independent syllabi aligned with modern industry technologies (AI, cloud, VLSI), while non-autonomous colleges follow centralized MAKAUT schedules where syllabus revisions can take several academic cycles.
                </p>
              </div>

              <div className="p-4 bg-white rounded-xl border border-[#E2E8F0] space-y-2">
                <div className="flex items-center gap-2 text-[#102A56] font-bold text-sm font-heading">
                  <Scale className="w-4 h-4 text-[#1455B8]" />
                  <span>5. Audited NIRF Median CTC</span>
                </div>
                <p className="text-[#64748B] leading-relaxed">
                  Disregard single-candidate off-campus &quot;highest package&quot; advertisements. Focus on the statutory NIRF median package (e.g. ₹6.0 LPA vs ₹4.5 LPA), which reflects what the middle 50% of the graduating cohort realistically earns.
                </p>
              </div>

              <div className="p-4 bg-white rounded-xl border border-[#E2E8F0] space-y-2">
                <div className="flex items-center gap-2 text-[#102A56] font-bold text-sm font-heading">
                  <MapPin className="w-4 h-4 text-[#1455B8]" />
                  <span>6. Location &amp; Campus Footprint</span>
                </div>
                <p className="text-[#64748B] leading-relaxed">
                  Proximity to Kolkata tech clusters (Salt Lake Sector V, New Town) provides internship access and walk-in placement opportunities, whereas residential suburban colleges (Haldia, Jalpaiguri) offer expansive campus life and dedicated hostel ecosystems.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Frequently Asked Questions */}
        <section className="space-y-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#102A56] font-heading">
              Frequently Asked Questions on College Comparison
            </h2>
            <p className="text-xs sm:text-sm text-[#64748B] mt-1">
              Objective guidance compiled by BengalCampus education research analysts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {COMPARISON_FAQS.map((faq, i) => (
              <div key={i} className="p-5 rounded-2xl bg-white border border-[#E2E8F0] space-y-2">
                <h3 className="text-sm font-bold text-[#102A56]">
                  {faq.q}
                </h3>
                <p className="text-xs text-[#64748B] leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </section>

      </div>
    </>
  );
}
