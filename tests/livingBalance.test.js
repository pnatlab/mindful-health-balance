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

const presenceDate = '2027-01-02';
const logKey = 'mindfulHealthDailyLog';
const presenceFixture = (options = {}) => {
  const app = syntheticApp({ language: 'en', now: presenceDate + 'T18:00:00', ...options });
  app.run('updateDailySaveStatus()');
  app.check = (state, action = false, date = presenceDate) => {
    assert.equal(app.node('#livingPresence').dataset.state, state);
    assert.equal(app.node('#livingPresenceSave').hidden, !action);
    assert.equal(app.run('appState.date'), date);
    assert.equal(app.node('#livingPresenceHeart').hidden, ['integrity', 'unresolved'].includes(state));
    assert.ok(app.node('#livingPresenceText').textContent);
    assert.doesNotMatch(app.node('#livingPresenceText').textContent, /🩵|undefined/);
  };
  return app;
};

test('LP-2A places one comparison between the signal projection and coverage, with a separate polite announcement', () => {
  const hero = html.slice(html.indexOf('class="living-balance"'), html.indexOf('class="today-step-status"'));
  assert.match(hero, /class="living-legend"[^]*id="livingPresence"[^]*id="dailySaveStatus"[^]*class="living-note"/);
  assert.equal(hero.match(/🩵/g).length, 1);
  assert.match(hero, /id="livingPresenceHeart" aria-hidden="true"> 🩵/);
  assert.match(hero, /id="livingPresenceAnnouncement" role="status" aria-atomic="true"/);
  assert.match(hero, /id="livingPresenceSave" hidden/);
  const app = presenceFixture();
  app.check('quiet');
  assert.deepEqual(app.writes, []);
  app.run('renderLivingBalance()');
  assert.equal(app.node('[data-living-value="hydration"]').textContent, 'Not entered yet');
  assert.equal(app.node('#livingPresenceAnnouncement').textContent, '');
});

test('LP-2A compares the current form, independent of draft retention, Save, reversion and reload', () => {
  const app = presenceFixture();
  app.run('appState.waterMl=500; syncUIAndPersistDraft()');
  app.check('unsaved', true);
  assert.equal(app.daily().length, 0);
  assert.match(app.node('#livingPresenceText').textContent, /Water entries/);
  app.save();
  app.check('saved');
  const log = app.values.get(logKey);
  assert.equal(app.daily()[0].Water_ml, 500);
  app.run('appState.waterMl=750; syncUIAndPersistDraft()');
  app.check('unsaved', true);
  assert.equal(app.values.get(logKey), log);
  const other = presenceFixture({ values: Object.fromEntries(app.values) });
  other.check('unsaved', true);
  assert.equal(other.run('appState.waterMl'), 750);
  assert.match(other.node('#livingPresenceText').textContent, /differ/);
  assert.deepEqual(other.writes, []);
  app.run('appState.waterMl=500; syncUIAndPersistDraft()');
  app.check('matched');
  assert.match(app.node('#livingPresenceText').textContent, /match/);
  assert.equal(app.values.get(logKey), log);
  app.run('appState.waterMl=750; appState.activities=["ปิงปองหนัก"]; syncUIAndPersistDraft()');
  app.check('unsaved', true);
  assert.match(app.node('#livingPresenceText').textContent, /Changes to water entries and activity entries/);
  app.save();
  app.check('saved');
  assert.equal(app.daily()[0].Water_ml, 750);
  assert.equal(app.daily()[0].Activities, 'ปิงปองหนัก');
});

test('LP-2A failures, cancelled replacements, invalid numbers and duplicate dates take precedence over matches', () => {
  const row = { Date: presenceDate, Water_ml: 500 };
  for (const mode of ['write', 'ignore', 'draft', 'cancel']) {
    const app = presenceFixture({ daily: JSON.stringify([row]), confirm: () => mode !== 'cancel' });
    app.run('appState.waterMl=750; syncUIAndPersistDraft()');
    if (mode === 'draft') app.failures.write = 'mindfulHealthBalance:' + presenceDate;
    else if (mode !== 'cancel') app.failures[mode] = logKey;
    app.save();
    app.check('integrity');
    assert.equal(app.daily()[0].Water_ml, 500);
    app.run('updateLivingPresence()');
    app.check('integrity');
    if (mode === 'cancel') assert.match(app.node('#livingPresenceText').textContent, /cancelled/);
    else assert.match(app.node('#livingPresenceText').textContent, /couldn’t|could not/);
  }
  const app = presenceFixture({ daily: JSON.stringify([row]) });
  app.node('#sleepHoursInput').value = '6.';
  app.run('updateLivingPresence()');
  app.check('integrity');
  app.save();
  assert.deepEqual(app.writes, []);
  app.node('#sleepHoursInput').value = '';
  app.values.set(logKey, JSON.stringify([row, row]));
  app.run('updateDailySaveStatus()');
  app.check('integrity');
  app.save();
  assert.deepEqual(app.writes, []);
  assert.match(app.node('#livingPresenceText').textContent, /Multiple entries/);
  app.values.set(logKey, 'malformed');
  app.run('updateLivingPresence()');
  app.check('integrity');
  app.failures.read = logKey;
  app.run('updateLivingPresence()');
  app.check('integrity');
});

