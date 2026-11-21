import type { Metadata } from "next";
import { VenueView } from "@/components/pages/VenueView";

export const metadata: Metadata = {
  title: "Venue",
  description: "CityNorth Hotel & Conference Centre, Gormanston, Co. Meath: 128 bedrooms and a 540 m² main hall, 20 km north of Dublin Airport.",
};

export default function Page() { return <VenueView />; }
