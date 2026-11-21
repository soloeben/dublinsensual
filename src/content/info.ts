import type { Status } from "@/lib/status";

export interface InfoEntry { id: string; heading: string; body: string; status: Status }

export const infoEntries: readonly InfoEntry[] = [
  {
    id: "dates", heading: "Dates",
    body: "Friday 11 to Monday 14 February 2028: three nights, with check-out on the Monday.",
    status: "confirmed",
  },
  {
    id: "venue", heading: "Venue",
    body: "CityNorth Hotel & Conference Centre in Gormanston, Co. Meath: a four-star hotel with 128 bedrooms, 20 km north of Dublin Airport on the M1. Everything happens in one main hall, the 540 m² Somerville Suite.",
    status: "confirmed",
  },
  {
    id: "travel", heading: "Travel",
    body: "From Dublin Airport the hotel is 20 km by road, with fixed-fare partner taxis. From the city, Matthews Coaches route 910 takes about 27 minutes (€10 single, €15 return). Gormanston rail station and the Bus Éireann 101 stop are 4 km away. Residents park free.",
    status: "provisional",
  },
  {
    id: "accommodation", heading: "Accommodation",
    body: "Festival rooms at the hotel are bed and breakfast, from €144 a night for a single to €186 for a room of four, with a three-night minimum. Full rates and a budget calculator that splits the cost across your group are on the Plan page.",
    status: "provisional",
  },
  {
    id: "accessibility", heading: "Accessibility",
    body: "Step-free access, seating and quiet space are part of how the weekend is planned. The hotel has five accessible bedrooms. If you have an access requirement, contact us and it will shape the arrangements.",
    status: "provisional",
  },
  {
    id: "contact", heading: "Contact",
    body: "For artist, partner, press and access enquiries, email the address in the footer. Both organisers monitor their inbox.",
    status: "confirmed",
  },
];

export interface Faq { q: string; a: string; status: Status }

export const faqs: readonly Faq[] = [
  { q: "What is the Toxicat Edition?", a: "Dublin Sensual and Toxicat are joining forces. The Toxicat Edition is a partnership weekend that brings Dublin Sensual's community and Toxicat's late-night, floor-first approach together under one roof.", status: "confirmed" },
  { q: "When and where is it?", a: "11 to 14 February 2028 at CityNorth Hotel & Conference Centre, Gormanston, Co. Meath, 20 km north of Dublin Airport.", status: "confirmed" },
  { q: "Who is teaching or performing?", a: "Nobody has been announced. Artists and DJs are published as they are signed, not before.", status: "tbc" },
  { q: "How much is a pass, and when do they go on sale?", a: "No price has been set and no release date has been fixed. Sales are not open, and this site cannot take payment. The survey helps us decide what works for dancers.", status: "tbc" },
  { q: "Do I have to stay at the hotel?", a: "No. The festival is built around staying together, but you can attend and travel home or stay nearby. The survey asks what you would prefer.", status: "provisional" },
  { q: "Is this part of a qualifier or a wider competition circuit?", a: "No qualifier or competition affiliation has been agreed. Any such status would be stated here explicitly, with the governing body named.", status: "tbc" },
  { q: "How large is the event?", a: "It is planned as a focused residential weekend rather than a mass-capacity festival. The exact capacity is not published.", status: "provisional" },
];

export const infoPage = {
  eyebrow: "Information",
  title: "What is known, and what is not",
  standfirst: "This page is kept deliberately honest: unconfirmed items are marked rather than guessed.",
} as const;
