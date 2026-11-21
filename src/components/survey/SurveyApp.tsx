"use client";

import { Card } from "@heroui/react";
import { useEffect, useRef, useState } from "react";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { Gate } from "./Gate";
import { SurveyForm } from "./SurveyForm";
import { KEYS, SESSION_MS, store, type Session } from "./api";

type Stage = "loading" | "gate" | "survey" | "done";

const THANKS = { title: "Answers received.", text: "Your response helps us decide whether this festival should happen. If it goes ahead, we’ll announce it on our official channels first." };
const ALREADY = { title: "Thank you for submitting.", text: "Your response has been noted. We only need one response per person." };

function Done({ title, text }: { title: string; text: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { ref.current?.focus({ preventScroll: true }); ref.current?.scrollIntoView({ behavior: "smooth", block: "center" }); }, []);
  return (
    <div ref={ref} tabIndex={-1} className="mx-auto w-full max-w-xl outline-none">
      <Card className="gap-4 p-8">
        <Card.Header className="gap-2">
          <Eyebrow>Thank you</Eyebrow>
          <Card.Title className="t-display text-3xl">{title}</Card.Title>
        </Card.Header>
        <Card.Content className="gap-6">
          <p className="t-prose">{text}</p>
          <ButtonLink href="/" variant="outline">Back to the festival site</ButtonLink>
        </Card.Content>
      </Card>
    </div>
  );
}

export function SurveyApp() {
  const [stage, setStage] = useState<Stage>("loading");
  const [session, setSession] = useState<Session | null>(null);
  const [done, setDone] = useState(THANKS);
  const [notice, setNotice] = useState("");

  // Resume a verified session (reload, WhatsApp in-app browser reopening, etc.).
  useEffect(() => {
    if (store.get(KEYS.done)) { setStage("done"); return; }
    let s: Session | null = null;
    try { s = JSON.parse(store.get(KEYS.session) || "null"); } catch { s = null; }
    if (s?.token && Date.now() - s.at < SESSION_MS) { setSession(s); setStage("survey"); }
    else { if (s) store.del(KEYS.session); setStage("gate"); }
  }, []);

  const finish = (content: typeof THANKS) => { store.set(KEYS.done, "1"); store.del(KEYS.session); setDone(content); setStage("done"); };
  const top = () => document.getElementById("survey")?.scrollIntoView({ behavior: "smooth", block: "start" });

  if (stage === "loading") return <div className="mx-auto h-64 w-full max-w-xl" aria-busy="true" />;
  if (stage === "done") return <Done {...done} />;
  if (stage === "survey" && session) {
    return (
      <SurveyForm
        session={session}
        onDone={() => finish(THANKS)}
        onAlready={() => finish(ALREADY)}
        onExpired={(msg) => { store.del(KEYS.session); setSession(null); setNotice(msg); setStage("gate"); }}
      />
    );
  }
  return (
    <>
      {notice && <p role="alert" className="mx-auto mb-4 max-w-xl text-sm text-warning">{notice}</p>}
      <Gate
        onAlready={() => finish(ALREADY)}
        onVerified={(s) => { store.set(KEYS.session, JSON.stringify(s)); setSession(s); setNotice(""); setStage("survey"); top(); }}
      />
    </>
  );
}
