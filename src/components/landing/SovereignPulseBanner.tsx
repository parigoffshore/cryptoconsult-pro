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
  const etfPositive = latestEtf !== null && latestEtf >= 0;

  return (
    <section
      aria-label="Météo Souveraine Live On-Chain"
      className="bg-[#0A0A0B] border-b border-[#D4AF37]/30 px-4 sm:px-6 py-4 text-white"
    >
      <div className="mx-auto max-w-6xl space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <div className="flex items-center gap-2 font-black uppercase tracking-[0.2em] text-[#D4AF37]">
            <span
              aria-hidden="true"
              className={`h-2 w-2 rounded-full ${
                isLive ? 'bg-[#10B981] animate-pulse' : 'bg-[#D4AF37]'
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
              className="inline-flex items-center gap-1 font-bold text-[#D4AF37] hover:underline"
            >
              Simuler mon allocation <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
          {/* 1. Régime BTC 4H (BRC V2) */}
          <div className="min-h-[62px] rounded-xl border border-white/10 bg-[#0E0E12] px-3.5 py-2.5">
            <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-gray-400">
              <span>Régime BTC 4H (BRC V2)</span>
              <Activity className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
            </div>
            <div className="mt-1 flex items-center gap-2">
              <span
                className={`inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-black uppercase ${
                  isBull
                    ? 'bg-[#10B981]/15 text-[#10B981] border border-[#10B981]/30'
                    : 'bg-[#D4AF37]/15 text-[#D4AF37] border border-[#D4AF37]/30'
                }`}
              >
                {pulse.sovereignRegime.htfBias}
              </span>
              <span className="truncate text-xs sm:text-sm font-bold text-white">
                {pulse.sovereignRegime.label}
              </span>
            </div>
          </div>

          {/* 2. Flux ETF Spot US (BTC) */}
          <div className="min-h-[62px] rounded-xl border border-white/10 bg-[#0E0E12] px-3.5 py-2.5">
            <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-gray-400">
              <span>Flux ETF Spot US (BTC)</span>
              {etfPositive ? (
                <TrendingUp className="h-3.5 w-3.5 text-[#10B981]" aria-hidden="true" />
              ) : (
                <TrendingDown className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
              )}
            </div>
            <div className="mt-1 flex items-baseline justify-between gap-2">
              <span
                className={`text-xs sm:text-sm font-black ${
                  etfPositive ? 'text-[#10B981]' : 'text-white'
                }`}
              >
                {formatMusd(latestEtf)}
              </span>
              <span className="text-[11px] text-gray-400 truncate">
                5j : {formatMusd(pulse.etfBtc.sum5dMusd)}
              </span>
            </div>
          </div>

          {/* 3. Yield Stablecoin Blue-Chip */}
          <div className="min-h-[62px] rounded-xl border border-white/10 bg-[#0E0E12] px-3.5 py-2.5">
            <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-gray-400">
              <span>Yield Stablecoin Blue-Chip</span>
              <Coins className="h-3.5 w-3.5 text-[#10B981]" aria-hidden="true" />
            </div>
            <div className="mt-1 flex items-baseline justify-between gap-2">
              <span className="text-xs sm:text-sm font-black text-[#10B981]">
                {formatPct(pulse.yields.avgBluechipApy)}
              </span>
              <span className="text-[11px] text-gray-400 truncate">
                Aave / Morpho / Sky
              </span>
            </div>
          </div>

          {/* 4. Meilleur Taux Fixe Pendle */}
          <div className="min-h-[62px] rounded-xl border border-[#D4AF37]/30 bg-[#14141C] px-3.5 py-2.5">
            <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-[#D4AF37]">
              <span>Meilleur Taux Fixe Pendle</span>
              <Lock className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
            </div>
            <div className="mt-1 flex items-baseline justify-between gap-2">
              <span className="text-xs sm:text-sm font-black text-[#D4AF37]">
                {formatPct(pulse.yields.bestFixedPendle?.apyTotal)}
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] text-gray-300 truncate">
                <ShieldCheck className="h-3 w-3 text-[#10B981] shrink-0" aria-hidden="true" />
                {pulse.yields.bestFixedPendle?.symbol || 'Non-Custodial PT'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
