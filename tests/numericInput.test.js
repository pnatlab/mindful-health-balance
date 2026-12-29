const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { syntheticApp } = require('./helpers/syntheticApp');

const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
const distance = '#runDistanceInput';
const hours = '#runDurationHoursInput';
const minutes = '#runDurationMinutesInput';
const sleep = '#sleepHoursInput';

function form(options) {
  const app = syntheticApp(options);
  const { context, run, listeners, node } = app;
  const renderRun = context.updateRunDetailUI;
  const renderSleep = context.updateSleepHoursUI;
  app.useProductionFormSync();
  context.updateRunDetailUI = renderRun;
  context.updateSleepHoursUI = renderSleep;
  run('bindEvents(); appState.activities = ["Easy run"]; syncUI()');

  function edit(selector, text, caret = text.length, isComposing = false) {
    const field = node(selector);
    context.document.activeElement = field;
    field.value = text;
    field.selectionStart = caret;
    listeners[selector + ':input']({ target: field, isComposing });
    assert.equal(context.document.activeElement, field);
    assert.equal(field.value, text);
    assert.equal(field.selectionStart, caret);
  }
  const draft = () => JSON.parse(app.storage.getItem(run('storageKey(appState.date)')));
  return { ...app, edit, draft };
}

test('all six numeric examples are localized placeholders, with no initial values', () => {
  const { run } = form();
  const examples = {
    runDistanceInput: '8.5', runDurationHoursInput: '1', runDurationMinutesInput: '50',
    sleepHoursInput: '6.5', practiceDurationHoursInput: '0', practiceDurationMinutesInput: '15'
  };
  for (const [id, example] of Object.entries(examples)) {
    const input = html.match(new RegExp('<input [^>]*id="' + id + '"[^>]*>'))[0];
    assert.doesNotMatch(input, /\svalue=/);
    assert.match(input, /placeholder="เช่น /);
    const key = input.match(/data-i18n-placeholder="([^"]+)"/)[1];
    for (const [lang, prefix] of Object.entries({ th: 'เช่น', en: 'e.g.', zh: '例如' })) {
      assert.equal(run('translations.' + lang + '.' + key), prefix + ' ' + example);
    }
    if (id.includes('Duration')) {
      assert.match(input, /type="number".*step="1".*inputmode="numeric"/);
    } else {
      assert.match(input, /type="text".*inputmode="decimal"/);
    }
  }
});

test('empty running fields produce no distance, duration or pace in the draft or log', () => {
  const { node, run, draft, save, daily } = form();
  for (const selector of [distance, hours, minutes]) assert.equal(node(selector).value, '');
  run('syncUIAndPersistDraft()');
  assert.deepEqual(draft().runDetail, { type: 'easyRun', distanceKm: '', durationMin: '', sweat: '' });
  assert.equal(node('#runPaceBadge').textContent, 'Pace not set');
  save();
  assert.deepEqual(JSON.parse(daily()[0].Run_Detail_JSON), { type: 'easyRun' });
});

test('sequential edits keep the raw text and caret while only complete decimals enter the draft', () => {
  const { edit, draft, run, node } = form();
  edit(hours, '1');
  assert.equal(node(minutes).value, '');
  for (const text of ['8', '8.', '8.5', '0', '0.', '0.5', '1', '12', '12.', '12.7', '12.75']) {
    edit(distance, text);
    run('syncUI()');
    assert.equal(node(distance).value, text);
    const detail = draft().runDetail;
    assert.equal(detail.distanceKm, text.endsWith('.') ? '' : Number(text));
    if (text.endsWith('.') || text === '0') assert.equal(detail.avgPace, undefined);
  }
  edit(distance, '12.', 3);
  edit(distance, '12', 2);
  edit(distance, '8.5');
  edit(distance, '81.5', 2);
  edit(distance, '8.5', 1);
  assert.equal(draft().runDetail.avgPace, '7:04/km');
  edit(distance, '');
  assert.equal(draft().runDetail.distanceKm, '');
  assert.equal(node('#runPaceBadge').textContent, 'Pace not set');
});

