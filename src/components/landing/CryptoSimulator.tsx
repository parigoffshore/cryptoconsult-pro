'use client';

import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { trackEvent } from '@/lib/analytics';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Coins,
  Download,
  Lock,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  computeClientAllocationPlan,
  FALLBACK_MARKET_PULSE,
  fetchMarketPulse,
  getRecommendedOfferClient,
  PULSE_API_BASE,
  type MarketPulsePayload,
  type SimulatorLeadResponse,
  type SimulatorProfileType,
} from '@/lib/marketPulse';

const PROFILE_META: Record<
  SimulatorProfileType,
  {
    label: string;
    subtitle: string;
    badge: string;
    pdfUrl: string;
    pdfLabel: string;
    summary: string;
  }
> = {
  conservateur: {
    label: 'Conservateur',
    subtitle: 'Ledger & Sécurité',
    badge: 'ARCHITECTURE BUNKER & YIELD SÛR',
    pdfUrl: '/Plan_de_Sortie_Conservateur.pdf',
    pdfLabel: 'Conservateur',
    summary:
      'Priorité absolue à la protection du capital hors système bancaire (50 % Cold Storage Ledger + 50 % Stablecoins Blue-Chip non-custodiaux).',
  },
  explorateur: {
    label: 'Explorateur',
    subtitle: 'Rendement DeFi Stablecoins',
    badge: 'CHAMBRE FORTE + RENDEMENT DEFI LIVE',
    pdfUrl: '/Plan_de_Sortie_Explorateur.pdf',
    pdfLabel: 'Explorateur',
    summary:
      'Équilibre patrimonial : 40 % BTC/ETH à froid sur Ledger, 40 % Stablecoins Blue-Chip et 20 % Pendle Taux Fixe (PT) pour sécuriser un revenu régulier.',
  },
  speculateur: {
    label: 'Spéculateur',
    subtitle: 'Asymétrie & Rotation',
    badge: 'ASYMÉTRIE QUANTITATIVE & POUDRE SÈCHE',
    pdfUrl: '/Plan_de_Sortie_Speculateur.pdf',
    pdfLabel: 'Speculateur',
    summary:
      'Performance asymétrique encadrée : 50 % Majeurs & rotations, 30 % Stablecoins Yield rémunérés en attente de replis et 20 % poche asymétrique.',
  },
};

const CAPITAL_PRESETS = [10_000, 25_000, 50_000, 100_000, 250_000, 500_000];

const HORIZON_OPTIONS = [
  '1 à 3 ans (Cycle complet)',
  '3 à 5 ans (Patrimonial)',
  'Plus de 5 ans (Long terme)',
  'Moins de 12 mois',
];

const OBJECTIVE_OPTIONS = [
  'Rendement DeFi & Auto-Garde Ledger',
  'Sécuriser mon capital hors banque (Ledger)',
  'Structuration trésorerie & reporting',
  'Performance asymétrique & rotations',
];

function formatEur(n: number): string {
  return `${Math.round(n).toLocaleString('fr-FR')} €`;
}

function getBucketBarColor(category: string): string {
  if (category === 'stable_bluechip') return 'bg-[#10B981]';
  if (category === 'pendle_fixed') return 'bg-[#D4AF37]';
  if (category === 'asymmetric') return 'bg-amber-400';
  return 'bg-slate-300';
}

