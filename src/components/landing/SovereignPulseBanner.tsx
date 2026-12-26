'use client';

import { useEffect, useState } from 'react';
import { Activity, ArrowRight, Coins, Lock, ShieldCheck, TrendingDown, TrendingUp } from 'lucide-react';
import {
  FALLBACK_MARKET_PULSE,
  fetchMarketPulse,
  type MarketPulsePayload,
} from '@/lib/marketPulse';

function formatMusd(val: number | null): string {
  if (val === null || !Number.isFinite(val)) return 'N/D';
  const sign = val > 0 ? '+' : '';
  return `${sign}${val.toFixed(1).replace('.', ',')} M$`;
}

function formatPct(val: number | null | undefined): string {
  if (val === null || val === undefined || !Number.isFinite(val)) return '—';
  return `${val.toFixed(1).replace('.', ',')} % APY`;
}

export default function SovereignPulseBanner() {
  const [pulse, setPulse] = useState<MarketPulsePayload>(FALLBACK_MARKET_PULSE);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    let active = true;
    fetchMarketPulse().then((res) => {
      if (!active) return;
      setPulse(res.data);
      setIsLive(res.isLive);
    });
    return () => {
      active = false;
    };
  }, []);

  const isBull = pulse.sovereignRegime.htfBias === 'BULL';
  const latestEtf = pulse.etfBtc.latestNetFlowMusd;
  const hasEtfFlow = latestEtf !== null && Number.isFinite(latestEtf);
  const etfPositive = hasEtfFlow && latestEtf >= 0;

  return (
    <section
      aria-label="Météo Souveraine Live On-Chain"
      className="bg-[#0A0A0A] border-b border-[#D4AF37]/30 px-4 sm:px-6 py-2.5 sm:py-3 text-[#F5F5F7]"
    >
      <div className="mx-auto max-w-6xl space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <div className="flex items-center gap-2 font-black uppercase tracking-[0.18em] text-[#D4AF37]">
            <span
              aria-hidden="true"
              className={`h-2 w-2 shrink-0 rounded-full ${
                isLive ? 'bg-emerald-400 animate-pulse' : 'bg-[#D4AF37]'
              }`}
            />
            <span>Météo Souveraine Live · Desk On-Chain</span>
          </div>
          <div className="flex items-center gap-4 text-gray-400">
            <span className="hidden sm:inline">
              {pulse.btcPriceUsd > 0
                ? `BTC Spot : $${Math.round(pulse.btcPriceUsd).toLocaleString('en-US')}`
                : 'Flux Institutionnels & DeFi Non-Custodiale'}
            </span>
            <a
              href="#simulateur"
              className="inline-flex items-center gap-1 whitespace-nowrap font-bold text-[#D4AF37] transition-colors duration-200 hover:text-[#E6C770]"
            >
              Simuler mon allocation <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div
          className={`grid gap-2 sm:gap-3 ${
            hasEtfFlow ? 'grid-cols-2 lg:grid-cols-4' : 'grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {/* 1. Régime BTC 4H (BRC V2) */}
          <div
            className={`rounded-xl border border-[#1D1D24] bg-[#141418] px-3 py-2 sm:px-3.5 sm:py-2.5 ${
              hasEtfFlow ? '' : 'col-span-2 lg:col-span-1'
            }`}
          >
            <div className="flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-wider text-gray-400">
              <span>Régime BTC 4H (BRC V2)</span>
              <Activity className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" aria-hidden="true" />
            </div>
            <div className="mt-1 flex items-center gap-2">
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded border border-[#1D1D24] bg-[#0A0A0A] px-2 py-0.5 text-[10px] font-black uppercase text-[#F5F5F7]">
                <span
                  aria-hidden="true"
                  className={`h-1.5 w-1.5 rounded-full ${isBull ? 'bg-emerald-400' : 'bg-[#D4AF37]'}`}
                />
                {pulse.sovereignRegime.htfBias}
              </span>
              <span className="text-xs sm:text-sm font-bold text-[#F5F5F7] leading-tight">
                {pulse.sovereignRegime.label}
              </span>
            </div>
          </div>

          {/* 2. Flux ETF Spot US (BTC) — masqué si donnée indisponible */}
          {hasEtfFlow && (
            <div className="rounded-xl border border-[#1D1D24] bg-[#141418] px-3 py-2 sm:px-3.5 sm:py-2.5">
              <div className="flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-wider text-gray-400">
                <span>Flux ETF Spot US (BTC)</span>
                {etfPositive ? (
                  <TrendingUp className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                ) : (
                  <TrendingDown className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                )}
              </div>
              <div className="mt-1 flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs sm:text-sm font-black text-[#F5F5F7]">
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full ${etfPositive ? 'bg-emerald-400' : 'bg-[#D4AF37]'}`}
                  />
                  {formatMusd(latestEtf)}
                </span>
                {pulse.etfBtc.sum5dMusd !== null && Number.isFinite(pulse.etfBtc.sum5dMusd) && (
                  <span className="whitespace-nowrap text-[11px] text-gray-400">
                    5j : {formatMusd(pulse.etfBtc.sum5dMusd)}
                  </span>
                )}
              </div>
            </div>
          )}

          {/* 3. Yield Stablecoin Blue-Chip */}
          <div className="rounded-xl border border-[#1D1D24] bg-[#141418] px-3 py-2 sm:px-3.5 sm:py-2.5">
            <div className="flex items-center justify-between gap-1.5 text-[10px] font-bold uppercase tracking-wider text-gray-400">
              <span>Yield Stablecoin</span>
              <Coins className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" aria-hidden="true" />
            </div>
            <div className="mt-1 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 sm:gap-2">
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs sm:text-sm font-black text-[#F5F5F7]">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                {formatPct(pulse.yields.avgBluechipApy)}
              </span>
              <span className="text-[11px] text-gray-400 whitespace-nowrap">
                Aave · Morpho · Sky
              </span>
            </div>
          </div>

          {/* 4. Meilleur Taux Fixe Pendle */}
          <div className="rounded-xl border border-[#D4AF37]/35 bg-[#141418] px-3 py-2 sm:px-3.5 sm:py-2.5">
            <div className="flex items-center justify-between gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#D4AF37]">
              <span>Taux Fixe Pendle</span>
              <Lock className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" aria-hidden="true" />
            </div>
            <div className="mt-1 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 sm:gap-2">
              <span className="whitespace-nowrap text-xs sm:text-sm font-black text-[#D4AF37]">
                {formatPct(pulse.yields.bestFixedPendle?.apyTotal)}
              </span>
              <span className="inline-flex items-center gap-1 whitespace-nowrap text-[11px] text-gray-300">
                <ShieldCheck className="h-3 w-3 text-[#D4AF37] shrink-0" aria-hidden="true" />
                {pulse.yields.bestFixedPendle?.symbol || 'Non-Custodial PT'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
