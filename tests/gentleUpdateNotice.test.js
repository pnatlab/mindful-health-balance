const assert = require('node:assert/strict');
const test = require('node:test');
const { execFileSync } = require('node:child_process');
const { syntheticApp } = require('./helpers/syntheticApp');
const { createStore, key: awarenessKey } = require('../js/awarenessPreferences');
const html = require('node:fs').readFileSync(require.resolve('../index.html'), 'utf8');

const key = 'mindfulHealthReleaseNotice';
const noticeId = 'v2-6-4-care-and-clarity';
const returning = {
  mindfulHealthTheme: 'light',
  mindfulHealthDailyLog: JSON.stringify([{ Date: '2026-10-31', Water_ml: 500 }]),
  'mindfulHealthBalance:2026-11-01': JSON.stringify({ waterMl: 250 }),
  mhb_user_intention_profile_v1: JSON.stringify({ displayName: 'Synthetic' })
};

function openWelcome(values) {
  const f = syntheticApp({ values });
  f.context.document.body = f.node('body');
  f.run('initializeReleaseNotice(); applyThemePreference(); showWelcome()');
  return f;
}

test('first visit establishes a baseline and skips the announcement on reopening', () => {
  const first = openWelcome({ mindfulHealthLanguage: null });
  assert.equal(first.node('#welcomeRelease').hidden, true);
  assert.equal(first.node('#welcomeTitle').dataset.i18n, 'firstWelcomeTitle');
  assert.equal(first.values.get(key), first.run('releaseNotice.id'));
  const reopened = openWelcome(Object.fromEntries(first.values));
  assert.equal(reopened.node('#welcomeRelease').hidden, true);
});

for (const action of ['acknowledgeRelease', 'dismissRelease']) {
  test(action + ' suppresses only this announcement and preserves personal data', () => {
    const f = openWelcome(returning);
    assert.equal(f.node('#welcomeRelease').hidden, false);
    assert.equal(f.values.has(key), false);
    f.writes.length = 0;
    f.listeners['#' + action + ':click']();
    assert.equal(f.node('#welcomeRelease').hidden, true);
    assert.deepEqual(f.writes, [key]);
    assert.equal(f.values.has(awarenessKey), false);
    for (const [name, value] of Object.entries(returning)) {
      assert.equal(f.values.get(name), value);
    }
    f.run('setLanguagePreference("zh"); setThemePreference("dark"); showWelcome()');
    assert.equal(f.node('#welcomeRelease').hidden, true);
    const reopened = openWelcome(Object.fromEntries(f.values));
    assert.equal(reopened.node('#welcomeRelease').hidden, true);
    const next = openWelcome({ ...returning, [key]: 'earlier-announcement' });
    assert.equal(next.node('#welcomeRelease').hidden, false);
  });
}

test('all locales provide concise release content for Welcome and About', () => {
  const f = syntheticApp();
  assert.equal(f.run('releaseNotice.id'), noticeId);
  const titles = { th: 'ดูแลตัวเองได้ง่ายขึ้นอีกนิด 🩵', en: 'A little easier to care for yourself 🩵', zh: '让照顾自己变得更轻松一点 🩵' };
  for (const language of ['th', 'en', 'zh']) {
    f.run(`currentLanguage = '${language}'`);
    const note = f.run('releaseNotice[currentLanguage]');
    assert.ok(note.description && note.highlights.length === 3);
    assert.equal(f.run('translations[currentLanguage].releaseTitle'), titles[language]);
    assert.match(note.highlights[0][1], /Reflection|reflection|回顾/);
    assert.match(note.highlights[1][1], /สี|Colors|颜色/);
    assert.match(note.highlights[2][1], /น้ำ|water|饮水/);
    assert.ok(note.highlights.every(([heading, body]) => heading && body));
    assert.match(note.closing, /☀️🍵📘/);
    assert.equal(note.closing.split('\n').length, 2);
    assert.equal(html.match(/With care, pnat &amp; NuTuenSai 🩵/g).length, 2);
    for (const field of ['purpose','aboutAlignment','logContext','yearWish','yearCare','yearSpace','yearClosing']) {
      assert.ok(f.run('t("' + field + '")'));
    }
    for (const label of ['firstWelcomeTitle', 'releaseTitle', 'releaseAcknowledge', 'releaseDismiss']) {
      assert.ok(f.run(`translations[currentLanguage].${label}`));
    }
  }
  assert.deepEqual(f.writes, []);
});

