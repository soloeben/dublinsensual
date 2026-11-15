// Run: npm test. Loads the real Code.gs against an in-memory fake of the Google services.
import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { QUESTIONS, applies } from '../assets/festival-survey-questions.js';
import { makeBackend } from './harness.mjs';

const first = q => q.options[0][0];
// Build a submit payload the way the page does: answer every visible question with its first option unless overridden.
function payloadFor(email, token, overrides = {}, id = 'sub-' + Math.random().toString(16).slice(2) + 'abcdef') {
  const a = {};
  for (const q of QUESTIONS) {
    if (q.type === 'text') continue;
    if (overrides[q.id] !== undefined) a[q.id] = overrides[q.id];
    else if (applies(q.id, a)) a[q.id] = q.type === 'multi' ? [first(q)] : first(q);
    if (!applies(q.id, a)) delete a[q.id];
  }
  return { action: 'submit', schema: 'v2', submissionId: id, email, token, elapsedMs: 20000, source: 'whatsapp', ...a, feedback: '', consent: false };
}
const E = 'dancer@example.ie';
const rec = (sheets, i = 1) => { const [h, ...rows] = sheets.Responses_v2.rows; return Object.fromEntries(h.map((x, k) => [x, rows[i - 1][k]])); };

test('option values and skip rules match between page and backend', () => {
  const { ctx } = makeBackend();
  const enums = JSON.parse(JSON.stringify(vm.runInContext('ENUMS', ctx)));
  const choice = QUESTIONS.filter(q => q.type === 'radio' || q.type === 'multi');
  for (const q of choice) assert.deepEqual(enums[q.id], q.options.map(o => o[0]), q.id);
  assert.deepEqual(Object.keys(enums), choice.map(q => q.id));
  assert.equal(vm.runInContext('MULTI_MAX.important', ctx), QUESTIONS.find(q => q.id === 'important').max);
  const stays = QUESTIONS.find(q => q.id === 'stay').options.map(o => o[0]).concat([undefined]);
  const rooms = QUESTIONS.find(q => q.id === 'room').options.map(o => o[0]).concat([undefined]);
  for (const stay of stays) for (const room of rooms) for (const id of ['room', 'sharing', 'afford', 'travel', 'pass_budget', 'total_budget', 'priority'])
    assert.equal(ctx.applies_(id, { stay, room }), applies(id, { stay, room }), `${id} ${stay} ${room}`);
});

test('every question has a column; headers and fields are unique', () => {
  const { ctx } = makeBackend();
  const cols = JSON.parse(JSON.stringify(vm.runInContext('COLUMNS', ctx)));
  assert.equal(new Set(cols.map(c => c[0])).size, cols.length);
  assert.equal(new Set(cols.map(c => c[1])).size, cols.length);
  for (const q of QUESTIONS) assert.ok(cols.some(c => c[1] === q.id), 'no column for ' + q.id);
});

test('new email: code is emailed, correct code gives a token, survey saves in the right columns', () => {
  const { post, sheets, mail, verifyEmail } = makeBackend();
  const token = verifyEmail(E);
  assert.equal(mail.length, 1); assert.equal(mail[0].to, E); assert.match(mail[0].subject, /\d{6}/);
  const p = payloadFor(E, token, { stay: 'all_nights', room: 'share_3', sharing: 'friends', afford: 'only_sharing', important: ['shows', 'djs', 'price'], pass_budget: '100_129', total_budget: '300_349', booking: 'very_likely', concern: 'travel' });
  p.feedback = 'More workshops'; p.consent = true;
  assert.equal(post(p).status, 'ok');
  const r = rec(sheets);
  assert.equal(r.Q3_StayPlan, 'all_nights'); assert.equal(r.Q4_RoomChoice, 'share_3'); assert.equal(r.Q6_Affordability, 'only_sharing');
  assert.equal(r.Q7_TopThreeValues, 'shows|djs|price'); assert.equal(r.Q11_TravelIfNotStaying, 'n/a'); assert.equal(r.Q15_Feedback, 'More workshops');
  assert.equal(r.Q16_Email, E); assert.equal(r.Q16_EmailConsent, 'yes'); assert.match(r.EmailKey, /^[0-9a-f]{64}$/);
});

test('email address is stored readably only with consent; hash is always stored', () => {
  const { post, sheets, verifyEmail } = makeBackend();
  assert.equal(post(payloadFor(E, verifyEmail(E))).status, 'ok');
  const r = rec(sheets);
  assert.equal(r.Q16_Email, ''); assert.equal(r.Q16_EmailConsent, ''); assert.match(r.EmailKey, /^[0-9a-f]{64}$/);
  assert.ok(!JSON.stringify(sheets.Responses_v2.rows).includes('dancer@example.ie'));
});

test('email already in the Sheet: start says "already" and sends no email', () => {
  const { post, sheets, mail, verifyEmail } = makeBackend();
  assert.equal(post(payloadFor(E, verifyEmail(E))).status, 'ok');
  const before = mail.length;
  assert.equal(post({ action: 'start', email: 'DANCER@Example.ie ' }).status, 'already'); // case/space-insensitive
  assert.equal(mail.length, before);
  assert.equal(sheets.Responses_v2.rows.length, 2);
});

test('verification: wrong code, attempt limit, expiry, resend cooldown', () => {
  const { post, cache, mail, lastCode } = makeBackend();
  assert.equal(post({ action: 'start', email: E }).status, 'code_sent');
  assert.equal(post({ action: 'start', email: E }).message, 'wait'); // cooldown
  assert.equal(mail.length, 1);
  const good = lastCode(); const bad = good === '000000' ? '111111' : '000000';
  for (let i = 0; i < 5; i++) assert.equal(post({ action: 'verify', email: E, code: bad }).message, 'wrong-code');
  assert.equal(post({ action: 'verify', email: E, code: good }).message, 'too-many-tries'); // locked even with the right code
  assert.equal(post({ action: 'verify', email: E, code: good }).message, 'code-expired');
  assert.equal(post({ action: 'verify', email: 'other@example.ie', code: '123456' }).message, 'code-expired');
  assert.equal(post({ action: 'verify', email: E, code: 'abc' }).message, 'wrong-code');
});

