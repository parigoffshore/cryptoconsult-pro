import './globals.css';
import type { Metadata, Viewport } from 'next';
import { Playfair_Display, PT_Sans } from 'next/font/google';
import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';
import { Toaster } from '@/components/ui/toaster';
import Header from '@/components/landing/header';
import Footer from '@/components/landing/footer';
import GoogleAnalytics from '@/components/GoogleAnalytics';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#0A0A0A',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://cryptoconsult.me'),
  title: {
    default: 'CryptoConsult Pro — David Birota | Auto-Garde Bitcoin, Sécurité Ledger & DeFi',
    template: '%s | CryptoConsult Pro',
  },
  description:
    "Accompagnement technique et pédagogique en auto-garde Bitcoin (Ledger), sécurité portefeuille non-custodial (Rabby) et Finance Décentralisée par David Birota. Simulateur de profil gratuit.",
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [
      { url: '/icon.svg?v=2', type: 'image/svg+xml' },
      { url: '/icon.png?v=2', sizes: '512x512', type: 'image/png' },
      { url: '/favicon.ico?v=2', sizes: '48x48' },
    ],
    shortcut: '/favicon.ico?v=2',
    apple: [{ url: '/apple-icon.png?v=2', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    title: 'CryptoConsult Pro — David Birota | Auto-Garde Bitcoin, Sécurité Ledger & DeFi',
    description:
      "Accompagnement technique et pédagogique en auto-garde Bitcoin (Ledger), sécurité portefeuille non-custodial (Rabby) et Finance Décentralisée par David Birota. Simulateur de profil gratuit.",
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
        <Footer />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