test('incomplete and invalid input cannot overwrite a saved run, including after blur', () => {
  const { edit, node, save, daily, draft, listeners, context } = form();
  edit(distance, '8.5');
  edit(hours, '1');
  save();
  const saved = daily();
  for (const text of ['8.', '.', '0,', '1,234', '8.5.1', '1e2', '-1', '101', '8 km', ' ']) {
    edit(distance, text);
    context.document.activeElement = null;
    listeners[distance + ':blur']();
    assert.equal(node(distance).value, text);
    assert.equal(draft().runDetail.distanceKm, '');
    assert.equal(draft().runDetail.avgPace, undefined);
    save();
    assert.deepEqual(daily(), saved);
  }
  edit(distance, '8,5');
  assert.equal(draft().runDetail.distanceKm, 8.5);
  listeners[distance + ':blur']();
  assert.equal(node(distance).value, '8.5');
  edit(distance, '12.756');
  assert.equal(draft().runDetail.distanceKm, 12.76);
});

test('duration is integer-only, bounded, and zero or missing inputs have no pace', () => {
  const { edit, draft, save, daily } = form();
  edit(distance, '8.5');
  assert.equal(draft().runDetail.avgPace, undefined);
  edit(minutes, '0');
  assert.equal(draft().runDetail.avgPace, undefined);
  for (const [h, m] of [['1.5', '0'], ['11', '0'], ['10', '1'], ['1', '60'], ['1', '-1']]) {
    edit(hours, h);
    edit(minutes, m);
    assert.equal(draft().runDetail.durationMin, '');
    assert.equal(draft().runDetail.avgPace, undefined);
    save();
    assert.deepEqual(daily(), []);
  }
  edit(hours, '10');
  edit(minutes, '0');
  assert.equal(draft().runDetail.durationMin, 600);
  edit(distance, '0');
  assert.equal(draft().runDetail.avgPace, undefined);
});

test('composition waits for completion and sleep uses the same decimal contract', () => {
  const { edit, draft, listeners, node, save, daily } = form();
  edit(sleep, '6');
  edit(sleep, '6.', 2, true);
  assert.equal(draft().sleepHours, 6);
  listeners[sleep + ':compositionend']({ target: node(sleep) });
  assert.equal(draft().sleepHours, '');
  save();
  assert.deepEqual(daily(), []);
  edit(sleep, '6.5');
  assert.equal(draft().sleepHours, 6.5);
  edit(sleep, '16.1');
  assert.equal(draft().sleepHours, '');
});

test('numeric draft reload and Daily Log restore retain pace and legacy JSON compatibility', () => {
  const { edit, save, daily, node, run, values } = form();
  edit(distance, '8.5');
  edit(hours, '1');
  edit(minutes, '0');
  save();
  const expected = { type: 'easyRun', distanceKm: 8.5, durationMin: 60, avgPace: '7:04/km' };
  assert.deepEqual(JSON.parse(daily()[0].Run_Detail_JSON), expected);
  const reload = form({ values: Object.fromEntries(values) });
  assert.equal(reload.node(distance).value, '8.5');
  assert.equal(reload.node('#runPaceBadge').textContent, 'Avg pace 7:04/km');
  edit(distance, '8.');
  run('restoreCurrentFormFromDailyLog()');
  assert.deepEqual([node(distance).value, node(hours).value, node(minutes).value], ['8.5', '1', '0']);
  assert.equal(node('#runPaceBadge').textContent, 'Avg pace 7:04/km');
  const legacy = { ...daily()[0], Run_Detail_JSON: JSON.stringify({ type: 'easyRun', distanceKm: '8.5', durationMin: '60' }) };
  const old = form({ daily: JSON.stringify([legacy]) });
  old.run('restoreCurrentFormFromDailyLog()');
  assert.equal(old.node(distance).value, '8.5');
  assert.equal(old.node('#runPaceBadge').textContent, 'Avg pace 7:04/km');
  assert.deepEqual(old.daily(), [legacy]);
});
