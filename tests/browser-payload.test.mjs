// Replays a payload captured from the real page (mock mode) through Code.gs. See fixtures/browser-payload.json.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { makeBackend } from './harness.mjs';

test('payload captured from the live page is accepted and mapped to the right columns', () => {
  const captured = JSON.parse(fs.readFileSync(new URL('./fixtures/browser-payload.json', import.meta.url), 'utf8'));
  const { post, sheets, verifyEmail } = makeBackend();
  const token = verifyEmail(captured.email);
  assert.equal(post({ ...captured, token }).status, 'ok'); // real token swapped in; the page's mock token is not real
  const [head, row] = sheets.Responses_v2.rows;
  const rec = Object.fromEntries(head.map((h, i) => [h, row[i]]));
  assert.deepEqual({ ...rec, Timestamp: 'x', EmailKey: 'k' }, {
    Timestamp: 'x', SubmissionId: captured.submissionId, SchemaVersion: 'v2', Q1_Location: 'dublin', Q2_Interest: 'yes_probably',
    Q3_StayPlan: 'travel_home', Q4_RoomChoice: 'n/a', Q5_SharingComfort: 'n/a', Q6_Affordability: 'n/a',
    Q7_TopThreeValues: 'social_dancing|djs', Q8_SingleTopPriority: 'intl_dancers', Q9_PassBudget: '100_129',
    Q10_TotalWeekendBudget: '300_349', Q11_TravelIfNotStaying: 'shuttle', Q12_FebruaryTiming: 'yes', Q13_BookingIntent: 'somewhat',
    Q14_BiggestConcern: 'travel',
    Q14b_GuestDancer1_Instagram: 'https://www.instagram.com/alpha.one/', Q14b_GuestDancer2_Instagram: '', Q14b_GuestDancer3_Instagram: 'https://www.instagram.com/gamma_3/', Q15_Feedback: 'More bootcamps', Q16_Email: captured.email, Q16_EmailConsent: 'yes',
    Source: '', ElapsedMs: captured.elapsedMs, EmailKey: 'k' });
});
