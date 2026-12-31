export type ServiceVideoKey = 'ledger' | 'defi' | 'international';

export interface ServiceVideoConfig {
  /** ID YouTube de 11 caractères (après /shorts/ ou ?v=). Laisser vide tant que la vidéo n'est pas publiée. */
  youtubeId: string;
  /** Optionnel : poster local léger dans /public/demos/... (sinon miniature YouTube automatique). */
  posterUrl?: string;
  badge: string;
  title: string;
  description: string;
  durationLabel: string;
  durationIso: string;
  uploadDate: string;
  bullets: string[];
  ctaLabel: string;
  ctaHref: string;
}

export const SERVICE_VIDEOS: Record<ServiceVideoKey, ServiceVideoConfig> = {
  ledger: {
    youtubeId: '',
    badge: 'Vidéo · 50 sec · Auto-Garde',
    title: 'Sécurise tes cryptos avec l’architecture Ledger 80/20',
    description:
      'Comment sortir tes actifs des plateformes centralisées et isoler 80 % de ton capital hors ligne sur ta clé matérielle Ledger avec un sas Rabby Wallet.',
    durationLabel: '50 s · YouTube Short',
    durationIso: 'PT50S',
    uploadDate: '2026-12-31',
    bullets: [
      '80 % hors ligne sur ta clé matérielle Ledger (Chambre Forte)',
      '20 % isolés sur Rabby Wallet avec validation physique obligatoire',
      'Méthode hors ligne pour protéger tes 24 mots sans erreur fatale',
    ],
    ctaLabel: 'Réserver mon appel sécurité',
    ctaHref: '/#reservation',
  },
  defi: {
    youtubeId: '',
    badge: 'Vidéo · 50 sec · DeFi Non-Custodiale',
    title: 'Fais travailler tes stablecoins sans lâcher tes clés privées',
    description:
      'Comprendre les protocoles DeFi audités (Aave, Curve) pour déployer tes stablecoins en auto-garde avec lucidité sur les risques et les taux variables.',
    durationLabel: '51 s · YouTube Short',
    durationIso: 'PT51S',
    uploadDate: '2026-12-31',
    bullets: [
      'Déploiement sur protocoles ouverts, sur-collatéralisés et audités',
      'Liquidité disponible sans blocage, signée sur ta propre clé Ledger',
      'Taux variables non garantis : sélection rigoureuse et cloisonnement du risque',
    ],
    ctaLabel: 'Construire mon architecture DeFi',
    ctaHref: '/#reservation',
  },
  international: {
    youtubeId: '',
    badge: 'Vidéo · 50 sec · Mobilité & Off-Ramp',
    title: 'Utilise tes cryptos à l’étranger sans te faire bloquer',
    description:
      'Comment préparer ta portabilité crypto, séparer dépenses courantes et couloir Off-Ramp, et documenter la traçabilité de tes fonds à l’international comme à l’Île Maurice.',
    durationLabel: '51 s · YouTube Short',
    durationIso: 'PT51S',
    uploadDate: '2026-12-31',
    bullets: [
      'Réserve en stablecoins accessible 24/7 partout dans le monde',
      'Séparation dépenses courantes / couloir bancaire Off-Ramp (EUR, CHF, MUR)',
      'Dossier de traçabilité propre pour éviter tout virement gelé',
    ],
    ctaLabel: 'Réserver mon appel de cadrage',
    ctaHref: '/#reservation',
  },
};
