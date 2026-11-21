"use client";

import { Card, Chip } from "@heroui/react";
import { ButtonLink, Eyebrow, Section, SectionHead, StatusChip } from "@/components/ui";
import { manifesto, site } from "@/content/site";
import { nights, pillars } from "@/content/programme";
import { passes } from "@/content/passes";
import { partnerSlots } from "@/content/partners";
import { hotelGallery, venue } from "@/content/venue";

/* ------------------------------------------------------------------ Hero */
export function Hero() {
  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <picture>
          <source media="(max-width: 767px)" type="image/avif" srcSet="/media/heroes/hero_mobile-30be9102-828.avif 828w, /media/heroes/hero_mobile-30be9102-941.avif 941w" sizes="100vw" />
          <source media="(max-width: 767px)" type="image/webp" srcSet="/media/heroes/hero_mobile-30be9102-828.webp 828w, /media/heroes/hero_mobile-30be9102-941.webp 941w" sizes="100vw" />
          <source type="image/avif" srcSet="/media/heroes/hero_desktop-de138721-828.avif 828w, /media/heroes/hero_desktop-de138721-1280.avif 1280w, /media/heroes/hero_desktop-de138721-1672.avif 1672w" sizes="100vw" />
          <source type="image/webp" srcSet="/media/heroes/hero_desktop-de138721-828.webp 828w, /media/heroes/hero_desktop-de138721-1280.webp 1280w, /media/heroes/hero_desktop-de138721-1672.webp 1672w" sizes="100vw" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/heroes/hero_desktop.jpg" alt="" className="h-full w-full object-cover object-[62%_30%]" fetchPriority="high" decoding="async" />
        </picture>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,15,38,0.55)_0%,rgba(10,15,38,0)_30%,rgba(10,15,38,0.25)_62%,rgba(10,15,38,0.95)_100%)]" />
        <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(10,15,38,0.8)_0%,rgba(10,15,38,0.25)_55%,transparent_80%)] md:block" />
      </div>

      <p className="pt-28 text-center text-[0.8rem] font-light uppercase tracking-[0.7em] text-[#efe7fb] sm:pt-32 sm:text-sm">
        Stay untamed.
      </p>

      <div className="mx-auto mt-auto flex w-full max-w-6xl flex-col gap-6 px-5 pb-14 pt-24 sm:px-8 sm:pb-20">
        <div className="flex flex-col gap-3 sm:gap-4">
          <p className="text-[0.78rem] font-light uppercase tracking-[0.42em] text-[#efe7fb] sm:text-lg sm:tracking-[0.5em]">{site.dates}</p>
          <h1 className="t-display text-[2.6rem] sm:text-7xl lg:text-8xl">Dublin Sensual</h1>
          <p className="text-[0.72rem] font-medium uppercase tracking-[0.6em] text-[#e16cba] sm:text-base">{site.edition}</p>
        </div>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="text-[#efe7fb]">
            <p className="text-sm font-light uppercase tracking-[0.3em] sm:text-base">{site.venueName}</p>
            <p className="mt-1 text-[0.68rem] font-light uppercase tracking-[0.3em] text-[#c3b9e0]">{site.place}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/survey/">Take the survey</ButtonLink>
            <ButtonLink href="/plan/" variant="outline">Plan your trip</ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------- Partnership */
