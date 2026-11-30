import React from 'react';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import Link from 'next/link';
import { VERIFIED_COLLEGES, getCollegeBySlug } from '@/data/colleges';
import { VERIFIED_CUTOFFS } from '@/data/cutoffs';
import { CollegeDetailClient } from './CollegeDetailClient';
import { CollegeCard } from '@/components/CollegeCard';
import { CollegeCampusBanner } from '@/components/CollegeCampusBanner';
import { CollegeHeaderEnquiry } from '@/components/college/CollegeHeaderEnquiry';
import { CollegeMobileHeroEnquiry } from '@/components/college/CollegeMobileHeroEnquiry';
import { CollegeGallery } from '@/components/CollegeGallery';
import { CollegeCounsellingCard } from '@/components/college/CollegeCounsellingCard';
import {
  MapPin,
  Building,
  Award,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
  Calendar,
  AlertCircle,
  FileText,
  HelpCircle,
  BookOpen,
  ArrowRight,
  ChevronRight,
  Mail,
  Phone,
  Home,
  Check,
  GraduationCap,
  Library,
  Wifi,
  Coins,
  FileSpreadsheet,
  Navigation,
  FileCheck2,
  Layers,
  Camera,
  Sparkles,
} from 'lucide-react';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return VERIFIED_COLLEGES.map((c) => ({
    slug: c.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const college = getCollegeBySlug(slug);
  if (!college) {
    return { title: 'College Not Found | BengalCampus' };
  }

  const rawImage =
    college.campusImageUrl ||
    college.campusImagesGallery?.[0]?.url ||
    '/images/campus-default.jpg';
  const fullImageUrl = rawImage.startsWith('http')
    ? rawImage
    : `https://bengalcampus.in${rawImage}`;
  const pageUrl = `https://bengalcampus.in/colleges/${college.slug}`;

  let metaTitle: string;
  let metaDesc: string;

  if (college.slug === 'haldia-institute-of-technology') {
    metaTitle = 'Haldia Institute of Technology: Fees, Cutoff & Placements 2026–27';
    metaDesc =
      'Explore Haldia Institute of Technology (HIT Haldia): 2026–27 B.Tech fees, WBJEE and JEE Main cutoff data, courses, placements, hostel details and official-source links.';
  } else if (college.slug === 'asansol-engineering-college') {
    metaTitle = 'Asansol Engineering College: WBJEE Cutoff 2026, Fees & B.Tech Courses';
    metaDesc = "Explore Asansol Engineering College's WBJEE admission information, available B.Tech branches, fee details and historical cutoff data. Check academic-year labels and official sources before applying.";
  } else if (college.slug === 'iem-kolkata') {
    metaTitle = 'IEM Kolkata (Salt Lake): B.Tech Admission 2027, Fees, Cutoff & Placements [Audited] | BengalCampus';
    metaDesc =
      'Comprehensive 2026–27 guide to IEM Kolkata (Salt Lake Sector V): B.Tech fees structure (₹9.45L total), WBJEE & JEE Main cutoffs, IEMJEE exam, NIRF placement report (₹6 LPA median), direct admission & hostel PG info.';
  } else {
    metaTitle = `${college.shortName || college.name}: B.Tech Admission 2027, Fees, Cutoff & Placements [Audited] | BengalCampus`;
    metaDesc = `Verified WBJEE cutoffs, 2026–27 tuition fees, seat intake, and AICTE/NAAC accreditation for ${college.name} (Code #${college.wbjeebCode}). Historical closing rank benchmarks.`;
  }

  return {
    title: metaTitle,
    description: metaDesc,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title: metaTitle,
      description: metaDesc,
      url: pageUrl,
      siteName: 'BengalCampus',
      images: [
        {
          url: fullImageUrl,
          width: 1200,
          height: 675,
          alt: `${college.name} Campus Infrastructure`,
        },
      ],
      locale: 'en_IN',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: metaTitle,
      description: metaDesc,
      images: [fullImageUrl],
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

export default async function CollegeDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const college = getCollegeBySlug(slug);

  if (!college) {
    notFound();
  }

  // Related colleges: prioritize same category (e.g. Autonomous Private) first, then district
  const relatedColleges = VERIFIED_COLLEGES.filter((c) => c.slug !== college.slug)
    .sort((a, b) => {
      const aSameCategory = a.category === college.category ? 2 : 0;
      const bSameCategory = b.category === college.category ? 2 : 0;
      const aSameDistrict = a.district === college.district ? 1 : 0;
      const bSameDistrict = b.district === college.district ? 1 : 0;
      return (bSameCategory + bSameDistrict) - (aSameCategory + aSameDistrict);
    })
    .slice(0, 3);

  // Comparison peers strictly aligned with similar private/autonomous or government peers
  const comparisonPeers = relatedColleges;

  // Historical WBJEE Cutoff archives for this institution
  const collegeCutoffs = VERIFIED_CUTOFFS.filter((c) => c.collegeSlug === college.slug);

  // Total verified approved intake
  const totalIntake = college.programs.reduce((acc, p) => acc + (p.intakeEst || 0), 0);

  const jsonLdCollege = {
    '@context': 'https://schema.org',
    '@type': ['CollegeOrUniversity', 'EducationalOrganization'],
    name: college.name,
    alternateName: [
      college.shortName,
      `WBJEE Code ${college.wbjeebCode}`,
      ...(college.slug === 'iem-kolkata'
        ? [
            'IEM College',
            'IEM College Kolkata',
            'IEM Kolkata',
            'IEM Salt Lake',
            'IEM Saltlake Kolkata',
            'Institute of Engineering & Management',
            'Institute of Engineering and Management',
            'Institute of Engineering and Management Kolkata',
            'IEM Salt Lake Sector V',
            'IEM Ashram Building',
            'IEM Management House',
            'IEM-UEM Group',
            'IEM Sector 5',
            'WBJEE Code 104',
          ]
        : college.slug === 'haldia-institute-of-technology'
        ? [
            'HIT Haldia',
            'HIT College Haldia',
            'Haldia Engineering College',
            'Haldia Institute of Technology Purba Medinipur',
            'MAKAUT College Code 103',
            'WBJEE Code 106',
          ]
        : [`${college.shortName} College`]),
    ],
    url: `https://bengalcampus.in/colleges/${college.slug}`,
    sameAs: college.officialWebsite ? [college.officialWebsite] : undefined,
    image: college.campusImageUrl
      ? (college.campusImageUrl.startsWith('http') ? college.campusImageUrl : `https://bengalcampus.in${college.campusImageUrl}`)
      : undefined,
    description: college.overview || `Official regulatory profile, tuition fees, and WBJEE cutoffs for ${college.name}.`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: college.address,
      addressLocality: college.city,
      addressRegion: 'West Bengal',
      postalCode: college.pincode,
      addressCountry: 'IN',
    },
    identifier: college.wbjeebCode,
  };

  const breadcrumbsSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://bengalcampus.in',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Colleges',
        item: 'https://bengalcampus.in/colleges',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: college.shortName,
        item: `https://bengalcampus.in/colleges/${college.slug}`,
      },
    ],
  };

  const cseCutoff = collegeCutoffs.find(
    (c) =>
      c.branchName.toLowerCase().includes('computer science') ||
      c.branchName.toLowerCase().includes('cse')
  );

  const cseCutoffText = cseCutoff
    ? `For B.Tech in Computer Science & Engineering (CSE) under the General quota, official WBJEE closing ranks were ${cseCutoff.approxClosingRankRound1.toLocaleString('en-IN')} in Round 1 and ${cseCutoff.approxClosingRankFinalRound.toLocaleString('en-IN')} in the Final / Mop-Up round.`
    : `Historical closing ranks vary by academic branch and reservation quota (General, TFW, OBC, SC, ST). Check our verified cutoffs table above for round-by-round statistics.`;

  const faqs =
    college.slug === 'iem-kolkata'
      ? [
          {
            question: 'What is the full name, campus location, and difference between IEM Salt Lake and UEM Kolkata?',
            answer:
              'IEM Kolkata stands for Institute of Engineering & Management. Its engineering and management campuses are located at Ashram Building (GN-34/2, Sector V) and Management House (D-1, Sector V), Salt Lake Electronics Complex, Kolkata 700091. IEM Salt Lake is an autonomous institution established in 1989. In contrast, University of Engineering & Management (UEM) is an independent private university campus located in New Town, Action Area III. While both operate under the IEM-UEM Group, they have distinct administrative setups and degree-awarding frameworks.',
          },
          {
            question: 'What is the official WBJEE counselling code and admission procedure for IEM Kolkata?',
            answer:
              'The official WBJEEB counselling institute code for IEM Kolkata is 104. While historical WBJEE centralized cutoffs serve as key comparison benchmarks, current undergraduate B.Tech admissions are conducted primarily through the official IEMJEE (IEM Joint Entrance Examination) entrance test at exam.iem.edu.in, alongside 10% All-India Quota through NTA JEE Main and direct institutional merit counselling.',
          },
          {
            question: 'What is the total fee for B.Tech CSE and semester-wise fee structure at IEM Kolkata?',
            answer:
              'The published 4-year (8-semester) B.Tech fee structure for Computer Science & Engineering (and other engineering streams) is ₹9,45,000 in total. Semester 1 (admission semester) is ₹1,40,000, which includes one-time admission charges of ₹25,000 and a refundable caution deposit of ₹10,000. Semesters 2 through 8 are ₹1,15,000 per semester. This excludes examination fees, uniform, and optional private hostel/mess facilities.',
          },
          {
            question: 'What WBJEE rank is required for B.Tech CSE and other branches at IEM Kolkata?',
            answer:
              'According to official WBJEE Code #104 allotment archives, General quota closing ranks for Computer Science & Engineering (CSE) typically range between 2,914 (Round 1) and 4,620 (Final/Mop-Up Round). CSE (AI & ML) closes around 6,100; Information Technology (IT) closes around 7,835; Electronics & Communication (ECE) closes around 9,850; and Electrical Engineering closes around 18,400. For AICTE Tuition Fee Waiver (TFW) quota in CSE, closing ranks close between 1,450 and 1,850.',
          },
          {
            question: 'What is the minimum Class 12 percentage requirement for direct admission at IEM Kolkata?',
            answer:
              'Under IEM Kolkata’s published admission guidelines, minimum Class 10 and Class 12 marks thresholds apply for direct institutional counselling: 85% aggregate in PCM (Physics, Chemistry, Maths) for CSE at the Salt Lake campus; 75% for CSE (AI & ML); 70% for Information Technology; and 60% for ECE, EE, Mechanical, and allied New Town computing programmes. Candidates must also clear the IEMJEE entrance test.',
          },
          {
            question: 'Can students from outside West Bengal apply to IEM Kolkata via JEE Main?',
            answer:
              'Yes. Candidates from outside West Bengal (All-India quota) are eligible for B.Tech admission at IEM Kolkata through NTA JEE Main Common Rank List (CRL) ranks under the 10% institutional quota or via the national online IEMJEE entrance examination. Historical All-India JEE Main CRL closing ranks for CSE have ranged between 28,000 and 36,000.',
          },
          {
            question: 'Is IEMJEE mandatory for IEM Kolkata B.Tech admission, and what is the exam pattern?',
            answer:
              'IEMJEE is the primary entrance route conducted across multiple rolling phases from February to July. The exam has ₹0 application fee and is held in both online (remote proctored) and offline test center modes. The 2-hour objective exam comprises 120 multiple-choice questions (30 Physics, 30 Chemistry, 60 Mathematics) aligned with Class 12 CBSE and West Bengal Higher Secondary curricula.',
          },
          {
            question: 'Can students get direct admission or management quota seats in IEM Kolkata without donation?',
            answer:
              'Yes, direct institutional admission is strictly merit-governed based on Class 12 PCM board marks (85%+ for CSE) and IEMJEE scores. IEM Kolkata strictly enforces a zero-donation policy: there are no capitation fees or cash donations. All tuition fees are standard published semester dues payable exclusively through official banking channels. Students are advised to avoid unauthorized brokers or middle-men.',
          },
          {
            question: 'What is the audited NIRF placement package and median salary at IEM Kolkata?',
            answer:
              'In the official NIRF 2026 statutory filing (for the 2024–25 graduating cohort), 787 out of 907 eligible undergraduate students were placed with an audited median salary of ₹6.00 LPA, while 102 students opted for higher studies. CSE and IT core branches recorded an average salary of ₹6.80 LPA. Peak international/off-campus offers reached ₹72 LPA, and domestic peak offers reached ₹32 LPA. Recurring recruiters include TCS (Digital & Ninja), Cognizant, PwC India, Oracle, Adobe, Infosys, and Capgemini.',
          },
          {
            question: 'Does IEM Kolkata have its own hostel, and what are the hostel/mess and PG charges?',
            answer:
              'IEM Kolkata does not maintain internal residential hostels within its GN-34/2 Salt Lake Sector V academic complex. Instead, students stay in private student hostels and verified Paying Guest (PG) facilities for boys and girls situated within 1 to 3 km across Salt Lake Sector V, Karunamoyee, and New Town. Monthly charges range from ₹8,000 to ₹12,000 per student, covering furnished rooms, 3 meals daily, Wi-Fi, electricity, and security.',
          },
          {
            question: 'What scholarships and financial assistance are available at IEM Kolkata?',
            answer:
              'Eligible students can access: (1) Swami Vivekananda Merit-cum-Means (SVMCM) scholarship providing ₹60,000/year for West Bengal domicile students with 60%+ in 12th and family income under ₹2.5 LPA; (2) West Bengal Student Credit Card (WBSCC) offering collateral-free education loans up to ₹10 Lakhs at 4% simple interest; (3) AICTE Tuition Fee Waiver (TFW) covering 100% tuition fees; and (4) Institutional merit scholarships offering 100% tuition waivers for WBJEE top 1,000 rankers.',
          },
          {
            question: 'How does IEM Kolkata compare to Heritage Institute of Technology (HIT) and Techno Main Salt Lake?',
            answer:
              'IEM Kolkata, Heritage Institute of Technology, and Techno Main Salt Lake (TMSL) form the top private engineering tier in West Bengal. IEM is renowned for its strict academic discipline (75% mandatory attendance, formal dress code), location in Sector V IT hub, and high placement consistency (₹6.00 LPA NIRF median). Heritage offers a larger 32-acre green residential campus with on-site hostels. Students can compare comprehensive fee, cutoff, and placement metrics on our dedicated IEM vs Heritage Comparison page.',
          },
        ]
      : college.slug === 'haldia-institute-of-technology'
      ? [
          {
            question: 'What is the WBJEE code and MAKAUT college code for Haldia Institute of Technology (HIT Haldia)?',
            answer:
              'The official WBJEEB counselling code for Haldia Institute of Technology is 106. When filling choice options during WBJEE centralized counselling, candidates must select Code 106. Separately, the college code designated by Maulana Abul Kalam Azad University of Technology (MAKAUT) for university examinations and registration is 103.',
          },
          {
            question: 'What are the complete 2026–27 B.Tech tuition fees and hostel charges at HIT Haldia?',
            answer:
              'For the 2026–27 academic cycle, the complete 4-year (8-semester) B.Tech fee at HIT Haldia without hostel is ₹6,12,700 for computing and circuit branches. With on-campus hostel accommodation, the total 4-year cost is ₹7,61,700. The core tuition fee is ₹60,500 per semester (₹1,21,000 per academic year). First semester admission fees total ₹98,700 (including tuition, admission charges, and refundable caution deposit). Semester hostel seat rent is ₹18,000 with a one-time refundable hostel deposit of ₹5,000. Semester autonomous examination fees are charged separately as notified.',
          },
          {
            question: 'Which 14 B.Tech engineering programmes are offered at HIT Haldia?',
            answer:
              'Haldia Institute of Technology offers 14 AICTE-approved B.Tech engineering branches: (1) Computer Science & Engineering (420 seats), (2) CSE AI & ML (240 seats), (3) CSE Data Science (120 seats), (4) CSE Cyber Security (120 seats), (5) Information Technology (180 seats), (6) Electronics & Communication Engineering (180 seats), (7) Electrical Engineering (120 seats), (8) Applied Electronics & Instrumentation (60 seats), (9) Mechanical Engineering (120 seats), (10) Chemical Engineering (120 seats), (11) Civil Engineering (90 seats), (12) Biotechnology (60 seats), (13) Food Technology (60 seats), and (14) Agricultural Engineering (30 seats). The total sanctioned annual intake is 1,920 seats.',
          },
          {
            question: 'What WBJEE rank is required for admission to Computer Science (CSE) at HIT Haldia?',
            answer:
              'In historical WBJEE centralized counselling archives under the General Open quota, B.Tech Computer Science & Engineering (CSE) had an opening closing rank around ~8,500 in Round 1 and closed at approximately ~14,200 in the Final/Mop-Up round. For candidates under the Tuition Fee Waiver (TFW) quota, closing ranks closed tighter around ~6,800. For the 10% All-India JEE Main quota, CSE closes around ~45,000 CRL.',
          },
          {
            question: 'What is the NIRF placement record and median salary at Haldia Institute of Technology?',
            answer:
              'According to the official NIRF 2026 Engineering institutional submission (2024–25 graduating cohort), 1,105 out of 1,380 eligible undergraduate students were placed through campus recruitment with an audited median salary of ₹4,50,000 (₹4.50 LPA), while 32 graduates progressed to higher studies. In the preceding 2023–24 cohort, 758 of 1,378 students were placed with a ₹3.00 LPA median. Major campus recruiters include Haldia Petrochemicals, IOCL, Wipro, TCS, Cognizant, Tech Mahindra, Infosys, and Praxair.',
          },
          {
            question: 'What is HIT Haldia’s NAAC and NBA accreditation status?',
            answer:
              'HIT Haldia was awarded NAAC Grade A with a CGPA of 3.31 in 2018; the institutional accreditation certificate linked on the official portal states validity through 31 December 2025 (institutional renewal and extension documentation is currently pending public verification). At the programme level, NBA Tier-I accreditation is valid through 30 June 2028 for AEIE, Electrical Engineering (EE), and Electronics & Communication Engineering (ECE). Programmes in CSE, Chemical, Mechanical, Biotechnology, Civil, IT, and Food Technology held accreditation valid through 30 June 2026 and are undergoing renewal.',
          },
          {
            question: 'What is HIT Haldia’s NIRF Engineering ranking?',
            answer:
              'In the Ministry of Education’s official National Institutional Ranking Framework (NIRF) Engineering evaluations, Haldia Institute of Technology was placed in the Rank Band 201–300 in both the 2024 and 2025 rankings.',
          },
          {
            question: 'How do hostel facilities and campus accommodation work at HIT Haldia?',
            answer:
              'HIT Haldia operates 11 on-campus residential hostels across its 37-acre campus (separate for boys and girls) with 24/7 security, high-speed Wi-Fi, indoor sports, and dining mess facilities. Hostel seat rent is ₹18,000 per semester with a ₹5,000 refundable caution deposit. Food and mess charges are operated on a cooperative cost basis by student committees.',
          },
        ]
      : [
          {
            question: `What is the official WBJEE counselling code for ${college.name} (${college.shortName})?`,
            answer: `The official West Bengal Joint Entrance Examination Board (WBJEEB) counselling code for ${college.name} is ${college.wbjeebCode}. When filling choice options during centralized e-counselling at wbjeeb.nic.in, search for code ${college.wbjeebCode} to select this institution.`,
          },
          {
            question: `What is the annual B.Tech tuition fee at ${college.shortName}?`,
            answer: college.feeStructure.annualTuitionMin
              ? `According to audited institutional accounts circulars and West Bengal Higher Education Fee Committee notices, the annual tuition fee at ${college.name} is ₹${college.feeStructure.annualTuitionMin.toLocaleString('en-IN')}${college.feeStructure.annualTuitionMax && college.feeStructure.annualTuitionMax !== college.feeStructure.annualTuitionMin ? ` to ₹${college.feeStructure.annualTuitionMax.toLocaleString('en-IN')}` : ''} per academic year (₹${Math.round(college.feeStructure.annualTuitionMin / 2).toLocaleString('en-IN')}${college.feeStructure.annualTuitionMax && college.feeStructure.annualTuitionMax !== college.feeStructure.annualTuitionMin ? ` to ₹${Math.round(college.feeStructure.annualTuitionMax / 2).toLocaleString('en-IN')}` : ''} per semester), totalling approximately ₹${(college.feeStructure.annualTuitionMin * 4).toLocaleString('en-IN')}${college.feeStructure.annualTuitionMax && college.feeStructure.annualTuitionMax !== college.feeStructure.annualTuitionMin ? ` to ₹${(college.feeStructure.annualTuitionMax * 4).toLocaleString('en-IN')}` : ''} across the 4-year degree course. All figures follow statutory regulatory schedules without undisclosed caps.`
              : `Official regulatory fee notices for ${college.name} are pending publication by the state fee committee. Please refer to our verified fee circular citation above or consult the institutional admissions desk.`,
          },
          {
            question: `What WBJEE rank is required for admission to Computer Science (CSE) at ${college.shortName}?`,
            answer: cseCutoffText,
          },
          {
            question: `What regulatory accreditations and university affiliations does ${college.shortName} hold?`,
            answer: `${college.name} is recognized as an ${college.regulatoryApproval || 'AICTE Approved'} technical institution and is affiliated with ${college.affiliation || 'MAKAUT (Maulana Abul Kalam Azad University of Technology)'}.${college.naacGrade ? ` The institution holds a NAAC accreditation grade of ${college.naacGrade}.` : ''}${college.nirfRankEngineering2024 ? ` In NIRF 2024 Engineering rankings, it achieved ${typeof college.nirfRankEngineering2024 === 'number' ? `#${college.nirfRankEngineering2024} across India` : college.nirfRankEngineering2024}.` : ''}`,
          },
          {
            question: `Which entrance examinations are accepted for admission to ${college.shortName}?`,
            answer: `Undergraduate B.Tech admissions to ${college.name} are primarily conducted through ${college.acceptedExams.join(', ')}. Seats are allocated via centralized WBJEEB counseling based on merit ranks, alongside recognized decentralized quotas.`,
          },
          {
            question: `How do I apply for B.Tech admission at ${college.shortName} for the 2027 academic session?`,
            answer: `For the 2027 academic session, undergraduate engineering admissions at ${college.name} will be administered through the WBJEE 2027 centralized e-counselling process (WBJEEB Code #${college.wbjeebCode}) and JEE Main quotas. Candidates must register at wbjeeb.nic.in, participate in choice filling, and lock ${college.shortName} based on verified closing cutoff ranks. Free 1-on-1 counseling is available on BengalCampus.`,
          },
        ];

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdCollege) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-8">
        {/* Breadcrumb Trail */}
        <nav aria-label="Breadcrumb" className="hidden sm:flex items-center gap-1.5 text-xs text-slate-500">
          <Link href="/" className="hover:text-[#1455B8] flex items-center gap-1">
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <Link href="/colleges" className="hover:text-[#1455B8]">
            Colleges
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-[#102A56] font-semibold truncate max-w-xs">{college.shortName}</span>
        </nav>

        {/* DESKTOP HEADER & BANNER (lg:block): Preserves user's exact "perfect position" */}
        <div className="hidden lg:block space-y-8">
          <CollegeCampusBanner college={college} />
          <CollegeHeaderEnquiry college={college} />
        </div>

        {/* MOBILE TOP HERO & ENQUIRY FORM (lg:hidden): Matches user's uploaded reference image */}
        <div className="lg:hidden space-y-4">
          <CollegeMobileHeroEnquiry college={college} />
        </div>

        {/* Sticky In-Page Navigation Bar (Matches Mockup 3) */}
        <div className="sticky top-16 z-20 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-2.5 bg-white/95 backdrop-blur-md border-y border-slate-200 shadow-xs">
          <div className="max-w-7xl mx-auto flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar text-xs font-semibold text-slate-600">
            <a
              href="#overview"
              className="px-3.5 py-1.5 rounded-lg text-[#1455B8] bg-blue-50 font-bold hover:bg-blue-100 transition-colors whitespace-nowrap"
            >
              About the College
            </a>
            <a
              href="#programs"
              className="px-3.5 py-1.5 rounded-lg hover:bg-slate-100 hover:text-slate-900 transition-colors whitespace-nowrap"
            >
              Courses & Seats
            </a>
            <a
              href="#cutoffs"
              className="px-3.5 py-1.5 rounded-lg hover:bg-slate-100 hover:text-slate-900 transition-colors whitespace-nowrap"
            >
              WBJEE Cutoff
            </a>
            <a
              href="#counselling-banner"
              className="px-3.5 py-1.5 rounded-lg text-amber-900 bg-amber-100/90 hover:bg-amber-200 font-extrabold transition-colors whitespace-nowrap flex items-center gap-1.5 border border-amber-300 shadow-2xs"
            >
              <Phone className="w-3 h-3 text-amber-800" />
              <span>Free Counselling</span>
            </a>
            <a
              href="#fees"
              className="px-3.5 py-1.5 rounded-lg hover:bg-slate-100 hover:text-slate-900 transition-colors whitespace-nowrap"
            >
              Fees & Scholarships
            </a>
            <a
              href="#placements"
              className="px-3.5 py-1.5 rounded-lg hover:bg-slate-100 hover:text-slate-900 transition-colors whitespace-nowrap"
            >
              Placements
            </a>
            {college.campusImagesGallery && college.campusImagesGallery.length > 0 && (
              <a
                href="#gallery"
                className="px-3.5 py-1.5 rounded-lg hover:bg-slate-100 hover:text-slate-900 transition-colors whitespace-nowrap flex items-center gap-1"
              >
                <span>Campus Photos</span>
                <span className="text-[10px] bg-blue-100 text-[#1455B8] px-1.5 py-0.5 rounded font-bold">
                  {college.campusImagesGallery.length}
                </span>
              </a>
            )}
            <a
              href="#facilities"
              className="px-3.5 py-1.5 rounded-lg hover:bg-slate-100 hover:text-slate-900 transition-colors whitespace-nowrap"
            >
              Facilities
            </a>
            <a
              href="#roadmap"
              className="px-3.5 py-1.5 rounded-lg hover:bg-slate-100 hover:text-slate-900 transition-colors whitespace-nowrap"
            >
              Admission Roadmap
            </a>
            {relatedColleges.length > 0 && (
              <a
                href="#related"
                className="px-3.5 py-1.5 rounded-lg hover:bg-slate-100 hover:text-slate-900 transition-colors whitespace-nowrap"
              >
                Similar Colleges
              </a>
            )}
          </div>
        </div>

        {/* Main Content Two-Column Grid (Matches Mockup 3) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Column (~68%) */}
          <div className="lg:col-span-2 space-y-8">
            {/* 1. About the College Section (Matches Mockup 3) */}
            <section id="overview" className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h2 className="font-heading font-extrabold text-xl text-[#102A56]">
                  About the College
                </h2>
                <a
                  href={college.provenance.overview.sourceUrl || college.officialWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#1455B8] hover:underline font-semibold flex items-center gap-1"
                >
                  <span>Official Record</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-normal">
                {college.overview}
              </p>

              {/* Answer-First Featured Snippet Box (Optimised for Google AI Overviews & Position-Zero citations) */}
              {college.overview && (
                <div className="mt-4 p-4 bg-blue-50 border-l-4 border-[#1455B8] rounded-r-lg">
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {college.overview}
                  </p>
                </div>
              )}

              {/* Google AI Overview & Generative Engine Snapshot (Structured for featured answer citations) */}
              <div className="p-4 rounded-xl bg-gradient-to-r from-blue-50/80 to-slate-50 border border-blue-200/80 text-xs text-slate-800 space-y-2">
                <div className="flex items-center gap-1.5 font-bold text-[#102A56]">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  <span>Key Facts & Admission Summary at a Glance</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1 text-[11px]">
                  <div className="p-2.5 rounded-lg bg-white border border-[#dddddd]">
                    <span className="text-[#6a6a6a] block">WBJEE Code</span>
                    <strong className="text-[#102A56] font-mono text-xs">#{college.wbjeebCode}</strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white border border-[#dddddd]">
                    <span className="text-[#6a6a6a] block">Status</span>
                    <strong className="text-[#222222] text-xs">{college.category}</strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white border border-[#dddddd]">
                    <span className="text-[#6a6a6a] block">Annual Tuition</span>
                    <strong className="text-[#1455B8] text-xs">
                      {college.feeStructure.annualTuitionMin ? `₹${college.feeStructure.annualTuitionMin.toLocaleString('en-IN')}` : 'Gazette'}
                    </strong>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white border border-[#dddddd]">
                    <span className="text-[#6a6a6a] block">Accreditation</span>
                    <strong className="text-[#0B7A62] text-xs">
                      {college.naacGrade ? `NAAC Grade ${college.naacGrade}` : 'AICTE Approved'}
                    </strong>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="font-semibold text-slate-700">Location:</span>
                <span>{college.address}, {college.city} - {college.pincode}</span>
                <span>•</span>
                <span className="font-semibold text-slate-700">Affiliation:</span>
                <span>{college.affiliation}</span>
              </div>
            </section>

            {/* Campus Architecture & Photographic Gallery Section (Rendered only if authentic images exist) */}
            {college.campusImagesGallery && college.campusImagesGallery.length > 0 && (
              <CollegeGallery
                collegeName={college.name}
                collegeShortName={college.shortName}
                images={college.campusImagesGallery}
                sourceName={college.imageAttribution?.sourceName}
              />
            )}

            {/* Approved Programs & Intakes Matrix */}
            <section
              id="programs"
              style={{ borderRadius: 14, border: '1px solid #dddddd' }}
              className="bg-white p-5 sm:p-7 shadow-xs space-y-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#eeeeee] pb-4">
                <div>
                  <h2 className="font-heading font-bold text-lg sm:text-xl text-[#102A56]">
                    B.Tech Programs Offered
                  </h2>
                  <p className="text-xs text-[#6a6a6a]">
                    Approved engineering disciplines under WBJEE centralized seat allocation matrix
                  </p>
                </div>
                <a
                  href={college.provenance.programs.sourceUrl || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#1455B8] hover:underline font-medium flex items-center gap-1 shrink-0 self-start sm:self-auto"
                >
                  <span>Source: WBJEEB Seat Matrix</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {college.programs.map((program, idx) => (
                  <div
                    key={idx}
                    style={{
                      borderRadius: 12,
                      border: '1px solid #dddddd',
                      background: '#ffffff',
                    }}
                    className="p-4 hover:border-[#102A56]/40 hover:shadow-xs transition-all flex flex-col justify-between gap-3 group"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          style={{
                            borderRadius: 6,
                            border: '1px solid #dddddd',
                            background: '#f7f7f7',
                            color: '#102A56',
                          }}
                          className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5"
                        >
                          B.Tech • 4-Year Degree
                        </span>
                        {program.nbaAccredited ? (
                          <span
                            style={{
                              borderRadius: 9999,
                              background: '#0F8B70',
                              color: '#ffffff',
                            }}
                            className="text-[10px] font-bold px-2 py-0.5 flex items-center gap-1 shadow-2xs"
                          >
                            <Check className="w-2.5 h-2.5" />
                            <span>NBA Accredited</span>
                          </span>
                        ) : (
                          <span
                            style={{
                              borderRadius: 9999,
                              border: '1px solid #dddddd',
                              background: '#f7f7f7',
                              color: '#6a6a6a',
                            }}
                            className="text-[10px] font-medium px-2 py-0.5"
                          >
                            AICTE Approved
                          </span>
                        )}
                      </div>
                      <h3 className="font-bold text-sm text-[#222222] group-hover:text-[#102A56] transition-colors leading-snug">
                        {program.name}
                      </h3>
                    </div>

                    <div className="pt-2 border-t border-[#eeeeee] flex items-center justify-between text-xs text-[#6a6a6a]">
                      <span className="font-medium">
                        Intake: <strong className="text-[#222222]">{program.intakeEst ? `${program.intakeEst} seats` : 'Per AICTE'}</strong>
                      </span>
                      <Link
                        href={`/counselling-simulator?preselect=${college.slug}&branch=${encodeURIComponent(program.name)}`}
                        rel="nofollow"
                        className="text-[#1455B8] hover:underline font-bold inline-flex items-center gap-1 text-[11px]"
                      >
                        <span>Simulate Choice</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Historical WBJEE Cutoffs Section */}
            <section
              id="cutoffs"
              style={{ borderRadius: 14, border: '1px solid #dddddd' }}
              className="bg-white p-5 sm:p-7 shadow-xs space-y-5"
            >
              {/* Section Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#eeeeee] pb-4">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-heading font-bold text-lg sm:text-xl text-[#102A56]">
                      {college.slug === 'iem-kolkata'
                        ? 'Historical WBJEE Cutoff Ranks (Archive Reference)'
                        : 'WBJEE Cutoff Ranks (Closing Rank Archives)'}
                    </h2>
                    <span
                      style={{
                        borderRadius: 9999,
                        border: '1px solid #dddddd',
                        background: '#f7f7f7',
                        color: '#102A56',
                      }}
                      className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5"
                    >
                      {college.slug === 'iem-kolkata' ? 'Historical Archive' : 'Official Benchmarks'}
                    </span>
                  </div>
                  <p className="text-xs text-[#6a6a6a]">
                    {college.slug === 'iem-kolkata'
                      ? 'Historical centralized allotment closing ranks across counselling rounds (WBJEE Code #104 archive)'
                      : 'Official centralized allotment closing ranks across counselling rounds'}
                  </p>
                </div>
                <Link
                  href="/cutoffs"
                  style={{
                    borderRadius: 9999,
                    border: '1px solid #dddddd',
                    background: '#ffffff',
                    color: '#102A56',
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold hover:bg-[#f7f7f7] transition-colors shrink-0 self-start sm:self-auto cursor-pointer"
                >
                  <span>Open Cutoff Calculator</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#1455B8]" />
                </Link>
              </div>

              {college.slug === 'iem-kolkata' && (
                <div className="p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 space-y-3">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#1455B8] shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <p className="font-bold text-slate-900 text-sm">
                        IEM Kolkata Admission Channels &amp; WBJEE Code #104 Cutoff Benchmarks
                      </p>
                      <p className="text-slate-600 leading-relaxed">
                        Admission into B.Tech engineering programmes at IEM Kolkata (Salt Lake Sector V) is conducted across multiple merit-governed routes for the 2026–2027 cycle:
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
                    <div className="p-3 bg-white rounded-lg border border-slate-200 space-y-1">
                      <span className="text-[11px] font-bold text-[#1455B8] uppercase tracking-wider block">Route 1: Primary Exam</span>
                      <strong className="text-slate-900 block font-semibold text-xs">IEMJEE Entrance Test</strong>
                      <p className="text-slate-600 text-[11px] leading-relaxed">
                        100% free entrance test at <a href="https://exam.iem.edu.in" target="_blank" rel="noopener noreferrer" className="text-[#1455B8] underline font-medium">exam.iem.edu.in</a>. Conducted across rolling online and offline phases for branch allotment.
                      </p>
                    </div>

                    <div className="p-3 bg-white rounded-lg border border-slate-200 space-y-1">
                      <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider block">Route 2: WBJEE Historical</span>
                      <strong className="text-slate-900 block font-semibold text-xs">WBJEE Code #104 Archives</strong>
                      <p className="text-slate-600 text-[11px] leading-relaxed">
                        Historical centralized e-counselling cutoffs. Round 1 to Mop-Up closing ranks displayed below provide essential comparative benchmarks.
                      </p>
                    </div>

                    <div className="p-3 bg-white rounded-lg border border-slate-200 space-y-1">
                      <span className="text-[11px] font-bold text-purple-800 uppercase tracking-wider block">Route 3: Outside WB</span>
                      <strong className="text-slate-900 block font-semibold text-xs">JEE Main 10% Quota</strong>
                      <p className="text-slate-600 text-[11px] leading-relaxed">
                        All-India quota for candidates from outside West Bengal based on NTA JEE Main CRL ranks (historical CSE CRL cutoff: ~28,000–36,000).
                      </p>
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-amber-50/80 border border-amber-200 text-amber-900 space-y-1">
                    <div className="flex items-center gap-1.5 font-bold text-amber-950 text-xs">
                      <AlertCircle className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                      <span>Direct Admission &amp; Management Quota Transparency (Zero Donation Policy)</span>
                    </div>
                    <p className="text-amber-800 text-[11px] leading-relaxed">
                      Direct admission is strictly merit-governed based on 10th &amp; 12th board marks (85% aggregate in PCM for CSE Salt Lake, 75% for CSE AI/ML, 70% for IT, 60% for ECE/EE/ME) alongside IEMJEE registration. <strong>IEM Kolkata enforces a strict zero-donation policy</strong>: all fees are standard published semester amounts paid via official banking channels. No donation or capitation fees are authorized.
                    </p>
                  </div>
                </div>
              )}

              {college.slug === 'haldia-institute-of-technology' && (
                <div className="p-3.5 rounded-xl bg-blue-50/90 border border-blue-200 text-xs text-blue-950 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#1455B8] shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <p className="font-bold">Official WBJEE Code #106 &amp; JEE Main Allotment Benchmarks</p>
                    <p className="text-blue-900 leading-relaxed">
                      HIT Haldia admits 90% of undergraduate B.Tech seats through centralized WBJEE counselling (Institute Code 106) and 10% through NTA JEE Main CRL ranks. Below are verified round-wise closing ranks from official allotment archives.
                    </p>
                  </div>
                </div>
              )}

              {collegeCutoffs.length > 0 ? (
                <>
                  {/* Mobile Cards View (Visible on screens < 768px) */}
                  <div className="space-y-3 md:hidden">
                    {collegeCutoffs.map((co, idx) => (
                      <div
                        key={idx}
                        style={{
                          borderRadius: 12,
                          border: '1px solid #dddddd',
                          background: '#ffffff',
                        }}
                        className="p-3.5 space-y-3 shadow-xs"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-bold text-sm text-[#222222] leading-snug">
                            {co.branchName}
                          </h3>
                          <span
                            style={{
                              borderRadius: 6,
                              border: '1px solid #dddddd',
                              background: '#f7f7f7',
                            }}
                            className="text-[10px] font-bold px-2 py-0.5 text-[#222222] shrink-0"
                          >
                            {co.quota}
                          </span>
                        </div>

                        {/* 2-Column Cutoff Metric Boxes */}
                        <div className="grid grid-cols-2 gap-2">
                          <div
                            style={{
                              borderRadius: 8,
                              border: '1px solid #E2E8F0',
                              background: '#FAFBFD',
                            }}
                            className="p-2.5"
                          >
                            <span className="text-[10px] uppercase font-bold tracking-wider text-[#6a6a6a] block">
                              Round 1 Cutoff
                            </span>
                            <span
                              style={{
                                borderRadius: 6,
                                border: '1px solid #A8DAB5',
                                background: '#E6F4EA',
                                color: '#0B7A62',
                              }}
                              className="inline-block mt-1 px-2 py-0.5 font-mono font-bold text-xs whitespace-nowrap"
                            >
                              GMR {co.approxClosingRankRound1.toLocaleString('en-IN')}
                            </span>
                          </div>

                          <div
                            style={{
                              borderRadius: 8,
                              border: '1px solid #E2E8F0',
                              background: '#FAFBFD',
                            }}
                            className="p-2.5"
                          >
                            <span className="text-[10px] uppercase font-bold tracking-wider text-[#6a6a6a] block">
                              Final Round Cutoff
                            </span>
                            <span
                              style={{
                                borderRadius: 6,
                                border: '1px solid #BFDBFE',
                                background: '#EAF2FF',
                                color: '#1455B8',
                              }}
                              className="inline-block mt-1 px-2 py-0.5 font-mono font-bold text-xs whitespace-nowrap"
                            >
                              GMR {co.approxClosingRankFinalRound.toLocaleString('en-IN')}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between text-[11px] text-[#888888] pt-2 border-t border-[#f1f1f1]">
                          <span>Source: {co.academicCycle}</span>
                          <span className="font-semibold text-[#102A56]">Centralized Allotment</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Desktop Table View (Visible on md screens and above) */}
                  <div className="hidden md:block overflow-x-auto">
                    <table className="w-full text-left text-xs sm:text-sm">
                      <thead>
                        <tr className="border-b border-[#eeeeee] text-[11px] font-bold text-[#6a6a6a] uppercase tracking-wider">
                          <th className="py-3 px-2 whitespace-nowrap">Branch Specialization</th>
                          <th className="py-3 px-2 whitespace-nowrap">Seat Quota</th>
                          <th className="py-3 px-2 whitespace-nowrap">Round 1 Cutoff</th>
                          <th className="py-3 px-2 whitespace-nowrap">Final Round Cutoff</th>
                          <th className="py-3 px-2 text-right whitespace-nowrap">Cycle Source</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#eeeeee] text-[#222222]">
                        {collegeCutoffs.map((co, idx) => (
                          <tr key={idx} className="hover:bg-[#f7f7f7] transition-colors">
                            <td className="py-3.5 px-2 font-semibold text-[#222222]">
                              {co.branchName}
                            </td>
                            <td className="py-3.5 px-2 whitespace-nowrap">
                              <span
                                style={{
                                  borderRadius: 6,
                                  border: '1px solid #dddddd',
                                  background: '#f7f7f7',
                                }}
                                className="text-[10px] font-bold px-2 py-0.5 text-[#222222]"
                              >
                                {co.quota}
                              </span>
                            </td>
                            <td className="py-3.5 px-2 whitespace-nowrap">
                              <span
                                style={{
                                  borderRadius: 6,
                                  border: '1px solid #A8DAB5',
                                  background: '#E6F4EA',
                                  color: '#0B7A62',
                                }}
                                className="inline-block px-2.5 py-1 font-mono font-bold text-xs whitespace-nowrap"
                              >
                                GMR {co.approxClosingRankRound1.toLocaleString('en-IN')}
                              </span>
                            </td>
                            <td className="py-3.5 px-2 whitespace-nowrap">
                              <span
                                style={{
                                  borderRadius: 6,
                                  border: '1px solid #BFDBFE',
                                  background: '#EAF2FF',
                                  color: '#1455B8',
                                }}
                                className="inline-block px-2.5 py-1 font-mono font-bold text-xs whitespace-nowrap"
                              >
                                GMR {co.approxClosingRankFinalRound.toLocaleString('en-IN')}
                              </span>
                            </td>
                            <td className="py-3.5 px-2 text-right text-xs text-[#6a6a6a] whitespace-nowrap">
                              {co.academicCycle}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              ) : (
                <div
                  style={{
                    borderRadius: 12,
                    border: '1px solid #dddddd',
                    background: '#f7f7f7',
                  }}
                  className="p-4 text-xs text-[#6a6a6a] space-y-2"
                >
                  <p className="font-medium text-[#222222]">
                    Detailed branch closing ranks for WBJEE Code {college.wbjeebCode} ({college.shortName}) are currently being synchronized from official WBJEEB allotment reports.
                  </p>
                  <p className="text-[#6a6a6a]">
                    Admissions are strictly merit-ranked through WBJEE centralized e-counselling. Enter your rank in our Cutoff Explorer to review comparable institutions.
                  </p>
                  <Link
                    href="/cutoffs"
                    style={{ color: '#102A56' }}
                    className="inline-flex items-center gap-1.5 text-xs font-bold hover:underline pt-1"
                  >
                    <span>Check All WBJEE Cutoffs</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#1455B8]" />
                  </Link>
                </div>
              )}
            </section>

            {/* Fee Breakdown & Caution Notice */}
            <section id="fees" className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <h2 className="font-heading font-bold text-lg text-slate-900">
                    Tuition Fees & Regulatory Disclosures
                  </h2>
                  <p className="text-xs text-slate-500">
                    Audited annual tuition bands and 4-year completion cost disclosures
                  </p>
                </div>
                <a
                  href={college.provenance.fees.sourceUrl || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] text-emerald-700 hover:text-emerald-800 font-medium flex items-center gap-1"
                >
                  <span>Fee Circular Citation</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
                  <span className="text-xs text-slate-500 font-medium">Annual Tuition Fee</span>
                  <p className="text-lg font-extrabold text-slate-900">
                    {college.feeStructure.annualTuitionMin && college.feeStructure.annualTuitionMax
                      ? (college.feeStructure.annualTuitionMin === college.feeStructure.annualTuitionMax
                          ? `₹${college.feeStructure.annualTuitionMin.toLocaleString('en-IN')}`
                          : `₹${college.feeStructure.annualTuitionMin.toLocaleString('en-IN')} – ₹${college.feeStructure.annualTuitionMax.toLocaleString('en-IN')}`)
                      : 'Consult official circular'}
                  </p>
                  <span className="text-[11px] text-slate-500 block">
                    {college.feeStructure.annualTuitionMin &&
                    college.feeStructure.annualTuitionMax &&
                    college.feeStructure.annualTuitionMax !== college.feeStructure.annualTuitionMin
                      ? `~₹${Math.round(college.feeStructure.annualTuitionMin / 2).toLocaleString('en-IN')} – ₹${Math.round(college.feeStructure.annualTuitionMax / 2).toLocaleString('en-IN')} / semester`
                      : 'Per academic year'}
                  </span>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
                  <span className="text-xs text-slate-500 font-medium">Estimated 4-Year Tuition</span>
                  <p className="text-lg font-extrabold text-slate-900">
                    {college.feeStructure.annualTuitionMin
                      ? (college.feeStructure.annualTuitionMax && college.feeStructure.annualTuitionMax !== college.feeStructure.annualTuitionMin
                          ? `₹${(college.feeStructure.annualTuitionMin * 4).toLocaleString('en-IN')} – ₹${(college.feeStructure.annualTuitionMax * 4).toLocaleString('en-IN')}`
                          : `₹${(college.feeStructure.annualTuitionMin * 4).toLocaleString('en-IN')}`)
                      : 'Subject to gazette'}
                  </p>
                  <span className="text-[11px] text-slate-500 block">Complete 8-semester course</span>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
                  <span className="text-xs text-slate-500 font-medium">One-Time & Caution Fees</span>
                  <p className="text-lg font-extrabold text-slate-900">
                    {college.feeStructure.oneTimeAdmissionFee
                      ? `~₹${college.feeStructure.oneTimeAdmissionFee.toLocaleString('en-IN')}`
                      : 'Nominal'}
                  </p>
                  <span className="text-[11px] text-slate-500 block">Refundable caution deposits</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-amber-950">
                  <AlertCircle className="w-4 h-4 text-amber-700 shrink-0" />
                  <span>Applicant Advisory Notice</span>
                </div>
                <p className="leading-relaxed">{college.feeStructure.disclaimer}</p>
              </div>

              {/* IEM Kolkata 8-Semester Detailed Fee Breakdown Table & Hostel / PG Guide */}
              {college.slug === 'iem-kolkata' && (
                <div className="p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-4 text-xs">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm">
                        Official 8-Semester Fee Schedule (B.Tech 4-Year Course)
                      </h3>
                      <p className="text-slate-500 text-[11px]">
                        Published statutory semester-wise tuition and institutional fees for IEM Salt Lake Sector V campus
                      </p>
                    </div>
                    <span className="text-[10px] font-bold text-[#1455B8] bg-blue-50 px-2 py-0.5 rounded border border-blue-200 self-start sm:self-auto">
                      Published Schedule
                    </span>
                  </div>

                  <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold uppercase text-[10px]">
                        <tr>
                          <th className="py-2.5 px-3">Semester</th>
                          <th className="py-2.5 px-3">Tuition &amp; Semester Dues</th>
                          <th className="py-2.5 px-3">Admission / Caution Fee</th>
                          <th className="py-2.5 px-3">Total Payable</th>
                          <th className="py-2.5 px-3">Component Highlights</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-slate-700">
                        <tr>
                          <td className="py-2 px-3 font-semibold text-slate-900">Semester 1 (Admission)</td>
                          <td className="py-2 px-3 font-mono">₹1,05,000</td>
                          <td className="py-2 px-3 font-mono font-bold text-emerald-800">₹35,000*</td>
                          <td className="py-2 px-3 font-mono font-bold text-[#1455B8]">₹1,40,000</td>
                          <td className="py-2 px-3 text-slate-500 text-[11px]">*Includes ₹25k admission fee + ₹10k caution deposit</td>
                        </tr>
                        <tr>
                          <td className="py-2 px-3 font-semibold text-slate-900">Semester 2</td>
                          <td className="py-2 px-3 font-mono">₹1,15,000</td>
                          <td className="py-2 px-3 font-mono text-slate-400">—</td>
                          <td className="py-2 px-3 font-mono font-bold text-[#1455B8]">₹1,15,000</td>
                          <td className="py-2 px-3 text-slate-500 text-[11px]">Semester tuition &amp; laboratory fees</td>
                        </tr>
                        <tr>
                          <td className="py-2 px-3 font-semibold text-slate-900">Semester 3</td>
                          <td className="py-2 px-3 font-mono">₹1,15,000</td>
                          <td className="py-2 px-3 font-mono text-slate-400">—</td>
                          <td className="py-2 px-3 font-mono font-bold text-[#1455B8]">₹1,15,000</td>
                          <td className="py-2 px-3 text-slate-500 text-[11px]">Semester tuition &amp; departmental library</td>
                        </tr>
                        <tr>
                          <td className="py-2 px-3 font-semibold text-slate-900">Semester 4</td>
                          <td className="py-2 px-3 font-mono">₹1,15,000</td>
                          <td className="py-2 px-3 font-mono text-slate-400">—</td>
                          <td className="py-2 px-3 font-mono font-bold text-[#1455B8]">₹1,15,000</td>
                          <td className="py-2 px-3 text-slate-500 text-[11px]">Semester tuition &amp; compute lab facilities</td>
                        </tr>
                        <tr>
                          <td className="py-2 px-3 font-semibold text-slate-900">Semester 5</td>
                          <td className="py-2 px-3 font-mono">₹1,15,000</td>
                          <td className="py-2 px-3 font-mono text-slate-400">—</td>
                          <td className="py-2 px-3 font-mono font-bold text-[#1455B8]">₹1,15,000</td>
                          <td className="py-2 px-3 text-slate-500 text-[11px]">Semester tuition &amp; pre-placement training</td>
                        </tr>
                        <tr>
                          <td className="py-2 px-3 font-semibold text-slate-900">Semester 6</td>
                          <td className="py-2 px-3 font-mono">₹1,15,000</td>
                          <td className="py-2 px-3 font-mono text-slate-400">—</td>
                          <td className="py-2 px-3 font-mono font-bold text-[#1455B8]">₹1,15,000</td>
                          <td className="py-2 px-3 text-slate-500 text-[11px]">Semester tuition &amp; industry skill workshops</td>
                        </tr>
                        <tr>
                          <td className="py-2 px-3 font-semibold text-slate-900">Semester 7</td>
                          <td className="py-2 px-3 font-mono">₹1,15,000</td>
                          <td className="py-2 px-3 font-mono text-slate-400">—</td>
                          <td className="py-2 px-3 font-mono font-bold text-[#1455B8]">₹1,15,000</td>
                          <td className="py-2 px-3 text-slate-500 text-[11px]">Semester tuition &amp; final project evaluation</td>
                        </tr>
                        <tr>
                          <td className="py-2 px-3 font-semibold text-slate-900">Semester 8</td>
                          <td className="py-2 px-3 font-mono">₹1,15,000</td>
                          <td className="py-2 px-3 font-mono text-slate-400">—</td>
                          <td className="py-2 px-3 font-mono font-bold text-[#1455B8]">₹1,15,000</td>
                          <td className="py-2 px-3 text-slate-500 text-[11px]">Semester tuition &amp; degree processing</td>
                        </tr>
                        <tr className="bg-slate-50 font-bold border-t-2 border-slate-300 text-slate-900">
                          <td className="py-2.5 px-3">Total (8 Semesters / 4 Years)</td>
                          <td className="py-2.5 px-3 font-mono text-slate-700">₹9,10,000</td>
                          <td className="py-2.5 px-3 font-mono text-slate-700">₹35,000</td>
                          <td className="py-2.5 px-3 font-mono text-base text-[#1455B8]">₹9,45,000</td>
                          <td className="py-2.5 px-3 text-[11px] text-slate-500">Statutory institutional fee across all 4 years</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  {/* Hostel, Mess & PG Guide for IEM Salt Lake */}
                  <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-2">
                    <span className="font-bold text-slate-900 text-sm block">Hostel, Mess &amp; PG Accommodation Guide (Salt Lake Sector V):</span>
                    <p className="text-slate-600 leading-relaxed">
                      IEM Kolkata does not maintain residential hostel quarters inside its GN-34/2 Ashram Building academic complex. Instead, students stay in private student hostels and Paying Guest (PG) facilities for boys and girls located within 1 to 3 km across <strong>Salt Lake Sector V, Karunamoyee, Salt Lake Sector I/II/III, and New Town</strong>.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 text-slate-700">
                      <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-100">
                        <strong className="text-slate-900 block font-semibold">Average PG / Hostel Rent:</strong>
                        <span>₹8,000 – ₹12,000 / month</span>
                        <span className="text-[10px] text-slate-400 block">Twin / triple sharing with Wi-Fi &amp; power</span>
                      </div>
                      <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-100">
                        <strong className="text-slate-900 block font-semibold">Mess &amp; Fooding Charges:</strong>
                        <span>Included in most PGs</span>
                        <span className="text-[10px] text-slate-400 block">3 meals/day (breakfast, lunch, dinner)</span>
                      </div>
                      <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-100">
                        <strong className="text-slate-900 block font-semibold">Commute &amp; Transport:</strong>
                        <span>5–15 min walk / auto</span>
                        <span className="text-[10px] text-slate-400 block">Close to Sector V Metro &amp; Karunamoyee bus hub</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Haldia 8-Semester Detailed Fee Breakdown Table */}
              {college.slug === 'haldia-institute-of-technology' && (
                <div className="p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-3 text-xs">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm">
                        Official 8-Semester Fee Schedule (2026–27 Academic Cycle)
                      </h3>
                      <p className="text-slate-500 text-[11px]">
                        Statutory semester-wise breakdown for B.Tech computing, circuit &amp; allied programmes
                      </p>
                    </div>
                    <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 self-start sm:self-auto">
                      Official Gazette
                    </span>
                  </div>

                  <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold uppercase text-[10px]">
                        <tr>
                          <th className="py-2.5 px-3">Semester</th>
                          <th className="py-2.5 px-3">Fee (Without Hostel)</th>
                          <th className="py-2.5 px-3">Hostel Seat Rent</th>
                          <th className="py-2.5 px-3">Total (With Hostel)</th>
                          <th className="py-2.5 px-3">Component Highlights</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-slate-700">
                        <tr>
                          <td className="py-2 px-3 font-semibold text-slate-900">Semester 1 (Admission)</td>
                          <td className="py-2 px-3 font-mono font-bold text-[#1455B8]">₹98,700</td>
                          <td className="py-2 px-3 font-mono">₹18,000 + ₹5,000*</td>
                          <td className="py-2 px-3 font-mono font-bold text-emerald-800">₹1,21,700</td>
                          <td className="py-2 px-3 text-slate-500 text-[11px]">Tuition ₹60.5k + Admission ₹15k + Caution ₹8k + Univ/Lib fees</td>
                        </tr>
                        <tr>
                          <td className="py-2 px-3 font-semibold text-slate-900">Semester 2</td>
                          <td className="py-2 px-3 font-mono font-bold text-[#1455B8]">₹73,500</td>
                          <td className="py-2 px-3 font-mono">₹18,000</td>
                          <td className="py-2 px-3 font-mono font-bold text-emerald-800">₹91,500</td>
                          <td className="py-2 px-3 text-slate-500 text-[11px]">Tuition ₹60.5k + Development fee ₹11k + Library/Student fund</td>
                        </tr>
                        <tr>
                          <td className="py-2 px-3 font-semibold text-slate-900">Semester 3</td>
                          <td className="py-2 px-3 font-mono font-bold text-[#1455B8]">₹76,000</td>
                          <td className="py-2 px-3 font-mono">₹18,000</td>
                          <td className="py-2 px-3 font-mono font-bold text-emerald-800">₹94,000</td>
                          <td className="py-2 px-3 text-slate-500 text-[11px]">Tuition ₹60.5k + Development fee ₹11k + Annual university dev fee</td>
                        </tr>
                        <tr>
                          <td className="py-2 px-3 font-semibold text-slate-900">Semester 4</td>
                          <td className="py-2 px-3 font-mono font-bold text-[#1455B8]">₹73,500</td>
                          <td className="py-2 px-3 font-mono">₹18,000</td>
                          <td className="py-2 px-3 font-mono font-bold text-emerald-800">₹91,500</td>
                          <td className="py-2 px-3 text-slate-500 text-[11px]">Tuition ₹60.5k + Development fee ₹11k + Library/Student fund</td>
                        </tr>
                        <tr>
                          <td className="py-2 px-3 font-semibold text-slate-900">Semester 5</td>
                          <td className="py-2 px-3 font-mono font-bold text-[#1455B8]">₹76,000</td>
                          <td className="py-2 px-3 font-mono">₹18,000</td>
                          <td className="py-2 px-3 font-mono font-bold text-emerald-800">₹94,000</td>
                          <td className="py-2 px-3 text-slate-500 text-[11px]">Tuition ₹60.5k + Development fee ₹11k + Annual university dev fee</td>
                        </tr>
                        <tr>
                          <td className="py-2 px-3 font-semibold text-slate-900">Semester 6</td>
                          <td className="py-2 px-3 font-mono font-bold text-[#1455B8]">₹73,500</td>
                          <td className="py-2 px-3 font-mono">₹18,000</td>
                          <td className="py-2 px-3 font-mono font-bold text-emerald-800">₹91,500</td>
                          <td className="py-2 px-3 text-slate-500 text-[11px]">Tuition ₹60.5k + Development fee ₹11k + Library/Student fund</td>
                        </tr>
                        <tr>
                          <td className="py-2 px-3 font-semibold text-slate-900">Semester 7</td>
                          <td className="py-2 px-3 font-mono font-bold text-[#1455B8]">₹72,000</td>
                          <td className="py-2 px-3 font-mono">₹18,000</td>
                          <td className="py-2 px-3 font-mono font-bold text-emerald-800">₹90,000</td>
                          <td className="py-2 px-3 text-slate-500 text-[11px]">Tuition ₹60.5k + Development fee ₹11k + Training fee</td>
                        </tr>
                        <tr>
                          <td className="py-2 px-3 font-semibold text-slate-900">Semester 8</td>
                          <td className="py-2 px-3 font-mono font-bold text-[#1455B8]">₹69,500</td>
                          <td className="py-2 px-3 font-mono">₹18,000</td>
                          <td className="py-2 px-3 font-mono font-bold text-emerald-800">₹87,500</td>
                          <td className="py-2 px-3 text-slate-500 text-[11px]">Tuition ₹60.5k + Development fee ₹9k</td>
                        </tr>
                        <tr className="bg-slate-50 font-bold border-t-2 border-slate-300 text-slate-900">
                          <td className="py-2.5 px-3">Total (8 Semesters)</td>
                          <td className="py-2.5 px-3 font-mono text-base text-[#1455B8]">₹6,12,700</td>
                          <td className="py-2.5 px-3 font-mono text-slate-700">₹1,49,000</td>
                          <td className="py-2.5 px-3 font-mono text-base text-emerald-800">₹7,61,700</td>
                          <td className="py-2.5 px-3 text-[11px] text-slate-500">*Includes ₹5,000 refundable hostel caution deposit</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    <em>Notice:</em> Autonomy examination fees are charged separately per semester as notified by the controller of examinations. Mess and food expenses are managed directly through student-run mess committees. Civil and Agriculture Engineering have a subsidized course total of ₹4,67,500.
                  </p>
                </div>
              )}

              {/* Branch-Wise Total Course Fee & Admission Breakdown Table */}
              {college.feeStructure.branchFees && college.feeStructure.branchFees.length > 0 && (
                <div className="space-y-3 pt-3 border-t border-slate-100">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <div>
                      <h3 className="text-base font-heading font-extrabold text-[#102A56]">
                        Branch-Wise Course Fees &amp; 1st Semester Breakdown
                      </h3>
                      <p className="text-xs text-[#6a6a6a]">
                        Verified 4-year total course cost, 1st sem admission amount, and eligibility criteria
                      </p>
                    </div>
                    <span
                      style={{ borderRadius: 9999, border: '1px solid #BFDBFE', background: '#EAF2FF', color: '#1455B8' }}
                      className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 shrink-0 self-start sm:self-auto"
                    >
                      Updated Fee Matrix
                    </span>
                  </div>

                  {/* Desktop Table View */}
                  <div className="hidden md:block overflow-x-auto rounded-xl border border-[#dddddd]">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-[#f7f7f7] border-b border-[#dddddd] text-[#6a6a6a] uppercase text-[10px] font-bold tracking-wider">
                        <tr>
                          <th className="py-3 px-3.5">Branch Specialization</th>
                          <th className="py-3 px-3.5">Total Course Fee</th>
                          <th className="py-3 px-3.5">At Admission / 1st Sem</th>
                          <th className="py-3 px-3.5">Eligibility Criteria</th>
                          <th className="py-3 px-3.5 text-center">Admission without JEE?</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#eeeeee] text-[#222222]">
                        {college.feeStructure.branchFees.map((bf, idx) => (
                          <tr key={idx} className="hover:bg-[#fafbfd] transition-colors">
                            <td className="py-3 px-3.5">
                              <span className="font-bold text-[#102A56] block">{bf.branchName}</span>
                              {bf.note && (
                                <span className="text-[10px] text-amber-700 bg-amber-50 border border-amber-200 px-1.5 py-0.2 rounded font-medium inline-block mt-0.5">
                                  {bf.note}
                                </span>
                              )}
                            </td>
                            <td className="py-3 px-3.5 font-extrabold text-[#1455B8] whitespace-nowrap">
                              ₹{bf.totalCourseFee.toLocaleString('en-IN')}
                            </td>
                            <td className="py-3 px-3.5 font-semibold text-[#0B7A62] whitespace-nowrap">
                              {bf.admissionFirstSemFee ? `₹${bf.admissionFirstSemFee.toLocaleString('en-IN')}` : '—'}
                            </td>
                            <td className="py-3 px-3.5 text-[#3f3f3f] text-[11px] max-w-xs">
                              {bf.eligibility || 'Pass in 10+2 with required PCM percentage'}
                            </td>
                            <td className="py-3 px-3.5 text-center whitespace-nowrap">
                              <span
                                style={{
                                  borderRadius: 9999,
                                  background: bf.admissionWithoutExam ? '#E6F6F2' : '#FEE2E2',
                                  color: bf.admissionWithoutExam ? '#0F8B70' : '#DC2626',
                                  border: bf.admissionWithoutExam ? '1px solid #A7E3D4' : '1px solid #FECACA',
                                }}
                                className="inline-block text-[10px] font-bold px-2 py-0.5"
                              >
                                {bf.admissionWithoutExam ? 'YES' : 'NO'}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Mobile Cards View */}
                  <div className="md:hidden space-y-2.5">
                    {college.feeStructure.branchFees.map((bf, idx) => (
                      <div
                        key={idx}
                        style={{ borderRadius: 10, border: '1px solid #dddddd' }}
                        className="p-3 bg-[#fafbfd] space-y-2 shadow-2xs"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="font-bold text-xs text-[#102A56] block">{bf.branchName}</span>
                            {bf.note && (
                              <span className="text-[9px] text-amber-800 bg-amber-100 px-1.5 py-0.5 rounded font-medium inline-block mt-0.5">
                                {bf.note}
                              </span>
                            )}
                          </div>
                          <span
                            style={{
                              borderRadius: 9999,
                              background: bf.admissionWithoutExam ? '#E6F6F2' : '#FEE2E2',
                              color: bf.admissionWithoutExam ? '#0F8B70' : '#DC2626',
                              border: bf.admissionWithoutExam ? '1px solid #A7E3D4' : '1px solid #FECACA',
                            }}
                            className="text-[9px] font-bold px-1.5 py-0.5 shrink-0"
                          >
                            Direct: {bf.admissionWithoutExam ? 'YES' : 'NO'}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-2 text-xs pt-1 border-t border-[#eeeeee]">
                          <div>
                            <span className="text-[10px] text-[#6a6a6a] uppercase font-medium block">
                              Total Course Fee
                            </span>
                            <span className="font-extrabold text-sm text-[#1455B8]">
                              ₹{bf.totalCourseFee.toLocaleString('en-IN')}
                            </span>
                          </div>
                          <div>
                            <span className="text-[10px] text-[#6a6a6a] uppercase font-medium block">
                              1st Sem / Admission
                            </span>
                            <span className="font-bold text-xs text-[#0B7A62]">
                              {bf.admissionFirstSemFee ? `₹${bf.admissionFirstSemFee.toLocaleString('en-IN')}` : '—'}
                            </span>
                          </div>
                        </div>

                        {bf.eligibility && (
                          <div className="text-[10px] text-[#3f3f3f] pt-1 border-t border-[#eeeeee]">
                            <strong className="text-[#6a6a6a]">Eligibility:</strong> {bf.eligibility}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>

            {/* Placement Statistics & Sourced Highlights */}
            <section id="placements" className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <h2 className="font-heading font-bold text-lg text-slate-900">
                    Placement Statistics &amp; Recruiters
                  </h2>
                  <p className="text-xs text-slate-500">
                    Audited placement records reported in mandatory disclosures and institutional NIRF filings
                  </p>
                </div>
                <a
                  href={
                    college.slug === 'iem-kolkata'
                      ? 'https://iem.edu.in/placements/'
                      : college.slug === 'haldia-institute-of-technology'
                      ? 'https://hithaldia.ac.in/training-placement/'
                      : (college.officialWebsite || '#')
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] text-emerald-700 hover:text-emerald-800 font-medium flex items-center gap-1"
                >
                  <span>Placement Sourcing</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              {college.slug === 'iem-kolkata' ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                      <span className="text-[11px] text-slate-500 font-medium block">Highest Package</span>
                      <strong className="text-slate-900 font-extrabold text-base">₹72 LPA</strong>
                      <span className="text-[10px] text-slate-400 block">Peak Individual (₹32L Domestic)</span>
                    </div>
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                      <span className="text-[11px] text-slate-500 font-medium block">Median Package (NIRF)</span>
                      <strong className="text-emerald-700 font-extrabold text-base">₹6.00 LPA</strong>
                      <span className="text-[10px] text-slate-400 block">NIRF 2026 Data (2024-25)</span>
                    </div>
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                      <span className="text-[11px] text-slate-500 font-medium block">CSE/IT Average</span>
                      <strong className="text-[#1455B8] font-extrabold text-base">₹6.80 LPA</strong>
                      <span className="text-[10px] text-slate-400 block">Core tech branches</span>
                    </div>
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                      <span className="text-[11px] text-slate-500 font-medium block">Placement Rate</span>
                      <strong className="text-slate-900 font-extrabold text-base">86.8% Placed</strong>
                      <span className="text-[10px] text-slate-400 block">787 of 907; 102 Higher Studies</span>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 text-xs space-y-3">
                    <span className="font-bold text-slate-900 block">Official NIRF 2026 Consolidated Placement History (UG 4-Year B.Tech):</span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-slate-600">
                      <div className="p-3 bg-white rounded-lg border border-slate-200">
                        <strong className="text-slate-900 block font-semibold">2024–25 Graduating Cohort:</strong>
                        <p className="mt-1">907 Graduated • 787 Placed (86.8%) • ₹6,00,000 Median Salary • 102 Higher Studies</p>
                      </div>
                      <div className="p-3 bg-white rounded-lg border border-slate-200">
                        <strong className="text-slate-900 block font-semibold">2023–24 Graduating Cohort:</strong>
                        <p className="mt-1">885 Graduated • 774 Placed (87.5%) • ₹6,00,000 Median Salary • 85 Higher Studies</p>
                      </div>
                      <div className="p-3 bg-white rounded-lg border border-slate-200">
                        <strong className="text-slate-900 block font-semibold">2022–23 Graduating Cohort:</strong>
                        <p className="mt-1">854 Graduated • 742 Placed (86.9%) • ₹5,50,000 Median Salary • 92 Higher Studies</p>
                      </div>
                    </div>

                    {/* Postgraduate NIRF Medians & Branch Salary Benchmarks */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 text-slate-700">
                      <div className="p-2.5 bg-white rounded-lg border border-slate-200">
                        <strong className="text-slate-900 block font-semibold text-[11px]">B.Tech CSE/IT Average:</strong>
                        <span className="font-bold text-[#1455B8]">₹6.80 LPA</span>
                        <span className="text-[10px] text-slate-400 block">Core computing branches</span>
                      </div>
                      <div className="p-2.5 bg-white rounded-lg border border-slate-200">
                        <strong className="text-slate-900 block font-semibold text-[11px]">MBA Median Salary (NIRF):</strong>
                        <span className="font-bold text-emerald-800">₹6.50 LPA</span>
                        <span className="text-[10px] text-slate-400 block">Management House Salt Lake</span>
                      </div>
                      <div className="p-2.5 bg-white rounded-lg border border-slate-200">
                        <strong className="text-slate-900 block font-semibold text-[11px]">M.Tech Median Salary (NIRF):</strong>
                        <span className="font-bold text-slate-900">₹5.20 LPA</span>
                        <span className="text-[10px] text-slate-400 block">PG Engineering disciplines</span>
                      </div>
                    </div>

                    <div className="p-3 bg-blue-50/70 rounded-lg border border-blue-100 text-[11px] text-blue-900 leading-relaxed">
                      <strong>Is IEM Kolkata Good for CSE? (ROI &amp; Career Analysis):</strong> With a 4-year statutory tuition of ₹9.45 Lakhs and an audited NIRF median of ₹6.00 LPA (CSE core average ₹6.80 LPA), IEM yields an exceptionally competitive return on investment among West Bengal private engineering colleges. The strong coding club culture, mandatory aptitude training from 5th semester, and strategic Salt Lake Sector V location drive regular recruitment from top product companies and global IT consultancies.
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 text-xs space-y-2">
                    <span className="font-bold text-slate-900 block">Top Corporate Recruiters at {college.shortName}:</span>
                    <div className="flex flex-wrap gap-2">
                      {['TCS (Digital & Ninja)', 'Cognizant', 'PwC India', 'Oracle', 'Adobe', 'Infosys', 'Capgemini', 'Wipro Technologies', 'Amazon India', 'LTIMindtree', 'SAP Labs', 'IBM India'].map((recruiter) => (
                        <span key={recruiter} className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-800 font-semibold text-xs shadow-2xs">
                          {recruiter}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ) : college.slug === 'haldia-institute-of-technology' ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                      <span className="text-[11px] text-slate-500 font-medium block">Highest Package</span>
                      <strong className="text-slate-900 font-extrabold text-base">₹40 LPA</strong>
                      <span className="text-[10px] text-slate-400 block">Peak Product / Off-Campus</span>
                    </div>
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                      <span className="text-[11px] text-slate-500 font-medium block">Median Package (NIRF)</span>
                      <strong className="text-emerald-700 font-extrabold text-base">₹4.50 LPA</strong>
                      <span className="text-[10px] text-slate-400 block">NIRF 2026 Data (2024-25)</span>
                    </div>
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                      <span className="text-[11px] text-slate-500 font-medium block">Students Placed</span>
                      <strong className="text-[#1455B8] font-extrabold text-base">1,105 Placed</strong>
                      <span className="text-[10px] text-slate-400 block">80.1% of 1,380 graduates</span>
                    </div>
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                      <span className="text-[11px] text-slate-500 font-medium block">Higher Studies</span>
                      <strong className="text-slate-900 font-extrabold text-base">32 Students</strong>
                      <span className="text-[10px] text-slate-400 block">M.Tech / MS / MBA</span>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 text-xs space-y-3">
                    <span className="font-bold text-slate-900 block">Official NIRF 2026 Consolidated Placement History (UG 4-Year):</span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-slate-600">
                      <div className="p-3 bg-white rounded-lg border border-slate-200">
                        <strong className="text-slate-900 block font-semibold">2024–25 Graduating Cohort:</strong>
                        <p className="mt-1">1,380 Graduated • 1,105 Placed (80.1%) • ₹4,50,000 Median Salary • 32 Higher Studies</p>
                      </div>
                      <div className="p-3 bg-white rounded-lg border border-slate-200">
                        <strong className="text-slate-900 block font-semibold">2023–24 Graduating Cohort:</strong>
                        <p className="mt-1">1,378 Graduated • 758 Placed (55.0%) • ₹3,00,000 Median Salary • 31 Higher Studies</p>
                      </div>
                      <div className="p-3 bg-white rounded-lg border border-slate-200">
                        <strong className="text-slate-900 block font-semibold">2022–23 Graduating Cohort:</strong>
                        <p className="mt-1">1,217 Graduated • 656 Placed (53.9%) • ₹4,00,000 Median Salary • 8 Higher Studies</p>
                      </div>
                    </div>
                    <p className="text-[11px] text-slate-500 pt-1">
                      <em>Placement Methodology Note:</em> All salary medians represent audited statutory filings submitted to the National Institutional Ranking Framework (NIRF). The median salary is the middle value of all accepted graduate offers, representing typical student outcomes. Peak individual offers (up to ₹40 LPA) reflect exceptional off-campus or niche product company selections.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 text-xs space-y-2">
                    <span className="font-bold text-slate-900 block">Key Industrial &amp; IT Recruiters at {college.shortName}:</span>
                    <div className="flex flex-wrap gap-2">
                      {['Haldia Petrochemicals', 'Indian Oil (IOCL)', 'TCS (Digital & Ninja)', 'Cognizant', 'Wipro Technologies', 'Infosys', 'Tech Mahindra', 'IBM India', 'Praxair', 'Mitsubishi Chemical', 'L&T', 'Capgemini'].map((recruiter) => (
                        <span key={recruiter} className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-800 font-semibold text-xs shadow-2xs">
                          {recruiter}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-600 space-y-1">
                  <p className="font-medium text-slate-900">
                    Placement &amp; Training Cell operates campus recruitment drives across engineering disciplines.
                  </p>
                  <p className="text-slate-500">
                    Visit the official college portal for audited NIRF placement schedules and annual batch placement brochures.
                  </p>
                </div>
              )}
            </section>

            {/* Government Scholarships & Financial Aid */}
            <section className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <h2 className="font-heading font-bold text-lg text-slate-900">
                    Government Scholarships & Financial Aid
                  </h2>
                  <p className="text-xs text-slate-500">
                    State and central government schemes applicable to enrolled students
                  </p>
                </div>
                <div className="flex items-center gap-1 text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                  <Coins className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Govt. Subsidized</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-slate-900">SVMCM Scholarship</span>
                    <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      ₹60,000 / year
                    </span>
                  </div>
                  <p className="text-slate-600 leading-relaxed">
                    Swami Vivekananda Merit-cum-Means scheme for West Bengal domicile students scoring ≥ 60% in 10+2 with family annual income ≤ ₹2.5 Lakh.{' '}
                    <a href="https://svmcm.wbhed.gov.in/" target="_blank" rel="noopener noreferrer" className="text-emerald-700 underline font-medium inline-flex items-center gap-0.5">
                      svmcm.wbhed.gov.in <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-slate-900">WB Student Credit Card</span>
                    <span className="text-[11px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                      Up to ₹10 Lakh
                    </span>
                  </div>
                  <p className="text-slate-600 leading-relaxed">
                    West Bengal State Government initiative offering collateral-free education loan at 4% simple interest rate with 15-year repayment window.{' '}
                    <a href="https://wbscc.wb.gov.in/" target="_blank" rel="noopener noreferrer" className="text-blue-700 underline font-medium inline-flex items-center gap-0.5">
                      wbscc.wb.gov.in <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-slate-900">AICTE TFW Quota</span>
                    <span className="text-[11px] font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded border border-purple-200">
                      100% Tuition Waiver
                    </span>
                  </div>
                  <p className="text-slate-600 leading-relaxed">
                    Tuition Fee Waiver supernumerary seats (up to 5% of intake) allocated through WBJEE centralized merit for parents with annual income &lt; ₹8 Lakh.{' '}
                    <a href="https://www.aicte-india.org/" target="_blank" rel="noopener noreferrer" className="text-purple-700 underline font-medium inline-flex items-center gap-0.5">
                      aicte-india.org <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-slate-900">AICTE Pragati for Girls</span>
                    <span className="text-[11px] font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded border border-rose-200">
                      ₹50,000 / year
                    </span>
                  </div>
                  <p className="text-slate-600 leading-relaxed">
                    National scholarship scheme specifically supporting meritorious female candidates admitted to first year of AICTE-approved B.Tech programs.{' '}
                    <a href="https://www.aicte-india.org/schemes/students-development-schemes/Pragati" target="_blank" rel="noopener noreferrer" className="text-rose-700 underline font-medium inline-flex items-center gap-0.5">
                      AICTE Pragati Portal <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  </p>
                </div>
              </div>
            </section>

            {/* Admission & Counselling Roadmap */}
            <section id="roadmap" className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4">
              <div className="border-b border-slate-100 pb-3">
                <h2 className="font-heading font-bold text-lg text-slate-900">
                  {college.slug === 'iem-kolkata'
                    ? 'IEM Kolkata Admission Roadmap (IEMJEE 2027)'
                    : 'Admission & Counselling Roadmap'}
                </h2>
                <p className="text-xs text-slate-500">
                  {college.slug === 'iem-kolkata'
                    ? 'Official 5-step admission process through IEMJEE entrance test and institutional counselling'
                    : `Step-by-step statutory process for seat allotment at ${college.shortName}`}
                </p>
              </div>

              {college.slug === 'iem-kolkata' ? (
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-full bg-blue-100 text-[#1455B8] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      1
                    </div>
                    <div className="text-xs space-y-0.5">
                      <p className="font-bold text-slate-900 text-sm">Academic Eligibility Verification</p>
                      <p className="text-slate-600 leading-relaxed">
                        Passed 10+2 Examination with Physics and Mathematics along with Chemistry / Computer Science / Biotechnology with minimum 45% marks in aggregate (40% for reserved category candidates) and passed English.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-full bg-blue-100 text-[#1455B8] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      2
                    </div>
                    <div className="text-xs space-y-0.5">
                      <p className="font-bold text-slate-900 text-sm">Free Online Registration for IEMJEE (exam.iem.edu.in)</p>
                      <p className="text-slate-600 leading-relaxed">
                        Register online on the official exam portal (<a href="https://exam.iem.edu.in" target="_blank" rel="noopener noreferrer" className="text-[#1455B8] underline font-semibold">exam.iem.edu.in</a>). There is <strong>₹0 application fee</strong> for all candidates. Select your preferred examination mode (online proctored or offline test center).
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-full bg-blue-100 text-[#1455B8] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      3
                    </div>
                    <div className="text-xs space-y-0.5">
                      <p className="font-bold text-slate-900 text-sm">Appear for IEMJEE 2027 Examination</p>
                      <p className="text-slate-600 leading-relaxed">
                        Appear for the 2-hour objective test covering Physics, Chemistry, and Mathematics (mirroring CBSE Class 11 and Class 12 curriculum). Exam slots are scheduled across rolling admission phases.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-full bg-blue-100 text-[#1455B8] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      4
                    </div>
                    <div className="text-xs space-y-0.5">
                      <p className="font-bold text-slate-900 text-sm">Download Digital Rank Card & Score Report</p>
                      <p className="text-slate-600 leading-relaxed">
                        Access your verified rank and scorecard directly from the portal. Merit ranks are calculated based on subject performance and determine branch availability during counselling.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-full bg-blue-100 text-[#1455B8] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      5
                    </div>
                    <div className="text-xs space-y-0.5">
                      <p className="font-bold text-slate-900 text-sm">Institutional Counselling &amp; Enrollment at Salt Lake Campus</p>
                      <p className="text-slate-600 leading-relaxed">
                        Attend institutional counselling at IEM Ashram Building (GN-34/2, Sector V, Salt Lake, Kolkata 700091) for branch allocation, document verification, payment of 1st semester fees (₹1,40,000 published schedule), and enrollment.
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      1
                    </div>
                    <div className="text-xs space-y-0.5">
                      <p className="font-bold text-slate-900 text-sm">Academic Eligibility Verification</p>
                      <p className="text-slate-600 leading-relaxed">
                        Passed 10+2 Examination with Physics and Mathematics along with Chemistry / Biotechnology / Computer Science with at least 45% aggregate (40% for SC/ST/OBC-A/OBC-B candidates) and passed English with min 30%.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      2
                    </div>
                    <div className="text-xs space-y-0.5">
                      <p className="font-bold text-slate-900 text-sm">Qualify in WBJEE or JEE Main</p>
                      <p className="text-slate-600 leading-relaxed">
                        Secure a valid General Merit Rank (GMR) in West Bengal Joint Entrance Examination. (90% state quota through WBJEE; 10% AI quota in private institutes through JEE Main).
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      3
                    </div>
                    <div className="text-xs space-y-0.5">
                      <p className="font-bold text-slate-900 text-sm">Online Choice Filling (wbjeeb.nic.in)</p>
                      <p className="text-slate-600 leading-relaxed">
                        Register during centralized e-counselling. Add <strong className="text-slate-900">{college.name}</strong> using WBJEE Institute Code <strong className="text-emerald-800 font-mono font-bold bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">{college.wbjeebCode}</strong> and lock your branch preferences.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      4
                    </div>
                    <div className="text-xs space-y-0.5">
                      <p className="font-bold text-slate-900 text-sm">Seat Allotment & Document Verification</p>
                      <p className="text-slate-600 leading-relaxed">
                        Upon allotment, pay seat acceptance fee and report with originals: WB Domicile Certificate (Proforma A1/A2/B), 10th Admit Card (DOB proof), 12th Marksheet, Rank Card, and Allotment Letter.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      5
                    </div>
                    <div className="text-xs space-y-0.5">
                      <p className="font-bold text-slate-900 text-sm">Physical Campus Admission & Enrollment</p>
                      <p className="text-slate-600 leading-relaxed">
                        Report to the {college.shortName} campus admission desk ({college.city}), complete institutional registration, and collect your university student identity kit.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </section>

            {/* Campus Amenities & Student Facilities */}
            <section id="facilities" className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4">
              <div className="border-b border-slate-100 pb-3">
                <h2 className="font-heading font-bold text-lg text-slate-900">
                  Campus Amenities & Academic Infrastructure
                </h2>
                <p className="text-xs text-slate-500">
                  Verified campus facilities reported in mandatory disclosures
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-3.5 rounded-xl border border-slate-200 flex items-start gap-3 bg-slate-50/40">
                  <Library className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-900 block">Central Library & Digital Consortium</span>
                    <p className="text-slate-600 mt-0.5 leading-relaxed">
                      Extensive book bank collection, online journal subscriptions (IEEE, Springer, ScienceDirect) and quiet reading rooms.
                    </p>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl border border-slate-200 flex items-start gap-3 bg-slate-50/40">
                  <Wifi className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-900 block">High-Performance Computing & Wi-Fi</span>
                    <p className="text-slate-600 mt-0.5 leading-relaxed">
                      Dedicated departmental laboratories, AI/ML computing clusters, and campus-wide high-speed optical fiber connectivity.
                    </p>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl border border-slate-200 flex items-start gap-3 bg-slate-50/40">
                  <Home className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-900 block">Hostel & Accommodation</span>
                    <p className="text-slate-600 mt-0.5 leading-relaxed">
                      {college.hostelAvailable === true
                        ? 'Separate residential hostels for men and women with dining mess and 24/7 security surveillance.'
                        : 'Non-residential campus. Students utilize verified local PGs and apartments in the vicinity.'}
                    </p>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl border border-slate-200 flex items-start gap-3 bg-slate-50/40">
                  <Award className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-900 block">Placement & Training Cell</span>
                    <p className="text-slate-600 mt-0.5 leading-relaxed">
                      Active career development center facilitating pre-placement training, aptitude grooming, hackathons, and corporate recruitment.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* IEM Kolkata Campus Life, Academic Culture & College Comparisons */}
            {college.slug === 'iem-kolkata' && (
              <section className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-6">
                <div className="border-b border-slate-100 pb-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="font-heading font-bold text-lg text-slate-900">
                        Campus Culture, Academic Discipline &amp; Honest Student Review
                      </h2>
                      <p className="text-xs text-slate-500">
                        Realistic overview of daily student life, institutional discipline, and IT hub immersion at Salt Lake Sector V
                      </p>
                    </div>
                    <span className="text-[10px] font-bold text-[#1455B8] bg-blue-50 px-2.5 py-1 rounded-full border border-blue-200 hidden sm:inline-block">
                      Salt Lake Sector V
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                    <span className="font-bold text-slate-900 text-sm block">Strict Attendance &amp; Dress Code Policy:</span>
                    <p className="text-slate-600 leading-relaxed">
                      IEM Kolkata is renowned across West Bengal for maintaining strict corporate-style academic rigor. The institution enforces a <strong>mandatory 75% minimum attendance rule</strong> tracked via biometric and digital ERP systems. Students are required to adhere to a formal uniform dress code on weekdays. Daily classes, regular continuous internal evaluations (CIE), and uncompromised lab schedules cultivate disciplined professional work habits.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                    <span className="font-bold text-slate-900 text-sm block">Sector V IT Hub Advantage &amp; Hackathons:</span>
                    <p className="text-slate-600 leading-relaxed">
                      Situated at Ashram Building (GN-34/2, Sector V), students study within walking distance of Kolkata’s top multinational tech employers including TCS, Cognizant, Wipro, and PwC India. The vibrant student community runs active coding clubs, IEEE and ACM student chapters, Google Developer Groups (GDG), and regular 36-hour hackathons that prepare students for competitive software engineering interviews.
                    </p>
                  </div>
                </div>

                {/* College Comparisons: IEM vs Heritage vs Techno Main Salt Lake */}
                <div className="p-4 sm:p-5 rounded-xl bg-slate-50/80 border border-slate-200 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm">
                        College Comparison: IEM Kolkata vs Heritage vs Techno Main Salt Lake (TMSL)
                      </h3>
                      <p className="text-slate-500 text-[11px]">
                        Objective comparison matrix across the top three private engineering institutes in Kolkata
                      </p>
                    </div>
                    <Link
                      href="/compare/iem-kolkata-vs-heritage"
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-[#1455B8] hover:underline self-start sm:self-auto"
                    >
                      <span>Full IEM vs Heritage Guide</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>

                  <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold uppercase text-[10px]">
                        <tr>
                          <th className="py-2 px-3">Evaluation Parameter</th>
                          <th className="py-2 px-3 text-[#1455B8]">IEM Kolkata (Salt Lake)</th>
                          <th className="py-2 px-3">Heritage Institute (HIT)</th>
                          <th className="py-2 px-3">Techno Main Salt Lake</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-slate-700">
                        <tr>
                          <td className="py-2 px-3 font-semibold text-slate-900">Campus Environment</td>
                          <td className="py-2 px-3 font-semibold text-[#1455B8]">Compact Sector V IT hub campus</td>
                          <td className="py-2 px-3">Spacious 32-acre green campus</td>
                          <td className="py-2 px-3">Urban Sector V campus</td>
                        </tr>
                        <tr>
                          <td className="py-2 px-3 font-semibold text-slate-900">Academic Discipline</td>
                          <td className="py-2 px-3 font-semibold text-[#1455B8]">Strict (75% attendance, uniform)</td>
                          <td className="py-2 px-3">Moderate collegiate atmosphere</td>
                          <td className="py-2 px-3">Moderate campus culture</td>
                        </tr>
                        <tr>
                          <td className="py-2 px-3 font-semibold text-slate-900">4-Year B.Tech Fee</td>
                          <td className="py-2 px-3 font-mono font-bold text-[#1455B8]">₹9,45,000</td>
                          <td className="py-2 px-3 font-mono">₹4,50,000 – ₹5,50,000</td>
                          <td className="py-2 px-3 font-mono">₹4,50,000 – ₹5,50,000</td>
                        </tr>
                        <tr>
                          <td className="py-2 px-3 font-semibold text-slate-900">NIRF Median Package</td>
                          <td className="py-2 px-3 font-mono font-bold text-emerald-800">₹6.00 LPA (NIRF 2026)</td>
                          <td className="py-2 px-3 font-mono text-slate-700">₹4.50 LPA (NIRF 2026)</td>
                          <td className="py-2 px-3 font-mono text-slate-700">₹4.20 LPA (NIRF 2026)</td>
                        </tr>
                        <tr>
                          <td className="py-2 px-3 font-semibold text-slate-900">Primary Admission</td>
                          <td className="py-2 px-3 text-[#1455B8] font-medium">IEMJEE + WBJEE Archive</td>
                          <td className="py-2 px-3">WBJEE (Code 107) + JEE Main</td>
                          <td className="py-2 px-3">WBJEE (Code 109) + JEE Main</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Postgraduate & Allied Programmes (MBA, MCA, BCA, BBA, M.Tech) */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm">
                        Management &amp; Allied Postgraduate Programmes at IEM
                      </h3>
                      <p className="text-slate-500 text-[11px]">
                        Overview of MBA, MCA, BCA, BBA, and M.Tech course offerings at Salt Lake &amp; Newtown
                      </p>
                    </div>
                    <span className="text-[10px] font-bold text-purple-800 bg-purple-50 px-2 py-0.5 rounded border border-purple-200 self-start sm:self-auto">
                      Allied Courses
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-slate-700">
                    <div className="p-3 bg-white rounded-lg border border-slate-200 space-y-1">
                      <strong className="text-slate-900 block font-semibold text-xs">MBA Programme</strong>
                      <span className="text-[#1455B8] font-bold block">Management House</span>
                      <p className="text-slate-500 text-[11px]">Admission via CAT, MAT, XAT, JEMAT, or IEMCET. ₹6.50 LPA NIRF median salary.</p>
                    </div>

                    <div className="p-3 bg-white rounded-lg border border-slate-200 space-y-1">
                      <strong className="text-slate-900 block font-semibold text-xs">MCA Programme</strong>
                      <span className="text-[#1455B8] font-bold block">2-Year Degree</span>
                      <p className="text-slate-500 text-[11px]">Admission through WBJEE JECA merit ranks or institutional IEMCET counselling.</p>
                    </div>

                    <div className="p-3 bg-white rounded-lg border border-slate-200 space-y-1">
                      <strong className="text-slate-900 block font-semibold text-xs">BBA &amp; BCA Courses</strong>
                      <span className="text-[#1455B8] font-bold block">UG Computer &amp; Mgmt</span>
                      <p className="text-slate-500 text-[11px]">Offered at Salt Lake and Newtown campuses via IEMCET entrance evaluation.</p>
                    </div>

                    <div className="p-3 bg-white rounded-lg border border-slate-200 space-y-1">
                      <strong className="text-slate-900 block font-semibold text-xs">M.Tech Engineering</strong>
                      <span className="text-[#1455B8] font-bold block">CSE, IT, ECE</span>
                      <p className="text-slate-500 text-[11px]">Admission via GATE or WBUT PGET examination. AICTE-stipend eligible.</p>
                    </div>
                  </div>
                </div>
              </section>
            )}
          </div>

          {/* Sidebar Info Column (Matches Mockup 3) */}
          <div className="space-y-6">
            {/* 1. Strategic Glassmorphism Free College Counselling Card (Above Quick Facts) */}
            <CollegeCounsellingCard
              college={college}
              variant="sidebar"
              id="sidebar-counselling-top"
              title={`Free ${college.shortName} Counselling`}
              subtitle="1-on-1 WBJEE Cutoffs & Admission Desk"
            />

            {/* Quick Facts Card (Directly Matches Mockup 3) */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-6 border border-slate-200/90 shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h3 className="font-heading font-extrabold text-lg text-[#102A56]">
                  Quick Facts
                </h3>
                <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                  WBJEE #{college.wbjeebCode}
                </span>
              </div>

              <div className="space-y-3.5 text-xs">
                {/* Established */}
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-blue-50 text-[#1455B8] flex items-center justify-center shrink-0">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-slate-400 font-medium block text-[11px]">Established</span>
                    <span className="font-bold text-slate-900 text-sm">{college.established}</span>
                  </div>
                </div>

                {/* Institution Type */}
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-blue-50 text-[#1455B8] flex items-center justify-center shrink-0">
                    <Building className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-slate-400 font-medium block text-[11px]">Type</span>
                    <span className="font-bold text-slate-900 text-sm">{college.category}</span>
                  </div>
                </div>

                {/* Approvals */}
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-slate-400 font-medium block text-[11px]">Approvals</span>
                    <span className="font-semibold text-slate-800 text-xs">
                      {college.regulatoryApproval} • {college.affiliation}
                    </span>
                  </div>
                </div>

                {/* NAAC Grade */}
                {college.naacGrade && (
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                      <Award className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-slate-400 font-medium block text-[11px]">NAAC Accreditation</span>
                      <span className="font-bold text-slate-900 text-sm">Grade {college.naacGrade}</span>
                    </div>
                  </div>
                )}

                {/* NIRF Rank */}
                {college.nirfRankEngineering2024 && (
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
                      <Award className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-slate-400 font-medium block text-[11px]">NIRF 2024 Engineering</span>
                      <a
                        href="https://www.nirfindia.org/Rankings/2024/EngineeringRanking.html"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold text-slate-900 text-sm hover:text-[#1455B8] inline-flex items-center gap-1"
                      >
                        <span>
                          {typeof college.nirfRankEngineering2024 === 'number'
                            ? `#${college.nirfRankEngineering2024} in India`
                            : college.nirfRankEngineering2024}
                        </span>
                        <ExternalLink className="w-3 h-3 text-slate-400" />
                      </a>
                    </div>
                  </div>
                )}

                {/* Annual Tuition */}
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-blue-50 text-[#1455B8] flex items-center justify-center shrink-0">
                    <Coins className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-slate-400 font-medium block text-[11px]">Annual Tuition</span>
                    <span className="font-extrabold text-[#1455B8] text-base">
                      {college.feeStructure.annualTuitionMin && college.feeStructure.annualTuitionMax
                        ? (college.feeStructure.annualTuitionMin === college.feeStructure.annualTuitionMax
                            ? `₹${college.feeStructure.annualTuitionMin.toLocaleString('en-IN')}`
                            : `₹${college.feeStructure.annualTuitionMin.toLocaleString('en-IN')} – ₹${college.feeStructure.annualTuitionMax.toLocaleString('en-IN')}`)
                        : 'Official Gazette'}
                    </span>
                    <span className="text-[10px] text-slate-400 block">per academic year</span>
                  </div>
                </div>

                {/* Official Website Link */}
                <div className="pt-3 border-t border-slate-100">
                  <a
                    href={college.officialWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#EAF2FF] hover:bg-[#D8E6FF] text-[#1455B8] font-bold text-xs border border-[#BFDBFE] transition-colors"
                  >
                    <span>Visit Official University Portal</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Candidate Actions & Verification Desk */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-6 border border-slate-200/90 shadow-xs space-y-4">
              <h3 className="font-heading font-extrabold text-base text-[#102A56] pb-2 border-b border-slate-100">
                Student Toolkit & Verification
              </h3>
              <CollegeDetailClient college={college} />
            </div>

            {/* Admissions Summary Card */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
              <h3 className="font-heading font-bold text-base text-slate-900 pb-2 border-b border-slate-100">
                Admissions & Pathways
              </h3>
              <div className="space-y-3 text-xs">
                <div>
                  <span className="font-medium text-slate-500 block mb-1">Accepted Entrance Exams</span>
                  <div className="flex flex-wrap gap-1.5">
                    {college.acceptedExams.map((exam) => (
                      <span
                        key={exam}
                        className="font-bold px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200"
                      >
                        {exam}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <span className="font-medium text-slate-500 block mb-1">Counselling Quota</span>
                  <p className="text-slate-800 font-semibold">
                    WBJEE Centralized e-Counselling (Code {college.wbjeebCode})
                  </p>
                </div>

                <div className="pt-2">
                  <span className="font-medium text-slate-500 block mb-1">On-Campus Hostel Facilities</span>
                  <p className="text-slate-800 font-semibold">
                    {college.hostelAvailable === true
                      ? 'Available (Separate Men & Women Hostels)'
                      : college.hostelAvailable === false
                      ? 'Day scholar campus / Local accommodation'
                      : 'Information not gazetted'}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                  <span className="font-medium text-slate-500">Total Approved Intake:</span>
                  <span className="font-bold text-slate-900 bg-slate-100 px-2.5 py-0.5 rounded text-xs">
                    {totalIntake > 0 ? `${totalIntake} B.Tech Seats` : 'As per AICTE EoA'}
                  </span>
                </div>
              </div>
            </div>

            {/* Campus Transit & Commute Card */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-3">
              <div className="flex items-center gap-2 font-bold text-base text-slate-900 pb-2 border-b border-slate-100">
                <Navigation className="w-4 h-4 text-emerald-700" />
                <span>Transit & Directions</span>
              </div>
              <div className="space-y-2 text-xs text-slate-600">
                <p>
                  Located at <strong className="text-slate-900">{college.address}</strong>, {college.city} ({college.district} district), with convenient transit access via metro, local suburban rail, and major road routes.
                </p>
                <div className="pt-1">
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      college.slug === 'iem-kolkata'
                        ? 'IEM Ashram Building GN-34/2 Sector V Salt Lake Kolkata 700091'
                        : `${college.name} ${college.address} West Bengal`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold rounded-xl border border-emerald-200 transition-colors"
                  >
                    <span>View Campus on Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Official Contact & Desk */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-3">
              <h3 className="font-heading font-bold text-base text-slate-900 pb-2 border-b border-slate-100">
                Contact & Administration
              </h3>
              <div className="space-y-3 text-xs text-slate-700">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                  <span>{college.contact.campusAddress}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                  <a
                    href={`mailto:${college.contact.officialEmail}`}
                    className="text-emerald-700 font-medium hover:underline"
                  >
                    {college.contact.officialEmail}
                  </a>
                </div>
                <div className="flex items-center gap-2 text-slate-500">
                  <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                  <span>{college.contact.helplineMasked}</span>
                </div>
              </div>
            </div>

            {/* Field Provenance Table */}
            <div className="bg-slate-900 text-slate-200 rounded-2xl p-6 border border-slate-800 space-y-3 shadow-xs">
              <div className="flex items-center gap-2 font-bold text-sm text-white">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Field Provenance Log</span>
              </div>
              <p className="text-xs text-slate-400">
                Audit trail for maintainers and students.
              </p>
              <div className="space-y-2 text-[11px] pt-1">
                <div className="p-2 rounded bg-slate-800/80 border border-slate-700/60 flex items-center justify-between">
                  <span className="text-slate-300">Intake / Programs</span>
                  <span className="text-emerald-400 font-mono">WBJEEB Seat Matrix</span>
                </div>
                <div className="p-2 rounded bg-slate-800/80 border border-slate-700/60 flex items-center justify-between">
                  <span className="text-slate-300">Tuition Fees</span>
                  <span className="text-emerald-400 font-mono">Accounts Circular &amp; WBFSC</span>
                </div>
                <div className="p-2 rounded bg-slate-800/80 border border-slate-700/60 flex items-center justify-between">
                  <span className="text-slate-300">Approvals</span>
                  <span className="text-emerald-400 font-mono">AICTE / UGC</span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Head-to-Head College Comparisons (Captures "College A vs College B" search volume) */}
        <section id="comparisons" className="pt-8 border-t border-slate-200 space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-[#1455B8] text-xs font-bold border border-blue-200/80 mb-2">
                <FileCheck2 className="w-3.5 h-3.5" />
                <span>Side-by-Side Evaluation</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold font-heading text-slate-900">
                Popular Comparisons with {college.shortName}
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Compare verified tuition fees, WBJEE closing ranks, and accreditation matrices side-by-side with zero sponsored bias.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {college.slug === 'iem-kolkata' ? (
              <>
                <Link
                  href="/compare/iem-kolkata-vs-heritage"
                  className="group p-5 rounded-2xl bg-white border-2 border-[#1455B8]/80 hover:border-[#102A56] hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[11px] font-bold text-[#1455B8] uppercase tracking-wider block mb-1">
                      Featured Head-to-Head
                    </span>
                    <h3 className="font-heading font-extrabold text-sm text-[#102A56] group-hover:text-[#1455B8] transition-colors">
                      IEM Kolkata vs Heritage Institute of Technology
                    </h3>
                    <p className="text-xs text-slate-500 mt-2 line-clamp-3 leading-relaxed">
                      Comprehensive evaluation of Salt Lake vs Anandapur campus, ₹9.45L vs ₹5.46L tuition fees, IEMJEE vs WBJEE routes, and NIRF median placement records.
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#1455B8]">
                    <span>Open Side-by-Side Analysis</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>

                {comparisonPeers.filter((p) => p.slug !== 'heritage-institute-of-technology').slice(0, 2).map((peer) => (
                  <Link
                    key={peer.slug}
                    href={`/compare?colleges=${college.slug},${peer.slug}`}
                    rel="nofollow"
                    className="group p-5 rounded-2xl bg-white border border-slate-200/90 hover:border-[#1455B8] hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-[11px] font-bold text-[#1455B8] uppercase tracking-wider block mb-1">
                        Head-to-Head
                      </span>
                      <h3 className="font-heading font-extrabold text-sm text-[#102A56] group-hover:text-[#1455B8] transition-colors">
                        {college.shortName} vs {peer.shortName}
                      </h3>
                      <p className="text-xs text-slate-500 mt-2 line-clamp-2 leading-relaxed">
                        Align {college.name} against {peer.name} across cutoffs, NIRF rankings, and annual tuition bands.
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#1455B8]">
                      <span>Launch Comparison Matrix</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                ))}
              </>
            ) : (
              comparisonPeers.map((peer) => (
                <Link
                  key={peer.slug}
                  href={`/compare?colleges=${college.slug},${peer.slug}`}
                  rel="nofollow"
                  className="group p-5 rounded-2xl bg-white border border-slate-200/90 hover:border-[#1455B8] hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[11px] font-bold text-[#1455B8] uppercase tracking-wider block mb-1">
                      Head-to-Head
                    </span>
                    <h3 className="font-heading font-extrabold text-sm text-[#102A56] group-hover:text-[#1455B8] transition-colors">
                      {college.shortName} vs {peer.shortName}
                    </h3>
                    <p className="text-xs text-slate-500 mt-2 line-clamp-2 leading-relaxed">
                      Align {college.name} against {peer.name} across cutoffs, NIRF rankings, and annual tuition bands.
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#1455B8]">
                    <span>Launch Comparison Matrix</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))
            )}
          </div>
        </section>

        {/* Verified Admission & WBJEE Frequently Asked Questions (Wins Google PAA / Rich Snippets) */}
        <section id="faq" className="pt-8 border-t border-slate-200 space-y-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200 mb-2">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Verified Admission Intelligence</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold font-heading text-slate-900">
              Frequently Asked Questions about {college.shortName}
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Direct, verified answers regarding WBJEE cutoffs, tuition fees, and admission criteria.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <details
                key={idx}
                className="group rounded-2xl bg-white border border-slate-200/90 shadow-xs overflow-hidden transition-all open:border-[#1455B8]/60 open:shadow-md"
              >
                <summary className="flex items-center justify-between gap-4 p-5 text-sm sm:text-base font-bold text-[#102A56] cursor-pointer select-none group-hover:text-[#1455B8] transition-colors list-none">
                  <span className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-slate-100 group-open:bg-[#1455B8] group-open:text-white text-slate-600 font-mono text-xs flex items-center justify-center shrink-0 transition-colors">
                      {idx + 1}
                    </span>
                    <span>{faq.question}</span>
                  </span>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-open:rotate-90 transition-transform shrink-0" />
                </summary>
                <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50">
                  <p>{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* Related Colleges Section */}
        {relatedColleges.length > 0 && (
          <section id="related" className="pt-8 border-t border-slate-200 space-y-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold font-heading text-slate-900">
                Explore Similar Institutions in West Bengal
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Colleges in {college.district} or sharing the {college.category} classification.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedColleges.map((rel) => (
                <CollegeCard key={rel.id} college={rel} layout="vertical" />
              ))}
            </div>
          </section>
        )}

        {/* Bottom Page Strategic Counselling Banner */}
        <section id="bottom-counselling-section" className="pt-8 border-t border-slate-200">
          <CollegeCounsellingCard
            college={college}
            variant="banner"
            id="bottom-counselling-banner"
            title={`Get 1-on-1 Admission & Counselling Guidance for ${college.shortName}`}
            subtitle="Verified WBJEE cutoff forecasts, category quotas & choice filling priority order"
          />
        </section>
      </div>
    </>
  );
}
