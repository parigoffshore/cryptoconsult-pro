'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { Coins } from 'lucide-react';

function SimulatorSkeleton() {
  return (
    <div className="onyx-card mx-auto max-w-4xl min-h-[760px] md:min-h-[680px] rounded-2xl p-6 sm:p-10 bg-[#0A0A0B] border border-[#D4AF37]/50 flex flex-col justify-between">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4 mb-6">
        <div>
          <h3 className="font-headline text-2xl sm:text-3xl text-white">
            Simulateur d&apos;<span className="italic text-[#D4AF37]">Allocation &amp; Yield Live</span>
          </h3>
          <p className="text-xs text-gray-400 mt-1">
            Calculez votre projection non-custodiale en direct avec les taux DeFi institutionnels du jour.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#10B981]/15 border border-[#10B981]/40 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-[#10B981]">
          <Coins className="h-3.5 w-3.5" aria-hidden="true" />
          Initialisation...
        </span>
      </div>

      <div className="space-y-5 flex-1">
        <div className="h-32 rounded-xl border border-white/10 bg-[#0E0E12] animate-pulse" />
        <div className="grid gap-3 md:grid-cols-3">
          <div className="h-20 rounded-xl border border-white/10 bg-[#0E0E12] animate-pulse" />
          <div className="h-20 rounded-xl border border-white/10 bg-[#0E0E12] animate-pulse" />
          <div className="h-20 rounded-xl border border-white/10 bg-[#0E0E12] animate-pulse" />
        </div>
        <div className="h-44 rounded-xl border border-[#D4AF37]/30 bg-[#0E0E12] animate-pulse" />
      </div>

      <div className="mt-6 h-14 rounded-xl bg-gradient-to-r from-[#D4AF37]/40 to-[#E6C770]/40 animate-pulse" />
    </div>
  );
}

const CryptoSimulator = dynamic(() => import('@/components/landing/CryptoSimulator'), {
  ssr: false,
  loading: () => <SimulatorSkeleton />,
});

export default function LazyCryptoSimulator() {
  const [shouldLoad, setShouldLoad] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (shouldLoad) return;

    const triggerLoad = () => setShouldLoad(true);

    if (typeof window !== 'undefined' && window.location.hash === '#simulateur') {
      triggerLoad();
      return;
    }

    const onHashChange = () => {
      if (window.location.hash === '#simulateur') {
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
        { rootMargin: '300px' }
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

  return (
    <div
      ref={containerRef}
      onClick={() => !shouldLoad && setShouldLoad(true)}
      className="min-h-[760px] md:min-h-[680px]"
    >
      {shouldLoad ? <CryptoSimulator /> : <SimulatorSkeleton />}
    </div>
  );
}
