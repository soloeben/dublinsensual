"use client";

import { Card, Chip, Link } from "@heroui/react";
import { PageHero, Section, SectionHead } from "@/components/ui";
import { SealedFrame } from "@/components/Sealed";
import { ToxicatBanner } from "@/components/ToxicatBanner";
import { archive, artistSlots, artistsPage, guestSlotCount, headline } from "@/content/artists";

export function ArtistsView() {
  return (
    <>
      <PageHero image="artists" eyebrow={artistsPage.eyebrow} title={artistsPage.title} standfirst={artistsPage.standfirst} />

      <Section>
        <SectionHead eyebrow="Headline" title="One name, held back" />
        <div className="grid items-stretch gap-6 lg:grid-cols-[1.2fr_1fr]">
          <SealedFrame label={headline.label} role="Headline" aspect="aspect-[16/10]" />
          <div className="flex flex-col justify-center gap-4">
            <p className="t-prose">
              The weekend is built around a compact billing: a headline artist, a small group of artist couples and soloists,
              and DJs for the late socials. Each name is published as it is signed.
            </p>
            <p className="t-prose">Follow {" "}
              <Link href="https://www.instagram.com/dsf_ireland/" target="_blank" rel="noopener noreferrer" className="text-[#f3b6e0]">@dsf_ireland</Link>
              {" "}for the first announcements.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="veil">
        <SectionHead eyebrow="Artists and DJs" title="Reserved places" />
        <ul className="grid grid-cols-2 gap-5 md:grid-cols-4">
          {artistSlots.map((a) => (
            <li key={a.id}><SealedFrame label={a.label} role={a.role} aspect={a.role === "DJ" ? "aspect-square" : "aspect-[3/4]"} /></li>
          ))}
        </ul>
      </Section>

      <Section className="!py-12 sm:!py-16">
        <ToxicatBanner />
      </Section>

      <Section>
        <SectionHead eyebrow="Invited guest dancers" title="A floor full of invited dancers">
          <p>An invited international contingent is planned across all three nights. Names and cities appear once an invitation is accepted.</p>
        </SectionHead>
        <ul className="-mx-5 flex snap-x gap-4 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8" aria-label="Reserved guest dancer places">
          {Array.from({ length: guestSlotCount }, (_, i) => (
            <li key={i} className="w-36 shrink-0 snap-start">
              <SealedFrame label={`Guest ${String(i + 1).padStart(2, "0")}`} aspect="aspect-[3/4]" className="!p-3" />
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="veil">
        <SectionHead eyebrow="From previous editions" title="Faces that shaped the floor">
          <p>These artists appeared at previous Dublin Sensual editions. They are not the 2028 line-up.</p>
        </SectionHead>
        <ul className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-5">
          {archive.map((a) => (
            <li key={a.name}>
              <Card className="h-full overflow-hidden !p-0">
                <div className="relative aspect-[4/5] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={a.photo} alt={a.name} loading="lazy" className="h-full w-full object-cover" />
                </div>
                <Card.Content className="gap-2 p-4">
                  <Chip size="sm" variant="secondary" className="w-fit tracking-[0.14em] uppercase">{a.discipline}</Chip>
                  <p className="text-base font-light">{a.name}</p>
                  <Link href={a.instagram} target="_blank" rel="noopener noreferrer" className="w-fit text-xs text-[#f3b6e0] no-underline hover:text-white">Instagram ↗</Link>
                </Card.Content>
              </Card>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
