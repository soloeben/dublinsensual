import type { Metadata } from "next";
import { PassesView } from "@/components/pages/PassesView";

export const metadata: Metadata = {
  title: "Passes",
  description: "Two passes are planned for the Toxicat Edition. Neither is on sale yet and no price is set.",
};

export default function Page() { return <PassesView />; }