test('the new notice replaces an earlier ID locally without changing personal records', () => {
  const f = openWelcome({ ...returning, [key]: 'same-day-restore-guide' });
  assert.equal(f.node('#welcomeRelease').hidden, false);
  assert.equal(f.values.get(key), 'same-day-restore-guide');
  f.writes.length = 0;
  f.listeners['#acknowledgeRelease:click']();
  assert.equal(f.values.get(key), noticeId);
  for (const [name, value] of Object.entries(returning)) {
    assert.equal(f.values.get(name), value);
  }
  assert.deepEqual(f.writes, [key]);
});

test('Previous acknowledgments allow the new notice without altering confirmed awareness', () => {
  const confirmed = JSON.stringify({
    schemaVersion: 1, policyVersion: '0.1', mode: 'custom', revision: 2, reflectionConsent: true,
    custom: { water: { choice: 'target', targetMl: 2000 } }
  });
  for (const action of ['acknowledgeRelease', 'dismissRelease']) {
    const previous = action === 'dismissRelease' ? 'living-overview-introduction' : 'gentle-yesterday-context-introduction';
    const f = openWelcome({ ...returning, [key]: previous, [awarenessKey]: confirmed });
    const store = createStore(() => f.storage);
    assert.equal(f.node('#welcomeRelease').hidden, false);
    const before = store.read().effective;
    assert.equal(before.mode, 'custom');
    f.writes.length = 0;
    f.listeners['#' + action + ':click']();
    assert.deepEqual(f.writes, [key]);
    assert.equal(f.values.get(key), noticeId);
    assert.equal(f.values.get(awarenessKey), confirmed);
    assert.deepEqual(store.read().effective, before);
    assert.equal(openWelcome(Object.fromEntries(f.values)).node('#welcomeRelease').hidden, true);
  }
});

test('New Year greeting stays independent of the announcement and has no acknowledgment', () => {
  const card = html.match(/<section class="new-year-card"[\s\S]*?<\/section>/)[0];
  assert.match(card, /Happy New Year 2027/);
  assert.match(card, /pnat &amp; NuTuenSai/);
  assert.match(card, /aria-labelledby="newYearTitle" hidden>/);
  assert.doesNotMatch(card, /button|data-release-note/);
  assert.ok(html.indexOf('id="beginWelcome"') < html.indexOf(card));
  assert.ok(html.indexOf(card) < html.indexOf('id="welcomeRelease"'));
});

test('21-day greeting follows local dates on Welcome entry and the existing foreground minute refresh', () => {
  for (const acknowledgment of ['earlier-notice', 'v2-6-in-tune-with-life', noticeId]) {
    const f = openWelcome({ ...returning, [key]: acknowledgment, [awarenessKey]: 'synthetic-consent' });
    const card = f.node('.new-year-card');
    const before = [...f.values];
    let tick;
    f.context.setInterval = (callback, delay) => {
      assert.equal(delay, 60000);
      tick = callback;
      return 1;
    };
    f.run('startTodayStateOrbRefresh()');
    f.writes.length = 0;
    for (const [time, hidden] of [
      ['2026-12-31T23:59:59', true], ['2027-01-01T00:00:00', false],
      ['2027-01-21T23:59:59', false], ['2027-01-22T00:00:00', true],
      ['2027-02-01T00:00:00', true],
      ['2028-01-01T12:00:00', true]
    ]) {
      f.setNow(time);
      tick();
      assert.equal(card.hidden, hidden, time);
      f.run('showWelcome()');
      assert.equal(card.hidden, hidden, time);
      assert.equal(f.node('#welcomeRelease').hidden, acknowledgment === noticeId);
    }
    assert.deepEqual([...f.values], before);
    assert.deepEqual(f.writes, []);
  }
});

