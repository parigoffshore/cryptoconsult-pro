"use client";

import { useEffect, useMemo, useState } from 'react';
import {
  ShieldCheck,
  Wallet,
  Coins,
  Target,
  AlertTriangle,
  CheckCircle2,
  FileDown,
  Lock,
  Activity,
  Sparkles,
  Eye,
} from 'lucide-react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';

type DemoTab = 'patrimoine' | 'defi' | 'sortie';

interface DemoPosition {
  symbol: string;
  label: string;
  custody: string;
  valueEur: number;
  pruEur: number;
  currentPriceEur: number;
  pnlPct: number;
  zone: 'POSITIF' | 'BREAKEVEN' | 'NEGATIF';
  weightPct: number;
  color: string;
}

const DEMO_POSITIONS: DemoPosition[] = [
  {
    symbol: 'BTC',
    label: 'Bitcoin (Cold Storage)',
    custody: 'Ledger Flex · Multisig Passphrase',
    valueEur: 96200,
    pruEur: 58400,
    currentPriceEur: 74200,
    pnlPct: 27.1,
    zone: 'POSITIF',
    weightPct: 52,
    color: '#D4AF37',
  },
  {
    symbol: 'ETH',
    label: 'Ethereum (Coffre Matériel)',
    custody: 'Ledger · Lecture Seule',
    valueEur: 33300,
    pruEur: 2490,
    currentPriceEur: 2470,
    pnlPct: -0.8,
    zone: 'BREAKEVEN',
    weightPct: 18,
    color: '#F5F5F7',
  },
  {
    symbol: 'USDC / EURC',
    label: 'Trésorerie Dollars numériques (Stablecoins) DeFi',
    custody: 'Rabby Hardware · Pools Audités',
    valueEur: 55500,
    pruEur: 1.0,
    currentPriceEur: 1.0,
    pnlPct: 7.8,
    zone: 'POSITIF',
    weightPct: 30,
    color: '#10B981',
  },
];

const DEMO_DEFI_POOLS = [
  {
    protocol: 'Aave v3 (Arbitrum)',
    asset: 'USDC',
    allocatedEur: 28000,
    netApr: 8.1,
    tvlUsd: '1,42 Md$',
    healthStatus: 'OPTIMAL · Collateraux surveillés',
    audits: 'OpenZeppelin / Trail of Bits',
  },
  {
    protocol: 'Sky Savings / sUSDS',
    asset: 'USDS',
    allocatedEur: 17500,
    netApr: 7.6,
    tvlUsd: '2,10 Md$',
    healthStatus: 'OPTIMAL · Liquidité instantanée',
    audits: 'ChainSecurity / Cantina',
  },
  {
    protocol: 'Morpho Blue (Ethereum)',
    asset: 'EURC',
    allocatedEur: 10000,
    netApr: 7.3,
    tvlUsd: '380 M$',
    healthStatus: 'SOUS SURVEILLANCE DOUCE · Plafond 15 % respecté',
    audits: 'Spearbit',
  },
];

const DEMO_ALERTS = [
  {
    time: 'Il y a 18 min',
    level: 'OK',
    title: '0 € exposé sur plateforme centralisée',
    detail: 'Vérification horaire des adresses publiques : 100 % des actifs détenus en auto-garde.',
  },
  {
    time: 'Aujourd’hui · 09:12',
    level: 'INFO',
    title: 'Rendement DeFi sur dollars numériques (stablecoins) net : +7,8 % APR moyen',
    detail: 'Cash-flow annuel projeté de ~4 329 €/an sans effet de levier.',
  },
  {
    time: 'Hier · 17:40',
    level: 'WATCH',
    title: 'Palier #1 BTC proche (+27,1 % sur PRU)',
    detail: 'Pré-alerte informative de rééquilibrage selon votre plan écrit à froid.',
  },
];

