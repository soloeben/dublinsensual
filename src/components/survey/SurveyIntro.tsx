"use client";

import { Card, Chip } from "@heroui/react";
import { Eyebrow } from "@/components/ui";

const RATES = [
  ["Private room", "≈ €435"],
  ["Share with 1 other person", "≈ €240"],
  ["Share with 2 other people", "≈ €175"],
  ["Share with 3 other people", "≈ €140"],
] as const;

export function SurveyIntro() {
  return (
    <header className="hero-screen smoke relative isolate flex flex-col justify-center overflow-hidden border-b border-separator">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 pb-16 pt-16 sm:px-8 lg:grid-cols-[1.25fr_.75fr] lg:gap-16">
        <div className="flex flex-col gap-5">
          <Chip variant="soft" color="accent" className="w-fit uppercase tracking-[0.12em]">
            Proposed concept · Not a confirmed festival · February 2028
          </Chip>
          <Eyebrow>Dublin Sensual · Toxicat Edition</Eyebrow>
          <h1 className="t-display max-w-[18ch] text-4xl sm:text-6xl">One hotel. One unforgettable festival weekend.</h1>
          <p className="text-xl font-light leading-snug text-[#efe7fb] sm:text-2xl">
            What if we brought the full international dance festival experience to Ireland — all under one roof?
          </p>
          <p className="t-prose">
            We’re exploring a three-night, all-in-one festival at CityNorth Hotel in County Meath in February 2028. Imagine a full weekend of bachata, salsa, international social dancers, quality instructors, workshops, shows and unforgettable parties — with everyone staying together in the same hotel. No travelling between venues. More time to dance, connect and enjoy the experience.
          </p>
          <p className="t-prose">
            Our planning ambition is to bring approximately 100 international guest/social dancers. This is an ambition only: no guest dancers are confirmed.
          </p>
          <p className="max-w-[62ch] font-semibold leading-relaxed">
            We’re especially interested in hearing from Dublin dancers. Would you travel to Meath and stay at the hotel for the full festival? Help us decide if we should make this happen.
          </p>
          <p className="text-sm text-[#c3b9e0]">
            <a className="font-bold text-[#f3b6e0] no-underline hover:underline" href="#survey">Start the survey ↓</a> · about 5 minutes, and questions that don’t apply to you are skipped.
          </p>
        </div>

        <Card className="gap-4 self-start p-6" aria-labelledby="stay-h">
          <Card.Header className="gap-2">
            <Card.Title id="stay-h" className="t-display text-2xl text-[#f3b6e0]">Stay where the festival happens</Card.Title>
            <Card.Description className="t-prose text-[0.92rem]">
              Spend the whole weekend with the dance community. Accommodation is available in different room-sharing arrangements, with breakfast included.
            </Card.Description>
          </Card.Header>
          <Card.Content>
            <ul className="m-0 list-none divide-y divide-[color:var(--separator)] border-y border-separator p-0">
              {RATES.map(([name, price]) => (
                <li key={name} className="flex items-baseline justify-between gap-4 py-3">
                  <span className="text-[0.95rem]">{name}</span>
                  <span className="text-2xl font-extralight">{price}</span>
                </li>
              ))}
            </ul>
          </Card.Content>
          <Card.Footer>
            <p className="text-xs leading-relaxed text-[#8d86b8]">
              All prices are per person for three nights, with breakfast included. Festival passes not included. Estimates based on the hotel’s quotation; final prices and room availability remain subject to confirmation.
            </p>
          </Card.Footer>
        </Card>
      </div>
    </header>
  );
}
