"use client";

import { Accordion, Card } from "@heroui/react";
import { PageHero, Section, SectionHead, StatusChip } from "@/components/ui";
import { faqs, infoEntries, infoPage } from "@/content/info";

export function InfoView() {
  return (
    <>
      <PageHero imageSrc="/images/editorial/community.jpg" eyebrow={infoPage.eyebrow} title={infoPage.title} standfirst={infoPage.standfirst} />

      <Section>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {infoEntries.map((e) => (
            <Card key={e.id} className="min-w-0 gap-3 p-7">
              <Card.Header className="flex-row items-start justify-between gap-4">
                <Card.Title className="t-display min-w-0 break-words text-xl sm:text-2xl">{e.heading}</Card.Title>
                <StatusChip status={e.status} />
              </Card.Header>
              <Card.Content>
                <p className="t-prose text-[0.95rem]">{e.body}</p>
              </Card.Content>
            </Card>
          ))}
        </div>
      </Section>

      <Section tone="veil" id="faq">
        <SectionHead eyebrow="FAQ" title="Questions, answered honestly" />
        <Accordion variant="surface" className="w-full">
          {faqs.map((f, i) => (
            <Accordion.Item key={f.q} id={`faq-${i}`}>
              <Accordion.Heading>
                <Accordion.Trigger className="gap-4 text-left text-lg font-light">
                  <span className="flex-1">{f.q}</span>
                  <StatusChip status={f.status} />
                  <Accordion.Indicator />
                </Accordion.Trigger>
              </Accordion.Heading>
              <Accordion.Panel>
                <Accordion.Body className="t-prose">{f.a}</Accordion.Body>
              </Accordion.Panel>
            </Accordion.Item>
          ))}
        </Accordion>
      </Section>
    </>
  );
}
