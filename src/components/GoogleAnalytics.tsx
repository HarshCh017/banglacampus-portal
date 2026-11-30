'use client';

import React, { Suspense, useEffect, useState } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { GA_MEASUREMENT_ID, pageview } from '@/lib/gtag';

const CONSENT_KEY = 'bengalcampus_consent_v1';

function AnalyticsTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (!GA_MEASUREMENT_ID) return;
    const url = searchParams?.toString() ? `${pathname}?${searchParams.toString()}` : pathname;
    pageview(url);
  }, [pathname, searchParams]);

  return null;
}

export function GoogleAnalytics() {
  const [hasConsent, setHasConsent] = useState(false);

  useEffect(() => {
    const checkConsent = () => {
      try {
        const stored = localStorage.getItem(CONSENT_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          if (parsed.analytics === true) {
            setHasConsent(true);
            if (typeof window !== 'undefined') {
              const win = window as unknown as { gtag?: (...args: unknown[]) => void };
              if (typeof win.gtag === 'function') {
                win.gtag('consent', 'update', {
                  analytics_storage: 'granted',
                });
              }
            }
            return;
          }
        }
      } catch {
        // Local storage inaccessible
      }
      setHasConsent(false);
      if (typeof window !== 'undefined') {
        const win = window as unknown as { gtag?: (...args: unknown[]) => void };
        if (typeof win.gtag === 'function') {
          win.gtag('consent', 'update', {
            analytics_storage: 'denied',
          });
        }
      }
    };

    checkConsent();

    const handleConsentUpdated = () => checkConsent();
    window.addEventListener('bengalcampus:consent-updated', handleConsentUpdated);
    return () => window.removeEventListener('bengalcampus:consent-updated', handleConsentUpdated);
  }, []);

  // Patch v1.1 §P5 (A3): Gate Google Analytics behind explicit DPDP consent
  if (!hasConsent) {
    return null;
  }

  return (
    <Suspense fallback={null}>
      <AnalyticsTracker />
    </Suspense>
  );
}

