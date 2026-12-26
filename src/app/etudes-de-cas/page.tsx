import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ShieldCheck } from 'lucide-react';
import CaseStudiesSection from '@/components/proof/CaseStudiesSection';
import CockpitSandboxDemo from '@/components/proof/CockpitSandboxDemo';
import CockpitVideoPlayer from '@/components/proof/CockpitVideoPlayer';

export const metadata: Metadata = {
  title: 'Études de Cas & Démo Tableau de Bord Patrimonial | CryptoConsult Pro',
  description:
    'Découvrez deux études de cas anonymisées (dirigeant de holding et cadre expatrié), la démonstration vidéo et le mode démo libre du Tableau de Bord Patrimonial en lecture seule.',
  alternates: {
    canonical: '/etudes-de-cas',
  },
  openGraph: {
    title: 'Études de Cas & Démo Tableau de Bord Patrimonial | CryptoConsult Pro',
    description:
      'Architecture 100 % non-custodiale post-MiCA : preuves chiffrées anonymisées, vidéo de démonstration et sandbox interactive en lecture seule.',
    url: 'https://cryptoconsult.me/etudes-de-cas',
    siteName: 'CryptoConsult Pro',
    locale: 'fr_FR',
    type: 'website',
  },
};

export default function EtudesDeCasPage() {
  return (
    <div className="min-h-screen bg-gold-ingot text-[#0A0A0A]">
      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-12 space-y-16">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg bg-[#0A0A0A] border border-[#D4AF37]/40 px-4 py-2 text-xs font-black uppercase tracking-wider text-[#D4AF37] shadow-md transition-[transform,border-color,background-color] duration-150 ease-emil-out hover:bg-[#141418] hover:border-[#D4AF37] active:scale-[0.97]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Retour à l&apos;Accueil
          </Link>

          <div className="mt-8 text-center max-w-4xl mx-auto">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#0A0A0A] border border-[#D4AF37]/40 px-4 py-1 text-[10px] font-black uppercase tracking-[0.22em] text-[#D4AF37]">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" /> Preuve Produit · Post-MiCA &amp; Non-Custodial
            </span>
            <h1 className="mt-4 font-headline text-4xl sm:text-5xl md:text-6xl font-bold text-[#0A0A0A] leading-tight">
              Preuves d&apos;Architecture &amp;{' '}
              <span className="inline-block mt-2 rounded-lg bg-[#0A0A0A] px-4 py-1 italic text-[#D4AF37] border border-[#D4AF37]/40 shadow-[0_15px_35px_rgba(0,0,0,0.45)]">
                Tableau de Bord Patrimonial
              </span>
            </h1>
            <p className="mt-5 text-base sm:text-lg font-medium text-[#2A2005] leading-relaxed">
              Zéro promesse abstraite, zéro délégation de fonds. Inspectez nos retours clients anonymisés, visionnez la visite guidée en vidéo et manipulez votre Tableau de Bord Patrimonial en démo interactive.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#cockpit-demo"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0A0A0A] border border-[#D4AF37] px-6 py-3.5 text-xs font-black uppercase tracking-wider text-[#D4AF37] shadow-xl transition-[transform,background-color,border-color] duration-150 ease-emil-out hover:bg-[#141418] active:scale-[0.97]"
              >
                Explorer le Tableau de Bord Patrimonial en démo libre <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                href="/#simulateur?utm_source=etudes_cas&utm_medium=hero&utm_campaign=preuve_produit"
                className="inline-flex items-center gap-2 rounded-lg bg-[#141418] border border-[#D4AF37]/40 px-6 py-3.5 text-xs font-black uppercase tracking-wider text-[#F5F5F7] shadow-lg transition-[transform,border-color,color,background-color] duration-150 ease-emil-out hover:bg-[#1D1D24] hover:border-[#D4AF37] hover:text-[#F5F5F7] active:scale-[0.97]"
              >
                Tester mon Profil (2 min)
              </Link>
            </div>
          </div>
        </div>

        <CockpitVideoPlayer />

        <CaseStudiesSection />

        <section aria-labelledby="sandbox-heading" className="space-y-6">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-block rounded-full bg-[#0A0A0A] px-4 py-1 text-[10px] font-black uppercase tracking-[0.22em] text-[#D4AF37]">
              Sandbox Interactive Publique
            </span>
            <h2 id="sandbox-heading" className="mt-3 font-headline text-3xl sm:text-4xl font-bold text-[#0A0A0A]">
              Testez votre Tableau de Bord Patrimonial en Conditions Réelles
            </h2>
            <p className="mt-2 text-sm sm:text-base font-medium text-[#2A2005]">
              Basculez entre le suivi actif par actif, le suivi blockchain et finance décentralisée en lecture seule et le simulateur de paliers de sortie sur ce portefeuille modèle de 185 000 €.
            </p>
          </div>
          <CockpitSandboxDemo />
        </section>

        <section className="rounded-2xl bg-[#0A0A0A] text-[#F5F5F7] border border-[#D4AF37]/50 p-8 sm:p-10 text-center space-y-5 shadow-2xl">
          <p className="text-[11px] font-black uppercase tracking-[0.22em] text-[#D4AF37]">
            Prêt à structurer votre souveraineté ?
          </p>
          <h2 className="font-headline text-3xl sm:text-4xl font-bold text-white">
            Obtenez le même niveau de lisibilité — en restant seul maître de vos clés
          </h2>
          <p className="mx-auto max-w-2xl text-sm text-[#F5F5F7]/75">
            Commencez gratuitement par votre diagnostic de profil ou réservez un premier appel stratégique confidentiel de 30 minutes.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/#simulateur?utm_source=etudes_cas&utm_medium=bottom_cta&utm_campaign=preuve_produit"
              className="btn-gold-primary inline-flex items-center gap-2 rounded-lg px-6 py-3.5 text-xs font-black uppercase tracking-wider shadow-md"
            >
              Tester mon Profil Investisseur <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/#reservation"
              className="inline-flex items-center gap-2 rounded-lg border border-[#D4AF37]/60 bg-[#141418] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#D4AF37] transition-[transform,background-color,border-color] duration-150 ease-emil-out hover:bg-[#1D1D24] hover:border-[#D4AF37] active:scale-[0.97]"
            >
              Réserver un Diagnostic Stratégique
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
