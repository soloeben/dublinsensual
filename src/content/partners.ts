/** Named partners and reserved slots. A slot without a name is reserved, not empty. */
export const partnerSlots: readonly { category: string; name?: string; state?: string; href?: string }[] = [
  { category: "Edition partner", name: "Toxicat", href: "https://toxicat.club" },
  { category: "Accommodation", name: "CityNorth Hotel", state: "Venue", href: "https://www.citynorthhotel.com" },
  { category: "Apparel", name: "Toxicat.Club", href: "https://toxicat.club" },
  { category: "Hydration" },
];

export const partnersNotice = "The remaining partner slots are reserved.";

export const partnerOpportunities = [
  {
    n: "01", title: "Brand visibility",
    items: ["Website and digital asset placement", "Printed collateral where agreed", "Appropriate on-site brand presence"],
  },
  {
    n: "02", title: "Activation",
    items: ["Product sampling or a guest touchpoint", "On-site activation space where suitable", "Custom concepts aligned with the festival"],
  },
  {
    n: "03", title: "Digital + community",
    items: ["Social media features and festival communications", "Year-round visibility through the weekly non-alcoholic socials of Quedadas Salseras"],
  },
] as const;

export const partnerLevels = [
  { name: "Title", line: "Presented-by visibility", detail: "A lead partnership built with the organisers." },
  { name: "Supporting", line: "Strong festival presence", detail: "Visibility and agreed guest touchpoints." },
  { name: "Experience", line: "Own a useful moment", detail: "Suitable for travel, wellness, hospitality and lifestyle." },
] as const;
