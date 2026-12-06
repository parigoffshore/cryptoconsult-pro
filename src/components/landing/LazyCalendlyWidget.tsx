'use client';

import Script from 'next/script';
import { useEffect, useRef, useState } from 'react';
import { trackEvent } from '@/lib/analytics';

export default function LazyCalendlyWidget() {
  const [shouldLoad, setShouldLoad] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const openTrackedRef = useRef(false);
  const scheduledTrackedRef = useRef(false);

  useEffect(() => {
    if (shouldLoad) return;

    const triggerLoad = () => setShouldLoad(true);

    if (typeof window !== 'undefined' && window.location.hash === '#reservation') {
      triggerLoad();
      return;
    }

    const onHashChange = () => {
      if (window.location.hash === '#reservation') {
        triggerLoad();
      }
    };
    window.addEventListener('hashchange', onHashChange);

    const el = containerRef.current;
    let observer: IntersectionObserver | null = null;
    if (el && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            triggerLoad();
            observer?.disconnect();
          }
        },
        { rootMargin: '400px' }
      );
      observer.observe(el);
    } else {
      triggerLoad();
    }

    return () => {
      window.removeEventListener('hashchange', onHashChange);
      observer?.disconnect();
    };
  }, [shouldLoad]);

  useEffect(() => {
    if (shouldLoad && !openTrackedRef.current) {
      openTrackedRef.current = true;
      trackEvent('calendly_open');
    }
  }, [shouldLoad]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onMessage = (e: MessageEvent) => {
      const payload = e.data;
      if (
        payload &&
        typeof payload === 'object' &&
        (payload as { event?: string }).event === 'calendly.event_scheduled' &&
        !scheduledTrackedRef.current
      ) {
        scheduledTrackedRef.current = true;
        trackEvent('calendly_scheduled');
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  return (
    <div ref={containerRef} className="onyx-card mx-auto mt-10 max-w-4xl overflow-hidden rounded-2xl p-4 sm:p-8 min-h-[700px]">
      <div
        className="calendly-inline-widget overflow-hidden rounded-xl min-h-[700px]"
        data-url="https://calendly.com/davidcrypto507/30min?background_color=0a0a0a&text_color=f8fafc&primary_color=d4af37"
        style={{ minWidth: '320px', height: '700px' }}
      />
      {shouldLoad && (
        <Script
          src="https://assets.calendly.com/assets/external/widget.js"
          strategy="lazyOnload"
        />
      )}
    </div>
  );
}
