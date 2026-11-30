import React, { Suspense } from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { WbjeePredictorClient } from '../wbjee-predictor/WbjeePredictorClient';
import { JsonLd } from '@/components/seo/JsonLd';
import { Loader2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'WBJEE Choice-Filling Simulator 2027 | Safer, Possible & Ambitious College Matches',
  description:
    'Simulate your WBJEE 2027 e-counselling choices with verified 3-tier preference sequencing (Safer, Possible, Ambitious). Order college codes and review closing cutoff tiers.',
  alternates: {
    canonical: 'https://bengalcampus.in/counselling-simulator',
  },
  openGraph: {
    title: 'WBJEE Choice-Filling Simulator 2027 | BengalCampus Tool',
    description:
      'Evidence-backed choice filling and preference sequencing engine for West Bengal engineering counselling.',
    url: 'https://bengalcampus.in/counselling-simulator',
    type: 'website',
  },
};

const simulatorSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'WBJEE Choice-Filling Simulator 2027',
  applicationCategory: 'EducationalApplication',
  operatingSystem: 'Web',
  url: 'https://bengalcampus.in/counselling-simulator',
  description:
    'Simulate WBJEEB centralized e-counselling preference lists with Safer, Possible, and Ambitious tier validation.',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
};

export default function CounsellingSimulatorPage() {
  return (
    <>
      <JsonLd data={simulatorSchema} />
      <Suspense
        fallback={
          <div className="min-h-[50vh] flex flex-col items-center justify-center gap-3">
            <Loader2 className="w-8 h-8 text-[#1455B8] animate-spin" />
            <p className="text-xs text-[#64748B] font-medium">Loading WBJEE choice simulator...</p>
          </div>
        }
      >
        <WbjeePredictorClient />
      </Suspense>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-4 border-t border-slate-200">
        <h2 className="text-xl font-bold text-[#102A56]">WBJEEB Choice-Filling Strategy Guide</h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          During centralized WBJEE e-counselling, preference order determines seat upgradation in Round 1, Round 2, and Mop-Up rounds. Always place your genuinely preferred college-branch combinations at the top regardless of risk tier, and include verified Safer options as backups.
        </p>
        <div className="flex flex-wrap gap-3 text-xs font-semibold pt-2">
          <Link href="/counselling" className="text-[#1455B8] hover:underline">Full WBJEE Counselling Guide →</Link>
          <Link href="/colleges" className="text-[#1455B8] hover:underline">Explore 29+ Verified Colleges →</Link>
          <Link href="/iemjee" className="text-[#1455B8] hover:underline">IEMJEE 2027 Admission Pathway →</Link>
        </div>
      </section>
    </>
  );
}
