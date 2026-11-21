"use client";

import { Link, Separator } from "@heroui/react";
import { nav, site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="relative mt-10 border-t border-separator bg-[#080c20]/80">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="flex flex-col gap-4">
          <p className="text-xl font-light uppercase tracking-[0.22em]">Dublin Sensual</p>
          <p className="-mt-2 text-[0.62rem] font-medium uppercase tracking-[0.5em] text-[#e16cba]">Toxicat Edition</p>
          <p className="t-prose mt-2 text-sm">{site.dates} · {site.venueName}, {site.place}</p>
          <p className="t-eyebrow mt-2">Stay untamed.</p>
        </div>

        <nav aria-label="Footer" className="flex flex-col gap-3">
          <p className="t-eyebrow mb-1">Explore</p>
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="w-fit text-sm text-[#c3b9e0] no-underline hover:text-white">{n.label}</Link>
          ))}
          <Link href="/survey/" className="w-fit text-sm text-[#f3b6e0] no-underline hover:text-white">Festival survey</Link>
        </nav>

        <div className="flex flex-col gap-3 text-sm">
          <p className="t-eyebrow mb-1">Contact</p>
          <Link href={`mailto:${site.contact.dsfEmail}`} className="w-fit text-[#c3b9e0] no-underline hover:text-white">{site.contact.dsfEmail}</Link>
          <Link href={`mailto:${site.contact.toxicatEmail}`} className="w-fit text-[#c3b9e0] no-underline hover:text-white">{site.contact.toxicatEmail}</Link>
          <Link href={site.contact.instagram} target="_blank" rel="noopener noreferrer" className="w-fit text-[#c3b9e0] no-underline hover:text-white">Instagram {site.contact.instagramHandle} ↗</Link>
          <Link href={site.contact.toxicatSite} target="_blank" rel="noopener noreferrer" className="w-fit text-[#c3b9e0] no-underline hover:text-white">toxicat.club ↗</Link>
        </div>
      </div>
      <Separator className="opacity-60" />
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-5 py-6 text-xs text-[#8d86b8] sm:flex-row sm:justify-between sm:px-8">
        <span>© 2026 Dublin Sensual Festival · Toxicat Limited · Dublin, Ireland</span>
        <span>Dates, venue and programme are the current plan; passes are not on sale.</span>
      </div>
    </footer>
  );
}
