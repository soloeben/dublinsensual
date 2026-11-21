import type { Metadata } from "next";
import { ProgrammeView } from "@/components/pages/ProgrammeView";

export const metadata: Metadata = {
  title: "Programme",
  description: "Three nights, Friday 11 to Sunday 13 February 2028: workshops, late-night socials and performances under one roof. Times to be announced.",
};

export default function Page() { return <ProgrammeView />; }
