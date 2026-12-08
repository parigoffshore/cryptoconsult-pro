"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, ShieldCheck, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { GoogleTranslateWidget } from '@/components/google-translate-widget';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const next = window.scrollY > 10;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isMobileMenuOpen]);

  const navLinks = [
    { href: '/etudes-de-cas', label: 'Études de Cas' },
    { href: '/#simulateur', label: 'Simulateur' },
    { href: '/#services', label: 'Services' },
    { href: '/#team', label: 'À Propos' },
    { href: '/blog', label: 'Blog' },
    { href: 'https://instagram.com/coinaisseur', label: 'Instagram', external: true },
  ];

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "bg-[#0A0A0A]/95 backdrop-blur-md border-b border-[#D4AF37]/40 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
          : "bg-[#0A0A0A] border-b border-[#D4AF37]/30 shadow-lg"
      )}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded-md focus:bg-[#D4AF37] focus:px-4 focus:py-2 focus:text-xs focus:font-black focus:text-[#0A0A0A]"
      >
        Aller au contenu principal
      </a>

      <div className="container mx-auto flex h-20 items-center px-4 md:px-6">
        <div className="flex basis-1/3 justify-start">
          <Link href="/" className="flex items-center gap-2 text-sm font-black tracking-[0.14em] text-white">
            <ShieldCheck className="h-5 w-5 text-[#D4AF37]" aria-hidden="true" />
            <span>CRYPTO<span className="text-[#D4AF37]">CONSULT</span> PRO</span>
          </Link>
        </div>

        <div className="hidden basis-1/3 justify-center md:flex">
          <nav aria-label="Navigation principale" className="flex items-center gap-7 text-xs font-bold uppercase tracking-widest">
            {navLinks.filter((link) => !link.external).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-gray-300 hover:text-[#D4AF37] transition-colors whitespace-nowrap"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex basis-1/3 items-center justify-end gap-3">
          <GoogleTranslateWidget />
          <Link
            href="/#reservation"
            className="hidden rounded-md bg-gradient-to-r from-[#D4AF37] via-[#F3E0A2] to-[#C59B27] px-5 py-2.5 text-xs font-black uppercase tracking-wider text-[#0A0A0A] shadow-md transition hover:brightness-110 md:inline-flex"
          >
            Appel Stratégique
          </Link>
          <div className="md:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Ouvrir le menu de navigation"
              aria-expanded={isMobileMenuOpen}
              aria-controls={isMobileMenuOpen ? 'mobile-nav-drawer' : undefined}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#D4AF37] hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              <Menu className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[60] md:hidden">
          <div
            className="fixed inset-0 bg-black/80"
            aria-hidden="true"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navigation"
            className="fixed inset-y-0 right-0 flex h-full w-[300px] sm:w-[380px] flex-col border-l border-[#D4AF37]/40 bg-[#0A0A0A] text-white shadow-2xl"
          >
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <Link
                href="/"
                className="text-sm font-black tracking-[0.14em] text-white"
                onClick={() => setMobileMenuOpen(false)}
              >
                CRYPTO<span className="text-[#D4AF37]">CONSULT</span> PRO
              </Link>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Fermer le menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md text-gray-300 hover:bg-white/10 hover:text-[#D4AF37] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <nav aria-label="Navigation mobile" className="flex flex-col gap-5 p-6 text-base font-bold uppercase tracking-wider">
              {navLinks.map((link) =>
                link.external ? (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-gray-300 hover:text-[#D4AF37] transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-gray-300 hover:text-[#D4AF37] transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                )
              )}
              <Link
                href="/#reservation"
                className="mt-4 inline-flex w-full justify-center rounded-md bg-[#D4AF37] px-5 py-3 text-xs font-black uppercase tracking-wider text-[#0A0A0A]"
                onClick={() => setMobileMenuOpen(false)}
              >
                Appel Stratégique
              </Link>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
