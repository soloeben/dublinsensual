import type { Status } from "@/lib/status";

/**
 * INFORMATIONAL ONLY. There is no checkout, no payment and no price on this site.
 * No price, release date, tier count or availability claim is invented.
 */
export interface Pass {
  id: "full" | "party";
  name: string;
  primary: boolean;
  summary: string;
  includes: readonly string[];
  priceStatus: Status;
}

export const passes: readonly Pass[] = [
  {
    id: "full", name: "Full Pass", primary: true,
    summary: "Workshops and socials across all three nights. The complete weekend, for people who came to train as well as dance.",
    includes: ["Workshop access, all three days", "Entry to every social", "Performance nights"],
    priceStatus: "tbc",
  },
  {
    id: "party", name: "Party Pass", primary: false,
    summary: "Socials and performance nights only. No workshop access.",
    includes: ["Entry to every social", "Performance nights"],
    priceStatus: "tbc",
  },
];

export const passesPage = {
  eyebrow: "Passes",
  title: "Two ways in",
  standfirst: "Two pass types are planned. Neither is on sale yet, and no price has been set.",
  salesNotice: "Pass sales are not open and this site cannot take payment.",
  salesDetail:
    "Prices, release dates and the number of passes at each stage have not been decided. The survey is how you tell us what would work for you.",
} as const;
