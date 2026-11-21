import type { Metadata } from "next";
import { SurveyApp } from "@/components/survey/SurveyApp";
import { SurveyIntro } from "@/components/survey/SurveyIntro";

export const metadata: Metadata = {
  title: "Festival survey",
  description: "A proposed residential dance festival at CityNorth Hotel, County Meath, February 2028. Tell us whether you would join. Takes about 5 minutes.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/survey/" },
  openGraph: {
    title: "Would you join a full dance weekend in one hotel?",
    description: "Proposed concept, February 2028. Help us shape it — 5 minute survey.",
    url: "/survey/",
  },
};

export default function SurveyPage() {
  return (
    <>
      <SurveyIntro />
      <section id="survey" tabIndex={-1} className="scroll-mt-20 px-5 py-14 outline-none sm:px-8 sm:py-20">
        <SurveyApp />
      </section>
    </>
  );
}
