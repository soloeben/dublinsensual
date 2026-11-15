// In-memory fakes of the Google services Code.gs uses, so the real script can be exercised locally.
import fs from 'node:fs';
import vm from 'node:vm';
import crypto from 'node:crypto';

export function makeBackend(existingSheets = {}, opts = {}) {
  const sheets = { ...existingSheets };
  const mkSheet = () => ({ rows: [], getLastRow() { return this.rows.length; }, appendRow(r) { this.rows.push(r); }, setFrozenRows() {},
    getMaxColumns() { return 26; }, insertColumnsAfter() {},
    getRange(r, c, nr, nc) { const rows = this.rows; return {
      getValues: () => rows.slice(r - 1, r - 1 + nr).map(x => Array.from({ length: nc }, (_, k) => x[c - 1 + k] ?? '')),
      setValues: v => v.forEach((vals, i) => vals.forEach((val, k) => { (rows[r - 1 + i] = rows[r - 1 + i] || [])[c - 1 + k] = val; })) }; } });
  const cache = {}; const mail = []; let quota = opts.quota ?? 100; let uuid = 0;
  const ctx = {
    console, Date, Math, JSON, Number, isFinite, Array,
    LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
    CacheService: { getScriptCache: () => ({ get: k => cache[k] ?? null, put: (k, v) => { cache[k] = v; }, remove: k => { delete cache[k]; } }) },
    ContentService: { MimeType: { JSON: 'json' }, createTextOutput: t => ({ text: t, setMimeType() { return this; } }) },
    MailApp: { getRemainingDailyQuota: () => quota, sendEmail: m => { if (opts.mailFails) throw new Error('mail down'); mail.push(m); quota -= 1; } },
    Utilities: { DigestAlgorithm: { SHA_256: 'sha' }, getUuid: () => 'uuid-' + (++uuid) + '-' + crypto.randomUUID(),
      computeDigest: (_a, s) => [...crypto.createHash('sha256').update(s).digest()].map(b => (b > 127 ? b - 256 : b)) },
    SpreadsheetApp: { getActiveSpreadsheet: () => ({ getSheetByName: n => sheets[n] || null, insertSheet: n => (sheets[n] = mkSheet()) }) },
  };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(new URL('../apps-script/Code.gs', import.meta.url), 'utf8'), ctx);
  const post = body => JSON.parse(ctx.doPost({ postData: { contents: typeof body === 'string' ? body : JSON.stringify(body) } }).text);
  const lastCode = () => /code is (\d{6})/.exec(mail[mail.length - 1].body)[1];
  // Full happy path to a verified token for an email.
  const verifyEmail = email => {
    assert(post({ action: 'start', email }).status === 'code_sent');
    const out = post({ action: 'verify', email, code: lastCode() });
    assert(out.status === 'verified' && out.token);
    return out.token;
  };
  return { ctx, sheets, post, mkSheet, mail, cache, verifyEmail, lastCode, sha: s => crypto.createHash('sha256').update(s).digest('hex') };
}
function assert(c) { if (!c) throw new Error('harness assertion failed'); }
