'use client';

import React from 'react';
import Link from 'next/link';
import {
  Sparkles,
  SlidersHorizontal,
  Layers,
  Scale,
  ShieldCheck,
} from 'lucide-react';

export function HowItWorksSection() {
  const steps = [
    {
      num: '01',
      title: 'Enter WBJEE Rank',
      subtitle: 'General Merit Rank (GMR)',
      desc: 'Input your declared or expected WBJEE GMR score. No phone number or registration required to explore.',
      icon: Sparkles,
    },
    {
      num: '02',
      title: 'Set Category & Stream',
      subtitle: 'Quota & Branch Filters',
      desc: 'Filter by General, TFW, SC, ST, or OBC, and select preferred engineering disciplines like CSE, IT, or ECE.',
      icon: SlidersHorizontal,
    },
    {
      num: '03',
      title: 'Explore Decision Tiers',
      subtitle: 'Safe, Realistic & Ambitious',
      desc: 'Benchmark your rank against verified Round 1, Round 2, and decentralized closing ranks across 3 years.',
      icon: Layers,
    },
    {
      num: '04',
      title: 'Compare & Shortlist',
      subtitle: 'Side-by-Side Matrix',
      desc: 'Pin up to 3 colleges side-by-side to compare audited tuition fees, hostel costs, and NBA accreditations.',
      icon: Scale,
    },
  ];

  const tiers = [
    {
      name: 'Safe Matches',
      rule: 'Historical Closing Rank > 1.25× Your Rank',
      desc: 'Institutions where historical closing ranks have comfortably exceeded your merit score in Round 1 & Round 2.',
      badge: 'High Historical Alignment',
    },
    {
      name: 'Realistic Targets',
      rule: 'Historical Closing Rank Within 10–15% of Your Rank',
      desc: 'Colleges closely matching your rank trajectory across recent admission rounds. High conversion probability.',
      badge: 'Balanced Target',
    },
    {
      name: 'Ambitious Reaches',
      rule: 'Historical Closing Rank < Your Rank',
      desc: 'Aspirational colleges requiring upward rank movement or decentralized mop-up vacancy shifts.',
      badge: 'Upward Reach',
    },
  ];

  return (
    <section
      style={{
        paddingTop: 64,
        paddingBottom: 64,
        background: '#ffffff',
        borderTop: '1px solid #dddddd',
      }}
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div style={{ maxWidth: 560, marginBottom: 48 }}>
          <span
            style={{
              display: 'inline-block',
              fontSize: 11,
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.07em',
              color: '#6a6a6a',
              marginBottom: 10,
            }}
          >
            Transparent Methodology
          </span>
          <h2
            style={{
              fontSize: 22,
              fontWeight: 500,
              color: '#222222',
              lineHeight: 1.3,
              marginBottom: 8,
            }}
          >
            How the WBJEE Predictor Works
          </h2>
          <p style={{ fontSize: 14, color: '#6a6a6a', lineHeight: 1.6 }}>
            We trace 3 consecutive years of official WBJEEB centralized counseling data to help you build a structured, realistic choice-filling list.
          </p>
        </div>

        {/* 4 Step Process Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {steps.map((st, sIdx) => {
            const Icon = st.icon;
            return (
              <div
                key={sIdx}
                className="bg-white border border-[#dddddd] rounded-xl p-5 flex flex-col gap-2.5 transition-all hover:-translate-y-0.5 hover:shadow-xs"
              >
                {/* Step number + icon row */}
                <div className="flex items-center justify-between">
                  <span className="text-3xl sm:text-4xl font-bold text-[#dddddd] leading-none">
                    {st.num}
                  </span>
                  <div className="w-9 h-9 rounded-full bg-[#f7f7f7] border border-[#dddddd] flex items-center justify-center shrink-0">
                    <Icon style={{ width: 18, height: 18, color: '#102A56' }} />
                  </div>
                </div>

                <h3 className="text-sm sm:text-base font-semibold text-[#222222]">
                  {st.title} <span className="text-xs font-normal text-[#6a6a6a]">({st.subtitle})</span>
                </h3>
                <p className="text-xs sm:text-sm text-[#6a6a6a] leading-relaxed">
                  {st.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Decision Tiers — 3-col white grid */}
        <div
          style={{
            background: '#ffffff',
            border: '1px solid #dddddd',
            borderRadius: 14,
            padding: '28px 28px',
          }}
        >
          <div style={{ marginBottom: 20 }}>
            <h3 style={{ fontSize: 16, fontWeight: 600, color: '#222222', marginBottom: 4 }}>
              Deterministic Choice-Filling Tiers
            </h3>
            <p style={{ fontSize: 14, color: '#6a6a6a' }}>
              Every college is classified using historical cutoff statistics — never arbitrary percentages or speculative &quot;chances&quot;.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {tiers.map((t, tIdx) => (
              <div
                key={tIdx}
                className="bg-[#f7f7f7] rounded-lg p-4 border border-[#dddddd] flex flex-col gap-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-sm font-semibold text-[#222222]">{t.name}</h4>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white border border-[#dddddd] text-[#3f3f3f] shrink-0">
                    {t.badge}
                  </span>
                </div>
                <p className="text-[11px] font-mono font-semibold text-[#6a6a6a]">
                  {t.rule}
                </p>
                <p className="text-xs sm:text-sm text-[#6a6a6a] leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: 24,
              paddingTop: 20,
              borderTop: '1px solid #dddddd',
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 16,
              flexWrap: 'wrap',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: '#6a6a6a' }}>
              <ShieldCheck style={{ width: 15, height: 15, color: '#0F8B70', flexShrink: 0 }} />
              <span>Sourced directly from WBJEEB e-counselling archives (2024–2026).</span>
            </div>

            <Link
              href="/wbjee-predictor"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
                fontSize: 13,
                fontWeight: 500,
                color: '#102A56',
                flexShrink: 0,
              }}
            >
              Test the Predictor with Your Rank &rarr;
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HowItWorksSection;
