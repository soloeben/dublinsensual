import type { Metadata } from "next";
import { PartnersView } from "@/components/pages/PartnersView";

export const metadata: Metadata = {
  title: "Partners",
  description: "Partner with Dublin Sensual · Toxicat Edition: brand visibility, activation and community opportunities across one residential weekend.",
};

export default function Page() { return <PartnersView />; }
