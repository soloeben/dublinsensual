// Festival concept survey. Questions and skip rules live in festival-survey-questions.js.
// Flow: email -> (already responded? thank you) -> emailed 6-digit code -> survey -> submit with the verified-email token.
import { QUESTIONS, applies, normaliseInstagram } from './festival-survey-questions.js';

const ENDPOINT = 'https://script.google.com/macros/s/AKfycbxtQDnPW9xzWm0aYZjt0m8d2gW0o55EH1U1I2JSXUc4o9Oq4iVBUW7HzTyi6aRrZV1c/exec';
const SCHEMA = 'v2';
const SESSION_MS = 110 * 60 * 1000; // a little under the server's 2-hour token life

const form = document.querySelector('[data-survey-form]');
if (form) {
  const $ = s => document.querySelector(s);
  const gate = $('[data-gate]'), emailForm = $('[data-gate-email]'), codeForm = $('[data-gate-code]'), gateError = $('[data-gate-error]');
  const fields = form.querySelector('[data-fields]');
  const errorBox = form.querySelector('[data-error]');
  const submitBtn = form.querySelector('[data-submit]');
  const bar = form.querySelector('[data-progress]');
  const barText = form.querySelector('[data-progress-text]');
  const verifiedNote = form.querySelector('[data-verified]');
  const done = $('[data-done]');
  const params = new URLSearchParams(location.search);
  const mock = params.has('mock');
  const DONE_KEY = 'dsf-survey-2028-done';
  const DRAFT_KEY = 'dsf-survey-2028-draft-' + SCHEMA;
  const SESSION_KEY = 'dsf-survey-2028-session';
  const ID_KEY = 'dsf-survey-2028-id';
  let formShownAt = 0;
  let session = null; // { email, token, at }

  if (params.has('slots')) document.querySelectorAll('[data-image-slot]').forEach(el => { el.hidden = false; });

  const safeGet = k => { try { return localStorage.getItem(k); } catch { return null; } };
  const safeSet = (k, v) => { try { localStorage.setItem(k, v); } catch { /* storage blocked */ } };
  const safeDel = k => { try { localStorage.removeItem(k); } catch { /* storage blocked */ } };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  // ---- Backend calls. Never reports success unless the backend says so. ----
  async function api(action, data) {
    if (mock) { // local testing only: nothing is sent. Emails ending @used.test count as "already responded"; code is 123456.
      await new Promise(r => setTimeout(r, 300));
      if (action === 'start') return /@used\.test$/i.test(data.email) ? { status: 'already' } : { status: 'code_sent' };
      if (action === 'verify') return data.code === '123456' ? { status: 'verified', token: 'mock-token' } : { status: 'error', message: 'wrong-code' };
      window.__lastPayload = { action, ...data }; console.info('Mock submit (nothing sent):', JSON.stringify(window.__lastPayload));
      return { status: 'ok' };
    }
    const res = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ action, ...data }), redirect: 'follow' });
    return res.json();
  }

  const showDone = (title, text) => {
    gate.hidden = true; form.hidden = true; done.hidden = false;
    if (title) $('[data-done-title]').textContent = title;
    if (text) $('[data-done-text]').textContent = text;
    done.scrollIntoView({ behavior: 'smooth', block: 'start' });
    done.focus({ preventScroll: true });
  };
  const showAlready = () => { safeSet(DONE_KEY, '1'); showDone('Thank you for submitting.', 'Your response has been noted. We only need one response per person.'); };

  // ---- Gate: email, then code ----
  const gateMsg = msg => { gateError.textContent = msg || ''; gateError.hidden = !msg; };
  const GATE_ERRORS = {
    'bad-email': 'Please enter a valid email address.',
    'wait': 'A code was sent a moment ago. Please wait a minute before asking for another.',
    'email-unavailable': 'We can’t send codes right now. Please try again later.',
    'email-failed': 'We couldn’t send the email. Please check the address and try again.',
    'rate-limited': 'Lots of people are answering right now. Please try again in a minute.',
    'wrong-code': 'That code isn’t right. Please check it and try again.',
    'code-expired': 'That code has expired. Please send a new one.',
    'too-many-tries': 'Too many wrong attempts. Please send a new code.',
  };
  const gateFail = err => gateMsg(GATE_ERRORS[err] || 'Something went wrong, so we couldn’t continue. Please try again.');
  let pendingEmail = '', resendTimer = null;

  const resendBtn = $('[data-resend]');
  const startResendTimer = () => {
    let left = 60; resendBtn.disabled = true;
    clearInterval(resendTimer);
    resendTimer = setInterval(() => {
      left -= 1; resendBtn.textContent = left > 0 ? `Send a new code (${left}s)` : 'Send a new code';
      if (left <= 0) { clearInterval(resendTimer); resendBtn.disabled = false; }
    }, 1000);
    resendBtn.textContent = 'Send a new code (60s)';
  };

  async function sendCode(email, button) {
    gateMsg('');
    if (button) button.disabled = true;
    try {
      const out = await api('start', { email });
      if (out.status === 'already') { showAlready(); return; }
      if (out.status !== 'code_sent') { gateFail(out.message); return; }
      pendingEmail = email;
      emailForm.hidden = true; codeForm.hidden = false;
      $('[data-code-hint]').textContent = `We’ve emailed a code to ${email}. It can take a minute, and it may land in spam or promotions.`;
      startResendTimer();
      codeForm.elements.code.value = ''; codeForm.elements.code.focus();
    } catch { gateMsg('We couldn’t reach the survey. Please check your connection and try again.'); }
    finally { if (button) button.disabled = false; }
  }

  emailForm.addEventListener('submit', e => {
    e.preventDefault();
    const email = emailForm.elements.email.value.trim().toLowerCase();
    if (!EMAIL_RE.test(email) || email.length > 120) { gateFail('bad-email'); return; }
    sendCode(email, emailForm.querySelector('button[type=submit]'));
  });
  resendBtn.addEventListener('click', () => sendCode(pendingEmail, null));
  $('[data-change-email]').addEventListener('click', () => {
    clearInterval(resendTimer); gateMsg('');
    codeForm.hidden = true; emailForm.hidden = false; emailForm.elements.email.focus();
  });
  codeForm.addEventListener('submit', async e => {
    e.preventDefault();
    gateMsg('');
    const code = codeForm.elements.code.value.replace(/\s/g, '');
    if (!/^\d{6}$/.test(code)) { gateFail('wrong-code'); return; }
    const btn = codeForm.querySelector('button[type=submit]'); btn.disabled = true;
    try {
      const out = await api('verify', { email: pendingEmail, code });
      if (out.status !== 'verified' || !out.token) { gateFail(out.message); return; }
      session = { email: pendingEmail, token: out.token, at: Date.now() };
      safeSet(SESSION_KEY, JSON.stringify(session));
      openForm();
    } catch { gateMsg('We couldn’t reach the survey. Please check your connection and try again.'); }
    finally { btn.disabled = false; }
  });

  // ---- Survey ----
  let answers = { consent: false };
  try { Object.assign(answers, JSON.parse(safeGet(DRAFT_KEY) || '{}')); } catch { /* ignore bad draft */ }
  const saveDraft = () => safeSet(DRAFT_KEY, JSON.stringify(answers));

  const el = {};
  QUESTIONS.forEach(q => {
    const wrap = document.createElement('fieldset');
    wrap.className = 'fs-q';
    wrap.dataset.q = q.id;
    const hint = q.hint ? `<p class="fs-q__hint">${esc(q.hint)}</p>` : '';
    const num = '<span class="fs-q__num" data-num></span>';
    if (q.type === 'radio' || q.type === 'multi') {
      const multi = q.type === 'multi';
      wrap.innerHTML = `<legend>${num}${esc(q.label)}</legend>${hint}<div class="fs-opts">${q.options.map(([v, t, tag]) =>
        `<label class="fs-opt${multi ? ' fs-opt--multi' : ''}"><input type="${multi ? 'checkbox' : 'radio'}" name="${q.id}" value="${v}"><span>${esc(t)}</span>${tag ? `<span class="fs-opt__tag">${esc(tag)}</span>` : ''}</label>`).join('')}</div>${multi ? '<p class="fs-count" data-count></p>' : ''}`;
    } else if (q.type === 'urls') {
      wrap.innerHTML = `<legend>${esc(q.label)}</legend>${hint}<div class="fs-guests">${q.fields.map(([f, t]) =>
        `<div class="fs-guest"><label for="f-${f}">${esc(t)}</label><input class="fs-input" type="text" id="f-${f}" name="${f}" data-guest inputmode="url" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="200" placeholder="https://www.instagram.com/username"></div>`).join('')}</div>`;
    } else {
      wrap.innerHTML = `<label class="fs-q__label" for="f-${q.id}">${esc(q.label)}</label><textarea class="fs-textarea" id="f-${q.id}" name="${q.id}" maxlength="${q.max}" rows="3"></textarea>`;
    }
    fields.appendChild(wrap);
    el[q.id] = wrap;
  });

  const isAnswered = q => { const v = answers[q.id]; return q.type === 'multi' ? Array.isArray(v) && v.length > 0 : !!v; };
  const visible = q => applies(q.id, answers);
  const required = q => !q.optional;

  const paint = () => {
    QUESTIONS.forEach(q => {
      const wrap = el[q.id];
      if (q.type === 'radio' || q.type === 'multi') {
        const chosen = q.type === 'multi' ? (answers[q.id] || []) : [answers[q.id]];
        const full = q.type === 'multi' && chosen.length >= q.max;
        wrap.querySelectorAll('.fs-opt').forEach(label => {
          const input = label.querySelector('input');
          const on = chosen.includes(input.value);
          input.checked = on;
          label.classList.toggle('is-checked', on);
          const lock = full && !on;
          input.disabled = lock;
          label.classList.toggle('is-disabled', lock);
        });
        if (q.type === 'multi') wrap.querySelector('[data-count]').textContent = `${chosen.length} of ${q.max} chosen`;
      } else if (q.type === 'urls') q.fields.forEach(([f]) => { const i = wrap.querySelector(`[name="${f}"]`); if (document.activeElement !== i) i.value = answers[f] || ''; });
      else wrap.querySelector('textarea').value = answers[q.id] || '';
    });
    form.elements.consent.checked = !!answers.consent;
  };

  const refresh = () => {
    let changed = true;
    while (changed) { // dropping one answer can hide another question
      changed = false;
      QUESTIONS.forEach(q => { if (!visible(q) && answers[q.id] !== undefined) { delete answers[q.id]; changed = true; } });
    }
    let n = 0, reqTotal = 0, reqDone = 0;
    QUESTIONS.forEach(q => {
      const show = visible(q);
      el[q.id].hidden = !show;
      if (!show) return;
      if (required(q)) { n += 1; reqTotal += 1; if (isAnswered(q)) reqDone += 1; }
      const numEl = el[q.id].querySelector('[data-num]'); if (numEl) numEl.textContent = required(q) ? n : '';
    });
    bar.style.width = `${reqTotal ? (reqDone / reqTotal) * 100 : 0}%`;
    barText.textContent = `${reqDone} of ${reqTotal} answered`;
    paint();
    saveDraft();
  };

  const showError = (wrap, msg) => {
    wrap.classList.add('has-error');
    let p = wrap.querySelector('.fs-q__err');
    if (!p) { p = document.createElement('p'); p.className = 'fs-q__err'; p.setAttribute('role', 'alert'); wrap.appendChild(p); }
    p.textContent = msg;
  };
  const clearError = wrap => { wrap.classList.remove('has-error'); wrap.querySelector('.fs-q__err')?.remove(); };

  form.addEventListener('change', event => {
    const t = event.target;
    if (!(t instanceof HTMLInputElement) && !(t instanceof HTMLTextAreaElement)) return;
    if (t.name === 'consent') answers.consent = t.checked;
    else if (t.hasAttribute('data-guest')) {
      answers[t.name] = t.value.trim(); if (!answers[t.name]) delete answers[t.name];
      clearError(el.guests);
    } else {
      const q = QUESTIONS.find(x => x.id === t.name);
      if (!q) return;
      if (q.type === 'radio') answers[q.id] = t.value;
      else if (q.type === 'multi') {
        const set = new Set(answers[q.id] || []);
        if (t.checked) { if (set.size < q.max) set.add(t.value); } else set.delete(t.value);
        answers[q.id] = q.options.map(o => o[0]).filter(v => set.has(v));
        if (!answers[q.id].length) delete answers[q.id];
      } else { answers[q.id] = t.value.trim(); if (!answers[q.id]) delete answers[q.id]; }
      clearError(el[q.id]);
    }
    refresh();
  });
  form.addEventListener('input', event => {
    const t = event.target;
    if (t instanceof HTMLTextAreaElement || t.hasAttribute?.('data-guest')) { answers[t.name] = t.value; saveDraft(); }
  });
  form.addEventListener('focusin', e => e.target.closest?.('.fs-opt')?.classList.add('is-focus'));
  form.addEventListener('focusout', e => e.target.closest?.('.fs-opt')?.classList.remove('is-focus'));

  const validate = () => {
    errorBox.hidden = true;
    let first = null;
    QUESTIONS.forEach(q => {
      clearError(el[q.id]);
      if (!visible(q)) return;
      if (required(q) && !isAnswered(q)) {
        showError(el[q.id], q.type === 'multi' ? 'Please choose at least one (up to three).' : 'Please choose one answer.');
        first = first || el[q.id];
      }
    });
    const gq = QUESTIONS.find(q => q.type === 'urls');
    if (gq) {
      const seen = new Set(); let badInput = null, msg = '';
      gq.fields.forEach(([f, t], i) => {
        const input = el[gq.id].querySelector(`[name="${f}"]`);
        input.removeAttribute('aria-invalid');
        const raw = (answers[f] || '').trim();
        if (!raw || badInput) return;
        const link = normaliseInstagram(raw);
        if (!link) { badInput = input; msg = `Guest dancer ${i + 1}: please paste an Instagram profile link, like https://www.instagram.com/username (or leave it blank).`; }
        else if (seen.has(link)) { badInput = input; msg = `Guest dancer ${i + 1} is the same profile as an earlier suggestion. Please suggest a different dancer or leave it blank.`; }
        else seen.add(link);
      });
      if (badInput) { badInput.setAttribute('aria-invalid', 'true'); showError(el[gq.id], msg); first = first || el[gq.id]; }
    }
    if (first) first.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return !first;
  };

  function openForm() {
    gate.hidden = true; done.hidden = true; form.hidden = false;
    verifiedNote.textContent = `Email verified: ${session.email}`;
    formShownAt = Date.now();
    refresh();
    $('#survey').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function backToGate(message) {
    session = null; safeDel(SESSION_KEY);
    form.hidden = true; gate.hidden = false; codeForm.hidden = true; emailForm.hidden = false;
    gateMsg(message);
  }

  // Resume a verified session (reload, WhatsApp in-app browser reopening, etc.).
  if (safeGet(DONE_KEY)) showDone();
  else {
    try { session = JSON.parse(safeGet(SESSION_KEY) || 'null'); } catch { session = null; }
    if (session && session.token && Date.now() - session.at < SESSION_MS) openForm(); else if (session) safeDel(SESSION_KEY);
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!session) { backToGate('Please verify your email first.'); return; }
    if (!validate()) return;

    if (form.elements.website.value) { showDone(); return; } // honeypot: bots get a fake success and nothing is sent
    // A real person who resumed a saved draft may press send quickly: wait out the minimum time rather than drop their answers.
    const wait = 8000 - (Date.now() - formShownAt);
    submitBtn.disabled = true; submitBtn.textContent = 'Sending…';
    if (wait > 0) await new Promise(r => setTimeout(r, wait));

    const id = safeGet(ID_KEY) || (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2));
    safeSet(ID_KEY, id);
    const payload = { schema: SCHEMA, submissionId: id, email: session.email, token: session.token, elapsedMs: Math.max(Date.now() - formShownAt, 8000), source: params.get('src') || '' };
    QUESTIONS.forEach(q => {
      if (!visible(q)) return; // skipped questions are simply absent; the server records "n/a"
      if (q.type === 'urls') { q.fields.forEach(([f]) => { payload[f] = normaliseInstagram(answers[f] || '') || ''; }); return; }
      const v = answers[q.id];
      payload[q.id] = q.type === 'multi' ? (v || []) : (v || '');
    });
    payload.consent = !!answers.consent;
    errorBox.hidden = true;

    try {
      const out = await api('submit', payload);
      if (out.status === 'ok' || out.status === 'duplicate') {
        safeSet(DONE_KEY, '1'); safeDel(DRAFT_KEY); safeDel(SESSION_KEY);
        showDone(); return;
      }
      if (out.status === 'already') { safeDel(DRAFT_KEY); safeDel(SESSION_KEY); showAlready(); return; }
      if (out.message === 'bad-token') { backToGate('Your email verification expired. Please verify again — your answers are saved on this device.'); return; }
      const e = new Error(out.message || 'rejected'); e.rejected = true; throw e;
    } catch (err) {
      errorBox.textContent = err.rejected ? `Sorry, your answers were not saved (${err.message}). Please check your answers and try again.`
        : 'We couldn’t confirm your answers were saved. Please check your connection and press send again — it won’t create a duplicate.';
      errorBox.hidden = false;
      submitBtn.disabled = false; submitBtn.textContent = 'Send my answers';
    }
  });
}
