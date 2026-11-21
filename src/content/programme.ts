import type { Status } from "@/lib/status";

/**
 * Programme structure only. NO TIMES ARE CONFIRMED.
 * Friday to Sunday nights is a real sequence, so the order carries information.
 */
export interface Block {
  kind: "Workshops" | "Social" | "Performance" | "Competition" | "Closing";
  detail: string;
}

export interface Night {
  id: "friday" | "saturday" | "sunday";
  day: string;
  date: string;
  ordinal: string;
  character: string;
  blocks: readonly Block[];
  status: Status;
}

export const nights: readonly Night[] = [
  {
    id: "friday", day: "Friday", date: "11 February", ordinal: "01", character: "Opening", status: "provisional",
    blocks: [
      { kind: "Workshops", detail: "Opening workshop block." },
      { kind: "Social", detail: "First social. Runs late." },
      { kind: "Performance", detail: "Opening performances." },
    ],
  },
  {
    id: "saturday", day: "Saturday", date: "12 February", ordinal: "02", character: "Full day", status: "provisional",
    blocks: [
      { kind: "Workshops", detail: "Full workshop day across levels." },
      { kind: "Performance", detail: "Main performance night." },
      { kind: "Competition", detail: "Competition format not confirmed." },
      { kind: "Social", detail: "Main social. Latest finish of the weekend." },
    ],
  },
  {
    id: "sunday", day: "Sunday", date: "13 February", ordinal: "03", character: "Closing", status: "provisional",
    blocks: [
      { kind: "Workshops", detail: "Closing workshop block." },
      { kind: "Social", detail: "Closing social." },
      { kind: "Closing", detail: "Farewell." },
    ],
  },
] as const;

export const pillars = [
  { id: "workshops", label: "Workshops", line: "Structured teaching across the weekend, levelled and timetabled." },
  { id: "socials", label: "Late-night socials", line: "The floor is the point. Socials run late; finishing times are not yet fixed." },
  { id: "artists", label: "Artists and DJs", line: "A compact billing rather than a long one. Announced only once signed." },
  { id: "guests", label: "Invited guest dancers", line: "An invited international contingent, present across all three nights." },
] as const;

export const programmePage = {
  eyebrow: "Programme",
  title: "Three nights, one hotel",
  standfirst:
    "Friday to Sunday, with Monday morning departures. The shape is set; the timetable is not. Hours are published only once the artists are confirmed.",
  timingNotice:
    "No start or finish time on this page is confirmed. The late-night finishing time is still being agreed with the venue.",
} as const;
