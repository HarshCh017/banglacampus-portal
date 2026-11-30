import React, { Suspense } from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { FeeCalculatorClient } from './FeeCalculatorClient';
import { JsonLd } from '@/components/seo/JsonLd';
import { Loader2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'West Bengal Engineering Fee Calculator 2027 | 4-Year B.Tech Tuition & Hostel Estimator',
  description:
    'Calculate the total 4-year cost of studying B.Tech across West Bengal engineering colleges. Includes verified annual tuition fees, TFW savings, hostel expenses, and education projections.',
  alternates: {
    canonical: 'https://bengalcampus.in/fee-calculator',
  },
  openGraph: {
    title: 'Engineering Fee Calculator 2027 | BengalCampus Tool',
    description:
      'Transparent 4-year B.Tech fee calculator for West Bengal engineering institutions.',
    url: 'https://bengalcampus.in/fee-calculator',
    type: 'website',
  },
};

const feeCalcSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'West Bengal B.Tech 4-Year Fee Calculator',
  applicationCategory: 'EducationalApplication',
  operatingSystem: 'Web',
  url: 'https://bengalcampus.in/fee-calculator',
  description:
    'Interactive 4-year B.Tech tuition, hostel, and TFW scholarship calculator for West Bengal engineering colleges.',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
};

export default function FeeCalculatorPage() {
  return (
    <>
      <JsonLd data={feeCalcSchema} />
      <Suspense
        fallback={
          <div className="min-h-[50vh] flex flex-col items-center justify-center gap-3">
            <Loader2 className="w-8 h-8 text-[#1455B8] animate-spin" />
            <p className="text-xs text-[#64748B] font-medium">Loading Fee Calculator...</p>
          </div>
        }
      >
        <FeeCalculatorClient />
      </Suspense>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-4 border-t border-slate-200">
        <h2 className="text-xl font-bold text-[#102A56]">4-Year B.Tech Tuition &amp; Living Cost Methodology</h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          All fee projections on BengalCampus are built from audited institutional fee notices and West Bengal Higher Education Department orders. Use this tool to compare government university tuition against autonomous private B.Tech programs such as <Link href="/colleges/iem-kolkata" className="text-[#1455B8] underline">IEM Kolkata (₹9,45,000 4-year tuition)</Link> and <Link href="/colleges/heritage-institute-of-technology" className="text-[#1455B8] underline">Heritage Institute of Technology</Link>.
        </p>
        <div className="flex flex-wrap gap-3 text-xs font-semibold pt-2">
          <Link href="/colleges" className="text-[#1455B8] hover:underline">Browse All Verified Colleges →</Link>
          <Link href="/wbjee-predictor" className="text-[#1455B8] hover:underline">WBJEE College Predictor 2027 →</Link>
          <Link href="/compare/iem-kolkata-vs-heritage" className="text-[#1455B8] hover:underline">Compare IEM vs Heritage Fees →</Link>
        </div>
      </section>
    </>
  );
}
