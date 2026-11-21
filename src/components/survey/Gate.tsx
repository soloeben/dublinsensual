"use client";

import { Alert, Button, Card, Description, FieldError, Input, InputOTP, Label, TextField } from "@heroui/react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { api, EMAIL_RE, gateMessage, type Session } from "./api";

/** Step 1: email. Step 2: the emailed 6-digit code. Same flow and wording as the original survey. */
export function Gate({ onVerified, onAlready }: { onVerified: (s: Session) => void; onAlready: () => void }) {
  const [step, setStep] = useState<"email" | "code">("email");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [emailInvalid, setEmailInvalid] = useState(false);
  const [left, setLeft] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => () => { if (timer.current) clearInterval(timer.current); }, []);

  const startTimer = () => {
    if (timer.current) clearInterval(timer.current);
    setLeft(60);
    timer.current = setInterval(() => setLeft((n) => {
      if (n <= 1) { if (timer.current) clearInterval(timer.current); return 0; }
      return n - 1;
    }), 1000);
  };

  async function sendCode(address: string) {
    setError(""); setBusy(true);
    try {
      const out = await api("start", { email: address });
      if (out.status === "already") { onAlready(); return; }
      if (out.status !== "code_sent") { setError(gateMessage(out.message)); return; }
      setEmail(address); setCode(""); setStep("code"); startTimer();
    } catch { setError("We couldn’t reach the survey. Please check your connection and try again."); }
    finally { setBusy(false); }
  }

  function submitEmail(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const address = String(new FormData(e.currentTarget).get("email") ?? "").trim().toLowerCase();
    if (!EMAIL_RE.test(address) || address.length > 120) { setEmailInvalid(true); setError(gateMessage("bad-email")); return; }
    setEmailInvalid(false);
    void sendCode(address);
  }

  async function verify(value: string) {
    const digits = value.replace(/\s/g, "");
    if (!/^\d{6}$/.test(digits)) { setError(gateMessage("wrong-code")); return; }
    setError(""); setBusy(true);
    try {
      const out = await api("verify", { email, code: digits });
      if (out.status !== "verified" || !out.token) { setError(gateMessage(out.message)); return; }
      onVerified({ email, token: out.token, at: Date.now() });
    } catch { setError("We couldn’t reach the survey. Please check your connection and try again."); }
    finally { setBusy(false); }
  }

  return (
    <Card className="mx-auto w-full max-w-xl gap-6 p-7 sm:p-9">
      <Card.Header>
        <Card.Title className="t-display text-3xl">Start the survey</Card.Title>
      </Card.Header>
      <Card.Content className="gap-5">
        {step === "email" ? (
          <form onSubmit={submitEmail} noValidate className="flex flex-col gap-5">
            <TextField name="email" type="email" inputMode="email" autoComplete="email" maxLength={120} isRequired isInvalid={emailInvalid} fullWidth>
              <Label>Your email address</Label>
              <Description>We use it to make sure each person answers once. We’ll email you a 6-digit code to confirm it’s yours.</Description>
              <Input />
              <FieldError>Please enter a valid email address.</FieldError>
            </TextField>
            <Button type="submit" variant="primary" size="lg" fullWidth isPending={busy}>Continue</Button>
          </form>
        ) : (
          <div className="flex flex-col gap-5">
            <div>
              <p className="text-base font-medium">Enter the 6-digit code</p>
              <p className="mt-1 text-sm text-[#c3b9e0]">We’ve emailed a code to {email}. It can take a minute, and it may land in spam or promotions.</p>
            </div>
            <InputOTP maxLength={6} value={code} onChange={setCode} onComplete={verify} inputMode="numeric" autoComplete="one-time-code" aria-label="6-digit code" autoFocus>
              <InputOTP.Group>{[0, 1, 2].map((i) => <InputOTP.Slot key={i} index={i} />)}</InputOTP.Group>
              <InputOTP.Separator />
              <InputOTP.Group>{[3, 4, 5].map((i) => <InputOTP.Slot key={i} index={i} />)}</InputOTP.Group>
            </InputOTP>
            <Button variant="primary" size="lg" fullWidth isPending={busy} onPress={() => verify(code)}>Verify and start</Button>
            <div className="flex flex-wrap items-center gap-x-2 text-sm">
              <Button variant="ghost" size="sm" isDisabled={left > 0 || busy} onPress={() => sendCode(email)}>
                {left > 0 ? `Send a new code (${left}s)` : "Send a new code"}
              </Button>
              <span aria-hidden="true" className="text-[#8d86b8]">·</span>
              <Button variant="ghost" size="sm" onPress={() => { if (timer.current) clearInterval(timer.current); setError(""); setStep("email"); }}>Use a different email</Button>
            </div>
          </div>
        )}

        {error && (
          <Alert status="danger" role="alert">
            <Alert.Indicator />
            <Alert.Content><Alert.Description>{error}</Alert.Description></Alert.Content>
          </Alert>
        )}

        <p className="text-xs leading-relaxed text-[#8d86b8]">
          Your email is used to confirm one response per person. It is only kept in readable form if you tick the box for updates at the end; otherwise we store a one-way scrambled version for duplicate checks.
        </p>
      </Card.Content>
    </Card>
  );
}