test('LP-2A clear and Restore retain the original row and distinguish removal from an additional entry', () => {
  const app = presenceFixture({ daily: JSON.stringify([{ Date: presenceDate, Water_ml: 500, Sleep_Hours: 7 }]) });
  const log = app.values.get(logKey);
  app.run('resetCurrentForm()');
  app.check('cleared');
  assert.equal(app.values.get(logKey), log);
  app.run('restoreCurrentFormFromDailyLog();updateDailySaveStatus()');
  app.check('matched');
  app.run('appState.waterMl=0;syncUIAndPersistDraft()');
  app.check('cleared');
  assert.equal(app.values.get(logKey), log);
});

test('LP-2A selected history and unresolved midnight keep the date until a real Save choice', () => {
  const historical = presenceFixture({ daily: JSON.stringify([{ Date: '2027-01-01', Water_ml: 500 }]) });
  historical.run('setRecordingDate("2027-01-01",{preserveDraft:false}); updateDailySaveStatus()');
  historical.check('matched', false, '2027-01-01');
  assert.match(historical.node('#livingPresenceText').textContent, /Jan 1, 2027/);
  for (const move of [false, true]) {
    const app = presenceFixture({ confirm: () => move });
    app.run('appState.waterMl=750;syncUIAndPersistDraft()');
    app.setNow('2027-01-03T00:01:00');
    app.run('refreshRecordingDate();updateLivingPresence()');
    app.check('unresolved', true);
    assert.match(app.node('#livingPresenceText').textContent, /Jan 2, 2027/);
    assert.deepEqual(app.daily(), []);
    app.save();
    const owner = move ? '2027-01-03' : presenceDate;
    app.check('saved', false, owner);
    assert.equal(app.daily()[0].Date, owner);
  }
});

test('LP-2A import and peer updates compare the displayed form without replacing it or writing on refresh', () => {
  const app = presenceFixture({ book: { Sheets: { Daily_Log: { rows: [{ Date: presenceDate, Water_ml: 1200 }] } } } });
  app.run('appState.waterMl=750;syncUIAndPersistDraft()');
  app.import();
  app.check('unsaved', true);
  assert.match(app.node('#livingPresenceText').textContent, /differ/);
  assert.equal(app.run('appState.waterMl'), 750);
  app.values.set(logKey, JSON.stringify([{ Date: presenceDate, Water_ml: 750 }]));
  const before = [...app.values];
  const writes = app.writes.length;
  app.run('updateDailySaveStatus()');
  app.check('matched');
  assert.deepEqual([...app.values], before);
  assert.equal(app.writes.length, writes);
});

test('LP-2A independent note and reading states do not determine source alignment or trigger a second Save', () => {
  const app = presenceFixture({ daily: JSON.stringify([{ Date: presenceDate, Water_ml: 500 }]) });
  app.run('appState.mindNoteText="Synthetic";syncUIAndPersistDraft();saveTodayLog()');
  app.check('unsaved', true);
  assert.equal(app.node('#livingPresenceSave').dataset.step, '2');
  app.run('saveTodayLog({source:"today_2"})');
  app.check('saved');
  app.run('appState.generatedReflection="Earlier text";updateLivingPresence()');
  app.check('saved');
  const reading = presenceFixture({ daily: JSON.stringify([{ Date: presenceDate, Water_ml: 500 }]) });
  reading.run('appState.generatedReflection="Synthetic reading";updateLivingPresence()');
  reading.check('matched');
  reading.run('saveToDailyLog()');
  reading.check('matched');
  assert.equal(reading.daily()[0].Reflection_Text, 'Synthetic reading');
});

test('LP-2A navigation focuses the existing step control without saving, generating or changing the form', () => {
  for (const [edit, step] of [['appState.waterMl=500', 'One'], ['appState.mindNoteText="Synthetic"', 'Two']]) {
    const app = presenceFixture();
    app.run(edit + ';syncUIAndPersistDraft()');
    const target = app.node('#saveTodayFromStep' + step);
    let focused = 0, scrolled = 0;
    target.focus = () => focused++;
    target.scrollIntoView = options => { assert.equal(options.block, 'center'); scrolled++; };
    const writes = app.writes.length;
    const before = [...app.values];
    const form = app.run('JSON.stringify(appState)');
    app.run('focusPresenceSave()');
    assert.equal(focused, 1);
    assert.equal(scrolled, 1);
    assert.equal(app.run('JSON.stringify(appState)'), form);
    assert.equal(app.writes.length, writes);
    assert.deepEqual([...app.values], before);
    assert.deepEqual(app.confirmations, []);
    assert.deepEqual(app.daily(), []);
  }
});

