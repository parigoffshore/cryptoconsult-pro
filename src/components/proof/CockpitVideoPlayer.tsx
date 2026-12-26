import Link from 'next/link';
import { PlayCircle, ShieldCheck, ArrowRight } from 'lucide-react';

export default function CockpitVideoPlayer() {
  return (
    <div className="rounded-2xl bg-[#0A0A0A] text-[#F5F5F7] border-2 border-[#D4AF37]/55 p-6 sm:p-8 shadow-[0_24px_60px_-12px_rgba(10,10,10,0.85)]">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.22em] text-[#D4AF37]">
            <PlayCircle className="h-3.5 w-3.5" aria-hidden="true" /> Démonstration Guidée · 2 Minutes
          </span>
          <h2 className="mt-1 font-headline text-2xl sm:text-3xl font-bold text-[#F5F5F7]">
            Visite commentée du Tableau de Bord Patrimonial par David Birota
          </h2>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#141418] border border-[#D4AF37]/40 px-3.5 py-1.5 text-[11px] font-bold text-[#D4AF37]">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" /> Lecture Seule · Zéro Signature
        </span>
      </div>

      <div className="overflow-hidden rounded-xl border border-[#D4AF37]/40 bg-[#0A0A0A] aspect-video shadow-2xl">
        <video
          controls
          playsInline
          preload="metadata"
          poster="/demos/cockpit_demo_poster.jpg"
          className="h-full w-full object-cover"
          src="/demos/cockpit_demo_2min.mp4"
        >
          Votre navigateur ne supporte pas la lecture vidéo HTML5.
        </video>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-3 text-xs">
        <div className="rounded-lg bg-[#141418] border border-[#1D1D24] p-3">
          <p className="font-black text-[#D4AF37]">00:00 — 00:30 · Architecture</p>
          <p className="text-[#F5F5F7]/75 mt-1">Patrimoine consolidé en cold wallet et Score de Souveraineté en direct.</p>
        </div>
        <div className="rounded-lg bg-[#141418] border border-[#1D1D24] p-3">
          <p className="font-black text-[#D4AF37]">00:30 — 01:00 · Suivi Blockchain &amp; Finance Décentralisée</p>
          <p className="text-[#F5F5F7]/75 mt-1">Trésorerie en dollars numériques (stablecoins) auditée, liquidité des pools et alertes anomalies.</p>
        </div>
        <div className="rounded-lg bg-[#141418] border border-[#1D1D24] p-3">
          <p className="font-black text-[#D4AF37]">01:00 — 01:26 · Plan de Sortie &amp; Journal Comptable</p>
          <p className="text-[#F5F5F7]/75 mt-1">Paliers définis à froid et export clair pour votre expert-comptable.</p>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[#1D1D24]">
        <p className="text-xs text-[#F5F5F7]/70">
          Manipulez vous-même l&apos;outil ci-dessous ou testez votre profil investisseur en 2 minutes.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href="#cockpit-demo"
            className="btn-gold-primary inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-xs font-black uppercase tracking-wider shadow-md"
          >
            Explorer le Tableau de Bord Patrimonial en démo libre <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <Link
            href="/#simulateur?utm_source=demo&utm_medium=video_2min&utm_campaign=cockpit_proof"
            className="inline-flex items-center gap-2 rounded-lg border border-[#D4AF37]/50 bg-[#141418] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#D4AF37] transition-[transform,background-color,border-color] duration-150 ease-emil-out hover:bg-[#1D1D24] hover:border-[#D4AF37] active:scale-[0.97]"
          >
            Tester mon Profil
          </Link>
        </div>
      </div>
    </div>
  );
}
