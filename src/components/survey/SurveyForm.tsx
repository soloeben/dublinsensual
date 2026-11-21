"use client";

import { Alert, Button, Checkbox, Description, FieldError, Input, Label, ProgressBar, TextArea, TextField } from "@heroui/react";
import { CheckboxButtonGroup } from "@heroui-pro/react/checkbox-button-group";
import { RadioButtonGroup } from "@heroui-pro/react/radio-button-group";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { QUESTIONS, applies, normaliseInstagram, type Answers, type Question } from "@/content/survey-questions";
import { api, KEYS, SCHEMA, store, type Session } from "./api";

const isAnswered = (q: Question, a: Answers) => (q.type === "multi" ? Array.isArray(a[q.id]) && (a[q.id] as string[]).length > 0 : !!a[q.id]);

// Dropping one answer can hide another question, so prune until stable (same rule as the original page).
function prune(a: Answers): Answers {
  const next = { ...a };
  let changed = true;
  while (changed) {
    changed = false;
    for (const q of QUESTIONS) {
      if (!applies(q.id, next) && next[q.id] !== undefined) { delete next[q.id]; changed = true; }
    }
  }
  return next;
}

// Pro component CSS is not in a Tailwind layer, so utilities that clash with it need `!`.
// The indicator stays absolutely positioned (its inner dot depends on that); it is only centred vertically.
const ITEM = "!flex-row !items-center !justify-between !gap-3 !py-3 !pl-4 !pr-12 !text-left";
const CONTENT = "!flex-1 !flex-row !items-center !justify-between !gap-3 !text-left";
const INDICATOR = "!top-1/2 !-translate-y-1/2 !end-4";

function Options({ q, value, onChange, error }: { q: Question; value: string | string[] | undefined; onChange: (v: string | string[]) => void; error?: string }) {
  const multi = q.type === "multi";
  const chosen = Array.isArray(value) ? value : [];
  const full = multi && chosen.length >= (q.max ?? 99);
  const Group = (multi ? CheckboxButtonGroup : RadioButtonGroup) as typeof RadioButtonGroup;
  // One component handles both: a checkbox group takes string[], a radio group takes string.
  const groupProps = (multi
    ? { value: chosen, onChange }
    : { value: typeof value === "string" ? value : "", onChange }) as unknown as Pick<React.ComponentProps<typeof RadioButtonGroup>, "value" | "onChange">;
  return (
    <Group aria-label={q.label} isInvalid={!!error} className="flex-col !gap-2" {...groupProps}>
      {(q.options ?? []).map(([v, text, tag]) => (
        <Group.Item key={v} value={v} className={ITEM} isDisabled={multi && full && !chosen.includes(v)}>
          <Group.ItemContent className={CONTENT}>
            <span className="text-[0.95rem] leading-snug">{text}</span>
            {tag && <span className="shrink-0 whitespace-nowrap text-xl font-light text-[#f3b6e0]">{tag}</span>}
          </Group.ItemContent>
          <Group.Indicator className={INDICATOR} />
        </Group.Item>
      ))}
      <FieldError>{error}</FieldError>
    </Group>
  );
}

