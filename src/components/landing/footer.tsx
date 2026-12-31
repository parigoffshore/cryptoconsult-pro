import Link from 'next/link';
import { Instagram, Linkedin, Twitter, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t-2 border-[#D4AF37] bg-[#0A0A0A] py-10 text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 sm:px-8">
        <div>
          <p className="text-xs font-black tracking-widest text-white">
            CRYPTO<span className="text-[#D4AF37]">CONSULT</span> PRO
          </p>
          <p className="text-[11px] text-gray-400 mt-1">
            © 2026 CryptoConsult Pro · David Birota · Accompagnement Technique Auto-Garde Crypto, Ledger &amp; DeFi
          </p>
        </div>
        <nav aria-label="Navigation pied de page" className="flex flex-wrap items-center gap-x-6 gap-y-2.5">
          <Link href="/a-propos" className="text-xs text-gray-300 transition-colors hover:text-[#D4AF37]">
            À Propos (David Birota)
          </Link>
          <Link href="/services/securite-ledger-auto-garde" className="text-xs text-gray-300 transition-colors hover:text-[#D4AF37]">
            Sécurité Ledger
          </Link>
          <Link href="/services/consultant-defi-rendement" className="text-xs text-gray-300 transition-colors hover:text-[#D4AF37]">
            Architecture DeFi
          </Link>
          <Link href="/services/conseil-crypto-ile-maurice" className="text-xs text-gray-300 transition-colors hover:text-[#D4AF37]">
            Île Maurice (17 000 Rs)
          </Link>
          <Link href="/etudes-de-cas" className="text-xs text-gray-300 transition-colors hover:text-[#D4AF37]">
            Études de Cas &amp; Démo
          </Link>
          <Link href="/blog" className="text-xs text-gray-300 transition-colors hover:text-[#D4AF37]">
            Notes de Recherche
          </Link>
          <Link href="/#simulateur" className="text-xs text-gray-300 transition-colors hover:text-[#D4AF37]">
            Simulateur
          </Link>
          <a
            href="https://www.linkedin.com/in/david-birota-cryptoconsultme/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-gray-300 transition-colors hover:text-[#D4AF37]"
          >
            <Linkedin className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
            LinkedIn
          </a>
          <a
            href="https://x.com/ParigOffshore"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-gray-300 transition-colors hover:text-[#D4AF37]"
          >
            <Twitter className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
            X
          </a>
          <a
            href="https://instagram.com/coinaisseur"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-gray-300 transition-colors hover:text-[#D4AF37]"
          >
            <Instagram className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
            Instagram
          </a>
          <a
            href="https://www.youtube.com/@CryptoConsultPro"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-gray-300 transition-colors hover:text-[#D4AF37]"
          >
            <Youtube className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
            YouTube
          </a>
        </nav>
      </div>
    </footer>
  );
}
