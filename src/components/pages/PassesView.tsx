"use client";

import { Alert, Card } from "@heroui/react";
import { ToxicatBanner } from "@/components/ToxicatBanner";
import { ButtonLink, PageHero, Section, SectionHead, StatusChip } from "@/components/ui";
import { passes, passesPage } from "@/content/passes";
import { partnerSlots, partnersNotice } from "@/content/partners";

export function PassesView() {
  return (
    <>
      <PageHero image="passes" eyebrow={passesPage.eyebrow} title={passesPage.title} standfirst={passesPage.standfirst} />

      <Section>
        <Alert status="accent">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title>{passesPage.salesNotice}</Alert.Title>
            <Alert.Description>{passesPage.salesDetail}</Alert.Description>
          </Alert.Content>
        </Alert>

        <div className="mt-12 grid gap-6 md:grid-cols-[1.3fr_1fr]">
          {passes.map((p) => (
            <Card key={p.id} className={`gap-5 p-8 ${p.primary ? "ring-1 ring-[#e16cba]/50" : ""}`}>
              <Card.Header className="gap-3">
                <StatusChip status={p.priceStatus} label="Price to be announced" />
                <Card.Title className="t-display text-3xl">{p.name}</Card.Title>
                <Card.Description className="t-prose">{p.summary}</Card.Description>
              </Card.Header>
              <Card.Content>
                <ul className="flex flex-col gap-3 text-[#c3b9e0]">
                  {p.includes.map((i) => (
                    <li key={i} className="flex gap-3 border-t border-separator pt-3 first:border-t-0 first:pt-0"><span aria-hidden="true" className="text-[#e16cba]">—</span>{i}</li>
                  ))}
                </ul>
              </Card.Content>
            </Card>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/plan/">Estimate your budget</ButtonLink>
        </div>
      </Section>

      <Section className="!py-10 sm:!py-14">
        <ToxicatBanner variant="strip" />
      </Section>

      <Section tone="veil">
        <SectionHead eyebrow="Partners" title="Who stands behind it" />
        <ul className="grid gap-px overflow-hidden rounded-2xl border border-separator bg-[color:var(--separator)] sm:grid-cols-2 lg:grid-cols-4">
          {partnerSlots.map((p) => (
            <li key={p.category} className="flex flex-col gap-2 bg-[#0d1334] px-6 py-7">
              <span className="t-eyebrow !text-[0.6rem]">{p.category}</span>
              <span className="text-lg font-light">{p.name ?? "Reserved"}</span>
              {p.state && <span className="text-xs text-[#8d86b8]">{p.state}</span>}
            </li>
          ))}
        </ul>
        <p className="mt-5 text-sm text-[#8d86b8]">{partnersNotice}</p>
      </Section>
    </>
  );
}
