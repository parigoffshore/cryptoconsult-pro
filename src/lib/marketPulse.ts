export type SimulatorProfileType = 'conservateur' | 'explorateur' | 'speculateur';
export type LeadGrade = 'VIP_HOT' | 'QUALIFIED' | 'NURTURE';

export interface PublicYieldPool {
  protocol: string;
  chain: string;
  symbol: string;
  apyTotal: number;
  tvlUsd: number;
}

export interface PublicFixedYieldPool extends PublicYieldPool {
  maturityDate: string | null;
}

export interface MarketPulsePayload {
  updatedAt: string;
  degraded: boolean;
  btcPriceUsd: number;
  sovereignRegime: {
    label: string;
    htfBias: 'BULL' | 'BEAR';
    brcSignal: string;
    brcScore: number;
  };
  etfBtc: {
    flowDate: string | null;
    latestNetFlowMusd: number | null;
    sum5dMusd: number | null;
    ibitMusd: number | null;
  };
  yields: {
    avgBluechipApy: number;
    bestBluechip: PublicYieldPool | null;
    bestFixedPendle: PublicFixedYieldPool | null;
    top3SafePools: PublicYieldPool[];
  };
  disclaimer: string;
}

export interface ClientAllocationBucket {
  id: string;
  label: string;
  pct: number;
  amountEur: number;
  apyPct: number;
  estimatedYieldEur: number;
  category: 'cold_storage' | 'stable_bluechip' | 'pendle_fixed' | 'asymmetric';
}

export interface ClientAllocationPlan {
  profileType: SimulatorProfileType;
  capitalEur: number;
  estimatedAnnualYieldEur: number;
  weightedYieldApy: number;
  buckets: ClientAllocationBucket[];
}

export interface ClientRecommendedOffer {
  id: string;
  title: string;
  shortLabel: string;
  priceEur: number;
  targetSegment: string;
  deductibleNote: string | null;
}

export interface SimulatorLeadResponse {
  ok: boolean;
  leadId?: number;
  leadScore: number;
  leadGrade: LeadGrade;
  snapshotApyUsed: number;
  estimatedAnnualYieldEur: number;
  recommendedOffer: ClientRecommendedOffer;
  allocationPlan: ClientAllocationPlan;
  disclaimer: string;
}

export const PULSE_API_BASE = (
  process.env.NEXT_PUBLIC_PULSE_API_URL || 'https://admin.cryptoconsult.me'
).replace(/\/+$/, '');

export const FALLBACK_MARKET_PULSE: MarketPulsePayload = {
  updatedAt: new Date(0).toISOString(),
  degraded: true,
  btcPriceUsd: 0,
  sovereignRegime: {
    label: 'Accumulation Souveraine',
    htfBias: 'BULL',
    brcSignal: 'NEUTRAL',
    brcScore: 0,
  },
  etfBtc: {
    flowDate: null,
    latestNetFlowMusd: null,
    sum5dMusd: null,
    ibitMusd: null,
  },
  yields: {
    avgBluechipApy: 7.4,
    bestBluechip: {
      protocol: 'morpho-blue',
      chain: 'Ethereum',
      symbol: 'USDC',
      apyTotal: 9.2,
      tvlUsd: 12900000,
    },
    bestFixedPendle: {
      protocol: 'pendle',
      chain: 'Ethereum',
      symbol: 'PT-reUSD',
      apyTotal: 11.9,
      maturityDate: null,
      tvlUsd: 253000000,
    },
    top3SafePools: [],
  },
  disclaimer:
    'Données on-chain et institutionnelles indicatives — Stratégies 100% non-custodiales.',
};

let cachedPulseResult: { data: MarketPulsePayload; isLive: boolean; fetchedAt: number } | null = null;
let inFlightPulsePromise: Promise<{ data: MarketPulsePayload; isLive: boolean }> | null = null;
const PULSE_CACHE_TTL_MS = 60_000;

export async function fetchMarketPulse(): Promise<{
  data: MarketPulsePayload;
  isLive: boolean;
}> {
  if (cachedPulseResult && Date.now() - cachedPulseResult.fetchedAt < PULSE_CACHE_TTL_MS) {
    return { data: cachedPulseResult.data, isLive: cachedPulseResult.isLive };
  }
  if (inFlightPulsePromise) {
    return inFlightPulsePromise;
  }

  inFlightPulsePromise = (async () => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3000);

    try {
      const fetchInit: RequestInit & { priority?: 'low' | 'high' | 'auto' } = {
        method: 'GET',
        headers: { Accept: 'application/json' },
        signal: controller.signal,
        priority: 'low',
      };
      const res = await fetch(`${PULSE_API_BASE}/api/public/market-pulse`, fetchInit);
      if (!res.ok) {
        return { data: FALLBACK_MARKET_PULSE, isLive: false };
      }
      const json = (await res.json()) as Partial<MarketPulsePayload>;
      if (!json || typeof json !== 'object' || !json.yields) {
        return { data: FALLBACK_MARKET_PULSE, isLive: false };
      }
      const result = {
        data: {
          ...FALLBACK_MARKET_PULSE,
          ...json,
          sovereignRegime: {
            ...FALLBACK_MARKET_PULSE.sovereignRegime,
            ...(json.sovereignRegime || {}),
          },
          etfBtc: {
            ...FALLBACK_MARKET_PULSE.etfBtc,
            ...(json.etfBtc || {}),
          },
          yields: {
            ...FALLBACK_MARKET_PULSE.yields,
            ...(json.yields || {}),
          },
        },
        isLive: !json.degraded,
      };
      cachedPulseResult = { ...result, fetchedAt: Date.now() };
      return result;
    } catch {
      return { data: FALLBACK_MARKET_PULSE, isLive: false };
    } finally {
      clearTimeout(timer);
      inFlightPulsePromise = null;
    }
  })();

  return inFlightPulsePromise;
}