export default function CockpitSandboxDemo() {
  const [isMounted, setIsMounted] = useState(false);
  const [activeTab, setActiveTab] = useState<DemoTab>('patrimoine');
  const [exitTargetMultiplier, setExitTargetMultiplier] = useState<number>(1.35);
  const [exportGenerated, setExportGenerated] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const totalEur = 185000;
  const projectedAnnualYieldEur = Math.round(55500 * 0.078);

  const exitPlanSimulation = useMemo(() => {
    const btcBase = 96200;
    const ethBase = 33300;
    const projectedVolatile = Math.round((btcBase + ethBase) * exitTargetMultiplier);
    const takeProfitSlice = Math.round((projectedVolatile - (btcBase + ethBase)) * 0.35);
    const newStableReserve = 55500 + Math.max(0, takeProfitSlice);
    return {
      projectedTotal: projectedVolatile + 55500,
      takeProfitSlice: Math.max(0, takeProfitSlice),
      newStableReserve,
      newAnnualCashflow: Math.round(newStableReserve * 0.078),
    };
  }, [exitTargetMultiplier]);

  return (
    <div
      id="cockpit-demo"
      className="rounded-2xl bg-[#0A0A0A] text-[#F5F5F7] border-2 border-[#D4AF37]/60 shadow-[0_30px_70px_-15px_rgba(11,11,13,0.85)] overflow-hidden"
    >
      {/* Top Demo Banner */}
      <div className="bg-[#141418] border-b border-[#D4AF37]/30 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D4AF37] text-[#0A0A0A] font-black shadow-md">
            <Eye className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-black uppercase tracking-[0.2em] text-[#D4AF37]">
                Tableau de Bord Patrimonial · Mode Démo Libre
              </span>
              <span className="rounded-full bg-emerald-500/15 border border-emerald-400/40 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300">
                Lecture Seule · Anonymisé
              </span>
            </div>
            <p className="text-xs text-[#F5F5F7]/70 mt-0.5">
              Portefeuille modèle de démonstration (185 000 €) · Aucune connexion ni clé privée requise
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-[#0A0A0A] border border-[#D4AF37]/40 px-3.5 py-2 text-right">
            <p className="text-[10px] uppercase tracking-wider text-[#F5F5F7]/60">Score de Souveraineté</p>
            <p className="text-lg font-black text-[#D4AF37]">92 / 100</p>
          </div>
          <div className="hidden sm:flex items-center gap-1.5 rounded-lg bg-[#0A0A0A] border border-emerald-500/30 px-3 py-2 text-[11px] font-semibold text-emerald-300">
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            Zéro signature · Zéro mandat
          </div>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-6 bg-[#0A0A0A] border-b border-white/10">
        <div className="rounded-xl bg-[#141418] border border-[#D4AF37]/25 p-4">
          <p className="text-[11px] uppercase tracking-wider text-[#F5F5F7]/65">Patrimoine Consolidé</p>
          <p className="mt-1 text-2xl font-black text-[#F5F5F7]">185 000 €</p>
          <p className="mt-1 text-[11px] text-emerald-400">100 % en auto-garde (0 € CEX)</p>
        </div>
        <div className="rounded-xl bg-[#141418] border border-[#D4AF37]/25 p-4">
          <p className="text-[11px] uppercase tracking-wider text-[#F5F5F7]/65">Répartition Cible</p>
          <p className="mt-1 text-lg sm:text-xl font-black text-[#D4AF37]">52 % BTC · 18 % ETH · 30 % DeFi</p>
          <p className="mt-1 text-[11px] text-[#F5F5F7]/65">96,2 k€ / 33,3 k€ / 55,5 k€</p>
        </div>
        <div className="rounded-xl bg-[#141418] border border-[#D4AF37]/25 p-4">
          <p className="text-[11px] uppercase tracking-wider text-[#F5F5F7]/65">Rendement Annuel Projeté</p>
          <p className="mt-1 text-2xl font-black text-emerald-400">~{projectedAnnualYieldEur.toLocaleString('fr-FR')} €/an</p>
          <p className="mt-1 text-[11px] text-[#F5F5F7]/65">7,8 % APR indicatif sur dollars numériques (stablecoins)</p>
        </div>
        <div className="rounded-xl bg-[#141418] border border-[#D4AF37]/25 p-4">
          <p className="text-[11px] uppercase tracking-wider text-[#F5F5F7]/65">Risque de Contrepartie</p>
          <p className="mt-1 text-2xl font-black text-[#F5F5F7]">0 €</p>
          <p className="mt-1 text-[11px] text-[#D4AF37]">Ledger + Rabby · Post-MiCA</p>
        </div>
      </div>

      {/* Interactive Tabs */}
      <div className="px-6 pt-5 bg-[#0A0A0A] border-b border-white/10 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setActiveTab('patrimoine')}
          className={`inline-flex items-center gap-2 rounded-t-lg px-4 py-2.5 text-xs font-black uppercase tracking-wider transition-[transform,background-color,color,border-color] duration-150 ease-emil-out active:scale-[0.97] ${
            activeTab === 'patrimoine'
              ? 'bg-[#D4AF37] text-[#0A0A0A]'
              : 'bg-[#141418] text-[#F5F5F7]/75 hover:text-[#D4AF37] border border-b-0 border-[#1D1D24]'
          }`}
        >
          <Wallet className="h-3.5 w-3.5" aria-hidden="true" /> Patrimoine &amp; Souveraineté
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('defi')}
          className={`inline-flex items-center gap-2 rounded-t-lg px-4 py-2.5 text-xs font-black uppercase tracking-wider transition-[transform,background-color,color,border-color] duration-150 ease-emil-out active:scale-[0.97] ${
            activeTab === 'defi'
              ? 'bg-[#D4AF37] text-[#0A0A0A]'
              : 'bg-[#141418] text-[#F5F5F7]/75 hover:text-[#D4AF37] border border-b-0 border-[#1D1D24]'
          }`}
        >
          <Coins className="h-3.5 w-3.5" aria-hidden="true" /> Suivi Blockchain &amp; Finance Décentralisée
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('sortie')}
          className={`inline-flex items-center gap-2 rounded-t-lg px-4 py-2.5 text-xs font-black uppercase tracking-wider transition-[transform,background-color,color,border-color] duration-150 ease-emil-out active:scale-[0.97] ${
            activeTab === 'sortie'
              ? 'bg-[#D4AF37] text-[#0A0A0A]'
              : 'bg-[#141418] text-[#F5F5F7]/75 hover:text-[#D4AF37] border border-b-0 border-[#1D1D24]'
          }`}
        >
          <Target className="h-3.5 w-3.5" aria-hidden="true" /> Plan de Sortie &amp; Journal Comptable
        </button>
      </div>

      {/* Tab Content */}
      <div className="p-6 space-y-6">
        {activeTab === 'patrimoine' && (
          <div className="grid gap-6 lg:grid-cols-[1.45fr_1fr]">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-headline text-xl font-bold text-[#F5F5F7]">
                  Positions suivies actif par actif (PRU &amp; Zones)
                </h3>
                <span className="text-[11px] text-[#F5F5F7]/60">Bande Breakeven ±2 %</span>
              </div>

              <div className="space-y-3">
                {DEMO_POSITIONS.map((pos) => (
                  <div
                    key={pos.symbol}
                    className="rounded-xl bg-[#141418] border border-white/10 hover:border-[#D4AF37]/40 p-4 transition"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-black text-white">{pos.symbol}</span>
                          <span className="text-xs text-[#F5F5F7]/70">{pos.label}</span>
                        </div>
                        <p className="text-[11px] text-[#D4AF37]/85 mt-0.5">{pos.custody}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-base font-black text-white">
                          {pos.valueEur.toLocaleString('fr-FR')} € ({pos.weightPct} %)
                        </p>
                        <div className="flex items-center justify-end gap-2 mt-0.5">
                          <span
                            className={`rounded px-2 py-0.5 text-[10px] font-black uppercase ${
                              pos.zone === 'POSITIF'
                                ? 'bg-emerald-500/20 text-emerald-300'
                                : pos.zone === 'BREAKEVEN'
                                ? 'bg-amber-500/20 text-amber-300'
                                : 'bg-rose-500/20 text-rose-300'
                            }`}
                          >
                            {pos.zone} ({pos.pnlPct >= 0 ? '+' : ''}
                            {pos.pnlPct} %)
                          </span>
                          <span className="text-[11px] text-[#F5F5F7]/60">
                            PRU {pos.pruEur.toLocaleString('fr-FR')} €
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl bg-[#141418] border border-[#D4AF37]/30 p-5 flex flex-col justify-between">
              <div>
                <h4 className="text-xs font-black uppercase tracking-[0.18em] text-[#D4AF37] mb-3">
                  Allocation &amp; Journal de Surveillance
                </h4>
                <div className="h-44 w-full">
                  {isMounted ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={DEMO_POSITIONS}
                          dataKey="valueEur"
                          nameKey="symbol"
                          cx="50%"
                          cy="50%"
                          innerRadius={45}
                          outerRadius={70}
                          paddingAngle={3}
                        >
                          {DEMO_POSITIONS.map((entry) => (
                            <Cell key={entry.symbol} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip
                          formatter={(val: any) => `${Number(val).toLocaleString('fr-FR')} €`}
                          contentStyle={{
                            backgroundColor: '#0A0A0A',
                            borderColor: '#D4AF37',
                            color: '#F5F5F7',
                            fontSize: '12px',
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="h-full flex items-center justify-center text-xs text-[#F5F5F7]/50">
                      Chargement du graphique...
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-2.5 mt-2">
                {DEMO_ALERTS.map((al) => (
                  <div key={al.title} className="rounded-lg bg-[#0A0A0A] border border-white/10 p-3">
                    <div className="flex items-center justify-between text-[10px] font-bold">
                      <span className="text-[#D4AF37]">{al.level}</span>
                      <span className="text-[#F5F5F7]/50">{al.time}</span>
                    </div>
                    <p className="text-xs font-bold text-white mt-0.5">{al.title}</p>
                    <p className="text-[11px] text-[#F5F5F7]/65 mt-0.5">{al.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'defi' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-headline text-xl font-bold text-[#F5F5F7]">
                  Suivi Blockchain &amp; Finance Décentralisée · Trésorerie Dollars numériques (Stablecoins) (55 500 €)
                </h3>
                <p className="text-xs text-[#F5F5F7]/70 mt-1">
                  Agrégation en lecture seule sur protocoles audités · Zéro levier, zéro verrouillage long, retrait sur hardware wallet à tout instant.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/40 px-3 py-1 text-[11px] font-bold text-emerald-300">
                <Activity className="h-3.5 w-3.5" aria-hidden="true" /> Sentinelle TVL Active
              </span>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {DEMO_DEFI_POOLS.map((pool) => (
                <div
                  key={pool.protocol}
                  className="rounded-xl bg-[#141418] border border-[#D4AF37]/30 p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black uppercase tracking-wider text-[#D4AF37]">
                        {pool.asset}
                      </span>
                      <span className="text-lg font-black text-emerald-400">{pool.netApr} % APR</span>
                    </div>
                    <h4 className="mt-2 font-bold text-white">{pool.protocol}</h4>
                    <p className="mt-1 text-xs text-[#F5F5F7]/70">
                      Montant suivi : <strong className="text-white">{pool.allocatedEur.toLocaleString('fr-FR')} €</strong>
                    </p>
                    <p className="text-xs text-[#F5F5F7]/70">TVL du protocole : {pool.tvlUsd}</p>
                    <p className="text-[11px] text-[#F5F5F7]/60 mt-2">Audits : {pool.audits}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-white/10 text-[11px] font-semibold text-emerald-300 flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {pool.healthStatus}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'sortie' && (
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-xl bg-[#141418] border border-[#D4AF37]/35 p-5 space-y-4">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#D4AF37]">
                <Sparkles className="h-4 w-4" aria-hidden="true" /> Simulateur de Plan de Sortie par Paliers
              </div>
              <p className="text-xs text-[#F5F5F7]/75 leading-relaxed">
                Définissez votre scénario d&apos;appréciation BTC/ETH à froid pour visualiser la sécurisation automatique vers votre poche de dollars numériques (stablecoins) productive :
              </p>

              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <span>Multiplicateur cycle cible (BTC / ETH)</span>
                  <span className="text-[#D4AF37]">×{exitTargetMultiplier.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min={1.0}
                  max={2.2}
                  step={0.05}
                  value={exitTargetMultiplier}
                  onChange={(e) => setExitTargetMultiplier(Number(e.target.value))}
                  aria-label="Multiplicateur cycle cible"
                  className="w-full accent-[#D4AF37] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-[#F5F5F7]/50">
                  <span>×1.00 (Base actuelle)</span>
                  <span>×1.50</span>
                  <span>×2.20</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="rounded-lg bg-[#0A0A0A] border border-white/10 p-3">
                  <p className="text-[10px] uppercase text-[#F5F5F7]/60">Valorisation projetée</p>
                  <p className="text-lg font-black text-white">
                    {exitPlanSimulation.projectedTotal.toLocaleString('fr-FR')} €
                  </p>
                </div>
                <div className="rounded-lg bg-[#0A0A0A] border border-[#D4AF37]/30 p-3">
                  <p className="text-[10px] uppercase text-[#F5F5F7]/60">Prise de profits sécurisée (35 %)</p>
                  <p className="text-lg font-black text-[#D4AF37]">
                    +{exitPlanSimulation.takeProfitSlice.toLocaleString('fr-FR')} €
                  </p>
                </div>
                <div className="rounded-lg bg-[#0A0A0A] border border-white/10 p-3">
                  <p className="text-[10px] uppercase text-[#F5F5F7]/60">Nouvelle réserve en dollars numériques (stablecoins)</p>
                  <p className="text-lg font-black text-emerald-400">
                    {exitPlanSimulation.newStableReserve.toLocaleString('fr-FR')} €
                  </p>
                </div>
                <div className="rounded-lg bg-[#0A0A0A] border border-white/10 p-3">
                  <p className="text-[10px] uppercase text-[#F5F5F7]/60">Cash-flow DeFi estimé</p>
                  <p className="text-lg font-black text-emerald-300">
                    ~{exitPlanSimulation.newAnnualCashflow.toLocaleString('fr-FR')} €/an
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-[#141418] border border-white/15 p-5 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black uppercase tracking-wider text-[#D4AF37]">
                    Journal Comptable &amp; Relevé Annuel
                  </span>
                  <span className="text-[11px] text-[#F5F5F7]/60">Format Bilan Trimestriel PDF</span>
                </div>
                <p className="text-xs text-[#F5F5F7]/75 leading-relaxed">
                  Chaque trimestre ou avant un échange avec votre expert-comptable, générez un relevé synthétique des positions suivies, des PRU validés et de vos paliers écrits.
                </p>
                <div className="rounded-lg bg-[#0A0A0A] border border-[#D4AF37]/25 p-4 text-xs space-y-2 font-mono">
                  <div className="flex justify-between text-[#F5F5F7]/80">
                    <span>Total portefeuille suivi (lecture seule)</span>
                    <span className="font-bold text-white">{totalEur.toLocaleString('fr-FR')} €</span>
                  </div>
                  <div className="flex justify-between text-[#F5F5F7]/80">
                    <span>Exposition plateformes centralisées</span>
                    <span className="font-bold text-emerald-400">0 € (Conforme)</span>
                  </div>
                  <div className="flex justify-between text-[#F5F5F7]/80">
                    <span>Score Souveraineté Non-Custodiale</span>
                    <span className="font-bold text-[#D4AF37]">92 / 100</span>
                  </div>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <button
                  type="button"
                  onClick={() => setExportGenerated(true)}
                  className="btn-gold-primary w-full inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-xs font-black uppercase tracking-wider shadow-md"
                >
                  <FileDown className="h-4 w-4" aria-hidden="true" />
                  Simuler l&apos;export Relevé Comptable / Expert-Comptable
                </button>
                {exportGenerated && (
                  <p className="rounded-lg bg-emerald-500/15 border border-emerald-400/40 px-3 py-2 text-[11px] text-emerald-200 flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Relevé de démonstration généré : PRU vérifiés, historique lecture seule et annexe notariale prêts pour votre espace privé.
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        <div className="rounded-xl bg-[#141418] border border-white/10 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-[11px] text-[#F5F5F7]/70">
          <span className="inline-flex items-center gap-1.5">
            <AlertTriangle className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
            Données de démonstration anonymisées · Outil d&apos;analyse en lecture seule sans gestion sous mandat (post-MiCA).
          </span>
          <a
            href="/#simulateur?utm_source=demo&utm_medium=cockpit_sandbox&utm_campaign=preuve_produit"
            className="font-black uppercase tracking-wider text-[#D4AF37] hover:underline"
          >
            Tester mon propre profil →
          </a>
        </div>
      </div>
    </div>
  );
}
