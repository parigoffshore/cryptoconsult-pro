'use client';

import type { ReactNode } from 'react';
import { trackEvent } from '@/lib/analytics';

interface OfferCtaLinkProps {
  href: string;
  offerName: string;
  className?: string;
  children: ReactNode;
}

export default function OfferCtaLink({
  href,
  offerName,
  className,
  children,
}: OfferCtaLinkProps) {
  return (
    <a
      href={href}
      className={className}
      onClick={() => trackEvent('offer_cta_click', { offer_name: offerName })}
    >
      {children}
    </a>
  );
}
