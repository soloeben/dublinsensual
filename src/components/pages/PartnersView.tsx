"use client";

import { Card } from "@heroui/react";
import { ButtonLink, PageHero, Section, SectionHead } from "@/components/ui";
import { partnerLevels, partnerOpportunities, partnerSlots } from "@/content/partners";
import { site } from "@/content/site";

export function PartnersView() {
  return (
    <>
      <PageHero
        imageSrc="/media/heroes/partners-desktop.webp"
        imageSrcMobile="/media/heroes/partners-mobile.webp"
        eyebrow="Partners"
        title="Partner with the Toxicat Edition"
        standfirst="Dublin Sensual and Toxicat bring dancers together for one residential weekend. Each partnership is built around the real format, your objectives and what the team can confidently deliver."
      >
        <div className="flex flex-wrap gap-3 pt-2">
          <ButtonLink href={`mailto:${site.contact.dsfEmail}?subject=Toxicat%20Edition%20partnership`}>Start a conversation</ButtonLink>
          <ButtonLink href="#opportunities" variant="outline">See opportunities</ButtonLink>
        </div>
      </PageHero>

      <Section>
        <SectionHead eyebrow="Why this weekend" title="A partnership people can feel">
          <p>
            Three nights in one hotel put partners in front of dancers for the whole weekend, not a single session. We do not publish
            unverified audience figures: proposals are built on the actual festival format.
          </p>
        </SectionHead>
        <ul className="grid gap-5 md:grid-cols-3">
          {partnerOpportunities.map((o) => (
            <li key={o.n}>
              <Card className="h-full gap-4 p-7" id={o.n === "01" ? "opportunities" : undefined}>
                <Card.Header className="gap-2">
                  <span className="t-eyebrow">{o.n}</span>
                  <Card.Title className="t-display text-2xl">{o.title}</Card.Title>
                </Card.Header>
                <Card.Content>
                  <ul className="flex flex-col gap-3 text-sm text-[#c3b9e0]">
                    {o.items.map((i) => (<li key={i} className="flex gap-3"><span aria-hidden="true" className="text-[#e16cba]">—</span>{i}</li>))}
                  </ul>
                </Card.Content>
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="veil">
        <SectionHead eyebrow="Levels" title="A clear role for every partner" />
        <ul className="grid gap-px overflow-hidden rounded-2xl border border-separator bg-[color:var(--separator)] md:grid-cols-3">
          {partnerLevels.map((l) => (
            <li key={l.name} className="flex flex-col gap-2 bg-[#0d1334] p-8">
              <span className="t-eyebrow !text-[0.62rem]">{l.name}</span>
              <span className="text-xl font-light">{l.line}</span>
              <span className="text-sm text-[#c3b9e0]">{l.detail}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <SectionHead eyebrow="Current partners" title="Already in the room" />
        <ul className="grid gap-px overflow-hidden rounded-2xl border border-separator bg-[color:var(--separator)] sm:grid-cols-2 lg:grid-cols-4">
          {partnerSlots.map((p) => (
            <li key={p.category} className="flex flex-col gap-2 bg-[#0d1334] px-6 py-7">
              <span className="t-eyebrow !text-[0.6rem]">{p.category}</span>
              <span className="text-lg font-light">{p.name ?? "Reserved"}</span>
              {p.state && <span className="text-xs text-[#8d86b8]">{p.state}</span>}
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="veil" className="!pb-28">
        <div className="smoke rounded-[2rem] border border-white/10 px-7 py-14 text-center sm:px-16">
          <p className="t-eyebrow mb-4">Let&apos;s talk</p>
          <h2 className="t-display mx-auto max-w-2xl text-3xl sm:text-4xl">Tell us what success looks like</h2>
          <p className="t-prose mx-auto mt-5">The team will shape a proposal around fit, available inventory, deliverables and budget.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href={`mailto:${site.contact.dsfEmail}`}>{site.contact.dsfEmail}</ButtonLink>
            <ButtonLink href={`mailto:${site.contact.toxicatEmail}`} variant="outline">{site.contact.toxicatEmail}</ButtonLink>
            <ButtonLink href={site.contact.whatsapp} variant="ghost" external>WhatsApp ↗</ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
