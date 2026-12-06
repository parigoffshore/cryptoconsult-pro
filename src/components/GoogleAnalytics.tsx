'use client';

import Script from 'next/script';
import { useEffect, useState } from 'react';
import {
  CONSENT_STORAGE_KEY,
  GA_MEASUREMENT_ID,
  isLocalHostname,
  updateAnalyticsConsent,
  type AnalyticsConsentState,
} from '@/lib/analytics';

export default function GoogleAnalytics() {
  const [isActiveHost, setIsActiveHost] = useState(false);
  const [initialConsent, setInitialConsent] = useState<AnalyticsConsentState>('denied');
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    if (!GA_MEASUREMENT_ID || typeof window === 'undefined') return;
    if (isLocalHostname(window.location.hostname)) return;

    let saved: string | null = null;
    try {
      saved = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    } catch {
      saved = null;
    }

    if (saved === 'granted' || saved === 'denied') {
      setInitialConsent(saved);
      setShowBanner(false);
    } else {
      setInitialConsent('denied');
      setShowBanner(true);
    }
    setIsActiveHost(true);
  }, []);

  if (!GA_MEASUREMENT_ID || !isActiveHost) {
    return null;
  }

  const handleConsentChoice = (choice: AnalyticsConsentState) => {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
    } catch {
      // Ignore storage failures in private browsing
    }
    updateAnalyticsConsent(choice);
    setShowBanner(false);
  };

  const inlineConsentScript = `
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    window.gtag = gtag;
    gtag('consent', 'default', {
      analytics_storage: ${JSON.stringify(initialConsent)},
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      wait_for_update: 500
    });
    gtag('js', new Date());
    gtag('config', ${JSON.stringify(GA_MEASUREMENT_ID)}, {
      anonymize_ip: true
    });
  `;

  return (
    <>
      <Script
        id="ga4-consent-init"
        strategy="lazyOnload"
        dangerouslySetInnerHTML={{ __html: inlineConsentScript }}
      />
      <Script
        id="ga4-gtag-js"
        src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`}
        strategy="lazyOnload"
      />

      {showBanner && (
        <aside
          role="region"
          aria-label="Préférences de mesure d'audience"
          className="fixed bottom-4 right-4 left-4 sm:left-auto z-50 max-w-sm rounded-xl border border-[#D4AF37]/50 bg-[#0A0A0B]/95 p-4 text-xs text-gray-200 shadow-[0_16px_40px_rgba(0,0,0,0.75)] backdrop-blur-md"
        >
          <p className="font-semibold text-white">Mesure d&apos;audience anonyme</p>
          <p className="mt-1 text-[11px] leading-relaxed text-gray-300">
            Ce site utilise Google Analytics 4 sans ciblage publicitaire afin d&apos;améliorer le diagnostic patrimonial.
          </p>
          <div className="mt-3 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => handleConsentChoice('denied')}
              className="rounded-lg border border-white/20 bg-transparent px-3 py-1.5 text-[11px] font-semibold text-gray-300 transition hover:border-white/40 hover:text-white"
            >
              Refuser
            </button>
            <button
              type="button"
              onClick={() => handleConsentChoice('granted')}
              className="rounded-lg bg-[#D4AF37] px-3.5 py-1.5 text-[11px] font-black uppercase tracking-wider text-[#0A0A0A] transition hover:brightness-110"
            >
              Accepter
            </button>
          </div>
        </aside>
      )}
    </>
  );
}