test('a code only works for the email it was sent to, and only once', () => {
  const { post, lastCode } = makeBackend();
  post({ action: 'start', email: E });
  const code = lastCode();
  assert.equal(post({ action: 'verify', email: 'someone-else@example.ie', code }).message, 'code-expired');
  assert.equal(post({ action: 'verify', email: E, code }).status, 'verified');
  assert.equal(post({ action: 'verify', email: E, code }).message, 'code-expired'); // consumed
});

test('submission without a valid token for that email is rejected and writes nothing', () => {
  const { post, sheets, verifyEmail } = makeBackend();
  const token = verifyEmail(E);
  assert.equal(post(payloadFor(E, undefined)).message, 'bad-token');
  assert.equal(post(payloadFor(E, 'made-up-token')).message, 'bad-token');
  assert.equal(post(payloadFor('someone-else@example.ie', token)).message, 'bad-token'); // token belongs to another email
  assert.equal(sheets.Responses_v2.rows.length, 1); // header only
});

test('retry with the same submission id confirms without a second row; same email again is "already"', () => {
  const { post, sheets, verifyEmail } = makeBackend();
  const token = verifyEmail(E);
  const p = payloadFor(E, token, {}, 'same-id-12345'); p.feedback = '=HYPERLINK("http://x")';
  assert.equal(post(p).status, 'ok');
  assert.equal(post(p).status, 'duplicate');
  assert.equal(post(payloadFor(E, token)).status, 'already'); // a different submission by the same email
  assert.equal(sheets.Responses_v2.rows.length, 2);
  assert.equal(rec(sheets).Q15_Feedback[0], "'"); // formula neutralised
});

test('skipped questions are n/a; answers for skipped questions are rejected', () => {
  const { post, sheets, verifyEmail } = makeBackend();
  assert.equal(post(payloadFor(E, verifyEmail(E), { stay: 'not_attend' })).status, 'ok');
  const r = rec(sheets);
  for (const k of ['Q4_RoomChoice', 'Q5_SharingComfort', 'Q6_Affordability', 'Q9_PassBudget', 'Q10_TotalWeekendBudget', 'Q11_TravelIfNotStaying']) assert.equal(r[k], 'n/a', k);
  const e2 = 'two@example.ie'; const bad = payloadFor(e2, verifyEmail(e2), { stay: 'not_attend' }); bad.room = 'private';
  assert.equal(post(bad).message, 'unexpected-room');
});

test('rejects missing/invalid answers, bad multi-select, bots, bad schema', () => {
  const { post, sheets, verifyEmail } = makeBackend();
  const token = verifyEmail(E);
  const base = () => payloadFor(E, token, { stay: 'all_nights', room: 'private' });
  let p = base(); delete p.booking; assert.equal(post(p).message, 'bad-booking');
  p = base(); p.interest = 'banana'; assert.equal(post(p).message, 'bad-interest');
  p = base(); p.important = ['shows', 'djs', 'price', 'workshops']; assert.equal(post(p).message, 'bad-important');
  p = base(); p.important = []; assert.equal(post(p).message, 'bad-important');
  p = base(); p.important = ['shows', 'shows']; assert.equal(post(p).message, 'bad-important');
  p = base(); p.elapsedMs = 500; assert.equal(post(p).message, 'too-fast');
  p = base(); p.schema = 'v1'; assert.equal(post(p).message, 'bad-schema');
  assert.equal(post('not json').message, 'bad-request');
  assert.equal(post('x'.repeat(7000)).message, 'bad-request');
  assert.equal(post({ action: 'nope' }).message, 'bad-request');
  assert.equal(post({ email: E }).message, 'bad-request'); // no action
  assert.equal(sheets.Responses_v2.rows.length, 1);
});

test('mail problems are reported, not hidden', () => {
  const failing = makeBackend({}, { mailFails: true });
  assert.equal(failing.post({ action: 'start', email: E }).message, 'email-failed');
  assert.equal(failing.post({ action: 'start', email: E }).status, 'error'); // cooldown cleared after failure so retry is possible
  assert.notEqual(failing.post({ action: 'start', email: E }).message, 'wait');
  const noQuota = makeBackend({}, { quota: 2 });
  assert.equal(noQuota.post({ action: 'start', email: E }).message, 'email-unavailable');
  assert.equal(makeBackend().post({ action: 'start', email: 'nope' }).message, 'bad-email');
});

test('never overwrites existing data: other tabs untouched, mismatched headers refuse the write', () => {
  const { mkSheet } = makeBackend();
  const old = mkSheet(); old.rows = [['Timestamp', 'old'], ['t', 'precious']];
  const mismatched = mkSheet(); mismatched.rows = [['Timestamp', 'something', 'else'], ['t', 'keep', 'me']];
  const b = makeBackend({ Responses: old, Responses_v2: mismatched });
  assert.equal(b.post({ action: 'start', email: E }).message, 'schema-mismatch');
  assert.deepEqual(old.rows, [['Timestamp', 'old'], ['t', 'precious']]);
  assert.equal(mismatched.rows.length, 2);
  const c = makeBackend({ Responses: old });
  assert.equal(c.post({ action: 'start', email: E }).status, 'code_sent');
  assert.equal(old.rows.length, 2);
});