export function Partnership() {
  return (
    <Section id="intent">
      <div className="grid items-start gap-14 lg:grid-cols-[1fr_1.1fr]">
        <div className="flex flex-col gap-6">
          <Eyebrow>The partnership</Eyebrow>
          <h2 className="t-display text-3xl sm:text-5xl">Two Dublin dance names. One weekend.</h2>
          <p className="t-prose">
            Dublin Sensual brings its community, its floor and years of Dublin dancing. Toxicat brings a late-night,
            floor-first point of view. Together they take one hotel in County Meath for three nights of bachata and salsa,
            with everyone staying under the same roof.
          </p>
          <p className="t-prose">
            No travelling between venues. More time to dance, connect and stay on the floor until the last song.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <ButtonLink href="/programme/" variant="secondary">See the programme</ButtonLink>
            <ButtonLink href="/info/" variant="ghost">Know before you go</ButtonLink>
          </div>
        </div>

        <ul className="flex flex-col gap-1 lg:pt-10" aria-label="Manifesto">
          {manifesto.map((line, i) => (
            <li key={line} className="border-t border-separator py-6 first:border-t-0 sm:py-8">
              <span className="t-eyebrow mb-3 block">{String(i + 1).padStart(2, "0")}</span>
              <span className="t-title block text-2xl sm:text-4xl">{line}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/* --------------------------------------------------------------- Pillars */
export function Pillars() {
  return (
    <Section id="structure" tone="veil">
      <SectionHead eyebrow="The structure" title="Built around the floor">
        <p>Four things hold the weekend together.</p>
      </SectionHead>
      <div className="grid gap-5 sm:grid-cols-2">
        {pillars.map((p, i) => (
          <Card key={p.id} className="gap-4 p-7">
            <Card.Header className="gap-3">
              <span className="t-eyebrow">{String(i + 1).padStart(2, "0")}</span>
              <Card.Title className="t-title text-2xl">{p.label}</Card.Title>
            </Card.Header>
            <Card.Content>
              <p className="t-prose text-[0.95rem]">{p.line}</p>
            </Card.Content>
          </Card>
        ))}
      </div>
    </Section>
  );
}

/* ---------------------------------------------------------------- Nights */
export function Nights() {
  return (
    <Section id="nights">
      <SectionHead eyebrow="The nights" title="Friday to Sunday, then home" />
      <div className="grid gap-5 md:grid-cols-3">
        {nights.map((n) => (
          <Card key={n.id} className="gap-5 p-7">
            <Card.Header className="gap-2">
              <div className="flex items-start justify-between">
                <span className="text-5xl font-extralight text-[#e16cba]">{n.ordinal}</span>
                <StatusChip status={n.status} />
              </div>
              <Card.Title className="t-display mt-2 text-2xl">{n.day}</Card.Title>
              <Card.Description className="t-eyebrow">{n.date} · {n.character}</Card.Description>
            </Card.Header>
            <Card.Content className="flex flex-wrap gap-2">
              {n.blocks.map((b) => (
                <Chip key={b.kind + b.detail} variant="secondary" size="sm" className="tracking-[0.12em] uppercase">{b.kind}</Chip>
              ))}
            </Card.Content>
            <Card.Footer>
              <p className="text-xs text-[#8d86b8]">Times to be announced.</p>
            </Card.Footer>
          </Card>
        ))}
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ Stay */
export function Stay() {
  const photo = hotelGallery[0].photo;
  return (
    <Section id="stay" tone="veil">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div className="duotone relative aspect-[4/3] overflow-hidden rounded-3xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" className="h-full w-full object-cover" />
        </div>
        <div className="flex flex-col gap-6">
          <Eyebrow>The venue</Eyebrow>
          <h2 className="t-display text-3xl sm:text-5xl">{venue.shortName}</h2>
          <p className="t-prose">{venue.summary}</p>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
            {venue.highlights.map((h) => (
              <div key={h.label} className="border-t border-separator pt-3">
                <dt className="t-eyebrow !text-[0.6rem]">{h.label}</dt>
                <dd className="mt-1 text-2xl font-light">{h.value}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap gap-3 pt-2">
            <ButtonLink href="/venue/" variant="secondary">Explore the venue</ButtonLink>
            <ButtonLink href="/plan/" variant="ghost">Rooms and budget</ButtonLink>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ---------------------------------------------------------------- Passes */
export function PassesTeaser() {
  return (
    <Section id="passes">
      <SectionHead eyebrow="Passes" title="Two ways in">
        <p>Passes are not on sale and no price is set. This is the shape they are planned to take.</p>
      </SectionHead>
      <div className="grid gap-5 md:grid-cols-[1.25fr_1fr]">
        {passes.map((p) => (
          <Card key={p.id} className={`gap-4 p-7 ${p.primary ? "ring-1 ring-[#e16cba]/50" : ""}`}>
            <Card.Header className="gap-2">
              <div className="flex items-center justify-between">
                <Card.Title className="t-display text-2xl">{p.name}</Card.Title>
                <StatusChip status={p.priceStatus} label="Price to be announced" />
              </div>
              <Card.Description className="t-prose text-[0.95rem]">{p.summary}</Card.Description>
            </Card.Header>
            <Card.Content>
              <ul className="flex flex-col gap-2 text-sm text-[#c3b9e0]">
                {p.includes.map((i) => (
                  <li key={i} className="flex gap-3"><span aria-hidden="true" className="text-[#e16cba]">—</span>{i}</li>
                ))}
              </ul>
            </Card.Content>
          </Card>
        ))}
      </div>
      <div className="mt-8"><ButtonLink href="/passes/" variant="ghost">How passes will work →</ButtonLink></div>
    </Section>
  );
}

/* ---------------------------------------------------------- Survey band */
export function SurveyBand() {
  return (
    <Section id="survey-cta" className="!py-16 sm:!py-24">
      <div className="smoke relative overflow-hidden rounded-[2rem] border border-white/10 px-7 py-14 text-center sm:px-16 sm:py-20">
        <Eyebrow className="mb-5">Help us shape it</Eyebrow>
        <h2 className="t-display mx-auto max-w-3xl text-3xl sm:text-5xl">Would you join a full dance weekend in one hotel?</h2>
        <p className="t-prose mx-auto mt-6 max-w-xl">
          A five-minute survey. Tell us where you would travel from, how you would stay and what would make it worth coming.
        </p>
        <div className="mt-9 flex justify-center"><ButtonLink href="/survey/">Take the survey</ButtonLink></div>
      </div>
    </Section>
  );
}

/* -------------------------------------------------------------- Partners */
export function PartnersRow() {
  return (
    <Section id="partners" className="!pt-0">
      <Eyebrow className="mb-8 text-center">Partners</Eyebrow>
      <ul className="grid gap-px overflow-hidden rounded-2xl border border-separator bg-[color:var(--separator)] sm:grid-cols-2 lg:grid-cols-4">
        {partnerSlots.map((p) => (
          <li key={p.category} className="flex flex-col gap-2 bg-[#0d1334] px-6 py-7">
            <span className="t-eyebrow !text-[0.6rem]">{p.category}</span>
            <span className="text-lg font-light">{p.name ?? "Reserved"}</span>
            {p.state && <span className="text-xs text-[#8d86b8]">{p.state}</span>}
          </li>
        ))}
      </ul>
      <p className="mt-6 text-center text-sm text-[#8d86b8]">The remaining partner slots are reserved. <a href="/partners/" className="text-[#f3b6e0] no-underline hover:text-white">Partner with us →</a></p>
    </Section>
  );
}
