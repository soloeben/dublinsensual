// Backend calls for the festival survey. Never reports success unless the backend says so.
// Add ?mock to the URL for local testing: nothing is sent, emails ending @used.test count as
// "already responded", and the code is 123456.
export const ENDPOINT =
  "https://script.google.com/macros/s/AKfycbxtQDnPW9xzWm0aYZjt0m8d2gW0o55EH1U1I2JSXUc4o9Oq4iVBUW7HzTyi6aRrZV1c/exec";
export const SCHEMA = "v2";
export const SESSION_MS = 110 * 60 * 1000; // a little under the server's 2-hour token life

// Same keys as the previous site, so a respondent's saved draft, verified session and "already done" flag survive the redesign.
export const KEYS = {
  done: "dsf-survey-2028-done",
  draft: "dsf-survey-2028-draft-" + SCHEMA,
  session: "dsf-survey-2028-session",
  id: "dsf-survey-2028-id",
} as const;

export interface Session { email: string; token: string; at: number }
export interface ApiResult { status?: string; token?: string; message?: string }

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const GATE_ERRORS: Record<string, string> = {
  "bad-email": "Please enter a valid email address.",
  wait: "A code was sent a moment ago. Please wait a minute before asking for another.",
  "email-unavailable": "We can’t send codes right now. Please try again later.",
  "email-failed": "We couldn’t send the email. Please check the address and try again.",
  "rate-limited": "Lots of people are answering right now. Please try again in a minute.",
  "wrong-code": "That code isn’t right. Please check it and try again.",
  "code-expired": "That code has expired. Please send a new one.",
  "too-many-tries": "Too many wrong attempts. Please send a new code.",
};

export const gateMessage = (key?: string) => (key && GATE_ERRORS[key]) || "Something went wrong, so we couldn’t continue. Please try again.";

declare global { interface Window { __lastPayload?: unknown } }

export async function api(action: string, data: Record<string, unknown>): Promise<ApiResult> {
  const mock = new URLSearchParams(location.search).has("mock");
  if (mock) {
    await new Promise((r) => setTimeout(r, 300));
    const email = String(data.email ?? "");
    if (action === "start") return /@used\.test$/i.test(email) ? { status: "already" } : { status: "code_sent" };
    if (action === "verify") return data.code === "123456" ? { status: "verified", token: "mock-token" } : { status: "error", message: "wrong-code" };
    window.__lastPayload = { action, ...data };
    console.info("Mock submit (nothing sent):", JSON.stringify(window.__lastPayload));
    return { status: "ok" };
  }
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ action, ...data }),
    redirect: "follow",
  });
  return res.json();
}

const safe = <T,>(fn: () => T): T | null => { try { return fn(); } catch { return null; } };
export const store = {
  get: (k: string) => safe(() => localStorage.getItem(k)),
  set: (k: string, v: string) => { safe(() => localStorage.setItem(k, v)); },
  del: (k: string) => { safe(() => localStorage.removeItem(k)); },
};