export default function CryptoSimulator() {
  const [pulse, setPulse] = useState<MarketPulsePayload>(FALLBACK_MARKET_PULSE);
  const [isLivePulse, setIsLivePulse] = useState(false);

  const [capitalEur, setCapitalEur] = useState<number>(50_000);
  const [profileType, setProfileType] = useState<SimulatorProfileType>('explorateur');
  const [horizon, setHorizon] = useState<string>(HORIZON_OPTIONS[0]);
  const [objective, setObjective] = useState<string>(OBJECTIVE_OPTIONS[0]);

  const [showGate, setShowGate] = useState(false);
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [websiteHp, setWebsiteHp] = useState('');
  const [consent, setConsent] = useState(false);

  const [utmSource, setUtmSource] = useState('');
  const [utmCampaign, setUtmCampaign] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [submissionResult, setSubmissionResult] = useState<SimulatorLeadResponse | null>(null);
  const hasTrackedStartRef = useRef(false);

  const markSimulatorStart = (interaction: string) => {
    if (hasTrackedStartRef.current) return;
    hasTrackedStartRef.current = true;
    trackEvent('simulator_start', { interaction });
  };

  useEffect(() => {
    let active = true;
    fetchMarketPulse().then((res) => {
      if (!active) return;
      setPulse(res.data);
      setIsLivePulse(res.isLive);
    });

    if (typeof window !== 'undefined') {
      const sp = new URLSearchParams(window.location.search);
      setUtmSource(sp.get('utm_source') || '');
      setUtmCampaign(sp.get('utm_campaign') || '');
    }

    return () => {
      active = false;
    };
  }, []);

  const avgBluechipApy = pulse.yields.avgBluechipApy || 7.4;
  const bestPendleApy = pulse.yields.bestFixedPendle?.apyTotal || avgBluechipApy;

  const livePlan = useMemo(
    () => computeClientAllocationPlan(capitalEur, profileType, avgBluechipApy, bestPendleApy),
    [capitalEur, profileType, avgBluechipApy, bestPendleApy]
  );

  const localOffer = useMemo(() => getRecommendedOfferClient(capitalEur), [capitalEur]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!firstName.trim()) {
      setFormError('Veuillez renseigner votre prénom.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setFormError('Veuillez renseigner une adresse email valide.');
      return;
    }
    if (!consent) {
      setFormError('Veuillez accepter les conditions pour afficher votre dossier personnalisé.');
      return;
    }

    setIsSubmitting(true);

    let apiResult: SimulatorLeadResponse | null = null;
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 6000);
      const res = await fetch(`${PULSE_API_BASE}/api/public/simulator-lead`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          first_name: firstName.trim(),
          email: email.trim(),
          whatsapp: whatsapp.trim(),
          capital_eur: capitalEur,
          profile_type: profileType,
          horizon,
          objective,
          utm_source: utmSource || undefined,
          utm_campaign: utmCampaign || undefined,
          website_hp: websiteHp,
        }),
      });
      clearTimeout(timer);

      if (res.ok) {
        const json = (await res.json()) as SimulatorLeadResponse;
        if (json && json.ok && json.allocationPlan) {
          apiResult = json;
        }
      }
    } catch {
      // Fallback immédiat sans bloquer l'utilisateur
    }

    // Relais Brevo non-bloquant (sans doubler l'insertion exec_lead_funnel si déjà traitée)
    void fetch('/api/simulateur', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      keepalive: true,
      body: JSON.stringify({
        name: firstName.trim(),
        email: email.trim(),
        phone: whatsapp.trim(),
        profile: PROFILE_META[profileType].label,
        capitalRange: formatEur(capitalEur),
        horizon,
        objective,
        priorityNeed: objective,
        website_hp: websiteHp,
        skipExecutiveWebhook: Boolean(apiResult),
      }),
    })
      .then((res) => {
        if (res.ok) {
          trackEvent('generate_lead', {
            investor_profile: profileType,
            method: 'simulator',
          });
        }
      })
      .catch(() => {});

    if (apiResult) {
      setSubmissionResult(apiResult);
    } else {
      setSubmissionResult({
        ok: true,
        leadScore: capitalEur >= 50_000 ? 75 : 50,
        leadGrade: capitalEur >= 50_000 ? 'VIP_HOT' : 'QUALIFIED',
        snapshotApyUsed: avgBluechipApy,
        estimatedAnnualYieldEur: livePlan.estimatedAnnualYieldEur,
        recommendedOffer: localOffer,
        allocationPlan: livePlan,
        disclaimer:
          'Simulation indicative basée sur les taux DeFi on-chain observés ce jour. CryptoConsult Pro opère exclusivement en conseil non-custodial (vous conservez 100 % de vos clés privées).',
      });
    }

    setIsSubmitting(false);
  };

  if (submissionResult) {
    const profileMeta = PROFILE_META[submissionResult.allocationPlan.profileType] || PROFILE_META.explorateur;
    const isHighTicket = submissionResult.allocationPlan.capitalEur >= 25_000;
    const calendlyPrefillUrl = `https://calendly.com/davidcrypto507/30min?name=${encodeURIComponent(
      firstName.trim()
    )}&email=${encodeURIComponent(email.trim())}`;

    return (
      <div className="onyx-card mx-auto max-w-4xl rounded-2xl p-6 sm:p-10 space-y-6 border-2 border-[#D4AF37] bg-[#0A0A0B]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37] px-3.5 py-1 text-[10px] font-black uppercase tracking-widest text-[#D4AF37]">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" /> {profileMeta.badge}
          </span>
          <span className="text-xs text-gray-400">
            Synthèse préparée pour <strong className="text-white">{firstName}</strong> · Capital{' '}
            <strong className="text-[#D4AF37]">
              {formatEur(submissionResult.allocationPlan.capitalEur)}
            </strong>
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-white/10 bg-[#141418] p-4 md:col-span-2">
            <h3 className="font-headline text-2xl text-white">
              Profil {profileMeta.label} · {profileMeta.subtitle}
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-gray-300 leading-relaxed">
              {profileMeta.summary}
            </p>
          </div>
          <div className="rounded-xl border border-[#10B981]/40 bg-[#141418] p-4 flex flex-col justify-center">
            <span className="text-[10px] font-black uppercase tracking-widest text-[#10B981]">
              Rendement Annuel Indicatif
            </span>
            <span className="mt-1 text-2xl sm:text-3xl font-black text-[#10B981]">
              +{formatEur(submissionResult.estimatedAnnualYieldEur)}/an
            </span>
            <span className="mt-1 text-[11px] text-gray-400">
              Base APY Blue-Chip du jour : {submissionResult.snapshotApyUsed.toFixed(1).replace('.', ',')} %
            </span>
          </div>
        </div>

        {/* Répartition détaillée poche par poche */}
        <div className="rounded-xl border border-white/10 bg-[#141418] p-5 space-y-3">
          <div className="text-[10px] font-black uppercase tracking-widest text-[#D4AF37]">
            Allocation Cible Non-Custodiale Recommandée
          </div>
          <div className="space-y-2.5">
            {submissionResult.allocationPlan.buckets.map((b) => (
              <div
                key={b.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/10 bg-[#1D1D24] px-3.5 py-2.5 text-xs"
              >
                <div className="flex items-center gap-2.5">
                  <span className={`h-2.5 w-2.5 rounded-full ${getBucketBarColor(b.category)}`} />
                  <span className="font-bold text-white">{b.label}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-black text-[#D4AF37]">{b.pct} %</span>
                  <span className="font-bold text-gray-200">{formatEur(b.amountEur)}</span>
                  {b.apyPct > 0 && (
                    <span className="rounded bg-[#10B981]/15 px-2 py-0.5 text-[11px] font-bold text-[#10B981]">
                      +{formatEur(b.estimatedYieldEur)}/an ({b.apyPct.toFixed(1).replace('.', ',')} %)
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Offre CryptoConsult Pro recommandée */}
        <div
          className={`p-5 rounded-xl border-2 space-y-3 ${
            isHighTicket
              ? 'bg-[#121910] border-[#10B981]/60'
              : 'bg-[#1D1D24] border-[#D4AF37]/50'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#10B981]">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" /> Offre Recommandée pour votre Palier
            </div>
            <span className="rounded-full bg-[#D4AF37] px-3 py-0.5 text-[11px] font-black text-[#0A0A0B]">
              {submissionResult.recommendedOffer.shortLabel}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-gray-200 leading-relaxed">
            <strong>{submissionResult.recommendedOffer.title}</strong> ({submissionResult.recommendedOffer.targetSegment}).{' '}
            {submissionResult.recommendedOffer.deductibleNote
              ? `${submissionResult.recommendedOffer.deductibleNote}. `
              : ''}
            Réservez votre consultation confidentielle de 30 minutes avec <strong className="text-[#D4AF37]">David Birota</strong> pour déployer cette architecture 100 % non-custodiale.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href={calendlyPrefillUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-w-[240px] py-3.5 px-6 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#F3E0A2] text-[#0A0A0B] font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl hover:brightness-110 transition"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" /> Réserver mon Appel Stratégique (Pré-rempli)
            </a>
            <a
              href={profileMeta.pdfUrl}
              download
              className="py-3.5 px-5 rounded-xl border border-[#D4AF37]/60 bg-[#0A0A0B] text-[#D4AF37] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-[#1D1D24]"
            >
              <Download className="h-4 w-4" aria-hidden="true" /> Plan PDF ({profileMeta.pdfLabel})
            </a>
          </div>
        </div>

        <p className="text-[11px] text-center text-gray-400">
          {submissionResult.disclaimer}
        </p>
      </div>
    );
  }

  return (
    <div className="onyx-card mx-auto max-w-4xl rounded-2xl p-6 sm:p-10 bg-[#0A0A0B] border border-[#D4AF37]/50">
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
          {isLivePulse ? `APY Live ${avgBluechipApy.toFixed(1).replace('.', ',')} %` : 'Taux Indicatif Live'}
        </span>
      </div>

      {/* ÉTAPE 1 : CURSEUR CAPITAL + PROFIL + PROJECTION TEMPS RÉEL */}
      <div className="space-y-6">
        {/* Curseur Capital */}
        <div className="rounded-xl border border-white/10 bg-[#141418] p-5 space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <label htmlFor="capital-slider" className="text-xs font-black uppercase tracking-widest text-[#D4AF37]">
              1. Capital à structurer
            </label>
            <span className="text-2xl sm:text-3xl font-black text-white">
              {capitalEur >= 500_000 ? '500 000 €+' : formatEur(capitalEur)}
            </span>
          </div>

          <input
            id="capital-slider"
            type="range"
            min={5_000}
            max={500_000}
            step={5_000}
            value={capitalEur}
            onChange={(e) => {
              markSimulatorStart('capital_slider');
              setCapitalEur(Number(e.target.value));
            }}
            className="w-full accent-[#D4AF37] cursor-pointer"
          />

          <div className="flex flex-wrap gap-2">
            {CAPITAL_PRESETS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => {
                  markSimulatorStart('capital_preset');
                  setCapitalEur(preset);
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  capitalEur === preset
                    ? 'bg-[#D4AF37] text-[#0A0A0B]'
                    : 'border border-white/15 bg-[#1D1D24] text-gray-300 hover:border-[#D4AF37]/60'
                }`}
              >
                {preset >= 500_000 ? '500k €+' : `${preset / 1000}k €`}
              </button>
            ))}
          </div>
        </div>

        {/* Sélecteur de Profil */}
        <div className="space-y-3">
          <p className="text-xs font-black uppercase tracking-widest text-[#D4AF37]">
            2. Choisissez votre Profil Patrimonial
          </p>
          <div className="grid gap-3 md:grid-cols-3">
            {(['conservateur', 'explorateur', 'speculateur'] as SimulatorProfileType[]).map((key) => {
              const item = PROFILE_META[key];
              const selected = profileType === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    markSimulatorStart(`profile_${key}`);
                    setProfileType(key);
                  }}
                  className={`rounded-xl p-4 text-left transition border ${
                    selected
                      ? 'border-[#D4AF37] bg-[#1D1D24] shadow-[0_0_20px_rgba(212,175,55,0.18)]'
                      : 'border-white/10 bg-[#141418] hover:border-[#D4AF37]/50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-headline text-lg text-white">{item.label}</span>
                    {selected && <CheckCircle2 className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />}
                  </div>
                  <p className="text-xs font-bold text-[#D4AF37] mt-0.5">{item.subtitle}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Sélecteurs compacts Horizon & Objectif */}
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="sim-horizon" className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1.5">
              Horizon d&apos;investissement
            </label>
            <select
              id="sim-horizon"
              value={horizon}
              onChange={(e) => {
                markSimulatorStart('horizon');
                setHorizon(e.target.value);
              }}
              className="w-full rounded-xl border border-white/15 bg-[#141418] px-3.5 py-2.5 text-xs text-white focus:border-[#D4AF37] focus:outline-none"
            >
              {HORIZON_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="sim-objective" className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1.5">
              Objectif principal
            </label>
            <select
              id="sim-objective"
              value={objective}
              onChange={(e) => {
                markSimulatorStart('objective');
                setObjective(e.target.value);
              }}
              className="w-full rounded-xl border border-white/15 bg-[#141418] px-3.5 py-2.5 text-xs text-white focus:border-[#D4AF37] focus:outline-none"
            >
              {OBJECTIVE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Projection en Temps Réel */}
        <div className="rounded-xl border border-[#D4AF37]/40 bg-[#141418] p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-[#D4AF37]">
                Projection Temps Réel (100 % Non-Custodial)
              </span>
              <p className="text-xs sm:text-sm text-gray-200 mt-1">
                Sur votre poche stablecoin, au taux Blue-Chip live du jour (
                <strong className="text-[#10B981]">
                  {avgBluechipApy.toFixed(1).replace('.', ',')} % APY
                </strong>
                ) :{' '}
                <strong className="text-[#10B981]">
                  +{formatEur(livePlan.estimatedAnnualYieldEur)}/an estimés
                </strong>
              </p>
            </div>
            <span className="rounded-lg bg-[#10B981]/15 border border-[#10B981]/30 px-3 py-1.5 text-xs font-black text-[#10B981]">
              +{formatEur(livePlan.estimatedAnnualYieldEur)} / an
            </span>
          </div>

          {/* Barre segmentée */}
          <div className="flex h-3 w-full overflow-hidden rounded-full bg-[#1D1D24]">
            {livePlan.buckets.map((b) => (
              <div
                key={b.id}
                style={{ width: `${b.pct}%` }}
                className={`${getBucketBarColor(b.category)} h-full transition-[width] duration-200 ease-emil-out`}
                title={`${b.label}: ${b.pct}%`}
              />
            ))}
          </div>

          <div className="grid gap-2 sm:grid-cols-3 text-xs">
            {livePlan.buckets.map((b) => (
              <div
                key={b.id}
                className="rounded-lg border border-white/10 bg-[#1D1D24] px-3 py-2 flex flex-col justify-between"
              >
                <div className="flex items-center gap-1.5 text-gray-300 font-semibold">
                  <span className={`h-2 w-2 rounded-full shrink-0 ${getBucketBarColor(b.category)}`} />
                  <span className="truncate">{b.label}</span>
                </div>
                <div className="mt-1 flex items-baseline justify-between">
                  <span className="font-black text-[#D4AF37]">{b.pct} %</span>
                  <span className="text-white font-bold">{formatEur(b.amountEur)}</span>
                </div>
              </div>
            ))}
          </div>

          {pulse.yields.top3SafePools.length > 0 && (
            <div className="pt-2 border-t border-white/10 flex flex-wrap items-center gap-2 text-[11px] text-gray-400">
              <span className="font-bold text-gray-300">Pools Blue-Chip observés ce jour :</span>
              {pulse.yields.top3SafePools.map((pool, i) => (
                <span
                  key={`${pool.protocol}-${pool.symbol}-${i}`}
                  className="rounded bg-[#1D1D24] border border-white/10 px-2 py-0.5 text-gray-300"
                >
                  {pool.protocol} ({pool.chain}) · {pool.symbol} :{' '}
                  <strong className="text-[#10B981]">
                    {pool.apyTotal.toFixed(1).replace('.', ',')} %
                  </strong>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* ÉTAPE 2 : LEAD CAPTURE GATE */}
        {!showGate ? (
          <button
            type="button"
            onClick={() => {
              markSimulatorStart('unlock_gate');
              setShowGate(true);
            }}
            className="w-full rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#E6C770] p-4 text-xs sm:text-sm font-black text-[#0A0A0B] uppercase tracking-wider shadow-xl transition hover:brightness-110 flex items-center justify-center gap-2"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>Débloquer mon Plan d&apos;Allocation + La Gazette Économique</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="rounded-xl border-2 border-[#D4AF37]/60 bg-[#141418] p-5 sm:p-6 space-y-4"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#D4AF37]">
                <Lock className="h-3.5 w-3.5" aria-hidden="true" /> Recevez votre Synthèse &amp; Feuille de Route
              </div>
              <span className="text-[11px] text-gray-400">
                Offre estimée : {localOffer.shortLabel}
              </span>
            </div>

            {/* Honeypot anti-spam caché */}
            <div hidden>
              <label htmlFor="website_hp">Site web</label>
              <input
                id="website_hp"
                name="website_hp"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={websiteHp}
                onChange={(e) => setWebsiteHp(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="Votre Prénom *"
                aria-label="Votre prénom"
                autoComplete="given-name"
                maxLength={80}
                className="w-full rounded-xl border border-[#D4AF37]/40 bg-[#1D1D24] p-3.5 text-sm text-white placeholder-gray-400 focus:border-[#D4AF37] focus:outline-none"
                required
              />
              <input
                type="tel"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="WhatsApp (Optionnel)"
                aria-label="Votre numéro WhatsApp"
                autoComplete="tel"
                maxLength={40}
                className="w-full rounded-xl border border-white/15 bg-[#1D1D24] p-3.5 text-sm text-white placeholder-gray-400 focus:border-[#D4AF37] focus:outline-none"
              />
            </div>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Votre adresse email *"
              aria-label="Votre adresse email"
              autoComplete="email"
              maxLength={160}
              className="w-full rounded-xl border border-[#D4AF37]/40 bg-[#1D1D24] p-3.5 text-sm text-white placeholder-gray-400 focus:border-[#D4AF37] focus:outline-none"
              required
            />

            <label className="flex items-start gap-3 text-xs text-gray-300 text-left cursor-pointer">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 accent-[#D4AF37]"
              />
              <span>
                J&apos;accepte de recevoir mon plan d&apos;allocation indicatif, La Gazette Économique et l&apos;analyse associée de CryptoConsult Pro.
              </span>
            </label>

            {formError && (
              <p role="alert" className="text-xs font-bold text-red-400">{formError}</p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#E6C770] p-4 text-xs sm:text-sm font-black text-[#0A0A0B] uppercase tracking-wider shadow-lg transition hover:brightness-110 disabled:opacity-50"
            >
              {isSubmitting
                ? 'Calcul & Génération de votre Plan...'
                : "Débloquer mon Plan d'Allocation + La Gazette Économique"}
            </button>
          </form>
        )}

        <p className="text-[11px] text-center text-gray-400 leading-relaxed pt-1">
          Simulation indicative basée sur les taux DeFi on-chain observés ce jour. CryptoConsult Pro opère exclusivement en conseil non-custodial (vous conservez 100 % de vos clés privées).
        </p>
      </div>
    </div>
  );
}
