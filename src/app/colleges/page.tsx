import React, { Suspense } from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { CollegesDirectory } from './CollegesDirectory';
import { Loader2, ChevronRight } from 'lucide-react';
import { VERIFIED_COLLEGES } from '@/data/colleges';
import { formatLocation } from '@/lib/utils';

interface CollegesPageProps {
  searchParams?: Promise<{ type?: string; location?: string; q?: string }>;
}

export async function generateMetadata({ searchParams }: CollegesPageProps): Promise<Metadata> {
  const params = searchParams ? await searchParams : {};
  const type = params.type;

  if (type === 'government') {
    const pageUrl = 'https://bengalcampus.in/colleges?type=government';
    return {
      title: 'Government Engineering Colleges in West Bengal 2027 | WBJEE Cutoffs & Fees',
      description:
        'Explore verified government engineering colleges and state university engineering faculties in West Bengal including Jadavpur University, KGEC, and JGEC. Official cutoffs, seat matrices, and subsidized fees.',
      alternates: {
        canonical: pageUrl,
      },
      openGraph: {
        title: 'Government Engineering Colleges in West Bengal 2027 | BengalCampus',
        description:
          'Verified directory of government engineering colleges and state universities across West Bengal with official WBJEE closing ranks and low fee structures.',
        url: pageUrl,
        type: 'website',
        images: [
          {
            url: '/images/colleges/jadavpur-university-engineering.jpg',
            width: 1200,
            height: 675,
            alt: 'Government Engineering Colleges in West Bengal',
          },
        ],
      },
      twitter: {
        card: 'summary_large_image',
        title: 'Government Engineering Colleges in West Bengal 2027 | BengalCampus',
        description:
          'Search verified WB government engineering colleges by district, cutoffs, and low subsidized fees.',
        images: ['/images/colleges/jadavpur-university-engineering.jpg'],
      },
      robots: {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          'max-video-preview': -1,
          'max-image-preview': 'large',
          'max-snippet': -1,
        },
      },
    };
  }

  if (type === 'private') {
    const pageUrl = 'https://bengalcampus.in/colleges?type=private';
    return {
      title: 'Top Private Engineering Colleges in West Bengal 2027 | B.Tech Fees & Ranking',
      description:
        'Explore 23 verified private and autonomous engineering colleges in West Bengal including IEM Kolkata, Heritage Institute of Technology, and Techno Main Salt Lake. Audited fees, NAAC grades, and placements.',
      alternates: {
        canonical: pageUrl,
      },
      openGraph: {
        title: 'Top Private Engineering Colleges in West Bengal 2027 | BengalCampus',
        description:
          'Comprehensive directory of autonomous and MAKAUT-affiliated private engineering institutions across Kolkata and West Bengal with placement benchmarks and fee data.',
        url: pageUrl,
        type: 'website',
        images: [
          {
            url: '/images/colleges/iem-kolkata.jpg',
            width: 1200,
            height: 675,
            alt: 'Top Private Engineering Colleges in West Bengal',
          },
        ],
      },
      twitter: {
        card: 'summary_large_image',
        title: 'Top Private Engineering Colleges in West Bengal 2027 | BengalCampus',
        description:
          'Search verified private engineering colleges in West Bengal with audited fees and cutoffs.',
        images: ['/images/colleges/iem-kolkata.jpg'],
      },
      robots: {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          'max-video-preview': -1,
          'max-image-preview': 'large',
          'max-snippet': -1,
        },
      },
    };
  }

  return {
    title: 'Top Engineering Colleges in West Bengal 2027 | WBJEE & NIRF',
    description:
      'Search and filter 29 verified engineering institutions in West Bengal. Compare audited B.Tech tuition fees, NIRF ranks, NAAC grades, and WBJEE cutoffs.',
    alternates: {
      canonical: 'https://bengalcampus.in/colleges',
    },
    openGraph: {
      title: 'Top Engineering Colleges in West Bengal 2027 | BengalCampus Directory',
      description:
        'Explore 29 verified engineering colleges in West Bengal with field-level provenance, official cutoffs, and transparent tuition fee structures.',
      url: 'https://bengalcampus.in/colleges',
      type: 'website',
      images: [
        {
          url: '/images/colleges/jadavpur-university-engineering.jpg',
          width: 1200,
          height: 675,
          alt: 'Top Engineering Colleges in West Bengal',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Top Engineering Colleges in West Bengal 2027 | BengalCampus',
      description:
        'Search verified WB engineering institutions by district, branch, cutoffs, and fee bands.',
      images: ['/images/colleges/jadavpur-university-engineering.jpg'],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}

export default async function CollegesPage({ searchParams }: CollegesPageProps) {
  const params = searchParams ? await searchParams : {};
  const type = params.type;

  let pageHeading = 'Engineering Colleges in West Bengal (2027 Admissions)';
  let pageDesc =
    'Comprehensive directory of 29 verified engineering institutions across West Bengal for 2027 admissions. Filter by government vs autonomous status, district location, tuition fee ceiling, and NIRF / NAAC accreditation.';

  let filteredCollegesForSchema = VERIFIED_COLLEGES;
  if (type === 'government') {
    pageHeading = 'Government Engineering Colleges in West Bengal (2027 Admissions)';
    pageDesc =
      'Comprehensive directory of verified government engineering colleges and state university engineering faculties across West Bengal. Highly subsidized tuition fees, premier research infrastructure, and official WBJEE closing ranks.';
    filteredCollegesForSchema = VERIFIED_COLLEGES.filter(
      (c) => c.category === 'State University Faculty' || c.category === 'Government Engineering College'
    );
  } else if (type === 'private') {
    pageHeading = 'Private & Autonomous Engineering Colleges in West Bengal (2027 Admissions)';
    pageDesc =
      'Comprehensive directory of 23 verified autonomous and MAKAUT-affiliated private engineering institutions across West Bengal. Audited B.Tech tuition fees, campus laboratories, NAAC accreditation, and placement footprints.';
    filteredCollegesForSchema = VERIFIED_COLLEGES.filter(
      (c) => c.category === 'Autonomous Private Institute' || c.category === 'Private Engineering College'
    );
  }

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: pageHeading,
    description: pageDesc,
    numberOfItems: filteredCollegesForSchema.length,
    itemListElement: filteredCollegesForSchema.map((college, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: college.name,
      url: `https://bengalcampus.in/colleges/${college.slug}`,
      description: `${college.category} institution in ${formatLocation(college.city, college.district)}. Code: ${college.wbjeebCode}.`,
    })),
  };

  return (
    <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />

      {/* 1. Breadcrumb Navigation (Server-rendered for instant indexing) */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500 mb-3">
        <Link href="/" className="hover:text-[#1455B8] transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <Link href="/colleges" className="hover:text-[#1455B8] transition-colors">
          Colleges
        </Link>
        {type && (
          <>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="font-semibold text-[#102A56] capitalize">
              {type === 'government' ? 'Government' : type === 'private' ? 'Private' : type}
            </span>
          </>
        )}
      </nav>

      {/* 2. SSR Page Header & Descriptive Context */}
      <div className="mb-6">
        <h1 className="text-3xl sm:text-4xl font-heading font-extrabold text-[#102A56] tracking-tight">
          {pageHeading}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-3xl leading-relaxed">
          {pageDesc}
        </p>
      </div>

      <Suspense
        fallback={
          <div className="min-h-[50vh] flex flex-col items-center justify-center gap-3">
            <Loader2 className="w-8 h-8 text-emerald-700 animate-spin" />
            <p className="text-xs text-slate-500 font-medium">Loading verified colleges directory...</p>
          </div>
        }
      >
        <CollegesDirectory />
      </Suspense>
    </div>
  );
}
