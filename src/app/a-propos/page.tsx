import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  Award,
  ArrowRight,
  CheckCircle2,
  Globe,
  Instagram,
  Key,
  Linkedin,
  Lock,
  ShieldCheck,
  TrendingUp,
  Twitter,
  Youtube,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'David Birota — Consultant Technique Crypto, Auto-Garde Ledger & DeFi | À Propos',
  description:
    "Découvrez le parcours de David Birota, fondateur de CryptoConsult Pro à l'Île Maurice : accompagnement technique et pédagogique indépendant en auto-garde Bitcoin, sécurité Ledger/Rabby et Finance Décentralisée (DeFi) depuis 2018.",
  alternates: {
    canonical: 'https://cryptoconsult.me/a-propos',
  },
  openGraph: {
    title: 'David Birota — Fondateur de CryptoConsult Pro | Auto-Garde Bitcoin & DeFi',
    description:
      "Consultant technique et formateur indépendant en sécurité crypto non-custodiale (Ledger, Rabby Wallet, protocoles DeFi audités), basé à l'Île Maurice.",
    url: 'https://cryptoconsult.me/a-propos',
    siteName: 'CryptoConsult Pro',
    locale: 'fr_FR',
    type: 'profile',
  },
};

const SERVICE_CARDS = [
  {
    href: '/services/securite-ledger-auto-garde',
    badge: 'Auto-Garde & Hardware Wallet',
    title: 'Sécurité Ledger & Architecture 80/20',
    desc: 'Configuration 1-to-1 de votre clé matérielle Ledger, isolation Web3 via Rabby Wallet et checklist anti-erreurs.',
    icon: Key,
  },
  {
    href: '/services/consultant-defi-rendement',
    badge: 'Finance Décentralisée',
    title: 'Architecture & Formation DeFi',
    desc: 'Prise en main des protocoles décentralisés audités (Aave, Curve, stablecoins) en conservant le contrôle direct de vos clés.',
    icon: TrendingUp,
  },
  {
    href: '/services/conseil-crypto-ile-maurice',
    badge: 'Accompagnement Local (FR / EN)',
    title: 'Accompagnement Crypto à l’Île Maurice',
    desc: 'Pack Essentiel (17 000 Rs) et suivi personnalisé pour résidents mauriciens, expatriés et dirigeants.',
    icon: Globe,
  },
];

