"use client";

import { ButtonLink, Eyebrow } from "@/components/ui";
import { site } from "@/content/site";

const BANNER = "/media/toxicat/banner.webp";
const PORTRAIT = "/media/heroes/partners-mobile.webp";

/**
 * Edition-partner advertisement for Toxicat (toxicat.club, streetwear for dancers).
 * Labelled as a partner, links out, and makes no offer or price claim.
 *  - "feature": a large banner with the campaign photo.
 *  - "strip": a compact horizontal banner with the portrait crop.
 */
export function ToxicatBanner({ variant = "feature" }: { variant?: "feature" | "strip" }) {
  if (variant === "strip") {
    return (
      <aside aria-label="Toxicat, edition partner" className="smoke flex flex-col overflow-hidden rounded-3xl border border-white/10 sm:flex-row sm:items-stretch">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={PORTRAIT} alt="" loading="lazy" className="h-44 w-full object-cover object-top sm:h-auto sm:w-48 sm:shrink-0" />
        <div className="flex flex-1 flex-col items-start justify-between gap-5 p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="flex flex-col gap-2">
            <Eyebrow>Edition partner</Eyebrow>
            <p className="t-display text-2xl sm:text-3xl">Dress for the floor</p>
            <p className="t-prose text-sm">Toxicat makes high quality streetwear for dancers. Wear the weekend.</p>
          </div>
          <ButtonLink href={site.contact.toxicatSite} external variant="outline" className="shrink-0">Shop Toxicat ↗</ButtonLink>
        </div>
      </aside>
    );
  }

  return (
    <aside aria-label="Toxicat, edition partner" className="grid overflow-hidden rounded-3xl border border-white/10 bg-[#0d1334] lg:grid-cols-[1fr_1.15fr]">
      <div className="flex flex-col justify-center gap-5 p-7 sm:p-12">
        <Eyebrow>Edition partner</Eyebrow>
        <h2 className="t-display text-3xl sm:text-5xl">Toxicat</h2>
        <p className="text-xl font-light leading-snug text-[#efe7fb] sm:text-2xl">High quality streetwear for dancers.</p>
        <p className="t-prose text-[0.95rem]">
          Toxicat is the partner behind this edition. Tees, hoodies and crop tops made to move in, from the dance floor to the
          late social.
        </p>
        <div className="pt-2">
          <ButtonLink href={site.contact.toxicatSite} external>Shop Toxicat ↗</ButtonLink>
        </div>
      </div>
      <div className="min-h-64 lg:min-h-[26rem]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={BANNER} alt="Two dancers wearing Toxicat black tees at night" loading="lazy" className="h-full w-full object-cover object-top" />
      </div>
    </aside>
  );
}
