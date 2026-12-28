const assert = require('node:assert/strict');
const test = require('node:test');
const { syntheticApp } = require('./helpers/syntheticApp');
const { createStore, key: awarenessKey } = require('../js/awarenessPreferences');
const { copy } = require('../js/awarenessProfile');

const key = 'mindfulHealthReleaseNotice';
const noticeId = 'gentle-yesterday-context-introduction';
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
  const titles = { th: 'การใส่ใจจากวันก่อน', en: 'Gentle Yesterday Context', zh: '轻轻回看前一天' };
  for (const language of ['th', 'en', 'zh']) {
    f.run(`currentLanguage = '${language}'`);
    const note = f.run('releaseNotice[currentLanguage]');
    assert.ok(note.description && note.highlights.length === 3);
    assert.equal(f.run('translations[currentLanguage].releaseTitle'), titles[language]);
    const labels = copy[language];
    for (const field of ['off', 'auto', 'custom', 'save']) {
      assert.ok(note.highlights[0].includes(labels[field]));
    }
    assert.match(note.highlights[1], /MHB/);
    assert.match(note.highlights[1], /water target|เป้าหมายน้ำ|饮水目标/);
    assert.match(note.highlights[2], /day before your selected date|วันก่อนวันที่เลือก|所选日期前一天/);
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

test('Living Overview acknowledgment allows the new notice without altering confirmed awareness', () => {
  const confirmed = JSON.stringify({
    schemaVersion: 1, policyVersion: '0.1', mode: 'custom', revision: 2, reflectionConsent: true,
    custom: { water: { choice: 'target', targetMl: 2000 } }
  });
  for (const action of ['acknowledgeRelease', 'dismissRelease']) {
    const f = openWelcome({ ...returning, [key]: 'living-overview-introduction', [awarenessKey]: confirmed });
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