export default function AProposPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': 'https://cryptoconsult.me/a-propos#webpage',
        url: 'https://cryptoconsult.me/a-propos',
        name: 'À Propos de David Birota — CryptoConsult Pro',
        inLanguage: 'fr-FR',
        mainEntity: { '@id': 'https://cryptoconsult.me/#david-birota' },
        isPartOf: { '@id': 'https://cryptoconsult.me/#organization' },
      },
      {
        '@type': 'Person',
        '@id': 'https://cryptoconsult.me/#david-birota',
        name: 'David Birota',
        alternateName: 'David Birota — CryptoConsult Pro',
        url: 'https://cryptoconsult.me/a-propos',
        image: 'https://cryptoconsult.me/profil-david.webp',
        jobTitle: 'Consultant Technique & Formateur en Auto-Garde Crypto, Sécurité Ledger & DeFi',
        description:
          "Fondateur de CryptoConsult Pro, David Birota accompagne depuis 2018 les particuliers, entrepreneurs et résidents de l'Île Maurice dans la sécurisation de leurs crypto-actifs en auto-garde (Ledger, Rabby Wallet) et la compréhension de la Finance Décentralisée (DeFi).",
        email: 'cryptoconsultme@gmail.com',
        telephone: '+23054741839',
        homeLocation: {
          '@type': 'Place',
          name: 'Île Maurice',
          address: {
            '@type': 'PostalAddress',
            addressCountry: 'MU',
            addressRegion: 'Île Maurice',
          },
        },
        worksFor: {
          '@type': 'Organization',
          '@id': 'https://cryptoconsult.me/#organization',
          name: 'CryptoConsult Pro',
          url: 'https://cryptoconsult.me',
        },
        knowsAbout: [
          'Bitcoin',
          'Auto-garde crypto (Self-Custody)',
          'Hardware Wallets (Ledger)',
          'Rabby Wallet & Sécurité Web3',
          'Architecture Non-Custodiale 80/20',
          'Finance Décentralisée (DeFi)',
          'Audit de sécurité portefeuille EVM et Bitcoin',
          'Traçabilité On-Ramp et Off-Ramp',
        ],
        sameAs: [
          'https://www.linkedin.com/in/david-birota-cryptoconsultme/',
          'https://www.youtube.com/@CryptoConsultPro',
          'https://www.youtube.com/channel/UCdM04bOhFUgSFrDJBMbkDaA',
          'https://x.com/ParigOffshore',
          'https://instagram.com/coinaisseur',
        ],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Accueil',
            item: 'https://cryptoconsult.me',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'À Propos — David Birota',
            item: 'https://cryptoconsult.me/a-propos',
          },
        ],
      },
    ],
  };

  return (
    <main id="main-content" className="min-h-screen bg-gold-ingot py-14 px-4 sm:px-6 text-[#0A0A0A]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto max-w-5xl space-y-10">
        <nav aria-label="Fil d'Ariane" className="flex flex-wrap items-center justify-between gap-3 text-xs font-black uppercase tracking-widest">
          <Link href="/" className="text-[#0A0A0A] hover:underline">
            ← Accueil CryptoConsult Pro
          </Link>
          <div className="flex flex-wrap items-center gap-2">
            <Link href="/services/securite-ledger-auto-garde" className="rounded-full bg-[#0A0A0A] px-3 py-1.5 text-[10px] text-[#D4AF37] hover:brightness-110">
              Sécurité Ledger
            </Link>
            <Link href="/services/consultant-defi-rendement" className="rounded-full bg-[#0A0A0A] px-3 py-1.5 text-[10px] text-[#D4AF37] hover:brightness-110">
              DeFi &amp; Stablecoins
            </Link>
            <Link href="/services/conseil-crypto-ile-maurice" className="rounded-full bg-[#0A0A0A] px-3 py-1.5 text-[10px] text-[#D4AF37] hover:brightness-110">
              Île Maurice
            </Link>
          </div>
        </nav>

        {/* HERO ENTITÉ DAVID BIROTA */}
        <header className="onyx-card rounded-2xl border-2 border-[#D4AF37] p-8 sm:p-10">
          <div className="grid gap-8 md:grid-cols-[220px_1fr] items-center">
            <div className="mx-auto md:mx-0">
              <div className="relative h-52 w-52 overflow-hidden rounded-2xl border-2 border-[#D4AF37]/70 bg-[#141418] shadow-xl">
                <Image
                  src="/profil-david.webp"
                  alt="David Birota — Consultant Technique Crypto & Fondateur de CryptoConsult Pro"
                  width={224}
                  height={224}
                  priority
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="space-y-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37] bg-[#D4AF37]/15 px-3.5 py-1 text-[10px] font-black uppercase tracking-widest text-[#D4AF37]">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" /> Fondateur de CryptoConsult Pro · Île Maurice &amp; Francophonie
              </span>
              <h1 className="font-headline text-3xl sm:text-5xl font-bold text-white leading-tight">
                David Birota — Consultant Technique en Auto-Garde Crypto, Sécurité Ledger &amp; DeFi
              </h1>
              <p className="text-sm sm:text-base text-gray-200 leading-relaxed">
                Actif dans l&apos;écosystème Bitcoin et Web3 depuis <strong className="text-white">2018</strong>, j&apos;ai fondé{' '}
                <strong className="text-[#D4AF37]">CryptoConsult Pro</strong> pour offrir aux particuliers, entrepreneurs et expatriés
                un accompagnement technique et pédagogique indépendant, centré sur un principe non négociable :{' '}
                <strong className="text-white">vous conservez à 100 % la détention de vos clés privées et de vos actifs</strong>.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="https://www.linkedin.com/in/david-birota-cryptoconsultme/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#D4AF37]/40 bg-[#141418] px-3.5 py-2 text-xs font-bold text-gray-200 hover:border-[#D4AF37] hover:text-[#D4AF37]"
                >
                  <Linkedin className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" /> LinkedIn
                </a>
                <a
                  href="https://x.com/ParigOffshore"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#D4AF37]/40 bg-[#141418] px-3.5 py-2 text-xs font-bold text-gray-200 hover:border-[#D4AF37] hover:text-[#D4AF37]"
                >
                  <Twitter className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" /> X (@ParigOffshore)
                </a>
                <a
                  href="https://instagram.com/coinaisseur"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#D4AF37]/40 bg-[#141418] px-3.5 py-2 text-xs font-bold text-gray-200 hover:border-[#D4AF37] hover:text-[#D4AF37]"
                >
                  <Instagram className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" /> Instagram (@coinaisseur)
                </a>
                <a
                  href="https://www.youtube.com/@CryptoConsultPro"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#D4AF37]/40 bg-[#141418] px-3.5 py-2 text-xs font-bold text-gray-200 hover:border-[#D4AF37] hover:text-[#D4AF37]"
                >
                  <Youtube className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" /> YouTube
                </a>
              </div>
            </div>
          </div>
        </header>

        {/* PARCOURS, DIPLÔME & CADRE D'INTERVENTION */}
        <section className="grid gap-6 md:grid-cols-2">
          <article className="onyx-card rounded-2xl border border-[#D4AF37]/40 p-7 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#D4AF37]">
              <Award className="h-4 w-4" aria-hidden="true" /> Parcours &amp; Expertise Vérifiable
            </div>
            <h2 className="font-headline text-2xl font-bold text-white">
              Une approche terrain construite depuis 2018
            </h2>
            <ul className="space-y-3 text-sm text-gray-300 leading-relaxed">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#D4AF37] shrink-0 mt-1" aria-hidden="true" />
                <span>
                  <strong className="text-white">Expérience multi-cycles (depuis 2018) :</strong> pratique directe de l&apos;auto-garde
                  Bitcoin, de l&apos;architecture multi-portefeuilles et des protocoles DeFi majeurs.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#D4AF37] shrink-0 mt-1" aria-hidden="true" />
                <span>
                  <strong className="text-white">Formation finance &amp; maîtrise des risques :</strong> socle de formation en finance
                  complété par une pratique opérationnelle continue de la sécurité Web3 et de l&apos;auto-garde non-custodiale.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#D4AF37] shrink-0 mt-1" aria-hidden="true" />
                <span>
                  <strong className="text-white">Basé à l&apos;Île Maurice :</strong> accompagnement en présentiel à Maurice et en
                  visioconférence 1-to-1 pour les clients francophones en France, Suisse, Belgique et à l&apos;international.
                </span>
              </li>
            </ul>
          </article>

          <article className="onyx-card rounded-2xl border border-[#D4AF37]/40 p-7 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#D4AF37]">
              <Lock className="h-4 w-4" aria-hidden="true" /> Transparence &amp; Périmètre Exact
            </div>
            <h2 className="font-headline text-2xl font-bold text-white">
              Ce que nous faisons — et ce que nous ne faisons jamais
            </h2>
            <ul className="space-y-3 text-sm text-gray-300 leading-relaxed">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#D4AF37] shrink-0 mt-1" aria-hidden="true" />
                <span>
                  <strong className="text-white">100 % non-custodial :</strong> nous ne touchons jamais vos fonds, ne demandons jamais
                  votre phrase de récupération (seed phrase) et n&apos;exécutons aucune gestion sous mandat.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#D4AF37] shrink-0 mt-1" aria-hidden="true" />
                <span>
                  <strong className="text-white">Rôle strictement technique &amp; pédagogique :</strong> configuration assistée de
                  Ledger et Rabby Wallet, hygiène de sécurité Web3, compréhension des mécanismes DeFi et organisation de la traçabilité
                  de vos flux.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#D4AF37] shrink-0 mt-1" aria-hidden="true" />
                <span>
                  <strong className="text-white">Cadre clair :</strong> CryptoConsult Pro n&apos;est pas un prestataire régulé ORIAS ou
                  PSCA et ne délivre ni conseil fiscal personnalisé ni promesse de rendement. Les actifs numériques comportent un risque
                  de perte en capital.
                </span>
              </li>
            </ul>
          </article>
        </section>

        {/* ACCÈS DIRECT AUX 3 PAGES SERVICES */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-[#0A0A0A]">
                Domaines d&apos;intervention · CryptoConsult Pro
              </p>
              <h2 className="font-headline text-2xl sm:text-3xl font-bold text-[#0A0A0A]">
                Les 3 accompagnements dédiés
              </h2>
            </div>
            <Link href="/etudes-de-cas" className="text-xs font-black uppercase tracking-wider text-[#0A0A0A] underline">
              Voir les Études de Cas →
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {SERVICE_CARDS.map((svc) => {
              const Icon = svc.icon;
              return (
                <Link
                  key={svc.href}
                  href={svc.href}
                  className="onyx-card group rounded-2xl border border-[#D4AF37]/50 p-6 flex flex-col justify-between gap-5 transition hover:border-[#D4AF37]"
                >
                  <div className="space-y-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D4AF37]/15 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-[#D4AF37]">
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" /> {svc.badge}
                    </span>
                    <h3 className="font-headline text-xl font-bold text-white group-hover:text-[#D4AF37] transition-colors">
                      {svc.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">{svc.desc}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#D4AF37]">
                    Découvrir ce service <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* CTA CONTACT / RÉSERVATION */}
        <section className="onyx-card rounded-2xl border-2 border-[#D4AF37] p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-headline text-2xl sm:text-3xl font-bold text-white">
              Échanger directement avec David Birota
            </h2>
            <p className="text-sm text-gray-300 leading-relaxed">
              Vous souhaitez auditer la sécurité de vos portefeuilles, configurer une clé matérielle Ledger ou évaluer votre profil avant
              de vous lancer ? Réservez un appel de cadrage ou testez le simulateur gratuit.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row md:flex-col gap-3 w-full md:w-auto shrink-0">
            <Link
              href="/#reservation"
              className="btn-gold-primary inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3.5 text-xs font-black uppercase tracking-wider shadow-md"
            >
              Réserver un Appel <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/#simulateur"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#D4AF37]/50 bg-[#141418] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#D4AF37] hover:bg-white/5"
            >
              Simulateur de Profil
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
