import './globals.css';
import type { Metadata } from 'next';
import { Playfair_Display, PT_Sans } from 'next/font/google';
import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';
import { Toaster } from '@/components/ui/toaster';
import Header from '@/components/landing/header';
import GoogleAnalytics from '@/components/GoogleAnalytics';

export const metadata: Metadata = {
  metadataBase: new URL('https://cryptoconsult.me'),
  title: {
    default: 'CryptoConsult Pro — David Birota | Conseil Patrimonial Crypto & Auto-Garde',
    template: '%s | CryptoConsult Pro',
  },
  description:
    "Cabinet indépendant de conseil en stratégie crypto, auto-garde sécurisée (Cold Wallet) et reporting fiscal pour particuliers et dirigeants. Simulateur de profil gratuit.",
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'CryptoConsult Pro — David Birota | Conseil Patrimonial Crypto & Auto-Garde',
    description:
      "Cabinet indépendant de conseil en stratégie crypto, auto-garde sécurisée (Cold Wallet) et reporting fiscal pour particuliers et dirigeants. Simulateur de profil gratuit.",
    url: 'https://cryptoconsult.me',
    siteName: 'CryptoConsult Pro',
    locale: 'fr_FR',
    type: 'website',
  },
};

const ptSans = PT_Sans({
  subsets: ['latin'],
  weight: ['400', '700'],
  display: 'swap',
  adjustFontFallback: true,
  variable: '--font-pt-sans',
});

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['700'],
  display: 'swap',
  adjustFontFallback: true,
  variable: '--font-playfair-display',
});

export default function RootLayout({
  children
}: {
  children: ReactNode;
}) {
  return (
    <html lang="fr" className="dark">
      <head>
        <link rel="ard" href="/.well-known/ard.json" type="application/json" />
      </head>
      <body
        className={cn(
          'font-body antialiased',
          ptSans.variable,
          playfairDisplay.variable
        )}
      >
        <Toaster />
        <Header />
        {children}
        <GoogleAnalytics />
      </body>
    </html>
  );
}
