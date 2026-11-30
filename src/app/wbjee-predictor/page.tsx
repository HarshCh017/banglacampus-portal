import React, { Suspense } from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { WbjeePredictorClient } from './WbjeePredictorClient';
import { JsonLd } from '@/components/seo/JsonLd';
import { Loader2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'WBJEE College Predictor 2027: Check Colleges by Rank & Category | BengalCampus',
  description:
    'Free WBJEE 2027 engineering college predictor. Enter your rank and category to generate personalized Safer, Possible, and Ambitious college and branch matches based on verified historical closing cutoffs.',
  alternates: {
    canonical: 'https://bengalcampus.in/wbjee-predictor',
  },
  openGraph: {
    title: 'WBJEE College Predictor 2027 | BengalCampus',
    description:
      'Predict your West Bengal engineering college matches by WBJEE merit rank. Multi-year cutoff analysis with 3-tier strategic sequencing.',
    url: 'https://bengalcampus.in/wbjee-predictor',
    type: 'website',
  },
};

const predictorAppSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'WBJEE College Predictor 2027',
  applicationCategory: 'EducationalApplication',
  operatingSystem: 'Web',
  url: 'https://bengalcampus.in/wbjee-predictor',
  description:
    'Free WBJEE 2027 college predictor for West Bengal engineering colleges. Predicts Safer, Possible, and Ambitious matches based on GMR and TFW cutoff ranks.',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
};

const predictorFaqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How does the WBJEE 2027 College Predictor categorize colleges?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Matches are grouped into Safer, Possible, and Ambitious tiers based on verified WBJEEB General Merit Rank (GMR) and TFW closing cutoffs from prior counselling rounds.',
      },
    },
    {
      '@type': 'Question',
      name: 'Does WBJEE 2027 rank give B.Tech seat allotment at IEM Kolkata?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. For the 2027 admission cycle, B.Tech seat allotment at IEM Kolkata is conducted exclusively via IEMJEE 2027. High WBJEE ranks qualify IEM applicants only for merit tuition-fee waivers.',
      },
    },
  ],
};

export default function WbjeePredictorPage() {
  return (
    <>
      <JsonLd data={predictorAppSchema} />
      <JsonLd data={predictorFaqSchema} />
      <Suspense
        fallback={
          <div className="min-h-[50vh] flex flex-col items-center justify-center gap-3">
            <Loader2 className="w-8 h-8 text-[#1455B8] animate-spin" />
            <p className="text-xs text-[#64748B] font-medium">Loading WBJEE College Predictor...</p>
          </div>
        }
      >
        <WbjeePredictorClient />
      </Suspense>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-6 border-t border-slate-200">
        <div className="space-y-2">
          <h2 className="text-xl font-bold text-[#102A56]">How WBJEE 2027 College Prediction Works</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Our WBJEE predictor evaluates your General Merit Rank (GMR) and reservation category (Open, TFW, SC, ST, OBC-A, OBC-B) against verified WBJEEB opening and closing rank archives across 29+ West Bengal engineering institutions. Matches are organized into Safer, Possible, and Ambitious tiers rather than opaque percentages.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-bold text-[#102A56]">WBJEE Cutoff Tier Reference (GMR Benchmark)</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-xs border-collapse border border-slate-200 bg-white">
              <thead className="bg-[#EAF2FF]">
                <tr>
                  <th className="border border-slate-200 px-3 py-2 text-left font-semibold text-[#102A56]">Institution</th>
                  <th className="border border-slate-200 px-3 py-2 text-left font-semibold text-[#102A56]">Category</th>
                  <th className="border border-slate-200 px-3 py-2 text-left font-semibold text-[#102A56]">Counselling Authority</th>
                  <th className="border border-slate-200 px-3 py-2 text-left font-semibold text-[#102A56]">Profile Link</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-slate-200 px-3 py-2 font-medium">Jadavpur University</td>
                  <td className="border border-slate-200 px-3 py-2">State University</td>
                  <td className="border border-slate-200 px-3 py-2">WBJEEB Central</td>
                  <td className="border border-slate-200 px-3 py-2"><Link href="/colleges/jadavpur-university-engineering" className="text-[#1455B8] underline">View Cutoffs</Link></td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="border border-slate-200 px-3 py-2 font-medium">KGEC Kalyani</td>
                  <td className="border border-slate-200 px-3 py-2">State Govt. Engineering</td>
                  <td className="border border-slate-200 px-3 py-2">WBJEEB Central</td>
                  <td className="border border-slate-200 px-3 py-2"><Link href="/colleges/kalyani-government-engineering-college" className="text-[#1455B8] underline">View Cutoffs</Link></td>
                </tr>
                <tr>
                  <td className="border border-slate-200 px-3 py-2 font-medium">Heritage Institute of Technology</td>
                  <td className="border border-slate-200 px-3 py-2">Autonomous Private</td>
                  <td className="border border-slate-200 px-3 py-2">WBJEEB Central</td>
                  <td className="border border-slate-200 px-3 py-2"><Link href="/colleges/heritage-institute-of-technology" className="text-[#1455B8] underline">View Cutoffs</Link></td>
                </tr>
                <tr className="bg-slate-50">
                  <td className="border border-slate-200 px-3 py-2 font-medium">Techno Main Salt Lake</td>
                  <td className="border border-slate-200 px-3 py-2">Private Engineering</td>
                  <td className="border border-slate-200 px-3 py-2">WBJEEB Central</td>
                  <td className="border border-slate-200 px-3 py-2"><Link href="/colleges/techno-main-salt-lake" className="text-[#1455B8] underline">View Cutoffs</Link></td>
                </tr>
                <tr>
                  <td className="border border-slate-200 px-3 py-2 font-medium">IEM Kolkata (Salt Lake &amp; New Town)</td>
                  <td className="border border-slate-200 px-3 py-2">Autonomous Private</td>
                  <td className="border border-slate-200 px-3 py-2">IEMJEE 2027 (WBJEE for fee waivers)</td>
                  <td className="border border-slate-200 px-3 py-2"><Link href="/colleges/iem-kolkata" className="text-[#1455B8] underline">View IEM 2027</Link></td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500">
            Source: WBJEEB official opening/closing rank archives &amp; institutional notifications. Explore <Link href="/cutoffs" className="text-[#1455B8] underline">all WBJEE cutoffs</Link> or calculate 4-year tuition in the <Link href="/fee-calculator" className="text-[#1455B8] underline">B.Tech Fee Calculator</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
