'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';

export function HeroPredictor() {
  const router = useRouter();
  const [rank, setRank] = useState<string>('');
  const [category, setCategory] = useState<string>('General');
  const [branch, setBranch] = useState<string>('All Branches');

  const handlePredict = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanRank = rank.replace(/[^0-9]/g, '');
    const queryParams = new URLSearchParams();
    if (cleanRank) queryParams.set('rank', cleanRank);
    if (category) queryParams.set('category', category);
    if (branch && branch !== 'All Branches') queryParams.set('branch', branch);
    router.push(`/wbjee-predictor?${queryParams.toString()}`);
  };

  const showcaseColleges = [
    {
      name: 'Jadavpur University',
      short: 'JU Faculty of Engg.',
      city: 'Kolkata',
      code: '101',
      type: 'State University',
      cutoff: 'CSE Closing: ~260 GMR',
      fees: '₹10,000 / 4-yr total',
      image: '/images/colleges/jadavpur-university-engineering-2.jpg',
      href: '/colleges/jadavpur-university-engineering',
    },
    {
      name: 'IEM Kolkata',
      short: 'IEM Salt Lake',
      city: 'Salt Lake, Kolkata',
      code: '104',
      type: 'Autonomous Private',
      cutoff: 'CSE Closing: ~2,480 GMR',
      fees: '₹1.80L – ₹2.36L / yr',
      image: '/images/colleges/iem-kolkata.jpg',
      href: '/colleges/iem-kolkata',
    },
    {
      name: 'Heritage Institute (HITK)',
      short: 'Heritage Kolkata',
      city: 'Anandapur, Kolkata',
      code: '108',
      type: 'Autonomous Private',
      cutoff: 'CSE Closing: ~4,200 GMR',
      fees: '₹1.60L – ₹2.10L / yr',
      image: '/images/colleges/heritage-institute-of-technology.jpg',
      href: '/colleges/heritage-institute-of-technology',
    },
  ];

  return (
    <section
      style={{ backgroundColor: '#ffffff' }}
      className="w-full pt-12 sm:pt-16 pb-12 sm:pb-16"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* Headline block */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h1
            style={{ fontSize: '28px', fontWeight: 700, color: '#102A56', lineHeight: 1.3 }}
            className="mb-3"
          >
            Find Your Best Engineering College in West Bengal
          </h1>
          <p style={{ fontSize: '16px', fontWeight: 400, color: '#6a6a6a', lineHeight: 1.6 }}>
            Compare verified WBJEE institutions. Explore closing ranks, fees, and NIRF data — free, no commission.
          </p>
        </div>

        {/* Pill search bar — Responsive Single Form */}
        <div className="max-w-3xl mx-auto mb-6">
          <form
            onSubmit={handlePredict}
            className="flex flex-col sm:flex-row items-stretch sm:items-center bg-white border border-[#dddddd] rounded-2xl sm:rounded-full shadow-xs hover:shadow-md transition-shadow overflow-hidden"
          >
            {/* Segment 1: Rank */}
            <div className="flex-1 px-5 sm:px-6 py-3.5 sm:py-2.5 flex flex-col justify-center border-b sm:border-b-0 sm:border-r border-[#dddddd] min-w-0">
              <label
                htmlFor="hero-rank"
                className="block text-xs font-bold text-[#6a6a6a] tracking-wider uppercase mb-0.5"
              >
                WBJEE Rank
              </label>
              <input
                id="hero-rank"
                name="rank"
                type="text"
                placeholder="e.g. 2,450"
                value={rank}
                onChange={(e) => setRank(e.target.value)}
                aria-label="WBJEE Rank"
                className="w-full bg-transparent text-base sm:text-sm font-semibold text-[#102A56] placeholder:text-gray-400 focus:outline-none"
              />
            </div>

            {/* Segment 2: Category */}
            <div className="flex-1 px-5 sm:px-6 py-3.5 sm:py-2.5 flex flex-col justify-center border-b sm:border-b-0 sm:border-r border-[#dddddd] min-w-0">
              <label
                htmlFor="hero-category"
                className="block text-xs font-bold text-[#6a6a6a] tracking-wider uppercase mb-0.5"
              >
                Category
              </label>
              <select
                id="hero-category"
                name="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                aria-label="Category"
                className="w-full bg-transparent text-base sm:text-sm font-semibold text-[#102A56] focus:outline-none cursor-pointer appearance-none"
              >
                <option value="General">General / Open</option>
                <option value="TFW">TFW (Fee Waiver)</option>
                <option value="SC">SC</option>
                <option value="ST">ST</option>
                <option value="OBC-A">OBC-A</option>
                <option value="OBC-B">OBC-B</option>
              </select>
            </div>

            {/* Segment 3: Branch */}
            <div className="flex-1 px-5 sm:px-6 py-3.5 sm:py-2.5 flex flex-col justify-center border-b sm:border-b-0 border-[#dddddd] min-w-0">
              <label
                htmlFor="hero-branch"
                className="block text-xs font-bold text-[#6a6a6a] tracking-wider uppercase mb-0.5"
              >
                Branch
              </label>
              <select
                id="hero-branch"
                name="branch"
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
                aria-label="Branch"
                className="w-full bg-transparent text-base sm:text-sm font-semibold text-[#102A56] focus:outline-none cursor-pointer appearance-none"
              >
                <option value="All Branches">All Branches</option>
                <option value="Computer Science (CSE)">Computer Science (CSE)</option>
                <option value="Information Technology (IT)">Information Technology (IT)</option>
                <option value="Electronics & Communication (ECE)">Electronics &amp; Comm. (ECE)</option>
                <option value="Electrical Engineering (EE)">Electrical Engineering (EE)</option>
                <option value="Mechanical Engineering (ME)">Mechanical Engineering (ME)</option>
              </select>
            </div>

            {/* CTA Button / Orb */}
            <div className="p-3 sm:p-0 sm:pr-2">
              <button
                type="submit"
                aria-label="Predict College Matches"
                className="w-full sm:w-12 h-11 sm:h-12 rounded-xl sm:rounded-full bg-[#102A56] hover:bg-[#0E3A70] text-white flex items-center justify-center gap-2 font-bold text-base transition-all cursor-pointer shadow-xs"
              >
                <Search style={{ width: 18, height: 18 }} />
                <span className="sm:hidden font-semibold text-base">Predict Matches</span>
              </button>
            </div>
          </form>
        </div>

        {/* Quick-search chips */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          <span style={{ fontSize: '14px', fontWeight: 600, color: '#6a6a6a' }}>Popular:</span>
          {[
            { label: 'Jadavpur University', href: '/colleges/jadavpur-university-engineering' },
            { label: 'IEM Kolkata', href: '/colleges/iem-kolkata' },
            { label: 'Heritage (HITK)', href: '/colleges/heritage-institute-of-technology' },
            { label: 'Government Colleges', href: '/colleges?type=government' },
          ].map((chip) => (
            <Link
              key={chip.href}
              href={chip.href}
              style={{
                borderRadius: '9999px',
                border: '1px solid #dddddd',
                padding: '6px 14px',
                fontSize: '14px',
                fontWeight: 500,
                color: '#222222',
                backgroundColor: '#ffffff',
                textDecoration: 'none',
                transition: 'background-color 0.15s',
              }}
              className="hover:bg-gray-50 transition-colors"
            >
              {chip.label}
            </Link>
          ))}
          <Link
            href="/cutoffs"
            style={{
              borderRadius: '9999px',
              border: '1px solid #BFDBFE',
              padding: '6px 14px',
              fontSize: '14px',
              fontWeight: 600,
              color: '#1455B8',
              backgroundColor: '#EAF2FF',
              textDecoration: 'none',
            }}
            className="hover:bg-blue-100 transition-colors"
          >
            WBJEE Cutoffs 2027 →
          </Link>
        </div>

        {/* Campus photo strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {showcaseColleges.map((col, idx) => (
            <Link
              key={idx}
              href={col.href}
              className="group flex flex-col bg-white border border-[#dddddd] rounded-xl overflow-hidden hover:-translate-y-1 hover:shadow-md transition-all duration-200"
            >
              {/* Photo */}
              <div className="relative w-full h-44 bg-[#1a1a2e] overflow-hidden">
                <Image
                  src={col.image}
                  alt={col.name}
                  fill
                  priority={true}
                  sizes="(max-width: 768px) 100vw, 360px"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/15" />

                <span className="absolute top-3 left-3 text-xs font-bold px-2.5 py-0.5 rounded-full bg-white/95 text-gray-700 border border-gray-200">
                  {col.type}
                </span>

                <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-xs font-semibold text-white">
                  <span>
                    {col.city}
                  </span>
                  <span className="font-mono text-amber-300">
                    WBJEE #{col.code}
                  </span>
                </div>
              </div>

              {/* Card meta */}
              <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-[#102A56] group-hover:text-[#1455B8] transition-colors">
                    {col.name}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">{col.cutoff}</p>
                </div>

                <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="font-semibold text-gray-700">{col.fees}</span>
                  <span className="font-bold text-[#1455B8] group-hover:translate-x-0.5 transition-transform">
                    View Profile &rarr;
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}

export default HeroPredictor;
