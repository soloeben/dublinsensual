# Connecting the survey to your Google Sheet

> **Guest-dancer question update:** paste the new `Code.gs`, save, then Deploy → Manage deployments → pencil → New version → Deploy (the `/exec` URL stays the same). The first save after that adds three headers, `Q14b_GuestDancer1_Instagram` … `Q14b_GuestDancer3_Instagram`, to the right of the existing columns of `Responses_v2`. Existing rows are not changed. Deploy the website only after this step.
>
> **Updating from the first version:** the survey now starts with an emailed 6-digit code, so the script needs a new permission (sending email).
> 1. Replace all of the script's code with the new `Code.gs`. Save.
> 2. Run the `authorize` function once from the editor and approve the new permission. (It reads the Sheet and checks your daily mail quota; it sends nothing.)
> 3. **Deploy → Manage deployments → pencil icon → Version: New version → Deploy.** The `/exec` URL stays the same.
> 4. Tell Claude so the website can be deployed to match. Deploying the site first would break the live survey.
>
> Codes are sent from your Google account via Apps Script `MailApp`. A normal @gmail.com account may send about 100 emails per day (Google Workspace about 1,500), which caps how many *new* people can start the survey per day. People whose email is already in the Sheet don't use any quota.

The page posts answers to a Google Apps Script web app, which validates them and appends a row to **your private Sheet**. Nothing is stored on the website.

1. Create a new Google Sheet (e.g. "DSF 2028 Survey Responses"). Keep it private — do not share it or publish it to the web.
2. In the Sheet: **Extensions → Apps Script**. Delete the starter code and paste in all of [`Code.gs`](Code.gs). Save.
3. Run `doGet` once from the editor (▶) and approve the permissions prompt. This authorises the script to write to the Sheet it is bound to.
4. **Deploy → New deployment → Web app**
   - Execute as: **Me**
   - Who has access: **Anyone** (required so visitors can submit; the Sheet itself stays private)
   - Copy the **Web app URL** (ends in `/exec`).
5. In `assets/festival-survey.js`, set `const ENDPOINT = '<that URL>';`
6. Test: open the page, complete the survey, confirm a row appears in the `Responses_v2` tab (columns `Q1_Location` … `Q16_EmailConsent`; skipped questions show `n/a`). Submit again with the same email: it is rejected.
7. After any later edit to `Code.gs`, use **Deploy → Manage deployments → Edit → New version** or the URL keeps running the old code.

## What it protects against
- Only whitelisted answer values are accepted; skip rules are re-checked server-side, so answers to skipped questions are rejected.
- Text is length-capped and neutralised against spreadsheet formula injection.
- A retry with the same submission id is confirmed without a second row. A different submission with the same email is rejected (`email-used`).
- Honeypot field, minimum completion time (8 s), and a global 40-per-minute cap.
- Email is verified by emailed code before the survey opens; it is stored readably only with consent.
- Existing data is never touched: it only appends to `Responses_v2`, never edits other tabs, and refuses to write if `Responses_v2` headers differ.

## How the email check works
1. Person enters an email. If its one-way hash is already in the `EmailKey` column, they see "thank you, your response has been noted" and no email is sent.
2. Otherwise a 6-digit code is emailed (valid 10 minutes, 5 attempts, 60-second resend cooldown).
3. A correct code returns a token (valid 2 hours, tied to that email). The survey is only accepted with that token.
4. The email address itself is written to `Q16_Email` only if the person ticks the updates box; the hash is always stored.
Note: step 1 reveals whether an email has answered, to anyone who types it in. That was a deliberate choice for a smoother experience.

## Limitation: one response per person is NOT guaranteed
Verified email means each *inbox* answers once, not each *person*: someone with several addresses can answer several times. The page says so openly. The only stronger option is unique one-time links per recipient, which isn't built.

## Testing
`npm test` runs the backend against an in-memory fake of Google's services (it cannot test real deployment or permissions). Local page testing without the Sheet: open `festival-survey.html?mock` — nothing is sent.
