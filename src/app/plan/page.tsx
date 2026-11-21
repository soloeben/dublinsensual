import type { Metadata } from "next";
import { PlanView } from "@/components/pages/PlanView";

export const metadata: Metadata = {
  title: "Plan your trip",
  description: "Festival room rates at CityNorth Hotel and a budget calculator for the weekend, per person or for your whole group.",
};

export default function Page() { return <PlanView />; }
