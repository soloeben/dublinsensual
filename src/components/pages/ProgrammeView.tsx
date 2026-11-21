"use client";

import { Timeline } from "@heroui-pro/react/timeline";
import { Alert, Card } from "@heroui/react";
import { PageHero, Section, SectionHead, StatusChip } from "@/components/ui";
import { nights, pillars, programmePage } from "@/content/programme";

export function ProgrammeView() {
  return (
    <>
      <PageHero imageSrc="/media/heroes/programme.jpg" eyebrow={programmePage.eyebrow} title={programmePage.title} standfirst={programmePage.standfirst} />

      <Section className="!pb-4">
        <Alert status="warning">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title>Times not confirmed</Alert.Title>
            <Alert.Description>{programmePage.timingNotice}</Alert.Description>
          </Alert.Content>
        </Alert>
      </Section>

      <Section>
        <SectionHead eyebrow="The nights" title="How each night is shaped" />
        <div className="grid gap-6 lg:grid-cols-3">
          {nights.map((n) => (
            <Card key={n.id} className="gap-6 p-7">
              <Card.Header className="gap-2">
                <div className="flex items-start justify-between">
                  <span className="text-6xl font-extralight text-[#e16cba]">{n.ordinal}</span>
                  <StatusChip status={n.status} />
                </div>
                <Card.Title className="t-display text-3xl">{n.day}</Card.Title>
                <Card.Description className="t-eyebrow">{n.date} · {n.character}</Card.Description>
              </Card.Header>
              <Card.Content>
                <Timeline size="sm">
                  {n.blocks.map((b) => (
                    <Timeline.Item key={b.kind + b.detail}>
                      <Timeline.Rail><Timeline.Marker /><Timeline.Connector /></Timeline.Rail>
                      <Timeline.Content>
                        <p className="text-sm font-medium uppercase tracking-[0.18em]">{b.kind}</p>
                        <p className="mt-1 text-sm text-[#c3b9e0]">{b.detail}</p>
                      </Timeline.Content>
                    </Timeline.Item>
                  ))}
                </Timeline>
              </Card.Content>
            </Card>
          ))}
        </div>
        <p className="mt-6 text-sm text-[#8d86b8]">Monday 14 February is check-out and departures.</p>
      </Section>

      <Section tone="veil">
        <SectionHead eyebrow="Pillars" title="What the weekend is made of" />
        <ul className="grid gap-px overflow-hidden rounded-2xl bg-[color:var(--separator)] sm:grid-cols-2">
          {pillars.map((p) => (
            <li key={p.id} className="flex flex-col gap-2 bg-[#0d1334] p-8">
              <h3 className="t-title text-2xl">{p.label}</h3>
              <p className="t-prose text-[0.95rem]">{p.line}</p>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
