const assert = require('node:assert/strict');
const test = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const { syntheticApp } = require('./helpers/syntheticApp');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(__dirname, '..', 'style.css'), 'utf8');
const plain = value => JSON.parse(JSON.stringify(value));

const historicalMeal = JSON.stringify([{ meal_id: 'synthetic', date: '2026-11-01', meal_name: 'Synthetic history', record_schema_version: '2', items: [] }]);

test('Overview uses the same semantic colors as Today and puts its only exploration action after the facts', () => {
  for (const [focus, signal, gradient, core, edge] of [
    ['hydration', 'hydration', 'Water', '#60b8e5', '#8fd8f0'],
    ['sleep', 'rest', 'Rest', '#a69ae6', '#d2c9f3'],
    ['activity', 'activity', 'Activity', '#7ac7b2', '#b8e7cb'],
    ['drinks', 'drinks', 'Drinks', '#dfa875', '#f6d6a6'],
    ['mindNote', 'mind', 'Mind', '#be9bdb', '#e2c4f3']
  ]) {
    const token = '--living-' + signal;
    assert.ok(css.includes(token + ': ' + core));
    assert.ok(css.includes(token + '-edge: ' + edge));
    const stops = html.match(new RegExp('id="living' + gradient + '"(.*?)</radialGradient>'))[1];
    assert.ok(stops.includes('var(' + token + ')'));
    assert.ok(stops.includes('var(' + token + '-edge)'));
    const palette = css.split('#readPeriod[data-focus="' + focus + '"]')[1].split('}')[0];
    assert.ok(palette.includes('var(' + token + ')'));
    assert.ok(palette.includes('var(' + token + '-edge)'));
  }
  assert.match(html, /id="readPeriod"[^>]*aria-controls="periodReading" aria-expanded="false"/);
  assert.equal(html.match(/id="explorePeriod"/g).length, 1);
  assert.match(html, /id="periodEvidence">\s*<summary[^>]*>.*<\/summary>\s*<div id="periodFacts"><\/div>\s*<p[^>]+period.exploreScope[^>]*>.*<\/p>\s*<button[^>]+id="explorePeriod"[^>]*>.*<\/button>\s*<\/details>/);
});

test('Living Balance uses independent current-form signals, including recorded zero sleep, with no canonical writes', () => {
  const fixture = syntheticApp({ language: 'en', values: { mhb_meal_records_v1: historicalMeal } });
  const before = [...fixture.values];
  const blank = plain(fixture.run('getLivingBalanceSignals()'));
  assert.deepEqual(Object.values(blank), Array(7).fill(''));
  fixture.run('appState.waterMl=250; appState.sleepHours=0; appState.selectedState.mind="เฉย ๆ";');
  const partial = plain(fixture.run('getLivingBalanceSignals()'));
  assert.deepEqual(partial, { ...blank, hydration: '250 ml', rest: '0 hours', mind: 'Neutral' });
  fixture.run('appState.selectedState.energy="กลาง"; appState.activities=["เดินเยอะ"]; appState.drinks=["กาแฟ"]; appState.practiceRoot="body";');
  const complete = plain(fixture.run('getLivingBalanceSignals()'));
  assert.equal(Object.values(complete).filter(Boolean).length, 7);
  fixture.run('renderLivingBalance()');
  for (const key of Object.keys(complete)) {
    assert.equal(fixture.node(`[data-living-layer="${key}"]`).dataset.present, 'true');
    assert.equal(fixture.node(`[data-living-value="${key}"]`).textContent, complete[key]);
  }
  assert.deepEqual([...fixture.values], before);
  assert.deepEqual(fixture.writes, []);
  fixture.values.delete("mindfulHealthDailyLog");
  assert.equal(fixture.run("getDailySaveStatusState().text"), "No Daily Log for this date yet");
  fixture.values.set("mindfulHealthDailyLog", "malformed");
  assert.match(fixture.run("getDailySaveStatusState().text"), /Daily Log unavailable/);
  assert.doesNotMatch(html, /dailyBalanceCount|dailyBalanceOrb/);
});

