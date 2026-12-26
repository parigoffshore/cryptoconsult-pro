import dynamic from 'next/dynamic';
import Link from 'next/link';
import Image from 'next/image';
import { BarChart3, Clock3, Shield, EyeOff, Globe, Key, Linkedin, Twitter, Instagram, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import SeoGeoFaqSection from '@/components/landing/SeoGeoFaqSection';
import LeadForm from '@/components/landing/LeadForm';
import LazyCryptoSimulator from '@/components/landing/LazyCryptoSimulator';
import LazyCalendlyWidget from '@/components/landing/LazyCalendlyWidget';
import OfferCtaLink from '@/components/landing/OfferCtaLink';
import SovereignPulseBanner from '@/components/landing/SovereignPulseBanner';
import { getBlogPosts } from '@/lib/blog';

const InsightsCarousel = dynamic(() => import('@/components/landing/InsightsCarousel'), {
  loading: () => <div className="mx-auto max-w-6xl min-h-[520px] rounded-2xl bg-[#0A0A0A]/60 animate-pulse" />,
});

const Testimonials = dynamic(() => import('@/components/landing/testimonials'), {
  loading: () => <section className="bg-gold-champagne py-20 md:py-28 min-h-[480px]" />,
});

export default async function HomePage() {
  const allPosts = await getBlogPosts();
  const latestPosts = (allPosts || []).slice(0, 6);

  return (
    <div className="bg-gold-ingot text-[#0A0A0A] min-h-screen">
      <main id="main-content">
        <SovereignPulseBanner />
        <section
          id="home"
          className="relative flex min-h-[calc(100svh-5rem)] items-center px-4 sm:px-6 py-6 sm:py-8 md:py-10 text-center"
        >
          <div className="mx-auto w-full max-w-5xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#0A0A0A] px-3.5 py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#D4AF37] shadow-lg mb-3 sm:mb-4 border border-[#D4AF37]/40">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" aria-hidden="true" />
              Cabinet de Conseil en Stratégie Crypto &amp; Patrimoine · Depuis 2019
            </div>

            <h1 className="font-headline text-3xl sm:text-5xl md:text-6xl font-bold leading-tight text-[#0A0A0A] drop-shadow-sm">
              L&apos;Architecte de votre
              <br />
              <span className="inline-block mt-1.5 sm:mt-2 px-4 sm:px-5 py-0.5 sm:py-1 rounded-lg bg-[#0A0A0A] italic text-[#D4AF37] shadow-[0_15px_35px_rgba(0,0,0,0.45)] border border-[#D4AF37]/40">
                Souveraineté Financière
              </span>
            </h1>

            <p className="mx-auto mt-3 sm:mt-4 max-w-2xl text-sm sm:text-base md:text-lg font-medium text-[#1F1703] leading-snug sm:leading-relaxed">
              Protégez, structurez et développez votre patrimoine hors système bancaire grâce à une ingénierie financière sur-mesure alliant discrétion, contrôle Non-Custodial et rendement institutionnel.
            </p>

            {/* CTA direct above-the-fold sur mobile */}
            <div className="mt-4 flex flex-col gap-2 sm:hidden">
              <a
                href="#simulateur"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0A0A0A] border border-[#D4AF37] px-5 py-3.5 text-xs font-black uppercase tracking-wider text-[#D4AF37] shadow-lg transition-[transform,background-color] duration-150 ease-emil-out active:scale-[0.97]"
              >
                <span>Tester mon Profil Investisseur</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="onyx-card mx-auto mt-5 sm:mt-6 max-w-3xl rounded-2xl p-5 sm:p-6 text-left">
              <div className="grid gap-5 md:grid-cols-[1.25fr_1fr] items-center">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D4AF37] mb-1">
                    Dossier Stratégique Offert
                  </p>
                  <h2 className="font-headline text-lg sm:text-2xl text-white mb-1.5">
                    Téléchargez « Le Plan d&apos;Accumulation Souveraine » (PDF)
                  </h2>
                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed mb-3.5">
                    Le guide illustré pour profiter de la phase d&apos;accumulation, investir selon votre budget et sécuriser vos actifs hors système bancaire.
                  </p>
                  <LeadForm />
                </div>

                <div className="flex flex-col gap-2.5 border-t md:border-t-0 md:border-l border-[#1D1D24] pt-4 md:pt-0 md:pl-6">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-gray-400">
                    Outil de Diagnostic Gratuit
                  </p>
                  <a
                    href="#simulateur"
                    className="btn-gold-primary flex items-center justify-between rounded-lg px-4 py-3 text-xs font-black uppercase tracking-wider shadow-md"
                  >
                    <span>Tester mon Profil Investisseur</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <Link
                    href="/etudes-de-cas#cockpit-demo"
                    className="flex items-center justify-between rounded-lg border border-[#D4AF37]/50 bg-[#141418] px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#D4AF37] transition-[transform,background-color,border-color] duration-150 ease-emil-out hover:bg-[#1D1D24] hover:border-[#D4AF37] active:scale-[0.97]"
                  >
                    <span>Explorer le Tableau de Bord Patrimonial</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <a
                    href="#insights"
                    className="flex items-center justify-between rounded-lg border border-[#1D1D24] bg-[#141418] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-gray-200 transition-[transform,border-color,color] duration-150 ease-emil-out hover:border-[#D4AF37]/50 hover:text-[#D4AF37] active:scale-[0.97]"
                  >
                    <span>Nos Notes de Recherche</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <div className="flex items-center gap-2 text-[11px] text-gray-400 pt-0.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#D4AF37] shrink-0" aria-hidden="true" />
                    <span>Architecture 100% Non-Custodiale</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="piliers" className="cv-section bg-gold-champagne px-4 sm:px-6 py-20 md:py-28 border-t border-[#0A0A0A]/15">
          <div className="mx-auto max-w-6xl">
            <div className="text-center">
              <span className="inline-block rounded-full bg-[#0A0A0A] px-4 py-1 text-[10px] font-black uppercase tracking-[0.22em] text-[#D4AF37]">
                Doctrine du Cabinet
              </span>
              <h2 className="mt-3 font-headline text-3xl sm:text-5xl font-bold text-[#0A0A0A]">
                Les 3 Piliers de votre Souveraineté
              </h2>
              <p className="mt-3 text-sm sm:text-base font-medium text-[#2A2005]">
                Trois principes non négociables qui guident chaque architecture patrimoniale chez CryptoConsult Pro
              </p>
            </div>

            <div className="mx-auto mt-12 grid max-w-5xl gap-8 md:grid-cols-3">
              <article className="onyx-card onyx-card-hover relative rounded-xl p-8 text-center">
                <span className="absolute left-1/2 top-0 h-1 w-16 -translate-x-1/2 rounded-b bg-[#D4AF37]" />
                <p className="mb-4 text-[10px] font-black uppercase tracking-[0.25em] text-[#D4AF37]">PILIER 01</p>
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/40">
                  <EyeOff className="h-6 w-6 text-[#D4AF37]" aria-hidden="true" />
                </div>
                <h3 className="mb-3 font-headline text-2xl text-white">Confidentialité</h3>
                <p className="text-sm leading-relaxed text-gray-300">
                  Protéger votre vie privée financière avec des architectures discrètes, résilientes et conformes.
                </p>
              </article>

              <article className="onyx-card onyx-card-hover relative rounded-xl p-8 text-center">
                <span className="absolute left-1/2 top-0 h-1 w-16 -translate-x-1/2 rounded-b bg-[#D4AF37]" />
                <p className="mb-4 text-[10px] font-black uppercase tracking-[0.25em] text-[#D4AF37]">PILIER 02</p>
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/40">
                  <Globe className="h-6 w-6 text-[#D4AF37]" aria-hidden="true" />
                </div>
                <h3 className="mb-3 font-headline text-2xl text-white">Mobilité Internationale</h3>
                <p className="text-sm leading-relaxed text-gray-300">
                  Conserver un accès immédiat et sans frontières à votre capital, où que vous résidiez dans le monde.
                </p>
              </article>

              <article className="onyx-card onyx-card-hover relative rounded-xl p-8 text-center">
                <span className="absolute left-1/2 top-0 h-1 w-16 -translate-x-1/2 rounded-b bg-[#D4AF37]" />
                <p className="mb-4 text-[10px] font-black uppercase tracking-[0.25em] text-[#D4AF37]">PILIER 03</p>
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/40">
                  <Key className="h-6 w-6 text-[#D4AF37]" aria-hidden="true" />
                </div>
                <h3 className="mb-3 font-headline text-2xl text-white">Auto-Garde Souveraine</h3>
                <p className="text-sm leading-relaxed text-gray-300">
                  Éliminer le risque de contrepartie bancaire ou d&apos;exchange grâce aux clés matérielles (Ledger / Rabby).
                </p>
              </article>
            </div>
          </div>
        </section>

        <section id="insights" className="cv-section bg-gold-ingot px-4 sm:px-6 py-20 md:py-28 border-t border-[#0A0A0A]/15">
          <div className="mx-auto max-w-6xl">
            <div className="text-center mb-12">
              <span className="inline-block rounded-full bg-[#0A0A0A] px-4 py-1 text-[10px] font-black uppercase tracking-[0.22em] text-[#D4AF37]">
                Publications du Cabinet · Intelligence Patrimoniale
              </span>
              <h2 className="mt-3 font-headline text-3xl sm:text-5xl font-bold text-[#0A0A0A]">
                Notes de Recherche &amp; Thèses Macro
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-sm sm:text-base font-medium text-[#2A2005]">
                Nos décryptages stratégiques sur les banques centrales, les flux institutionnels et la structuration de portefeuille pour éclairer vos décisions.
              </p>
            </div>
            <InsightsCarousel posts={latestPosts} />
            <div className="mt-10 text-center">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0A0A0A] border border-[#D4AF37] px-8 py-4 text-xs font-black uppercase tracking-widest text-[#D4AF37] shadow-xl transition-[transform,background-color] duration-150 ease-emil-out hover:bg-[#141418] active:scale-[0.97]"
              >
                Accéder à l&apos;Intégralité des Notes du Cabinet <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section id="services" className="cv-section bg-gold-champagne px-4 sm:px-6 py-20 md:py-28 border-t border-[#0A0A0A]/15">
          <span id="offres" className="sr-only" />
          <div className="mx-auto max-w-6xl">
            <div className="text-center">
              <span className="inline-block rounded-full bg-[#0A0A0A] px-4 py-1 text-[10px] font-black uppercase tracking-[0.22em] text-[#D4AF37]">
                Mandats &amp; Accompagnement
              </span>
              <h2 className="mt-3 font-headline text-3xl sm:text-5xl font-bold text-[#0A0A0A]">
                Nos Services de Consulting
              </h2>
              <p className="mt-3 text-sm sm:text-base font-medium text-[#2A2005]">
                Un accompagnement privé de bout en bout pour structurer, sécuriser et faire fructifier vos actifs numériques
              </p>
            </div>

            <div className="mx-auto mt-12 grid max-w-5xl gap-8 md:grid-cols-3">
              <article className="onyx-card onyx-card-hover rounded-xl p-8 flex flex-col justify-between">
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#D4AF37] text-[#0A0A0A] shadow-md">
                    <BarChart3 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-6 font-headline text-2xl text-white">Stratégie de Portefeuille</h3>
                  <p className="mt-3 text-sm leading-relaxed text-gray-300">
                    Audit quantitatif de vos actifs, élimination du risque de dilution (Token Unlocks) et allocation optimale selon votre profil de risque.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="inline-block rounded bg-[#D4AF37]/20 border border-[#D4AF37]/40 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#D4AF37]">
                    Allocation &amp; Cycles
                  </span>
                  <OfferCtaLink
                    href="#reservation"
                    offerName="Stratégie de Portefeuille"
                    className="text-xs font-bold text-white hover:text-[#D4AF37]"
                  >
                    Réserver →
                  </OfferCtaLink>
                </div>
              </article>

              <article className="onyx-card onyx-card-hover rounded-xl p-8 flex flex-col justify-between">
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#D4AF37] text-[#0A0A0A] shadow-md">
                    <Shield className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-6 font-headline text-2xl text-white">Sécurité &amp; Auto-Garde</h3>
                  <p className="mt-3 text-sm leading-relaxed text-gray-300">
                    Mise en place opérationnelle de votre coffre-fort numérique (Ledger, Rabby Wallet), hygiène de sécurité et protection contre le gel bancaire.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="inline-block rounded bg-[#D4AF37]/20 border border-[#D4AF37]/40 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#D4AF37]">
                    Souveraineté &amp; Garde
                  </span>
                  <OfferCtaLink
                    href="#reservation"
                    offerName="Sécurité & Auto-Garde"
                    className="text-xs font-bold text-white hover:text-[#D4AF37]"
                  >
                    Réserver →
                  </OfferCtaLink>
                </div>
              </article>

              <article className="onyx-card onyx-card-hover rounded-xl p-8 flex flex-col justify-between">
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#D4AF37] text-[#0A0A0A] shadow-md">
                    <Clock3 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-6 font-headline text-2xl text-white">Rendement DeFi &amp; Trésorerie</h3>
                  <p className="mt-3 text-sm leading-relaxed text-gray-300">
                    Déploiement sécurisé en finance décentralisée pour générer des revenus passifs sur vos Dollars numériques (Stablecoins) et actifs majeurs sans intermédiaire.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="inline-block rounded bg-[#D4AF37]/20 border border-[#D4AF37]/40 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#D4AF37]">
                    Yield · DeFi · Web3
                  </span>
                  <OfferCtaLink
                    href="#reservation"
                    offerName="Rendement DeFi & Trésorerie"
                    className="text-xs font-bold text-white hover:text-[#D4AF37]"
                  >
                    Réserver →
                  </OfferCtaLink>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section id="preuve" className="cv-section bg-gold-ingot px-4 sm:px-6 py-20 md:py-24 border-t border-[#0A0A0A]/15">
          <div className="mx-auto max-w-6xl">
            <div className="text-center mb-12">
              <span className="inline-block rounded-full bg-[#0A0A0A] px-4 py-1 text-[10px] font-black uppercase tracking-[0.22em] text-[#D4AF37]">
                Preuve Produit &amp; Démonstration Vidéo
              </span>
              <h2 className="mt-3 font-headline text-3xl sm:text-5xl font-bold text-[#0A0A0A]">
                Tableau de Bord Patrimonial &amp; Études de Cas Anonymisées
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-sm sm:text-base font-medium text-[#2A2005]">
                Visualisez en direct comment nos clients dirigeants et investisseurs privés sécurisent leur auto-garde hors exchanges et suivent leurs rendements DeFi en lecture seule.
              </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] items-stretch">
              <div className="onyx-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#D4AF37] mb-2">
                    Démo Vidéo · Tableau de Bord Patrimonial
                  </p>
                  <div className="overflow-hidden rounded-xl border border-[#D4AF37]/40 bg-black aspect-video">
                    <video
                      controls
                      playsInline
                      preload="metadata"
                      poster="/demos/cockpit_demo_poster.jpg"
                      className="h-full w-full object-cover"
                      src="/demos/cockpit_demo_2min.mp4"
                    />
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-gray-300">Lecture seule · Score Souveraineté 92/100</span>
                  <Link
                    href="/etudes-de-cas#cockpit-demo"
                    className="btn-gold-primary inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-black uppercase tracking-wider shadow-md"
                  >
                    Explorer le Tableau de Bord Patrimonial en démo libre <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="flex flex-col gap-5 justify-between">
                <article className="onyx-card rounded-xl p-6">
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#D4AF37]">Cas #1 · Dirigeant PME / Holding (48 ans)</p>
                  <h3 className="mt-2 font-headline text-xl text-white">260 k€ trésorerie + 45 k€ rapatriés hors exchanges</h3>
                  <p className="mt-2 text-xs text-gray-300 leading-relaxed">
                    Architecture Ledger + passphrase, poche de dollars numériques (stablecoins) à ~7,8 % APR observé, lettre notariale. <strong className="text-emerald-400">0 € exposé CEX</strong> et <strong className="text-[#D4AF37]">4h/semaine gagnées</strong>.
                  </p>
                </article>
                <article className="onyx-card rounded-xl p-6">
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#D4AF37]">Cas #2 · Cadre expatrié (52 ans)</p>
                  <h3 className="mt-2 font-headline text-xl text-white">140 k€ arbitrés vers Bitcoin + dollars numériques (stablecoins) + DCA calme</h3>
                  <p className="mt-2 text-xs text-gray-300 leading-relaxed">
                    Fin des frais cachés de gestion déléguée à 2,5 %/an : <strong className="text-emerald-400">3 500 €/an économisés</strong> et autonomie sur hardware wallet en 3 sessions.
                  </p>
                </article>
                <Link
                  href="/etudes-de-cas"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0A0A0A] border border-[#D4AF37] px-6 py-3.5 text-xs font-black uppercase tracking-widest text-[#D4AF37] shadow-xl transition-[transform,background-color] duration-150 ease-emil-out hover:bg-[#141418] active:scale-[0.97]"
                >
                  Voir les Études de Cas &amp; la Démo Complète <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section id="simulateur" className="cv-section bg-gold-ingot px-4 sm:px-6 py-20 md:py-28 border-t border-[#0A0A0A]/15">
          <div className="mx-auto max-w-6xl">
            <div className="text-center mb-10">
              <span className="inline-block rounded-full bg-[#0A0A0A] px-4 py-1 text-[10px] font-black uppercase tracking-[0.22em] text-[#D4AF37] mb-3">
                Diagnostic Interactif Gratuit
              </span>
              <h2 className="font-headline text-3xl sm:text-5xl font-bold text-[#0A0A0A]">
                Évaluez votre Profil d&apos;Investisseur
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base font-medium text-[#2A2005]">
                Avant toute prise de position, identifiez votre tolérance au risque et recevez gratuitement par email votre stratégie d&apos;allocation personnalisée.
              </p>
            </div>
            <LazyCryptoSimulator />
          </div>
        </section>

        <section id="team" className="cv-section bg-gold-champagne px-4 sm:px-6 py-20 md:py-28 border-t border-[#0A0A0A]/15">
          <div className="mx-auto max-w-5xl">
            <div className="text-center mb-12">
              <span className="inline-block rounded-full bg-[#0A0A0A] px-4 py-1 text-[10px] font-black uppercase tracking-[0.22em] text-[#D4AF37]">
                L&apos;Expert derrière la Marque
              </span>
              <h2 className="mt-3 font-headline text-3xl sm:text-5xl font-bold text-[#0A0A0A]">
                À Propos de David Birota
              </h2>
            </div>

            <div className="onyx-card rounded-2xl p-8 md:p-12 grid items-center gap-10 md:grid-cols-[240px_1fr]">
              <div>
                <Image
                  src="/profil-david.webp"
                  alt="David Birota - CryptoConsult Pro"
                  width={800}
                  height={436}
                  sizes="(max-width: 768px) 100vw, 240px"
                  loading="lazy"
                  className="w-full h-auto rounded-xl border-2 border-[#D4AF37]/60 object-cover shadow-xl"
                />
                <div className="flex flex-col gap-2.5 mt-5">
                  <a
                    href="https://www.linkedin.com/in/david-birota-cryptoconsultme/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-lg border border-[#D4AF37]/30 bg-[#141418] px-3 py-2 text-xs font-bold text-gray-200 transition-[transform,border-color,color] duration-150 ease-emil-out hover:border-[#D4AF37] hover:text-[#D4AF37] active:scale-[0.97]"
                  >
                    <Linkedin className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                    LinkedIn
                  </a>
                  <a
                    href="https://x.com/ParigOffshore"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-lg border border-[#D4AF37]/30 bg-[#141418] px-3 py-2 text-xs font-bold text-gray-200 transition-[transform,border-color,color] duration-150 ease-emil-out hover:border-[#D4AF37] hover:text-[#D4AF37] active:scale-[0.97]"
                  >
                    <Twitter className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                    X (@ParigOffshore)
                  </a>
                  <a
                    href="https://instagram.com/coinaisseur"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-lg border border-[#D4AF37]/30 bg-[#141418] px-3 py-2 text-xs font-bold text-gray-200 transition-[transform,border-color,color] duration-150 ease-emil-out hover:border-[#D4AF37] hover:text-[#D4AF37] active:scale-[0.97]"
                  >
                    <Instagram className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                    Instagram (@Coinaisseur)
                  </a>
                </div>
              </div>

              <div>
                <h3 className="font-headline text-3xl text-white">David Birota</h3>
                <p className="mb-6 mt-1 text-xs font-black uppercase tracking-[0.22em] text-[#D4AF37]">
                  FOUNDER · STRATEGIST · DEFI &amp; WEALTH CONSULTANT
                </p>
                <div className="space-y-4 text-sm sm:text-base leading-relaxed text-gray-200">
                  <p>
                    Consultant en stratégie d&apos;investissement crypto et souveraineté financière, j&apos;accompagne une clientèle exigeante (dirigeants, professions libérales, investisseurs CSP+) entre finance traditionnelle et écosystèmes décentralisés.
                  </p>
                  <p>
                    Actif sur les marchés crypto depuis 2019 à travers plusieurs cycles complets, mon rôle est de transformer une technologie complexe en <strong className="text-[#D4AF37]">plan d&apos;action patrimonial clair, sécurisé et rentable</strong> — qu&apos;il s&apos;agisse de diversifier une trésorerie d&apos;entreprise ou de bâtir un portefeuille souverain en auto-garde.
                  </p>
                </div>
                <div className="mt-8 flex flex-wrap gap-4">
                  <a
                    href="#reservation"
                    className="btn-gold-primary inline-flex items-center gap-2 rounded-lg px-6 py-3.5 text-xs font-black uppercase tracking-wider shadow-lg"
                  >
                    Réserver ma consultation gratuite <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Testimonials />

        <SeoGeoFaqSection />

        <section id="reservation" className="cv-section bg-gold-ingot px-4 sm:px-6 py-20 md:py-28 border-t border-[#0A0A0A]/15">
          <div className="mx-auto max-w-6xl">
            <div className="text-center">
              <span className="inline-block rounded-full bg-[#0A0A0A] px-4 py-1 text-[10px] font-black uppercase tracking-[0.22em] text-[#D4AF37]">
                Planifiez votre Entretien
              </span>
              <h2 className="mt-3 font-headline text-3xl sm:text-5xl font-bold text-[#0A0A0A]">
                Appel Stratégique Confidentiel
              </h2>
              <p className="mt-3 text-sm sm:text-base font-medium text-[#2A2005]">
                Première consultation de cadrage 100% gratuite · Sélectionnez votre créneau ci-dessous
              </p>
            </div>

            <LazyCalendlyWidget />
          </div>
        </section>
      </main>
    </div>
  );
}
