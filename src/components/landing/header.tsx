"use client";

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ChevronDown, Menu, ShieldCheck, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

const SERVICE_LINKS = [
  {
    href: '/services/securite-ledger-auto-garde',
    label: 'Sécurité Ledger & Auto-Garde',
    desc: 'Configuration 1-to-1 Ledger + Rabby Wallet',
  },
  {
    href: '/services/consultant-defi-rendement',
    label: 'Architecture & Formation DeFi',
    desc: 'Protocoles audités & stablecoins non-custodiaux',
  },
  {
    href: '/services/conseil-crypto-ile-maurice',
    label: 'Île Maurice (Pack 17 000 Rs)',
    desc: 'Accompagnement local FR / EN & expatriés',
  },
  {
    href: '/#services',
    label: 'Toutes les offres',
    desc: 'Vue d’ensemble sur la page d’accueil',
  },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isServicesOpen, setServicesOpen] = useState(false);

  const hamburgerBtnRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const drawerWrapperRef = useRef<HTMLDivElement | null>(null);
  const drawerPanelRef = useRef<HTMLDivElement | null>(null);
  const servicesMenuRef = useRef<HTMLDivElement | null>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      const next = window.scrollY > 10;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        setMobileMenuOpen(false);
      }
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (!isServicesOpen) return;
    const onMouseDown = (e: MouseEvent) => {
      if (servicesMenuRef.current && !servicesMenuRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', onMouseDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isServicesOpen]);

  useEffect(() => {
    const wrapper = drawerWrapperRef.current;

    if (isMobileMenuOpen) {
      wasOpenRef.current = true;
      wrapper?.removeAttribute('inert');

      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';

      closeBtnRef.current?.focus();

      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          e.preventDefault();
          setMobileMenuOpen(false);
          return;
        }
        if (e.key === 'Tab') {
          const panel = drawerPanelRef.current;
          if (!panel) return;
          const focusables = Array.from(
            panel.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
          );
          if (focusables.length === 0) return;
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          const active = document.activeElement as HTMLElement | null;

          if (e.shiftKey) {
            if (!active || active === first || !panel.contains(active)) {
              e.preventDefault();
              last.focus();
            }
          } else {
            if (!active || active === last || !panel.contains(active)) {
              e.preventDefault();
              first.focus();
            }
          }
        }
      };

      window.addEventListener('keydown', onKeyDown);
      return () => {
        window.removeEventListener('keydown', onKeyDown);
        document.body.style.overflow = previousOverflow;
      };
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      hamburgerBtnRef.current?.focus();
    }
    wrapper?.setAttribute('inert', '');
  }, [isMobileMenuOpen]);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 w-full pt-[env(safe-area-inset-top)] transition-[background-color,border-color,box-shadow] duration-200 ease-emil-out",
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

        <div className="container mx-auto flex h-20 items-center justify-between gap-4 px-4 md:px-6">
          <div className="flex shrink-0 items-center justify-start">
            <Link href="/" className="flex items-center gap-2 whitespace-nowrap text-sm font-black tracking-[0.14em] text-white">
              <ShieldCheck className="h-5 w-5 shrink-0 text-[#D4AF37]" aria-hidden="true" />
              <span>CRYPTO<span className="text-[#D4AF37]">CONSULT</span> PRO</span>
            </Link>
          </div>

          <div className="hidden md:flex md:flex-1 justify-center">
            <nav aria-label="Navigation principale" className="flex items-center gap-6 lg:gap-7 text-xs font-bold uppercase tracking-widest">
              <div
                ref={servicesMenuRef}
                className="relative"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setServicesOpen((prev) => !prev)}
                  aria-expanded={isServicesOpen}
                  aria-haspopup="menu"
                  className="inline-flex items-center gap-1.5 text-gray-300 hover:text-[#D4AF37] transition-colors duration-200 whitespace-nowrap uppercase tracking-widest focus-visible:outline-none focus-visible:text-[#D4AF37]"
                >
                  Services
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 text-[#D4AF37] transition-transform duration-200",
                      isServicesOpen && "rotate-180"
                    )}
                    aria-hidden="true"
                  />
                </button>

                {isServicesOpen && (
                  <div
                    role="menu"
                    aria-label="Sous-menu Services"
                    className="absolute left-1/2 top-full z-50 w-80 -translate-x-1/2 pt-3"
                  >
                    <div className="rounded-xl border border-[#D4AF37]/40 bg-[#0A0A0A] p-2 shadow-2xl">
                      {SERVICE_LINKS.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          role="menuitem"
                          onClick={() => setServicesOpen(false)}
                          className="block rounded-lg px-3.5 py-2.5 normal-case tracking-normal transition-colors hover:bg-[#141418]"
                        >
                          <span className="block text-xs font-bold text-white">{item.label}</span>
                          <span className="block text-[11px] font-normal text-gray-400 mt-0.5">{item.desc}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <Link
                href="/etudes-de-cas"
                className="text-gray-300 hover:text-[#D4AF37] transition-colors duration-200 whitespace-nowrap"
              >
                Études de Cas
              </Link>
              <Link
                href="/#simulateur"
                className="text-gray-300 hover:text-[#D4AF37] transition-colors duration-200 whitespace-nowrap"
              >
                Simulateur
              </Link>
              <Link
                href="/a-propos"
                className="text-gray-300 hover:text-[#D4AF37] transition-colors duration-200 whitespace-nowrap"
              >
                À Propos
              </Link>
              <Link
                href="/blog"
                className="text-gray-300 hover:text-[#D4AF37] transition-colors duration-200 whitespace-nowrap"
              >
                Blog
              </Link>
            </nav>
          </div>

          <div className="flex shrink-0 items-center justify-end gap-3">
            <Link
              href="/#reservation"
              className="btn-gold-primary hidden rounded-md px-5 py-2.5 text-xs font-black uppercase tracking-wider shadow-md md:inline-flex"
            >
              Appel Stratégique
            </Link>
            <div className="md:hidden">
              <button
                ref={hamburgerBtnRef}
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Ouvrir le menu de navigation"
                aria-expanded={isMobileMenuOpen}
                aria-controls="mobile-nav-drawer"
                className="inline-flex h-11 w-11 items-center justify-center rounded-md text-[#D4AF37] transition-[transform,background-color] duration-150 ease-emil-out hover:bg-[#1D1D24] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                <Menu className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer — hors <header> pour éviter le containing block de backdrop-blur-md */}
      <div
        ref={drawerWrapperRef}
        aria-hidden={!isMobileMenuOpen}
        className={cn(
          "fixed inset-0 z-[60] md:hidden",
          isMobileMenuOpen
            ? "visible pointer-events-auto"
            : "invisible pointer-events-none transition-[visibility] duration-250"
        )}
      >
        <div
          data-drawer-backdrop="true"
          className={cn(
            "fixed inset-0 bg-[#0A0A0A]/80 backdrop-blur-[2px] transition-opacity duration-200 ease-emil-out",
            isMobileMenuOpen ? "opacity-100" : "opacity-0"
          )}
          aria-hidden="true"
          onClick={() => setMobileMenuOpen(false)}
        />
        <div
          ref={drawerPanelRef}
          id="mobile-nav-drawer"
          data-motion-drawer="panel"
          role="dialog"
          aria-modal={isMobileMenuOpen ? "true" : undefined}
          aria-label="Menu de navigation"
          style={{
            paddingTop: 'env(safe-area-inset-top)',
            paddingBottom: 'calc(1.5rem + env(safe-area-inset-bottom, 0px))',
            paddingRight: 'env(safe-area-inset-right)',
          }}
          className={cn(
            "fixed inset-y-0 right-0 flex h-[100dvh] w-[300px] sm:w-[360px] flex-col border-l border-[#D4AF37]/40 bg-[#0A0A0A] text-[#F5F5F7] shadow-2xl transition-[transform,opacity] duration-250 ease-emil-drawer",
            isMobileMenuOpen
              ? "translate-x-0 opacity-100 will-change-transform"
              : "translate-x-full opacity-0"
          )}
        >
          <div className="flex items-center justify-between p-6 border-b border-[#1D1D24]">
            <Link
              href="/"
              tabIndex={isMobileMenuOpen ? 0 : -1}
              className="text-sm font-black tracking-[0.14em] text-white"
              onClick={() => setMobileMenuOpen(false)}
            >
              CRYPTO<span className="text-[#D4AF37]">CONSULT</span> PRO
            </Link>
            <button
              ref={closeBtnRef}
              type="button"
              tabIndex={isMobileMenuOpen ? 0 : -1}
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Fermer le menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md text-gray-300 transition-[transform,background-color,color] duration-150 ease-emil-out hover:bg-[#1D1D24] hover:text-[#D4AF37] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Navigation mobile" className="flex flex-1 flex-col gap-4 overflow-y-auto overscroll-contain p-6 text-base font-bold uppercase tracking-wider">
            <div className="space-y-2.5 border-b border-[#1D1D24] pb-4">
              <p className="text-[10px] font-black tracking-[0.2em] text-[#D4AF37]">Services</p>
              {SERVICE_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  tabIndex={isMobileMenuOpen ? 0 : -1}
                  className="block pl-2 text-sm font-semibold normal-case tracking-normal text-gray-200 hover:text-[#D4AF37] transition-colors duration-200"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <Link
              href="/etudes-de-cas"
              tabIndex={isMobileMenuOpen ? 0 : -1}
              className="text-gray-300 hover:text-[#D4AF37] transition-colors duration-200"
              onClick={() => setMobileMenuOpen(false)}
            >
              Études de Cas
            </Link>
            <Link
              href="/#simulateur"
              tabIndex={isMobileMenuOpen ? 0 : -1}
              className="text-gray-300 hover:text-[#D4AF37] transition-colors duration-200"
              onClick={() => setMobileMenuOpen(false)}
            >
              Simulateur
            </Link>
            <Link
              href="/a-propos"
              tabIndex={isMobileMenuOpen ? 0 : -1}
              className="text-gray-300 hover:text-[#D4AF37] transition-colors duration-200"
              onClick={() => setMobileMenuOpen(false)}
            >
              À Propos (David Birota)
            </Link>
            <Link
              href="/blog"
              tabIndex={isMobileMenuOpen ? 0 : -1}
              className="text-gray-300 hover:text-[#D4AF37] transition-colors duration-200"
              onClick={() => setMobileMenuOpen(false)}
            >
              Blog
            </Link>
            <a
              href="https://instagram.com/coinaisseur"
              target="_blank"
              rel="noreferrer"
              tabIndex={isMobileMenuOpen ? 0 : -1}
              className="text-gray-300 hover:text-[#D4AF37] transition-colors duration-200"
              onClick={() => setMobileMenuOpen(false)}
            >
              Instagram
            </a>
            <Link
              href="/#reservation"
              tabIndex={isMobileMenuOpen ? 0 : -1}
              className="btn-gold-primary mt-4 inline-flex w-full justify-center rounded-md px-5 py-3.5 text-xs font-black uppercase tracking-wider shadow-md"
              onClick={() => setMobileMenuOpen(false)}
            >
              Appel Stratégique
            </Link>
          </nav>
        </div>
      </div>
    </>
  );
}
