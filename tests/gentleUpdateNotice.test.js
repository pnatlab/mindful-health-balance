const assert = require('node:assert/strict');
const test = require('node:test');
const { syntheticApp } = require('./helpers/syntheticApp');

const key = 'mindfulHealthReleaseNotice';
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
  assert.equal(f.run('releaseNotice.id'), 'living-overview-introduction');
  for (const language of ['th', 'en', 'zh']) {
    f.run(`currentLanguage = '${language}'`);
    const note = f.run('releaseNotice[currentLanguage]');
    assert.ok(note.description && note.highlights.length === 3);
    assert.match(note.highlights.join(' '), /7|14|30|7、14/);
    assert.match(note.highlights.join(' '), /Auto/);
    assert.match(note.highlights.join(' '), /Today|วันนี้|今天/);
    assert.match(note.highlights.join(' '), /Mind Note/);
    assert.match(note.highlights.join(' '), /Orb|วงกลม|圆球/);
    assert.match(note.highlights.join(' '), /save|บันทึก|保存/);
    assert.match(note.highlights.join(' '), /read-only|อ่านอย่างเดียว|只读/);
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
  assert.equal(f.values.get(key), 'living-overview-introduction');
  for (const [name, value] of Object.entries(returning)) {
    assert.equal(f.values.get(name), value);
  }
  assert.deepEqual(f.writes, [key]);
});