test('LP-2B reuses the visible minute callback for all four periods without writes or repeating announcements', () => {
  const app = presenceFixture({ daily: JSON.stringify([{ Date: presenceDate, Water_ml: 750, Activities: 'ปิงปองหนัก' }]) });
  let tick;
  app.context.setInterval = (callback, delay) => { assert.equal(delay, 60000); tick = callback; return 1; };
  app.run('startTodayStateOrbRefresh()');
  const before = [...app.values];
  const messages = new Set();
  for (const [time, period] of [
    ['04:59', 'night'], ['05:00', 'morning'], ['11:59', 'morning'], ['12:00', 'daytime'],
    ['16:59', 'daytime'], ['17:00', 'evening'], ['20:59', 'evening'], ['21:00', 'night']
  ]) {
    app.setNow(presenceDate + 'T' + time + ':00');
    tick();
    app.check('matched');
    assert.equal(app.node('#livingPresence').dataset.period, period);
    const text = app.node('#livingPresenceText').textContent;
    assert.match(text, /750 ml.*Heavy pingpong.*match Daily Log/);
    messages.add(text);
    assert.equal(app.node('#livingPresenceAnnouncement').textContent, '');
  }
  assert.equal(messages.size, 4);
  assert.deepEqual([...app.values], before);
  assert.deepEqual(app.writes, []);
  app.run('appState.waterMl=900;syncUIAndPersistDraft()');
  const unsaved = app.node('#livingPresenceText').textContent;
  app.setNow('2027-01-02T10:00:00');
  tick();
  app.check('unsaved', true);
  assert.equal(app.node('#livingPresenceText').textContent, unsaved);
  app.setNow('2027-01-03T00:00:00');
  tick();
  app.check('unresolved', true);
  assert.equal(app.daily()[0].Water_ml, 750);
});

test('LP-2B admitted sparse observations stay independent of causation, private text and hydration defaults', () => {
  for (const [fields, expected] of [
    ['appState.sleepHours=7', /7 hours of sleep/],
    ['appState.sleepHours=0', /0 hours of sleep/],
    ['appState.selectedState.energy="ดี";appState.energyCauses=["unknown"]', /energy rated “Good”/],
    ['appState.selectedState.mind="ผ่อนคลาย"', /mind state “Relaxed”/],
    ['appState.drinkProfiles=[{type:"tea",caffeine:"low",sweetness:"none"}]', /one drink entry/],
    ['appState.practiceRoot="body";appState.practiceMinutes=10', /10 minutes of practice/],
    ['appState.mindNoteText="Private synthetic words"', /saved to Daily Log/]
  ]) {
    const app = presenceFixture();
    app.run(fields + ';syncUIAndPersistDraft();saveTodayLog({source:"today_2"})');
    app.check('saved');
    const text = app.node('#livingPresenceText').textContent;
    assert.match(text, expected);
    assert.doesNotMatch(text, /Private synthetic|water|because|dehydrat|fatigue|undefined|NaN/i);
  }
  const invalid = presenceFixture();
  invalid.run('appState.waterMl=-500;updateLivingPresence()');
  invalid.check('integrity');
});

test('LP-2B equivalent localized observations and Save routes retain a single decorative signature', () => {
  for (const [language, water, action] of [
    ['th', /1,500 มล\./, 'ไปที่ “บันทึกเข้า Daily Log”'],
    ['en', /1,500 ml/, 'Go to “Save to Daily Log”'],
    ['zh', /1,500 毫升/, '前往“保存到 Daily Log”']
  ]) {
    const app = presenceFixture({ language });
    app.run('appState.waterMl=1500;syncUIAndPersistDraft()');
    app.check('unsaved', true);
    assert.equal(app.node('#livingPresenceSave').textContent, action);
    app.save();
    app.check('saved');
    assert.match(app.node('#livingPresenceText').textContent, water);
    assert.doesNotMatch(app.node('#livingPresenceSave').textContent, /🩵/);
    assert.doesNotMatch(app.node('#livingPresenceAnnouncement').textContent, /🩵/);
    const before = [...app.values];
    const writes = app.writes.length;
    app.run('updateLivingPresence();updateLivingPresence()');
    assert.deepEqual([...app.values], before);
    assert.equal(app.writes.length, writes);
  }
});

