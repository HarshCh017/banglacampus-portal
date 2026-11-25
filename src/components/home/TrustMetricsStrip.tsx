'use client';

import React from 'react';
import { Building2, Layers, ShieldCheck, Clock, Tag } from 'lucide-react';

const metrics = [
  {
    icon: Building2,
    number: '20 Verified',
    label: 'Top Institutions',
  },
  {
    icon: Layers,
    number: '50+',
    label: 'Branches Covered',
  },
  {
    icon: ShieldCheck,
    number: 'Verified',
    label: 'Official Sources',
  },
  {
    icon: Clock,
    number: 'WBJEE 2027',
    label: 'Data Updated',
  },
  {
    icon: Tag,
    number: '100% Free',
    label: 'Predictor & Compare',
  },
];

export function TrustMetricsStrip() {
  return (
    <section className="w-full py-6 sm:py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1240px] mx-auto">
        <div
          style={{
            backgroundColor: '#ffffff',
            border: '1px solid #dddddd',
          }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-[#dddddd] items-center rounded-2xl lg:rounded-full px-3 lg:px-8 py-1 lg:py-0 shadow-xs"
        >
          {metrics.map((m, i) => {
            const Icon = m.icon;
            return (
              <div
                key={i}
                className={`flex items-center gap-3 py-3.5 lg:py-5 px-3 lg:px-6 ${
                  i === metrics.length - 1 ? 'col-span-2 sm:col-span-1' : ''
                }`}
              >
                <div className="w-9 h-9 rounded-full bg-[#EAF2FF] flex items-center justify-center shrink-0">
                  <Icon style={{ width: '18px', height: '18px', color: '#1455B8' }} />
                </div>
                <div>
                  <span className="text-sm lg:text-base font-bold text-[#102A56] block leading-tight">
                    {m.number}
                  </span>
                  <span className="text-xs lg:text-sm text-[#6a6a6a] block mt-0.5">
                    {m.label}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default TrustMetricsStrip;
