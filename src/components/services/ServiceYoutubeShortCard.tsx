"use client";

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, ExternalLink, Play } from 'lucide-react';
import { SERVICE_VIDEOS, type ServiceVideoKey } from '@/lib/serviceVideos';

export default function ServiceYoutubeShortCard({
  serviceKey,
}: {
  serviceKey: ServiceVideoKey;
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const video = SERVICE_VIDEOS[serviceKey];
  const ytId = video?.youtubeId?.trim();

  if (!ytId) {
    return null;
  }

  const thumbnailUrl =
    video.posterUrl || `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg`;
  const embedUrl = `https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0&playsinline=1`;
  const watchUrl = `https://www.youtube.com/shorts/${ytId}`;

  const videoJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: video.title,
    description: video.description,
    thumbnailUrl: [thumbnailUrl],
    uploadDate: video.uploadDate,
    duration: video.durationIso,
    embedUrl: `https://www.youtube.com/embed/${ytId}`,
    contentUrl: watchUrl,
    author: { '@id': 'https://cryptoconsult.me/#david-birota' },
    publisher: { '@id': 'https://cryptoconsult.me/#organization' },
  };

  return (
    <section
      aria-label={video.title}
      className="onyx-card rounded-2xl border-2 border-[#D4AF37]/70 p-6 sm:p-8"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(videoJsonLd) }}
      />
      <div className="grid gap-8 md:grid-cols-[260px_1fr] items-center">
        {/* Cadre vertical 9:16 façade YouTube */}
        <div className="mx-auto w-full max-w-[260px]">
          <div className="relative aspect-[9/16] w-full overflow-hidden rounded-2xl border-2 border-[#D4AF37]/60 bg-[#0A0A0A] shadow-2xl">
            {isPlaying ? (
              <iframe
                src={embedUrl}
                title={video.title}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            ) : (
              <button
                type="button"
                onClick={() => setIsPlaying(true)}
                aria-label={`Lancer la vidéo : ${video.title}`}
                className="group relative h-full w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                <img
                  src={thumbnailUrl}
                  alt={video.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/85 via-[#0A0A0A]/25 to-transparent" />
                <span className="absolute top-3 left-3 rounded-full border border-[#D4AF37]/60 bg-[#0A0A0A]/85 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-[#D4AF37]">
                  {video.durationLabel}
                </span>
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#D4AF37] text-[#0A0A0A] shadow-[0_0_30px_rgba(212,175,55,0.55)] transition-transform duration-200 group-hover:scale-110">
                    <Play className="h-7 w-7 fill-current ml-1" aria-hidden="true" />
                  </span>
                </span>
                <span className="absolute bottom-3 inset-x-3 text-center text-[11px] font-bold uppercase tracking-wider text-white">
                  Cliquer pour lire la vidéo
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Colonne droite : résumé + points clés + CTA */}
        <div className="space-y-5">
          <div className="space-y-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/60 bg-[#D4AF37]/15 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-[#D4AF37]">
              {video.badge}
            </span>
            <h2 className="font-headline text-2xl sm:text-3xl font-bold text-white leading-snug">
              {video.title}
            </h2>
            <p className="text-sm text-gray-300 leading-relaxed">
              {video.description}
            </p>
          </div>

          <ul className="space-y-2.5 text-sm text-gray-200">
            {video.bullets.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle2
                  className="h-4 w-4 text-[#D4AF37] shrink-0 mt-1"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href={video.ctaHref}
              className="btn-gold-primary inline-flex items-center gap-2 rounded-lg px-5 py-3 text-xs font-black uppercase tracking-wider shadow-md"
            >
              {video.ctaLabel} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={watchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4AF37]/40 bg-[#141418] px-4 py-3 text-xs font-bold text-gray-200 transition hover:border-[#D4AF37] hover:text-[#D4AF37]"
            >
              Voir sur YouTube <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
