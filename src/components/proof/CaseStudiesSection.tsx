import { ShieldCheck, TrendingUp, Clock, Layers, CheckCircle2, LockKeyhole, Building2, Globe2 } from 'lucide-react';

export default function CaseStudiesSection() {
  return (
    <section aria-labelledby="case-studies-heading" className="space-y-8">
      <div className="text-center max-w-3xl mx-auto">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0B0B0D] border border-[#D4AF37]/50 px-4 py-1 text-[10px] font-black uppercase tracking-[0.22em] text-[#D4AF37]">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" /> Preuves Terrain · 100 % Non-Custodial
        </span>
        <h2
          id="case-studies-heading"
          className="mt-3 font-headline text-3xl sm:text-4xl font-bold text-[#0B0B0D]"
        >
          2 Études de Cas Anonymisées
        </h2>
        <p className="mt-3 text-sm sm:text-base font-medium text-[#2A2005]">
          Transformations réelles d&apos;architecture patrimoniale : zéro gestion sous mandat, conservation souveraine sur matériel dédié et suivi en lecture seule.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Étude de cas #1 */}
        <article className="rounded-2xl bg-[#0B0B0D] text-[#FAF6EE] border border-[#D4AF37]/50 p-7 sm:p-9 shadow-[0_24px_48px_-12px_rgba(11,11,13,0.7)] flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 pb-5 border-b border-[#D4AF37]/25">
              <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.18em] text-[#D4AF37]">
                <Building2 className="h-4 w-4" aria-hidden="true" /> Étude de cas #1
              </div>
              <span className="rounded-full bg-[#141418] border border-[#D4AF37]/40 px-3 py-1 text-[11px] font-bold text-[#D4AF37]">
                France · 48 ans
              </span>
            </div>

            <h3 className="mt-5 font-headline text-2xl font-bold text-[#FAF6EE] leading-snug">
              Dirigeant de PME / Holding : sortir de l&apos;érosion monétaire et du risque centralisé
            </h3>

            <div className="mt-6 space-y-5 text-sm leading-relaxed">
              <div className="rounded-xl bg-[#141418] border border-white/10 p-4">
                <p className="text-[11px] font-black uppercase tracking-wider text-amber-300/90 mb-1.5">
                  Contexte réel
                </p>
                <p className="text-[#FAF6EE]/85">
                  <strong className="text-white">260 000 €</strong> de trésorerie excédentaire dormante sur des comptes bancaires rémunérés sous l&apos;inflation réelle, plus{' '}
                  <strong className="text-white">45 000 €</strong> dispersés sur 3 plateformes centralisées (Binance, Kraken, Coinbase) sans sauvegarde métallique ni protocole de transmission, sous pression fiscale (PFU{' '}
                  <strong className="text-white">31,4 %</strong> et durcissement déclaratif).
                </p>
              </div>

              <div className="rounded-xl bg-[#141418] border border-[#D4AF37]/30 p-4">
                <p className="text-[11px] font-black uppercase tracking-wider text-[#D4AF37] mb-1.5">
                  Intervention d&apos;architecture non-custodiale
                </p>
                <p className="text-[#FAF6EE]/85">
                  Rapatriement intégral hors exchanges vers une architecture{' '}
                  <strong className="text-white">Ledger + passphrase séparée</strong>, déploiement d&apos;une poche de dollars numériques (stablecoins) sur protocoles DeFi audités en lecture seule (
                  <strong className="text-[#D4AF37]">~7,8 % APR moyen observé</strong> sur la période, sans levier), mise en place d&apos;un plan de sortie par paliers et d&apos;une{' '}
                  <strong className="text-white">lettre d&apos;instruction notariale</strong> pour sa famille.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-[#D4AF37]/25">
            <p className="text-[11px] font-black uppercase tracking-wider text-[#D4AF37] mb-3">
              Résultats mesurés
            </p>
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-lg bg-[#141418] border border-[#D4AF37]/30 p-3">
                <div className="flex items-center gap-1 text-[10px] uppercase tracking-wider text-[#FAF6EE]/70">
                  <LockKeyhole className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" /> Risque CEX
                </div>
                <p className="mt-1 text-lg font-black text-emerald-400">0 €</p>
                <p className="text-[11px] text-[#FAF6EE]/70">exposé faillite exchange</p>
              </div>
              <div className="rounded-lg bg-[#141418] border border-[#D4AF37]/30 p-3">
                <div className="flex items-center gap-1 text-[10px] uppercase tracking-wider text-[#FAF6EE]/70">
                  <Layers className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" /> Pilotage
                </div>
                <p className="mt-1 text-lg font-black text-[#D4AF37]">Temps réel</p>
                <p className="text-[11px] text-[#FAF6EE]/70">consolidé Tableau de Bord Patrimonial</p>
              </div>
              <div className="rounded-lg bg-[#141418] border border-[#D4AF37]/30 p-3">
                <div className="flex items-center gap-1 text-[10px] uppercase tracking-wider text-[#FAF6EE]/70">
                  <Clock className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" /> Temps gagné
                </div>
                <p className="mt-1 text-lg font-black text-white">4h / sem.</p>
                <p className="text-[11px] text-[#FAF6EE]/70">reporting comptable</p>
              </div>
            </div>
          </div>
        </article>

        {/* Étude de cas #2 */}
        <article className="rounded-2xl bg-[#0B0B0D] text-[#FAF6EE] border border-[#D4AF37]/50 p-7 sm:p-9 shadow-[0_24px_48px_-12px_rgba(11,11,13,0.7)] flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 pb-5 border-b border-[#D4AF37]/25">
              <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.18em] text-[#D4AF37]">
                <Globe2 className="h-4 w-4" aria-hidden="true" /> Étude de cas #2
              </div>
              <span className="rounded-full bg-[#141418] border border-[#D4AF37]/40 px-3 py-1 text-[11px] font-bold text-[#D4AF37]">
                Expatrié · 52 ans
              </span>
            </div>

            <h3 className="mt-5 font-headline text-2xl font-bold text-[#FAF6EE] leading-snug">
              Cadre supérieur expatrié / Investisseur patrimonial : reprendre le contrôle face à la baisse du pouvoir d&apos;achat
            </h3>

            <div className="mt-6 space-y-5 text-sm leading-relaxed">
              <div className="rounded-xl bg-[#141418] border border-white/10 p-4">
                <p className="text-[11px] font-black uppercase tracking-wider text-amber-300/90 mb-1.5">
                  Contexte réel
                </p>
                <p className="text-[#FAF6EE]/85">
                  Portefeuille de <strong className="text-white">140 000 €</strong> bloqué dans des altcoins illiquides hérités du cycle précédent (
                  <strong className="text-rose-400">-62 %</strong> par rapport aux sommets), frais cachés de gestion déléguée à{' '}
                  <strong className="text-white">2,5 %/an</strong>, et anxiété permanente devant les graphiques au quotidien.
                </p>
              </div>

              <div className="rounded-xl bg-[#141418] border border-[#D4AF37]/30 p-4">
                <p className="text-[11px] font-black uppercase tracking-wider text-[#D4AF37] mb-1.5">
                  Intervention d&apos;architecture non-custodiale
                </p>
                <p className="text-[#FAF6EE]/85">
                  Arbitrage discipliné vers un socle <strong className="text-white">Bitcoin + liquidités en dollars numériques (stablecoins) rémunérées</strong>, automatisation d&apos;un DCA calme sans levier, configuration d&apos;alertes de risque automatiques et mise en place d&apos;un tableau de bord patrimonial unifié.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-[#D4AF37]/25">
            <p className="text-[11px] font-black uppercase tracking-wider text-[#D4AF37] mb-3">
              Résultats mesurés
            </p>
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-lg bg-[#141418] border border-[#D4AF37]/30 p-3">
                <div className="flex items-center gap-1 text-[10px] uppercase tracking-wider text-[#FAF6EE]/70">
                  <TrendingUp className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" /> Économie
                </div>
                <p className="mt-1 text-lg font-black text-emerald-400">3 500 €/an</p>
                <p className="text-[11px] text-[#FAF6EE]/70">frais de gestion supprimés</p>
              </div>
              <div className="rounded-lg bg-[#141418] border border-[#D4AF37]/30 p-3">
                <div className="flex items-center gap-1 text-[10px] uppercase tracking-wider text-[#FAF6EE]/70">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" /> Risque
                </div>
                <p className="mt-1 text-lg font-black text-[#D4AF37]">Maîtrisé</p>
                <p className="text-[11px] text-[#FAF6EE]/70">baisse volatilité subie</p>
              </div>
              <div className="rounded-lg bg-[#141418] border border-[#D4AF37]/30 p-3">
                <div className="flex items-center gap-1 text-[10px] uppercase tracking-wider text-[#FAF6EE]/70">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" /> Autonomie
                </div>
                <p className="mt-1 text-lg font-black text-white">3 sessions</p>
                <p className="text-[11px] text-[#FAF6EE]/70">validées hardware wallet</p>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
