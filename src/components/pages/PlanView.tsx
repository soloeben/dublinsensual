"use client";

import { Card } from "@heroui/react";
import { BudgetCalculator } from "@/components/BudgetCalculator";
import { ButtonLink, PageHero, Section, SectionHead } from "@/components/ui";
import { hotelMeals, roomRates, stayTerms, venue } from "@/content/venue";

const eur = new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });

export function PlanView() {
  return (
    <>
      <PageHero
        image="plan"
        eyebrow="Plan"
        title="Plan your trip"
        standfirst="Where you will stay, how to get there, and what the weekend is likely to cost you, alone or as a group."
      />

      <Section id="rates">
        <SectionHead eyebrow="Rooms" title="Festival guest rates">
          <p>
            The price per room, per night, bed and breakfast, at the festival rate. Share a room and the cost splits across everyone
            in it. Minimum stay {stayTerms.minimumNights} nights.
          </p>
        </SectionHead>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {roomRates.map((r) => (
            <li key={r.occupancy}>
              <Card className="h-full gap-3 p-6">
                <Card.Header className="gap-1">
                  <Card.Title className="t-display text-2xl">{r.label}</Card.Title>
                  <Card.Description className="t-eyebrow !text-[0.6rem]">Sleeps {r.occupancy}</Card.Description>
                </Card.Header>
                <Card.Content className="gap-1">
                  <p className="text-4xl font-extralight">{eur.format(r.perRoomPerNight)}<span className="ml-1 text-xs text-[#8d86b8]">/ room / night</span></p>
                  {r.occupancy > 1 && <p className="text-sm text-[#f3b6e0]">{eur.format(r.perRoomPerNight / r.occupancy)} per person per night</p>}
                </Card.Content>
              </Card>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-col gap-2 text-sm text-[#c3b9e0]">
          <p>Add meals when you book: lunch {eur.format(hotelMeals.lunch)} per person per day, dinner {eur.format(hotelMeals.dinner)} per person per night. Breakfast is included.</p>
          <p className="text-xs text-[#8d86b8]">{stayTerms.rateNote}</p>
        </div>
      </Section>

      <Section id="budget" tone="veil">
        <SectionHead eyebrow="Budget" title="What will the weekend cost?">
          <p>Choose your group size and how you share rooms, add your flight fare, and set a food budget. Totals update as you go.</p>
        </SectionHead>
        <BudgetCalculator />
      </Section>

      <Section>
        <SectionHead eyebrow="Getting there" title="From the airport to the hotel" />
        <div className="grid gap-5 md:grid-cols-3">
          {venue.transport.map((t) => (
            <Card key={t.mode} className="gap-3 p-7">
              <Card.Title className="t-title text-xl">{t.mode}</Card.Title>
              <Card.Description className="t-prose text-[0.95rem]">{t.detail}</Card.Description>
            </Card>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/venue/" variant="secondary">See the venue</ButtonLink>
          <ButtonLink href="/survey/" variant="ghost">Take the survey</ButtonLink>
        </div>
      </Section>
    </>
  );
}