test('LP-2B Thai addressing respects the stored style and all six tones without modifying preferences', () => {
  const key = 'mhb_user_intention_profile_v1';
  const row = { Date: presenceDate, Water_ml: 500 };
  for (const tone of ['', 'gentle', 'concise', 'data_first', 'friendly', 'mindful']) {
    const profile = JSON.stringify({ displayName: 'ตูน', addressStyle: 'polite_name', preferredTone: tone });
    const app = presenceFixture({ language: 'th', daily: JSON.stringify([row]), values: { [key]: profile } });
    app.check('matched');
    const text = app.node('#livingPresenceText').textContent;
    assert.match(text, /500 มล\..*Daily Log/);
    assert.doesNotMatch(text, /พี่/);
    if (['concise', 'data_first'].includes(tone)) assert.doesNotMatch(text, /ตูน/);
    else assert.match(text, /^คุณตูน /);
    assert.equal(app.values.get(key), profile);
    assert.deepEqual(app.writes, []);
  }
  const neutral = presenceFixture({ language: 'th', daily: JSON.stringify([row]) });
  assert.doesNotMatch(neutral.node('#livingPresenceText').textContent, /พี่|คุณ/);
});

test('LP-2B rapid edits update the comparison immediately and announce only meaningful changes', () => {
  const app = presenceFixture({ daily: JSON.stringify([{ Date: presenceDate, Water_ml: 500 }]) });
  const region = app.node('#livingPresenceAnnouncement');
  let value = '', count = 0;
  Object.defineProperty(region, 'textContent', { get: () => value, set(next) { value = next; count++; } });
  for (const ml of [750, 1000, 1250]) {
    app.run('appState.waterMl=' + ml + ';syncUIAndPersistDraft()');
    app.check('unsaved', true);
  }
  assert.equal(count, 1);
  assert.equal(app.daily()[0].Water_ml, 500);
  app.run('appState.waterMl=500;syncUIAndPersistDraft()');
  assert.equal(count, 2);
  app.check('matched');
  app.run('updateLivingPresence()');
  assert.equal(count, 2);
  app.run('appState.waterMl=750;syncUIAndPersistDraft()');
  app.failures.write = logKey;
  app.save();
  app.check('integrity');
  app.setNow(presenceDate + 'T21:00:00');
  app.run('updateLivingPresence()');
  app.check('integrity');
});

test('LP-3 distinguishes a new Save from a match across locales without assigning an entry to a time of consumption', () => {
  for (const [language, confirmed, matched, technical] of [
    ['th', /บันทึกเรียบร้อยแล้วค่ะ/, /ตรงกับ Daily Log แล้วนะคะ/, /สัญญาณ/],
    ['en', /entries were saved to Daily Log/, /entries match Daily Log/, /signals/i],
    ['zh', /已保存到 Daily Log/, /与 Daily Log 一致/, /信号/]
  ]) {
    const app = presenceFixture({ language });
    const message = () => app.node('#livingPresenceText').textContent;
    app.run('appState.waterMl=750;appState.activities=["ปิงปองหนัก"];syncUIAndPersistDraft();saveTodayLog()');
    app.check('saved');
    assert.match(message(), confirmed);
    assert.match(message(), /750/);
    assert.doesNotMatch(message(), technical);
    const before = [...app.values];
    const writes = app.writes.length;
    app.run('setActiveView("today")');
    app.check('matched');
    assert.match(message(), matched);
    assert.doesNotMatch(message(), confirmed);
    assert.doesNotMatch(message(), technical);
    assert.deepEqual([...app.values], before);
    assert.equal(app.writes.length, writes);
    app.run('appState.waterMl=1000;syncUIAndPersistDraft()');
    app.check('unsaved', true);
    assert.doesNotMatch(message(), confirmed);
    assert.doesNotMatch(message(), matched);
  }
});

test('LP-3 a matching historical entry stays dated after a period change and excludes current-day language', () => {
  for (const language of ['th', 'en', 'zh']) {
    const date = '2027-01-01';
    const app = presenceFixture({ language, daily: JSON.stringify([{ Date: date, Water_ml: 500 }]) });
    app.run('setRecordingDate("2027-01-01",{preserveDraft:false});updateLivingPresence()');
    app.check('matched', false, date);
    const message = app.node('#livingPresenceText').textContent;
    assert.doesNotMatch(message, /วันนี้|คืนนี้|today|tonight|今天|今晚/i);
    app.setNow('2027-01-02T22:00:00');
    app.run('updateLivingPresence()');
    assert.equal(app.node('#livingPresenceText').textContent, message);
    assert.deepEqual(app.writes, []);
  }
});
