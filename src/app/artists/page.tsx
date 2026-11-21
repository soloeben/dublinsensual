import type { Metadata } from "next";
import { ArtistsView } from "@/components/pages/ArtistsView";

export const metadata: Metadata = {
  title: "Artists",
  description: "The Dublin Sensual · Toxicat Edition line-up is being built. Reserved places, previous-edition artists and how announcements will land.",
};

export default function Page() { return <ArtistsView />; }
