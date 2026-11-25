'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { VERIFIED_COLLEGES } from '@/data/colleges';
import { useComparison } from '@/context/ComparisonContext';

const FEATURED_IMAGES: Record<string, string> = {
  'jadavpur-university-engineering': '/images/colleges/jadavpur-university-engineering-2.jpg',
  'kalyani-government-engineering-college': '/images/colleges/kalyani-government-engineering-college.jpg',
  'iem-kolkata': '/images/colleges/iem-kolkata.jpg',
  'heritage-institute-of-technology': '/images/colleges/heritage-institute-of-technology.jpg',
};

export function FeaturedColleges() {
  const { isInCompare, addToCompare, removeFromCompare } = useComparison();
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const featured = VERIFIED_COLLEGES.filter((c) =>
    [
      'jadavpur-university-engineering',
      'kalyani-government-engineering-college',
      'iem-kolkata',
      'heritage-institute-of-technology',
    ].includes(c.slug)
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollState = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el) return;

    setCanScrollLeft(el.scrollLeft > 10);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 10);

    const cardWidth = el.firstElementChild
      ? (el.firstElementChild as HTMLElement).offsetWidth + 24
      : 360;
    const newIndex = Math.round(el.scrollLeft / cardWidth);
    setCurrentIndex(Math.min(Math.max(newIndex, 0), featured.length - 1));
  }, [featured.length]);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;

    el.addEventListener('scroll', updateScrollState, { passive: true });
    updateScrollState();
    return () => el.removeEventListener('scroll', updateScrollState);
  }, [updateScrollState]);

  const scrollToIndex = (index: number) => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild
      ? (el.firstElementChild as HTMLElement).offsetWidth + 24
      : 360;
    el.scrollTo({
      left: index * cardWidth,
      behavior: 'smooth',
    });
  };

  const handlePrev = () => {
    scrollToIndex(Math.max(currentIndex - 1, 0));
  };

  const handleNext = () => {
    scrollToIndex(Math.min(currentIndex + 1, featured.length - 1));
  };

  return (
    <section
      id="colleges"
      style={{ paddingTop: 64, paddingBottom: 64, background: '#ffffff', borderTop: '1px solid #dddddd' }}
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-10 gap-5">
          <div>
            <h2
              style={{
                fontSize: 22,
                fontWeight: 500,
                color: '#222222',
                lineHeight: 1.3,
                marginBottom: 6,
              }}
            >
              Featured Engineering Colleges
            </h2>
            <p style={{ fontSize: 14, color: '#6a6a6a', maxWidth: 480 }}>
              Verified B.Tech institutions in West Bengal — ranked by academic standards, cutoffs, and audited fee schedules.
            </p>
          </div>

          {/* Navigation Controls */}
          <div className="hidden sm:flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              disabled={!canScrollLeft}
              style={{
                width: 40,
                height: 40,
                borderRadius: 8,
                border: '1px solid #dddddd',
                background: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: canScrollLeft ? 'pointer' : 'not-allowed',
                opacity: canScrollLeft ? 1 : 0.35,
                transition: 'all 0.15s',
                color: '#3f3f3f',
              }}
              aria-label="Previous colleges"
            >
              <ChevronLeft style={{ width: 18, height: 18 }} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              disabled={!canScrollRight}
              style={{
                width: 40,
                height: 40,
                borderRadius: 8,
                border: '1px solid #dddddd',
                background: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: canScrollRight ? 'pointer' : 'not-allowed',
                opacity: canScrollRight ? 1 : 0.35,
                transition: 'all 0.15s',
                color: '#3f3f3f',
              }}
              aria-label="Next colleges"
            >
              <ChevronRight style={{ width: 18, height: 18 }} />
            </button>
          </div>
        </div>

        {/* Carousel / 4-col grid */}
        <div
          ref={scrollContainerRef}
          className="flex lg:grid lg:grid-cols-4 gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory scroll-smooth pb-4 pt-1"
        >
          {featured.map((college) => {
            const selected = isInCompare(college.slug);
            const isGovt =
              college.category === 'State University Faculty' ||
              college.category === 'Government Engineering College';
            const primaryImage =
              FEATURED_IMAGES[college.slug] ||
              college.campusImageUrl ||
              `/images/colleges/${college.slug}.jpg`;

            return (
              <div
                key={college.slug}
                className="snap-start group w-[290px] min-w-[290px] lg:w-full lg:min-w-0 flex-shrink-0 lg:flex-shrink"
                style={{
                  borderRadius: 14,
                  overflow: 'hidden',
                  background: '#ffffff',
                  border: '1px solid #dddddd',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'box-shadow 0.2s, transform 0.2s',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.boxShadow =
                    'rgba(0,0,0,0.02) 0 0 0 1px, rgba(0,0,0,0.04) 0 2px 6px, rgba(0,0,0,0.1) 0 4px 8px';
                  (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.boxShadow = 'none';
                  (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)';
                }}
              >
                {/* 16:9 Photo */}
                <Link
                  href={`/colleges/${college.slug}`}
                  aria-label={`View ${college.name} profile`}
                  style={{
                    position: 'relative',
                    aspectRatio: '16 / 9',
                    width: '100%',
                    overflow: 'hidden',
                    background: '#f7f7f7',
                    display: 'block',
                  }}
                >
                  <Image
                    src={primaryImage}
                    alt={college.name}
                    fill
                    sizes="(max-width: 640px) 290px, (max-width: 1024px) 290px, 380px"
                    className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />

                  {/* Category badge */}
                  <span
                    className={`absolute top-2.5 left-2.5 z-10 text-[10px] font-semibold px-2.5 py-0.5 rounded-full text-white ${
                      isGovt ? 'bg-[#0F8B70]' : 'bg-[#102A56]'
                    }`}
                  >
                    {isGovt ? 'Government' : 'Autonomous'}
                  </span>

                  {/* NAAC badge */}
                  {college.naacGrade && (
                    <span className="absolute top-2.5 right-2.5 z-10 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white text-[#3f3f3f] border border-[#dddddd]">
                      NAAC {college.naacGrade}
                    </span>
                  )}
                </Link>

                {/* Card Body */}
                <div className="p-4 flex flex-col justify-between gap-3 flex-1">
                  <div>
                    <Link href={`/colleges/${college.slug}`}>
                      <h3 className="text-base font-semibold text-[#222222] hover:text-[#102A56] transition-colors truncate">
                        {college.shortName || college.name}
                      </h3>
                    </Link>
                    <p className="text-[#6a6a6a] text-xs mt-0.5 truncate">
                      {college.city}, West Bengal
                    </p>
                  </div>

                  {/* Metrics row */}
                  <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#f7f7f7] text-xs">
                    <div>
                      <span className="text-[10px] text-[#6a6a6a] uppercase tracking-wider block font-medium">
                        Annual Tuition
                      </span>
                      <span className="font-semibold text-[#222222] block">
                        {college.feeStructure.annualTuitionMin
                          ? `₹${college.feeStructure.annualTuitionMin.toLocaleString('en-IN')}`
                          : 'Notice pending'}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-[#6a6a6a] uppercase tracking-wider block font-medium">
                        Branches
                      </span>
                      <span className="font-semibold text-[#222222] block">
                        {college.programs?.length || '—'}
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-between pt-2 border-t border-[#dddddd]">
                    <Link
                      href={`/colleges/${college.slug}`}
                      className="text-xs font-semibold text-[#102A56] hover:underline"
                    >
                      View Profile &rarr;
                    </Link>

                    <button
                      type="button"
                      aria-label={`Compare ${college.shortName}`}
                      onClick={() => selected ? removeFromCompare(college.slug) : addToCompare(college.slug)}
                      className={`px-3 py-1 rounded-full text-xs font-medium transition-all cursor-pointer border border-[#102A56] ${
                        selected ? 'bg-[#102A56] text-white' : 'text-[#102A56] hover:bg-slate-50'
                      }`}
                    >
                      {selected ? '✓ Added' : '+ Compare'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* View All CTA */}
        <div style={{ textAlign: 'center', paddingTop: 32 }}>
          <Link
            href="/colleges"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '10px 24px',
              borderRadius: 9999,
              border: '1px solid #dddddd',
              background: '#ffffff',
              color: '#222222',
              fontSize: 14,
              fontWeight: 500,
              transition: 'all 0.15s',
            }}
          >
            Explore All 20 Verified Engineering Colleges &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}

export default FeaturedColleges;