test('Mind Note preview preserves the full human-authored text and distinguishes draft, saved and cleared form', () => {
  const note = 'Synthetic text.\n' + 'A reflection in my own words. '.repeat(5) + '<b>Literal text</b>';
  const fixture = syntheticApp({ language: 'en', daily: JSON.stringify([{ Date: '2026-11-01', Mind_Note_Text: note }]) });
  const before = [...fixture.values];
  fixture.context.note = note;
  fixture.run('appState.mindNoteText=note; renderLivingNote()');
  assert.equal(fixture.node('#livingNoteFull').textContent, note);
  assert.ok(fixture.node('#livingNoteExcerpt').textContent.endsWith('…'));
  assert.equal(fixture.node('#livingNoteStatus').textContent, 'Matches saved note');
  fixture.run('appState.mindNoteText=note+" changed"; renderLivingNote()');
  assert.equal(fixture.node('#livingNoteStatus').textContent, 'Current text · unsaved');
  fixture.run('appState.mindNoteText=""; renderLivingNote()');
  assert.equal(fixture.node('#livingNoteDetails').hidden, true);
  assert.equal(fixture.node('#livingNoteStatus').textContent, 'Form is blank · a saved note exists');
  assert.deepEqual([...fixture.values], before);
  assert.deepEqual(fixture.writes, []);
  assert.equal((html.match(/id="mindNoteText"/g) || []).length, 1);
});

test('Overview keeps the existing review and log destinations and About owns information/settings', () => {
  const fixture = syntheticApp();
  fixture.node('#periodLimit').value = '30';
  fixture.node('#periodFocus').value = 'auto';
  fixture.run('renderFieldReview=()=>{}; updateHistoricalMealManagementButton=()=>{};');
  assert.deepEqual([...html.matchAll(/data-view="([^"]+)"/g)].map(m => m[1]), ['today', 'reflection', 'overview', 'intention-profile', 'about']);
  fixture.run('setActiveView("overview")');
  assert.equal(fixture.run('currentView'), 'overview');
  fixture.run('setActiveView("field-review")');
  assert.equal(fixture.run('currentView'), 'field-review');
  fixture.run('setActiveView("log"); setActiveView("about");');
  assert.equal(fixture.node('#overviewTabs').hidden, true);
  fixture.run('setActiveView("overview")');
  assert.equal(fixture.run('currentView'), 'overview');
  assert.equal(fixture.node('#overviewTabs').hidden, false);
  fixture.run('setActiveView("log")');
  fixture.run('setActiveView("meal")');
  assert.equal(fixture.run('currentView'), 'log');
  assert.match(html, /data-view-panel="about"[\s\S]*?data-i18n="noticeText"[\s\S]*?id="openWelcome"/);
  assert.match(html, /— pnat2026/);
  assert.deepEqual(fixture.writes, []);
});

test('compact focus selector keeps the original roots and their existing root setter', () => {
  const fixture = syntheticApp();
  fixture.run('renderReflectionRootPicker()');
  const expected = plain(fixture.run('REFLECTION_ROOT_OPTIONS'));
  const picker = fixture.node('#reflectionRootOptions');
  assert.deepEqual([...picker.innerHTML.matchAll(/<option value="([^"]+)"/g)].map(m => m[1]), expected);
  for (const root of expected) {
    fixture.context.setSelectedReflectionRoot(root);
    assert.equal(picker.value, root);
    assert.equal(fixture.run('selectedReflectionRoot'), root);
  }
  for (const language of ['th', 'en', 'zh']) {
    fixture.run(`currentLanguage=${JSON.stringify(language)}`);
    for (const key of ['livingCurrentForm','livingReadNote','livingFocus','tabOverview','tabAbout','aboutIntro','aboutRecordText','aboutReflectText','aboutUnderstandText','aboutChoice','aboutData']) {
      assert.equal(typeof fixture.run(`translations[currentLanguage].${key}`), 'string');
      assert.notEqual(fixture.run(`t(${JSON.stringify(key)})`), key);
    }
  }
  assert.deepEqual(fixture.writes, []);
});
