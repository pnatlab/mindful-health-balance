const assert = require('node:assert/strict');
const test = require('node:test');
const { syntheticApp } = require('./helpers/syntheticApp');

const rows = Array.from({ length: 32 }, (_, i) => ({
  Date: new Date(Date.UTC(2025, 0, 1 + i * 2)).toISOString().slice(0, 10),
  Water_ml: 1200 + i * 50, Load_Score: 1 + i / 10, Sleep_Hours: 5 + i % 4,
  Mind_Note_Text: 'synthetic private text', Drinks: 'ชา'
}));

function setup(data = rows, language = 'en') {
  const app = syntheticApp({ daily: JSON.stringify(data), language });
  const { node, run, context } = app;
  node('#periodLimit').value = '30';
  node('#periodFocus').value = 'auto';
  const compose = context.window.MHBLivingOverviewReflection.composePeriodReflection;
  app.readings = [];
  context.window.MHBLivingOverviewReflection = {
    composePeriodReflection(evidence, options) {
      const result = compose(evidence, options);
      app.readings.push(result);
      return result;
    }
  };
  run('setActiveView("overview")');
  return app;
}

test('entry, period and focus changes preview the saved range without composing or saving', () => {
  const app = setup();
  const { node, run } = app;
  const before = [...app.values];
  run('appState.waterMl = 9999; appState.mindNoteText = "unsaved";');
  for (const limit of ['7', '14', '30', 'all']) {
    const n = limit === 'all' ? rows.length : Number(limit);
    node('#periodLimit').value = limit;
    run('refreshPeriod()');
    assert.equal(node('#periodCoverage').textContent, rows.at(-n).Date + ' – ' + rows.at(-1).Date + ' · ' + n + ' records · ' + n + ' dates');
    assert.equal(node('#periodReading').hidden, true);
    assert.equal(app.readings.length, 0);
  }
  for (const focus of ['auto', 'hydration', 'sleep', 'activity', 'drinks', 'mindNote']) {
    node('#periodFocus').value = focus;
    run('refreshPeriod()');
    assert.equal(node('#periodText').textContent, '');
    run('readPeriod()');
    const result = app.readings.at(-1);
    assert.equal(result.focus, focus);
    assert.equal(node('#periodText').textContent, result.text);
    assert.equal(node('#periodInvitation').textContent, result.nextObservation?.text || '');
    assert.equal(node('#periodCoverage').textContent, result.heading);
    assert.equal(node('#periodEvidence').open, false);
    assert.doesNotMatch(node('#periodText').textContent, /9999|unsaved|synthetic private text/);
    assert.doesNotMatch(node('#periodFacts').textContent, /synthetic private text|hydration\.water|correlation\.water|\{/);
  }
  assert.equal(app.readings.length, 6);
  assert.deepEqual(app.writes, []);
  assert.deepEqual([...app.values], before);
});

test('re-entry preserves a matching result and clears stale text, evidence and invitation on context changes', () => {
  const app = setup();
  const { node, run, values } = app;
  const check = change => {
    run('readPeriod()');
    node('#periodEvidence').open = true;
    change();
    run('refreshPeriod()');
    assert.equal(node('#periodReading').hidden, true);
    assert.equal(node('#periodEvidence').open, false);
    for (const id of ['#periodText', '#periodInvitation', '#periodFacts']) assert.equal(node(id).textContent, '');
  };
  run('readPeriod(); setActiveView("about"); setActiveView("overview")');
  assert.equal(app.readings.length, 1);
  assert.equal(node('#periodReading').hidden, false);
  check(() => { node('#periodFocus').value = 'sleep'; });
  check(() => { node('#periodLimit').value = '7'; });
  check(() => { values.set('mindfulHealthDailyLog', JSON.stringify(rows.slice(1))); });
  check(() => { values.set('mhb_user_intention_profile_v1', JSON.stringify({ displayName: 'นที', addressStyle: 'polite_name' })); });
  check(() => run('currentLanguage = "th"'));
  check(() => app.setNow('2026-11-02T12:00:00Z'));
  assert.equal(app.readings.length, 7);
  assert.deepEqual(app.writes, []);
});

test('empty and insufficient results differ from malformed and inaccessible history', () => {
  const app = setup([]);
  const { node, run, values } = app;
  run('readPeriod()');
  assert.equal(app.readings[0].limitations[0].code, 'empty');
  values.set('mindfulHealthDailyLog', JSON.stringify([{ Date: '2025-02-01', Water_ml: 0 }]));
  node('#periodFocus').value = 'hydration';
  run('readPeriod()');
  assert.equal(app.readings[1].limitations[0].code, 'insufficient');
  assert.match(node('#periodFacts').textContent, /zero/);
  values.set('mindfulHealthDailyLog', '{');
  run('readPeriod()');
  assert.equal(node('#readPeriod').disabled, true);
  assert.equal(node('#periodReading').hidden, true);
  app.failures.read = 'mindfulHealthDailyLog';
  run('readPeriod()');
  assert.equal(app.readings.length, 2);
  assert.deepEqual(app.writes, []);
});

test('disclosure distinguishes duplicate rows, exclusions, eligible pairs and withheld legacy relationships', () => {
  const app = setup([...rows.slice(0, 10), { ...rows[10], Load_Score: 0 },
    { Date: '2025-02-31' }, { Date: '2099-01-01' }]);
  const { node, run, values } = app;
  node('#periodFocus').value = 'hydration';
  run('readPeriod()');
  assert.match(node('#periodFacts').textContent, /1 invalid dates and 1 future records/);
  assert.match(node('#periodFacts').textContent, /blanks recorded as zeros/);
  assert.doesNotMatch(node('#periodFacts').textContent, /Association across/);
  values.set('mindfulHealthDailyLog', JSON.stringify(rows.slice(0, 10)));
  run('readPeriod()');
  assert.match(node('#periodFacts').textContent, /10 paired records · strong · tentative/);
  values.set('mindfulHealthDailyLog', JSON.stringify([rows[0], { ...rows[0], Water_ml: 7200 }, rows[1]]));
  run('readPeriod()');
  assert.match(node('#periodCoverage').textContent, /3 records · 2 dates/);
  assert.match(node('#periodFacts').textContent, /1 of 2 selected dates/);
  assert.match(node('#periodText').textContent, /disagree/);
  assert.doesNotMatch(node('#periodFacts').textContent, /7200/);
});

test('all locales use the same selected data with distinct localized evidence and safe text rendering', () => {
  for (const lang of ['th', 'en', 'zh']) {
    const app = setup(rows, lang);
    app.node('#periodFocus').value = 'hydration';
    app.run('readPeriod()');
    const result = app.readings[0];
    assert.equal(result.language, lang);
    assert.equal(result.coverage.selectedCount, 30);
    assert.equal(app.node('#periodFacts').textContent.includes(app.run('t("period.strong")')), true);
    assert.doesNotMatch(app.node('#periodFacts').textContent, /period\.|undefined|\{/);
    assert.deepEqual(app.writes, []);
  }
});