test('local calendar date controls both inclusive boundaries across time zones', () => {
  const check = (timeZone, instant) => {
    const script = `const {syntheticApp}=require('./tests/helpers/syntheticApp');\n` +
      `const f=syntheticApp();f.setNow(${JSON.stringify(instant)});f.run('updateNewYearGreeting()');\n` +
      `process.stdout.write(f.node('.new-year-card').hidden?'hidden':'visible');`;
    return execFileSync(process.execPath, ['-e', script], {
      cwd: require('node:path').resolve(__dirname, '..'),
      env: { ...process.env, TZ: timeZone },
      encoding: 'utf8'
    });
  };

  assert.equal(check('America/Los_Angeles', '2027-01-01T00:30:00Z'), 'hidden');
  assert.equal(check('Asia/Bangkok', '2027-01-01T00:30:00Z'), 'visible');
  assert.equal(check('America/Los_Angeles', '2027-01-22T07:30:00Z'), 'visible');
  assert.equal(check('Asia/Bangkok', '2027-01-22T07:30:00Z'), 'hidden');
});

test('a visible-page resume expires the greeting without storage or notice changes', () => {
  const f = openWelcome({ ...returning, [key]: noticeId, [awarenessKey]: 'synthetic-consent' });
  const card = f.node('.new-year-card');
  f.context.document.body = f.node('body');
  for (const name of [
    'initializeReleaseNotice', 'applyThemePreference', 'applyTranslations', 'renderDate',
    'renderDrinkOptions', 'renderActivityOptions', 'renderEnergyCauseOptions', 'renderPracticeOptions',
    'bindEvents', 'loadUserIntentionProfileIntoForm', 'initWelcome', 'startThemeAutoRefresh',
    'updateTodayStateOrb', 'startTodayStateOrbRefresh', 'syncUI', 'renderDailyLogTable',
    'refreshRecordingDate', 'updateReflectionInvitation', 'refreshYesterdaySurface', 'refreshPeriod'
  ]) f.context[name] = () => {};
  f.listeners.DOMContentLoaded();
  assert.equal(typeof f.listeners.visibilitychange, 'function');
  f.writes.length = 0;

  f.setNow('2027-01-21T23:59:00');
  f.run('updateNewYearGreeting()');
  assert.equal(card.hidden, false);
  f.context.document.hidden = true;
  f.setNow('2027-01-22T00:01:00');
  f.listeners.visibilitychange();
  assert.equal(card.hidden, false, 'hidden pages defer refresh');
  f.context.document.hidden = false;
  f.listeners.visibilitychange();
  assert.equal(card.hidden, true, 'visible resume applies the local-date boundary');
  assert.equal(f.node('#welcomeRelease').hidden, true);
  assert.equal(f.values.get(awarenessKey), 'synthetic-consent');
  assert.deepEqual(f.writes, []);
});

test('both notice surfaces render the same three localized benefits and closing after language changes', () => {
  const app = openWelcome({ ...returning, [key]: 'v2-6-in-tune-with-life' });
  const surfaces = Array.from({ length: 2 }, () => {
    const list = { replaceChildren() { this.items = []; }, append(item) { this.items.push(item); } };
    const fields = { p: {}, ul: list, '.release-closing': {} };
    return { fields, querySelector: selector => fields[selector] };
  });
  const document = app.context.document;
  document.querySelectorAll = selector => selector === '[data-release-note]' ? surfaces : [];
  document.createElement = () => ({ append(label, body) { this.parts = [label.textContent, body]; } });
  app.writes.length = 0;
  for (const language of ['th', 'en', 'zh']) {
    app.run("currentLanguage = '" + language + "'; renderReleaseNotice()");
    const note = app.run('releaseNotice[currentLanguage]');
    for (const { fields } of surfaces) {
      assert.equal(fields.p.textContent, note.description);
      assert.deepEqual(fields.ul.items.map(item => item.parts), JSON.parse(JSON.stringify(note.highlights)));
      assert.equal(fields['.release-closing'].textContent, note.closing);
    }
  }
  assert.deepEqual(app.writes, []);
  assert.equal(app.values.get(key), 'v2-6-in-tune-with-life');
});
