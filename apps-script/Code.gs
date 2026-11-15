  /**
   * Dublin Sensual Festival — February 2028 concept survey (schema v2).
   * Google Apps Script web app that appends validated responses to a PRIVATE Google Sheet.
   *
   * Setup: see apps-script/README.md. Bind this script to the Sheet (Extensions → Apps Script).
   * Responses go to a tab named "Responses_v2". This script never edits or deletes existing rows, and it
   * never touches any other tab. If Responses_v2 already exists with different headers it refuses to write.
   */
  
  var SHEET_NAME = 'Responses_v2';
  var SCHEMA_VERSION = 'v2';
  var CODE_VERSION = 'budget-brackets-2026-11-15';   // shown by opening the /exec URL, to prove which code is deployed
  var MAX_BODY = 6000;           // bytes; real submissions are about 1 KB
  var MAX_PER_MINUTE = 90;       // global cap across start/verify/submit calls
  var CODE_TTL_S = 600;          // emailed code valid for 10 minutes
  var CODE_MAX_TRIES = 5;
  var RESEND_COOLDOWN_S = 60;
  var TOKEN_TTL_S = 7200;        // verified-email token valid for 2 hours
  var MIN_MAIL_QUOTA = 5;        // stop sending codes when the daily mail quota is nearly gone
  var MIN_ELAPSED_MS = 8000;     // faster than this is a bot
  var SKIPPED = 'n/a';           // written when a question did not apply to the respondent
  
  // Mirrors assets/festival-survey-questions.js. tests/survey.test.mjs fails if they drift.
  var ENUMS = {
    location: ['dublin', 'meath', 'ireland_other', 'outside_ireland'],
    interest: ['yes_definitely', 'yes_probably', 'unsure', 'no_probably', 'no_definitely'],
    stay: ['all_nights', 'some_nights', 'travel_home', 'stay_nearby', 'unsure', 'not_attend'],
    room: ['private', 'share_2', 'share_3', 'share_4', 'not_stay', 'unsure'],
    sharing: ['friends', 'anyone', 'maybe', 'own_room', 'not_overnight'],
    afford: ['reasonable', 'only_sharing', 'depends_lineup', 'too_expensive', 'no_overnight'],
    important: ['social_dancing', 'intl_dancers', 'dance_artists', 'instructors', 'workshops', 'shows', 'djs', 'connections', 'hotel_atmosphere', 'price'],
    priority: ['social_quality', 'intl_dancers', 'famous_artists', 'workshops', 'music', 'shows', 'hotel', 'price'],
    pass_budget: ['100_129', '130_159', '160_199', 'no_pass'],
    total_budget: ['160_199', '200_249', '250_299', '300_349', '350_399', '400_449', '450_499', '500_plus', 'no_accom'],
    travel: ['drive', 'friends', 'shuttle', 'public', 'hotel', 'not_attend', 'unsure'],
    timing: ['yes', 'probably', 'unsure', 'probably_not', 'no'],
    booking: ['very_likely', 'somewhat', 'undecided', 'unlikely', 'no'],
    concern: ['cost', 'accom_cost', 'travel', 'dates', 'guest_quality', 'instructor_quality', 'no_overnight', 'other']
  };
  var MULTI_MAX = { important: 3 };
  var GUEST_FIELDS = ['guest1', 'guest2', 'guest3'];   // optional Instagram profile links
  var IG_RESERVED = ['p', 'reel', 'reels', 'explore', 'stories', 'accounts', 'tv', 'direct', 'about', 'legal', 'privacy', 'developer', 'web', 'directory'];
  
  // One entry per sheet column, in order. Rows are built from this list, so a column can never receive another's value.
  var COLUMNS = [
    ['Timestamp', 'timestamp'], ['SubmissionId', 'submissionId'], ['SchemaVersion', 'schema'],
    ['Q1_Location', 'location'], ['Q2_Interest', 'interest'], ['Q3_StayPlan', 'stay'], ['Q4_RoomChoice', 'room'],
    ['Q5_SharingComfort', 'sharing'], ['Q6_Affordability', 'afford'], ['Q7_TopThreeValues', 'important'],
    ['Q8_SingleTopPriority', 'priority'], ['Q9_PassBudget', 'pass_budget'], ['Q10_TotalWeekendBudget', 'total_budget'],
    ['Q11_TravelIfNotStaying', 'travel'], ['Q12_FebruaryTiming', 'timing'], ['Q13_BookingIntent', 'booking'],
    ['Q14_BiggestConcern', 'concern'], ['Q15_Feedback', 'feedback'], ['Q16_Email', 'email'],
    ['Q16_EmailConsent', 'consent'], ['Source', 'source'], ['ElapsedMs', 'elapsedMs'], ['EmailKey', 'emailKey'],
    // Added after the first rows existed: appended at the end so older rows and columns keep their places.
    ['Q14b_GuestDancer1_Instagram', 'guest1'], ['Q14b_GuestDancer2_Instagram', 'guest2'], ['Q14b_GuestDancer3_Instagram', 'guest3']
  ];
  var BASE_COLUMNS = 23;   // columns that existed before the guest-dancer question
  
  // Skip rules. Mirrors applies() in assets/festival-survey-questions.js.
  function applies_(id, a) {
    var stay = a.stay;
    var mayStay = stay === 'all_nights' || stay === 'some_nights' || stay === 'unsure';
    switch (id) {
      case 'room': return mayStay;
      case 'sharing':
      case 'afford': return mayStay && !!a.room && a.room !== 'not_stay';
      case 'travel': return stay === 'travel_home' || stay === 'stay_nearby' || stay === 'unsure';
      case 'pass_budget':
      case 'total_budget': return stay !== 'not_attend';
      default: return true;
    }
  }
  
  function doPost(e) {
    var lock = LockService.getScriptLock();
    try {
      lock.waitLock(15000);
    } catch (err) {
      return reply_('error', 'busy');
    }
    try {
      var raw = (e && e.postData && e.postData.contents) || '';
      if (!raw || raw.length > MAX_BODY) return reply_('error', 'bad-request');
  
      var data;
      try { data = JSON.parse(raw); } catch (err) { return reply_('error', 'bad-request'); }
      if (!data || typeof data !== 'object' || Array.isArray(data)) return reply_('error', 'bad-request');
  
      if (!rateOk_()) return reply_('error', 'rate-limited');
  
      if (data.action === 'start') return start_(data);
      if (data.action === 'verify') return verify_(data);
      if (data.action === 'submit') return submit_(data);
      return reply_('error', 'bad-request');
    } catch (err) {
      console.error(err);
      return reply_('error', 'server');
    } finally {
      lock.releaseLock();
    }
  }
  
  function normEmail_(v) {
    var email = typeof v === 'string' ? v.trim().toLowerCase() : '';
    if (!email || email.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return '';
    return email;
  }
  
  function emailExists_(sheet, key) {
    var last = sheet.getLastRow();
    if (last < 2) return false;
    var keys = sheet.getRange(2, colIndex_('emailKey'), last - 1, 1).getValues();
    for (var j = 0; j < keys.length; j++) if (keys[j][0] === key) return true;
    return false;
  }
  
  // Step 1. Already responded -> "already". Otherwise email a 6-digit code.
  function start_(d) {
    var email = normEmail_(d.email);
    if (!email) return reply_('error', 'bad-email');
    var key = hash_(email);
    var sheet = sheet_();
    if (!sheet) return reply_('error', 'schema-mismatch');
    if (emailExists_(sheet, key)) return reply_('already', 'already-saved');
  
    var cache = CacheService.getScriptCache();
    if (cache.get('cool-' + key)) return reply_('error', 'wait');
    if (MailApp.getRemainingDailyQuota() < MIN_MAIL_QUOTA) return reply_('error', 'email-unavailable');
  
    var code = ('000000' + Math.floor(Math.random() * 1000000)).slice(-6);
    cache.put('otp-' + key, JSON.stringify({ h: hash_(code + ':' + key), tries: 0 }), CODE_TTL_S);
    cache.put('cool-' + key, '1', RESEND_COOLDOWN_S);
    try {
      MailApp.sendEmail({
        to: email,
        subject: 'Your Dublin Sensual Festival survey code: ' + code,
        name: 'Dublin Sensual Festival',
        body: 'Your verification code is ' + code + '.\n\nIt is valid for 10 minutes. Enter it on the survey page to continue.\n\n' +
          'If you did not ask for this, you can ignore this email. Nothing happens unless the code is entered.'
      });
    } catch (err) {
      console.error(err);
      cache.remove('otp-' + key); cache.remove('cool-' + key);
      return reply_('error', 'email-failed');
    }
    return reply_('code_sent', 'sent');
  }
  
  // Step 2. Check the code. On success hand back a token proving this email was verified.
  function verify_(d) {
    var email = normEmail_(d.email);
    if (!email) return reply_('error', 'bad-email');
    if (typeof d.code !== 'string' || !/^\d{6}$/.test(d.code)) return reply_('error', 'wrong-code');
    var key = hash_(email);
    var cache = CacheService.getScriptCache();
    var raw = cache.get('otp-' + key);
    if (!raw) return reply_('error', 'code-expired');
    var rec = JSON.parse(raw);
    if (rec.tries >= CODE_MAX_TRIES) { cache.remove('otp-' + key); return reply_('error', 'too-many-tries'); }
    if (rec.h !== hash_(d.code + ':' + key)) {
      rec.tries += 1;
      cache.put('otp-' + key, JSON.stringify(rec), CODE_TTL_S);
      return reply_('error', 'wrong-code');
    }
    cache.remove('otp-' + key);
    var token = Utilities.getUuid();
    cache.put('tok-' + token, key, TOKEN_TTL_S);
    return replyObj_({ status: 'verified', message: 'verified', token: token });
  }
  
  // Step 3. Save the survey. Requires the token from step 2 for the same email.
  function submit_(d) {
    var email = normEmail_(d.email);
    if (!email) return reply_('error', 'bad-email');
    var key = hash_(email);
    if (typeof d.token !== 'string' || CacheService.getScriptCache().get('tok-' + d.token) !== key) return reply_('error', 'bad-token');
  
    var clean = validate_(d, email, key);
    if (typeof clean === 'string') return reply_('error', clean);
  
    var sheet = sheet_();
    if (!sheet) return reply_('error', 'schema-mismatch');
    var last = sheet.getLastRow();
  
    // Same submission id = a retry of a save that already happened (safe to confirm).
    // Same email = already responded. The token is deliberately not consumed, so a retry still works.
    if (last > 1) {
      var ids = sheet.getRange(2, colIndex_('submissionId'), last - 1, 1).getValues();
      for (var i = 0; i < ids.length; i++) if (ids[i][0] === clean.submissionId) return reply_('duplicate', 'already-saved');
    }
    if (emailExists_(sheet, key)) return reply_('already', 'already-saved');
  
    sheet.appendRow(COLUMNS.map(function (c) { return clean[c[1]]; }));
    return reply_('ok', 'saved');
  }
  
  // Run this once from the editor after pasting the code, to approve the permissions (Sheet + sending the code emails).
  function authorize() {
    SpreadsheetApp.getActiveSpreadsheet();
    return MailApp.getRemainingDailyQuota();
  }
  
  // Visiting the URL in a browser just confirms the script is live. Reveals nothing.
  function doGet() { return reply_('ok', 'survey-endpoint-live ' + CODE_VERSION); }
  
  function validate_(d, email, emailKey) {
    var out = { timestamp: new Date() };
    if (typeof d.submissionId !== 'string' || !/^[A-Za-z0-9-]{8,64}$/.test(d.submissionId)) return 'bad-id';
    out.submissionId = d.submissionId;
    if (d.schema !== SCHEMA_VERSION) return 'bad-schema';
    out.schema = SCHEMA_VERSION;
  
    var elapsed = Number(d.elapsedMs);
    if (!isFinite(elapsed) || elapsed < MIN_ELAPSED_MS) return 'too-fast';
    out.elapsedMs = Math.min(Math.round(elapsed), 86400000);
  
    // Questions are checked in order, so skip rules only ever look at answers already validated.
    var answers = {};
    for (var key in ENUMS) {
      var v = d[key];
      var applicable = applies_(key, answers);
      if (!applicable) {
        if (v !== undefined && v !== '' && !(Array.isArray(v) && v.length === 0)) return 'unexpected-' + key;
        out[key] = SKIPPED;
        continue;
      }
      if (MULTI_MAX[key]) {
        if (!Array.isArray(v) || v.length < 1 || v.length > MULTI_MAX[key]) return 'bad-' + key;
        var seen = {};
        for (var i = 0; i < v.length; i++) {
          if (typeof v[i] !== 'string' || ENUMS[key].indexOf(v[i]) === -1 || seen[v[i]]) return 'bad-' + key;
          seen[v[i]] = true;
        }
        answers[key] = v.join('|');
      } else {
        if (typeof v !== 'string' || ENUMS[key].indexOf(v) === -1) return 'bad-' + key;
        answers[key] = v;
      }
      out[key] = answers[key];
    }
  
    // Optional guest-dancer suggestions. Blank is fine; anything entered must be an Instagram profile link; no repeats.
    var seenGuests = {};
    for (var g = 0; g < GUEST_FIELDS.length; g++) {
      var gv = d[GUEST_FIELDS[g]];
      if (gv === undefined || gv === null || gv === '') { out[GUEST_FIELDS[g]] = ''; continue; }
      if (typeof gv !== 'string' || gv.length > 200) return 'bad-' + GUEST_FIELDS[g];
      var link = normaliseInstagram_(gv);
      if (!link) return 'bad-' + GUEST_FIELDS[g];
      if (seenGuests[link]) return 'duplicate-' + GUEST_FIELDS[g];
      seenGuests[link] = true;
      out[GUEST_FIELDS[g]] = link;
    }
  
    out.feedback = cleanText_(d.feedback, 400);
    out.source = cleanText_(d.source, 40);
  
    // Email was verified before we got here. The address itself is stored only with the person's consent to updates;
    // otherwise only its one-way hash is kept (for duplicate checks).
    out.emailKey = emailKey;
    if (d.consent === true) { out.email = neutralise_(email); out.consent = 'yes'; }
    else { out.email = ''; out.consent = ''; }
    return out;
  }
  
  // Mirrors normaliseInstagram() in assets/festival-survey-questions.js.
  function normaliseInstagram_(value) {
    if (typeof value !== 'string') return null;
    var m = /^(?:https?:\/\/)?(?:www\.)?instagram\.com\/([A-Za-z0-9._]{1,30})\/?(?:[?#]\S*)?$/i.exec(value.trim());
    if (!m) return null;
    var handle = m[1].toLowerCase();
    if (IG_RESERVED.indexOf(handle) !== -1 || /^\.|\.\.|\.$/.test(handle)) return null;
    return 'https://www.instagram.com/' + handle + '/';
  }
  
  function colIndex_(key) {
    for (var i = 0; i < COLUMNS.length; i++) if (COLUMNS[i][1] === key) return i + 1;
    throw new Error('unknown column ' + key);
  }
  
  // Strip control characters and cap length. Prefix to stop spreadsheet formula injection.
  function cleanText_(v, max) {
    if (typeof v !== 'string') return '';
    return neutralise_(v.replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max));
  }
  function neutralise_(s) { return /^[=+\-@\t\r]/.test(s) ? "'" + s : s; }
  
  function hash_(s) {
    var bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, s);
    return bytes.map(function (b) { return ('0' + (b & 0xff).toString(16)).slice(-2); }).join('');
  }
  
  function rateOk_() {
    var cache = CacheService.getScriptCache();
    var k = 'rate-' + Math.floor(Date.now() / 60000);
    var n = Number(cache.get(k) || 0) + 1;
    cache.put(k, String(n), 120);
    return n <= MAX_PER_MINUTE;
  }
  
  // Returns the Responses_v2 sheet, creating it with headers if new. Returns null (and writes nothing) if its headers differ.
  function sheet_() {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sh = ss.getSheetByName(SHEET_NAME);
    var headers = COLUMNS.map(function (c) { return c[0]; });
    if (!sh) {
      sh = ss.insertSheet(SHEET_NAME);
      sh.appendRow(headers);
      sh.setFrozenRows(1);
      return sh;
    }
    if (sh.getLastRow() === 0) { sh.appendRow(headers); sh.setFrozenRows(1); return sh; }
    if (sh.getMaxColumns() < headers.length) sh.insertColumnsAfter(sh.getMaxColumns(), headers.length - sh.getMaxColumns());
    var existing = sh.getRange(1, 1, 1, headers.length).getValues()[0];
    // The original columns must match exactly. Columns added later may be missing (blank header): they are added to
    // the header row only, to the right of the existing data. No existing row or cell is changed.
    for (var i = 0; i < headers.length; i++) {
      if (existing[i] === headers[i]) continue;
      if (i >= BASE_COLUMNS && (existing[i] === '' || existing[i] === undefined)) continue;
      return null;
    }
    var missing = false;
    for (var j = BASE_COLUMNS; j < headers.length; j++) if (existing[j] !== headers[j]) missing = true;
    if (missing) sh.getRange(1, BASE_COLUMNS + 1, 1, headers.length - BASE_COLUMNS).setValues([headers.slice(BASE_COLUMNS)]);
    return sh;
  }
  
  function replyObj_(o) {
    return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
  }
  
  function reply_(status, message) {
    return ContentService.createTextOutput(JSON.stringify({ status: status, message: message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
