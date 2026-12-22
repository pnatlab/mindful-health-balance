const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { syntheticApp } = require('./helpers/syntheticApp');
const runtime = require('../js/mealCompositionRuntime');
const history = require('../js/savedMealHistoryUI');

const mealKey = 'mhb_meal_records_v1';
const records = [
  { meal_id: 'old-a', date: '2026-11-01', meal_name: 'Synthetic A', meal_type: 'grilled', time: '12:05', record_schema_version: '2', items: [], created_at: '2026-11-01T12:20:00Z', updated_at: '2026-11-01T12:20:00Z' },
  { meal_id: 'old-b', date: '2026-11-01', meal_name: 'Synthetic B', meal_label: 'lunch', items: [], record_schema_version: '2' }
];
const raw = JSON.stringify(records);
const daily = JSON.stringify([{ Date: '2026-11-01', Water_ml: 250, Reflection_Text: 'Past reflection with a meal mention' }]);

test('default core experience neither mounts nor reads Meal UI or Reflection context', () => {
  const f = syntheticApp({ daily, values: { [mealKey]: raw } });
  assert.equal(f.run('MEAL_ENABLED'), false);
  assert.equal(f.run('MEAL_VISION_ENABLED'), false);
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  const active = html.replace(/<template\b[^>]*>[\s\S]*?<\/template>/g, '');
  assert.doesNotMatch(active, /id="mealComposer"|id="mealReflectionContextCue"|data-meal-toggle|data-view="meal"/);
  assert.match(active, /id="savedMealHistory" hidden/);
  assert.match(active, /id="manageHistoricalMeals"[^>]*hidden/);
  const read = f.storage.getItem.bind(f.storage);
  let mealReads = 0;
  f.storage.getItem = key => { if (key === mealKey) mealReads++; return read(key); };
  f.run('getMealCompositionStore = () => { throw Error("Unexpected meal read"); };');
  f.context.initializeMealComposerUI();
  f.context.initializeSavedMealHistoryPanel();
  f.context.initializeVisionVocabularyAuditPanel();
  assert.equal(f.run('mealComposerUI'), null);
  assert.equal(f.run('savedMealHistoryPanel'), undefined);
  assert.equal(f.context.beginMealDraftReflection({}), false);
  assert.equal(f.context.readTodaySavedMealReflectionContext(), null);
  f.context.resolveMealReflectionContextAfterGeneration();
  f.context.renderMealDraftReflectionCue();
  f.context.setActiveView('meal');
  assert.equal(f.run('currentView'), 'today');
  f.context.returnToMealDraft();
  assert.equal(f.context.prepareRecordingDateForSave({ mealSave: true }).ok, false);
  assert.equal(mealReads, 0);
  assert.equal(f.values.get(mealKey), raw);
  assert.equal(f.values.get('mindfulHealthDailyLog'), daily);
});

test('core rules and personalized output match when Meal is dormant or internally enabled', () => {
  const values = { [mealKey]: raw, mhb_user_intention_profile_v1: JSON.stringify({ displayName: 'Synthetic', addressStyle: 'polite_name', preferredTone: 'concise' }) };
  const off = syntheticApp({ language: 'th', daily, values });
  const on = syntheticApp({ language: 'th', daily, values, mealEnabled: true });
  for (const f of [off, on]) f.run('appState.waterMl = 500; appState.sleepHours = 6;');
  for (const expression of ['buildSignals()', 'buildReflection()', 'buildReflectionDisplay()', 'buildDailyLogRow()']) {
    assert.deepEqual(JSON.parse(JSON.stringify(off.run(expression))), JSON.parse(JSON.stringify(on.run(expression))), expression);
  }
  assert.match(off.run('buildReflection()'), /คุณ Synthetic/);
  off.save();
  assert.equal(off.daily()[0].Water_ml, 500);
  assert.equal(off.values.get(mealKey), raw);
  off.setNow('2026-11-02T12:00:00Z');
  off.context.refreshRecordingDate();
  assert.equal(off.run('appState.date'), '2026-11-02');
  assert.equal(off.run('appState.waterMl'), 0);
  assert.equal(off.values.get(mealKey), raw);
  assert.match(off.daily()[0].Reflection_Text, /Past reflection/);
});

test('historical management is only offered in Log when records exist', () => {
  const empty = syntheticApp();
  empty.context.setActiveView('log');
  assert.equal(empty.node('#manageHistoricalMeals').hidden, true);
  const f = syntheticApp({ values: { [mealKey]: raw } });
  f.context.setActiveView('log');
  assert.equal(f.node('#manageHistoricalMeals').hidden, false);
  assert.equal(f.run('savedMealHistoryPanel'), undefined);
  assert.equal(f.run('historicalMealManagementOpen'), false);
  f.context.setActiveView('today');
  assert.equal(f.run('currentView'), 'today');
  assert.equal(f.values.get(mealKey), raw);
});

test('explicit historical deletion preserves other raw records and rejects cancellation, stale or failed writes', () => {
  let stored = raw;
  let allow = false;
  let stale = false;
  let ignored = false;
  let click;
  const root = { innerHTML: '', addEventListener(_type, handler) { click = handler; }, contains: () => true, querySelector: () => null };
  const store = runtime.createMealStore({ getItem: () => stored, setItem: (_key, value) => { if (!ignored) stored = value; } });
  const panel = history.createSavedMealHistoryPanel({ root, language: 'en', inspectHistorical: store.inspectStorage, onDeleteHistorical: store.deleteMeal,
    confirmAction: () => { if (stale) stored = JSON.stringify([...records, { ...records[1], meal_id: 'new-c' }]); return allow; } });
  const remove = id => click({ target: { closest: () => ({ dataset: { historicalMealDelete: id }, hasAttribute: key => key === 'data-historical-meal-delete' }) } });
  assert.match(root.innerHTML, /data-historical-meal-delete="old-a"/);
  assert.doesNotMatch(root.innerHTML, /data-save-meal|data-edit-meal/);
  remove('old-a'); assert.equal(stored, raw);
  allow = true; stale = true; remove('old-a'); assert.equal(JSON.parse(stored).length, 3); assert.match(root.innerHTML, /Deletion could not be confirmed/);
  stale = false; ignored = true; remove('old-a'); assert.equal(JSON.parse(stored).length, 3); assert.match(root.innerHTML, /Deletion could not be confirmed/);
  ignored = false; const untouched = store.inspectStorage().entries.filter(entry => entry.value.meal_id !== 'old-a').map(entry => entry.raw);
  remove('old-a'); assert.deepEqual(store.inspectStorage().entries.map(entry => entry.raw), untouched); assert.match(root.innerHTML, /Selected meal deleted/);
  stored = '{unreadable'; panel.render(); assert.doesNotMatch(root.innerHTML, /data-historical-meal-delete/); assert.match(root.innerHTML, /could not be read safely/);
  stored = JSON.stringify([records[1], records[1]]); panel.render(); assert.doesNotMatch(root.innerHTML, /data-historical-meal-delete/); assert.match(root.innerHTML, /could not be read safely/);
  stored = `[${JSON.stringify(records[1]).slice(0, -1)},"meal_id":"ambiguous-id"}]`;
  const ambiguous = stored;
  panel.render(); remove('ambiguous-id'); assert.equal(stored, ambiguous); assert.match(root.innerHTML, /Deletion could not be confirmed/);
  stored = raw; panel.render(); panel.destroy(); remove('old-a'); assert.equal(stored, raw); assert.equal(root.innerHTML, '');
});