export function SurveyForm({ session, onDone, onAlready, onExpired }: {
  session: Session; onDone: () => void; onAlready: () => void; onExpired: (message: string) => void;
}) {
  const [answers, setAnswers] = useState<Answers>(() => {
    let draft: Answers = {};
    try { draft = JSON.parse(store.get(KEYS.draft) || "{}"); } catch { /* ignore a bad draft */ }
    return prune({ consent: false, ...draft });
  });
  const [errors, setErrors] = useState<Record<string, string | boolean>>({});
  const [formError, setFormError] = useState("");
  const [sending, setSending] = useState(false);
  const shownAt = useRef(Date.now());

  useEffect(() => { store.set(KEYS.draft, JSON.stringify(answers)); }, [answers]);

  const visible = useMemo(() => QUESTIONS.filter((q) => applies(q.id, answers)), [answers]);
  const numbering = useMemo(() => {
    let n = 0; const map: Record<string, number> = {};
    visible.forEach((q) => { if (!q.optional) map[q.id] = ++n; });
    return map;
  }, [visible]);
  const required = visible.filter((q) => !q.optional);
  const doneCount = required.filter((q) => isAnswered(q, answers)).length;
  const pct = required.length ? (doneCount / required.length) * 100 : 0;

  const set = (id: string, value: string | string[] | undefined) => {
    setAnswers((a) => {
      const next = { ...a };
      const empty = value === undefined || value === "" || (Array.isArray(value) && value.length === 0);
      if (empty) delete next[id]; else next[id] = value;
      return prune(next);
    });
    setErrors((e) => { if (!e[id]) return e; const { [id]: _drop, ...rest } = e; return rest; });
  };

  function validate() {
    const found: Record<string, string | boolean> = {};
    for (const q of visible) {
      if (!q.optional && !isAnswered(q, answers)) found[q.id] = q.type === "multi" ? "Please choose at least one (up to three)." : "Please choose one answer.";
    }
    const gq = QUESTIONS.find((q) => q.type === "urls");
    if (gq?.fields) {
      const seen = new Set<string>();
      for (const [i, [f]] of gq.fields.entries()) {
        const raw = String(answers[f] ?? "").trim();
        if (!raw) continue;
        const link = normaliseInstagram(raw);
        if (!link) { found[gq.id] = `Guest dancer ${i + 1}: please paste an Instagram profile link, like https://www.instagram.com/username (or leave it blank).`; found[f] = true; break; }
        if (seen.has(link)) { found[gq.id] = `Guest dancer ${i + 1} is the same profile as an earlier suggestion. Please suggest a different dancer or leave it blank.`; found[f] = true; break; }
        seen.add(link);
      }
    }
    setErrors(found);
    const firstId = QUESTIONS.find((q) => found[q.id])?.id;
    if (firstId) document.getElementById("q-" + firstId)?.scrollIntoView({ behavior: "smooth", block: "center" });
    return !firstId;
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormError("");
    if (!validate()) return;
    if (new FormData(e.currentTarget).get("website")) { onDone(); return; } // honeypot: bots get a fake success and nothing is sent
    setSending(true);
    // A real person who resumed a saved draft may press send quickly: wait out the minimum time rather than drop their answers.
    const wait = 8000 - (Date.now() - shownAt.current);
    if (wait > 0) await new Promise((r) => setTimeout(r, wait));

    const id = store.get(KEYS.id) || (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2));
    store.set(KEYS.id, id);
    const payload: Record<string, unknown> = {
      schema: SCHEMA, submissionId: id, email: session.email, token: session.token,
      elapsedMs: Math.max(Date.now() - shownAt.current, 8000), source: new URLSearchParams(location.search).get("src") || "",
    };
    for (const q of visible) { // skipped questions are simply absent; the server records "n/a"
      if (q.type === "urls") { q.fields?.forEach(([f]) => { payload[f] = normaliseInstagram(String(answers[f] ?? "")) || ""; }); continue; }
      const v = answers[q.id];
      payload[q.id] = q.type === "multi" ? (v as string[]) || [] : (v as string) || "";
    }
    payload.consent = !!answers.consent;

    try {
      const out = await api("submit", payload);
      if (out.status === "ok" || out.status === "duplicate") { store.set(KEYS.done, "1"); store.del(KEYS.draft); store.del(KEYS.session); onDone(); return; }
      if (out.status === "already") { store.del(KEYS.draft); store.del(KEYS.session); onAlready(); return; }
      if (out.message === "bad-token") { onExpired("Your email verification expired. Please verify again — your answers are saved on this device."); return; }
      throw Object.assign(new Error(out.message || "rejected"), { rejected: true });
    } catch (err) {
      const rejected = (err as { rejected?: boolean }).rejected;
      setFormError(rejected ? `Sorry, your answers were not saved (${(err as Error).message}). Please check your answers and try again.`
        : "We couldn’t confirm your answers were saved. Please check your connection and press send again — it won’t create a duplicate.");
      setSending(false);
    }
  }

  return (
    <form onSubmit={submit} noValidate autoComplete="off" className="mx-auto w-full max-w-3xl">
      <div className="sticky top-16 z-10 -mx-5 mb-6 border-b border-separator bg-[#0a0f26]/90 px-5 py-3 backdrop-blur-xl sm:-mx-8 sm:px-8">
        <ProgressBar value={pct} aria-label="Survey progress" className="w-full">
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="t-display text-xl">Would you join us?</h2>
            <span className="text-sm text-[#c3b9e0]" aria-live="polite">{doneCount} of {required.length} answered</span>
          </div>
          <ProgressBar.Track className="mt-2"><ProgressBar.Fill /></ProgressBar.Track>
        </ProgressBar>
      </div>

      <p className="mb-8 text-sm text-[#c3b9e0]">Email verified: <span className="text-[#efe7fb]">{session.email}</span></p>

      <div className="flex flex-col gap-10">
        {visible.map((q) => {
          const err = errors[q.id];
          const title = (
            <span className="text-xl font-light leading-snug sm:text-[1.4rem]">
              {numbering[q.id] && <span className="mr-2 font-extralight text-[#e16cba]">{numbering[q.id]}</span>}
              {q.label}
            </span>
          );
          return (
            <div key={q.id} id={"q-" + q.id} className="scroll-mt-40">
              {(q.type === "radio" || q.type === "multi") && (
                <div className="flex flex-col gap-2">
                  <div>{title}</div>
                  {q.hint && <p className="text-sm text-[#c3b9e0]">{q.hint}</p>}
                  <Options q={q} value={answers[q.id] as string | string[] | undefined} onChange={(v) => set(q.id, v)} error={typeof err === "string" ? err : undefined} />
                  {q.type === "multi" && <p className="text-sm text-[#8d86b8]">{((answers[q.id] as string[]) || []).length} of {q.max} chosen</p>}
                </div>
              )}

              {q.type === "urls" && (
                <div className="flex flex-col gap-3" role="group" aria-label={q.label}>
                  <div>{title}</div>
                  {q.hint && <p className="text-sm text-[#c3b9e0]">{q.hint}</p>}
                  {q.fields?.map(([f, text]) => (
                    <TextField key={f} name={f} value={String(answers[f] ?? "")} onChange={(v) => set(f, v)} isInvalid={!!errors[f]} fullWidth>
                      <Label>{text}</Label>
                      <Input inputMode="url" autoComplete="off" autoCapitalize="none" spellCheck={false} maxLength={200} placeholder="https://www.instagram.com/username" />
                    </TextField>
                  ))}
                  {typeof err === "string" && <p role="alert" className="text-sm text-danger">{err}</p>}
                </div>
              )}

              {q.type === "text" && (
                <TextField name={q.id} value={String(answers[q.id] ?? "")} onChange={(v) => set(q.id, v)} maxLength={q.max} fullWidth>
                  <Label className="text-xl font-light leading-snug sm:text-[1.4rem]">{q.label}</Label>
                  <TextArea rows={3} />
                  <Description>{String(answers[q.id] ?? "").length} / {q.max}</Description>
                </TextField>
              )}
            </div>
          );
        })}

        <Checkbox isSelected={!!answers.consent} onChange={(v) => setAnswers((a) => ({ ...a, consent: v }))}>
          <Checkbox.Content>
            <Checkbox.Control><Checkbox.Indicator /></Checkbox.Control>
            Optional: email me updates about this proposed festival (and only that).
          </Checkbox.Content>
        </Checkbox>

        {/* Honeypot: real people never see or fill this. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label>Leave this empty<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
        </div>

        {formError && (
          <Alert status="danger" role="alert">
            <Alert.Indicator />
            <Alert.Content><Alert.Description>{formError}</Alert.Description></Alert.Content>
          </Alert>
        )}

        <div className="flex flex-col gap-4">
          <Button type="submit" variant="primary" size="lg" fullWidth isPending={sending}>{sending ? "Sending…" : "Send my answers"}</Button>
          <p className="text-xs leading-relaxed text-[#8d86b8]">
            Answering is not a booking or a commitment; prices are estimates. Your answers go to a private Google Sheet used only to plan this proposed festival. Your verified email is used only to prevent repeat responses, and is kept readable only if you tick the updates box (you can ask us to delete it at admin@dublinsensual.com). Email verification reduces repeat responses but can’t stop one person using several email addresses.
          </p>
        </div>
      </div>
    </form>
  );
}
