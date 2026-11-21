import type { Metadata } from "next";
import { InfoView } from "@/components/pages/InfoView";

export const metadata: Metadata = {
  title: "Information and FAQ",
  description: "What is known and what is not about Dublin Sensual · Toxicat Edition: dates, venue, travel, accommodation and questions answered honestly.",
};

export default function Page() { return <InfoView />; }
