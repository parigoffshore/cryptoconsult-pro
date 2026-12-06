export const GA_MEASUREMENT_ID = (process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || '').trim();
export const CONSENT_STORAGE_KEY = 'ccpro_ga_consent_v1';

export type AnalyticsConsentState = 'granted' | 'denied';
export type EventParamValue = string | number | boolean;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function isLocalHostname(hostname: string): boolean {
  const host = String(hostname || '').trim().toLowerCase();
  return (
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host === '::1' ||
    host === '[::1]' ||
    host === '0.0.0.0' ||
    host.endsWith('.local')
  );
}

export function updateAnalyticsConsent(state: AnalyticsConsentState): void {
  if (typeof window === 'undefined') return;
  try {
    if (typeof window.gtag !== 'function') return;
    window.gtag('consent', 'update', {
      analytics_storage: state,
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
  } catch {
    // Ignore errors when telemetry is blocked by privacy extensions
  }
}

export function trackEvent(
  name: string,
  params?: Record<string, EventParamValue>
): void {
  if (typeof window === 'undefined' || !GA_MEASUREMENT_ID) return;
  try {
    if (typeof window.gtag !== 'function') return;
    if (params && Object.keys(params).length > 0) {
      window.gtag('event', name, params);
    } else {
      window.gtag('event', name);
    }
  } catch {
    // Ignore errors when gtag is unavailable (SSR, localhost, or adblocker)
  }
}