export function computeClientAllocationPlan(
  capitalEur: number,
  profileType: SimulatorProfileType,
  avgBluechipApy: number,
  bestPendleApy: number
): ClientAllocationPlan {
  const capital = Math.max(0, Math.round(capitalEur));
  const bluechipApy = Math.max(0, Math.round(avgBluechipApy * 100) / 100);
  const pendleApy = Math.max(0, Math.round(bestPendleApy * 100) / 100);

  let raw: Array<Omit<ClientAllocationBucket, 'amountEur' | 'estimatedYieldEur'>> = [];

  if (profileType === 'conservateur') {
    raw = [
      {
        id: 'cold_btc_eth',
        label: 'BTC / ETH Cold Storage Ledger',
        pct: 50,
        apyPct: 0,
        category: 'cold_storage',
      },
      {
        id: 'stable_bluechip',
        label: 'Stablecoins Blue-Chip Non-Custodiaux (Aave / Morpho / Sky)',
        pct: 50,
        apyPct: bluechipApy,
        category: 'stable_bluechip',
      },
    ];
  } else if (profileType === 'explorateur') {
    raw = [
      {
        id: 'cold_btc_eth',
        label: 'BTC / ETH Cold Storage Ledger',
        pct: 40,
        apyPct: 0,
        category: 'cold_storage',
      },
      {
        id: 'stable_bluechip',
        label: 'Stablecoins Blue-Chip (Aave / Morpho / Sky)',
        pct: 40,
        apyPct: bluechipApy,
        category: 'stable_bluechip',
      },
      {
        id: 'pendle_pt',
        label: 'Pendle Taux Fixe (PT Non-Custodial)',
        pct: 20,
        apyPct: pendleApy,
        category: 'pendle_fixed',
      },
    ];
  } else {
    raw = [
      {
        id: 'majors_rotation',
        label: 'Majeurs BTC / ETH & Rotations Quantitatives',
        pct: 50,
        apyPct: 0,
        category: 'cold_storage',
      },
      {
        id: 'stable_bluechip',
        label: 'Stablecoins Yield Blue-Chip (Poudre sèche rémunérée)',
        pct: 30,
        apyPct: bluechipApy,
        category: 'stable_bluechip',
      },
      {
        id: 'asymmetric',
        label: 'Poche Asymétrique & Narratives Sélectionnées',
        pct: 20,
        apyPct: 0,
        category: 'asymmetric',
      },
    ];
  }

  const buckets: ClientAllocationBucket[] = raw.map((b) => {
    const amountEur = Math.round((capital * b.pct) / 100);
    const estimatedYieldEur = Math.round((amountEur * b.apyPct) / 100);
    return { ...b, amountEur, estimatedYieldEur };
  });

  const estimatedAnnualYieldEur = buckets.reduce((sum, b) => sum + b.estimatedYieldEur, 0);
  const weightedYieldApy =
    capital > 0 ? Math.round((estimatedAnnualYieldEur / capital) * 10000) / 100 : 0;

  return {
    profileType,
    capitalEur: capital,
    estimatedAnnualYieldEur,
    weightedYieldApy,
    buckets,
  };
}

export function getRecommendedOfferClient(capitalEur: number): ClientRecommendedOffer {
  if (capitalEur >= 100_000) {
    return {
      id: 'desk_prive',
      title: 'Desk Privé & Structuration Patrimoniale',
      shortLabel: 'Desk Privé Patrimonial (4 790 €/an)',
      priceEur: 4790,
      targetSegment: 'Ultra VIP > 100k € & Trésoreries',
      deductibleNote: null,
    };
  }
  if (capitalEur >= 25_000) {
    return {
      id: 'souverainete_defi',
      title: 'Accompagnement Souveraineté & DeFi',
      shortLabel: 'Souveraineté & DeFi (2 390 €)',
      priceEur: 2390,
      targetSegment: 'VIP Tier A : 25k–100k € (Produit Phare)',
      deductibleNote: null,
    };
  }
  return {
    id: 'diagnostic_architecture',
    title: "Diagnostic & Audit d'Architecture",
    shortLabel: 'Diagnostic Architecture (390 €)',
    priceEur: 390,
    targetSegment: 'Tier B : 10k–25k € ou porte d’entrée VIP',
    deductibleNote: 'Déductible du Pack Souveraineté sous 14 jours',
  };
}
