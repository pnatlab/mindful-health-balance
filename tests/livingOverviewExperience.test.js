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
    assert.equal(node('#periodCoverage').textContent, run('periodDateRange("' + rows.at(-n).Date + '", "' + rows.at(-1).Date + '")') + '\n' + n + ' records · ' + n + ' distinct dates');
    assert.equal(node('#periodReading').hidden, true);
    assert.equal(app.readings.length, 0);
  }
  for (const focus of ['auto', 'hydration', 'sleep', 'activity', 'drinks', 'mindNote']) {
    node('#periodFocus').value = focus;
    run('refreshPeriod()');
    assert.equal(node('#readPeriod').dataset.focus, focus);
    assert.equal(node('#periodText').textContent, '');
    run('readPeriod()');
    const result = app.readings.at(-1);
    assert.equal(result.focus, focus);
    assert.equal(node('#readPeriod').dataset.focus, focus);
    assert.equal(node('#periodText').textContent, result.text);
    assert.equal(node('#periodInvitation').textContent, result.nextObservation?.text || '');
    assert.equal(node('#periodCoverage').textContent, run('periodCoverageLabel(periodReading.result.coverage)'));
    assert.equal(node('#periodEvidence').open, false);
    assert.doesNotMatch(node('#periodText').textContent, /9999|unsaved|synthetic private text/);
    assert.doesNotMatch(node('#periodFacts').innerHTML, /synthetic private text|hydration\.water|correlation\.water|\{/);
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
    for (const id of ['#periodText', '#periodInvitation']) assert.equal(node(id).textContent, '');
    assert.equal(node('#periodFacts').innerHTML, '');
  };
  run('readPeriod(); setActiveView("about"); setActiveView("overview")');
  assert.equal(app.readings.length, 1);
  assert.equal(node('#periodReading').hidden, false);
  run('readPeriod(); readPeriod()');
  assert.equal(app.readings.length, 1);
  run('readPeriod()');
  assert.equal(node('#periodReading').hidden, true);
  check(() => { node('#periodFocus').value = 'sleep'; });
  check(() => { node('#periodLimit').value = '7'; });
  check(() => { values.set('mindfulHealthDailyLog', JSON.stringify(rows.slice(1))); });
  check(() => { values.set('mhb_user_intention_profile_v1', JSON.stringify({ displayName: 'นที', addressStyle: 'polite_name' })); });
  check(() => run('currentLanguage = "th"'));
  check(() => app.setNow('2026-11-02T12:00:00Z'));
  assert.equal(app.readings.length, 6);
  assert.deepEqual(app.writes, []);
});

test('empty and insufficient results differ from malformed and inaccessible history', () => {
  const app = setup([]);
  const { node, run, values } = app;
  run('readPeriod()');
  assert.equal(app.readings[0].limitations[0].code, 'empty');
  values.set('mindfulHealthDailyLog', JSON.stringify([{ Date: '2025-02-01', Water_ml: 0 }]));
  node('#periodFocus').value = 'hydration';
  run('refreshPeriod(); readPeriod()');
  assert.equal(app.readings[1].limitations[0].code, 'insufficient');
  assert.match(node('#periodFacts').innerHTML, /zero/);
  values.set('mindfulHealthDailyLog', '{');
  run('refreshPeriod(); readPeriod()');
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
  assert.match(node('#periodFacts').innerHTML, /Records excluded · invalid date 1 · future date 1/);
  assert.match(node('#periodFacts').innerHTML, /blanks recorded as zeros/);
  assert.doesNotMatch(node('#periodFacts').innerHTML, /Association ·/);
  values.set('mindfulHealthDailyLog', JSON.stringify(rows.slice(0, 10)));
  run('refreshPeriod(); readPeriod()');
  assert.match(node('#periodFacts').innerHTML, /10 paired records · same direction · strong association.*Tentative given the sample size/);
  values.set('mindfulHealthDailyLog', JSON.stringify([rows[0], { ...rows[0], Water_ml: 7200 }, rows[1]]));
  run('refreshPeriod(); readPeriod()');
  assert.match(node('#periodCoverage').textContent, /3 records · 2 distinct dates/);
  assert.match(node('#periodFacts').innerHTML, /1 of 2 recorded dates/);
  assert.match(node('#periodText').textContent, /disagree/);
  assert.doesNotMatch(node('#periodFacts').innerHTML, /7200/);
});

test('one control closes and reopens the same reading without composing, navigating or writing', () => {
  for (const [lang, read, close] of [
    ['th', 'อ่านภาพรวม', 'ปิดข้อความสะท้อน'], ['en', 'Reflect', 'Close reflection'], ['zh', '回顾一下', '收起回顾']
  ]) {
    const app = setup(rows, lang);
    const { node, run } = app;
    const stored = [...app.values];
    node('#periodLimit').value = '14';
    node('#periodFocus').value = 'hydration';
    run('refreshPeriod()');
    const coverage = node('#periodCoverage').textContent;
    const check = visible => {
      assert.equal(node('#periodReading').hidden, !visible);
      assert.equal(node('#readPeriod').attributes['aria-expanded'], String(visible));
      assert.equal(node('#periodActionLabel').textContent, visible ? close : read);
      assert.equal(node('#periodActionLabel').dataset.i18n, visible ? 'period.close' : 'period.read');
      assert.equal(node('#periodCoverage').textContent, coverage);
      assert.equal(run('currentView'), 'overview');
    };
    check(false);
    run('readPeriod()');
    check(true);
    const cached = run('periodReading');
    const facts = node('#periodFacts').innerHTML;
    node('#periodEvidence').open = true;
    for (let i = 0; i < 10; i++) {
      run('readPeriod()');
      check(false);
      assert.equal(node('#periodEvidence').open, false);
      assert.equal(run('periodReading'), cached);
      run('readPeriod()');
      check(true);
      assert.equal(node('#periodFacts').innerHTML, facts);
      assert.equal(run('periodReading'), cached);
    }
    assert.equal(app.readings.length, 1);
    assert.equal(node('#periodLimit').value, '14');
    assert.equal(node('#periodFocus').value, 'hydration');
    assert.deepEqual(app.writes, []);
    assert.deepEqual([...app.values], stored);
  }
});

test('closed readings revalidate every identity field and the entire saved snapshot on reopen', () => {
  const app = setup();
  const { node, run, values } = app;
  const profile = 'mhb_user_intention_profile_v1';
  const changes = [
    () => { node('#periodLimit').value = '7'; },
    () => { node('#periodFocus').value = 'sleep'; },
    () => values.set('mindfulHealthDailyLog', JSON.stringify(rows.slice(1))),
    () => values.set(profile, JSON.stringify({ displayName: 'นที' })),
    () => values.set(profile, JSON.stringify({ displayName: 'นที', addressStyle: 'polite_name' })),
    () => values.set(profile, JSON.stringify({ displayName: 'นที', addressStyle: 'polite_name', preferredTone: 'gentle' })),
    () => run('currentLanguage = "th"'),
    () => app.setNow('2026-11-02T12:00:00Z')
  ];
  run('readPeriod(); readPeriod()');
  changes.forEach((change, i) => {
    const previous = run('periodReading');
    change();
    if (i % 2 === 0) {
      run('refreshPeriod()');
      assert.equal(run('periodReading'), null);
      assert.equal(node('#periodFacts').innerHTML, '');
      assert.equal(node('#periodText').textContent, '');
      assert.equal(app.readings.length, i + 1);
    }
    run('readPeriod()');
    assert.notEqual(run('periodReading'), previous);
    assert.equal(app.readings.length, i + 2);
    run('readPeriod()');
  });
  values.set('mindfulHealthDailyLog', '{');
  run('readPeriod()');
  assert.equal(run('periodReading'), null);
  assert.equal(node('#readPeriod').disabled, true);
  assert.equal(node('#periodReading').hidden, true);
  assert.deepEqual(app.writes, []);
});

test('all locales use the same selected data with distinct localized evidence and safe text rendering', () => {
  for (const lang of ['th', 'en', 'zh']) {
    const app = setup(rows, lang);
    app.node('#periodFocus').value = 'hydration';
    app.run('readPeriod()');
    const result = app.readings[0];
    assert.equal(result.language, lang);
    assert.equal(result.coverage.selectedCount, 30);
    assert.equal(app.node('#periodFacts').innerHTML.includes(app.run('t("period.strong")')), true);
    assert.doesNotMatch(app.node('#periodFacts').innerHTML, /period\.|undefined|\{/);
    assert.deepEqual(app.writes, []);
  }
});

test('saved date labels preserve the calendar date and use the locale of Today', () => {
  for (const [language, expected] of [['th', '29 ก.พ. 2567'], ['en', 'Feb 29, 2024'], ['zh', '2024年2月29日']]) {
    const app = setup([{ Date: '2024-02-29', Sleep_Hours: 0 }], language);
    app.node('#periodFocus').value = 'sleep';
    app.run('readPeriod()');
    assert.equal(app.run('formatPeriodDate("2024-02-29")'), expected);
    assert.ok(app.node('#periodCoverage').textContent.startsWith(expected + '\n'));
    assert.ok(app.node('#periodFacts').innerHTML.includes(expected));
    assert.equal(app.readings[0].coverage.earliestDate, '2024-02-29');
    assert.equal(app.readings[0].claims[0].facts.hours, 0);
    assert.equal(app.readings[0].trace['sleep.hours'].eligibleCount, 1);
  }
});

test('same four saved records retain three distinct hydration denominators and disclose the relevant one', () => {
  const data = [
    { Date: '2025-01-01', Water_ml: 2000 },
    { Date: '2025-01-01', Water_ml: 2000 },
    { Date: '2025-01-05', Water_ml: 0 },
    { Date: '2025-01-09', Water_ml: 3000 }
  ];
  const app = setup(data);
  const { run, node } = app;
  const stored = [...app.values];
  node('#periodFocus').value = 'hydration';
  run('readPeriod()');
  const result = app.readings[0];
  assert.equal(result.trace['hydration.water'].denominator, 2);
  assert.equal(result.claims[0].facts.average, 2500);
  assert.match(node('#periodFacts').innerHTML, /2 of 3 recorded dates.*Mean 2,500 ml per date/);
  assert.match(node('#periodFacts').innerHTML, /ambiguous 1/);
  run('setActiveView("field-review")');
  assert.equal(run('getFieldReviewStats(getDailyLog()).waterValues.length'), 3);
  assert.equal(run('getFieldReviewStats(getDailyLog()).averageWater'), 2333);
  assert.match(node('#fieldReviewOverviewStrip').innerHTML, /Mean of 3 positive water entries[\s\S]*2,333/);
  assert.equal(run('buildMasterSummary(getDailyLog()).Average_Water_ml'), 1750);
  assert.equal(run('buildFieldReview(getDailyLog()).Average_Water_ml'), 1750);
  assert.equal(run('buildMasterSummary(getDailyLog()).Unique_Days'), 3);
  assert.equal(run('buildFieldReview(getDailyLog()).Total_Days'), 4);
  assert.deepEqual([...app.values], stored);
  assert.deepEqual(app.writes, []);
});

test('independent exploration changes only its own scope and preserves the open evidence on return', () => {
  const app = setup();
  const { node, run } = app;
  node('#periodLimit').value = '14';
  node('#periodFocus').value = 'hydration';
  run('readPeriod()');
  node('#periodEvidence').open = true;
  const facts = node('#periodFacts').innerHTML;
  node('#fieldReviewTimeframe').value = '7';
  run('setActiveView("field-review")');
  assert.match(node('#fieldReviewDataStatus').textContent, /7 of 32 saved records/);
  assert.ok(node('#fieldReviewRange').textContent.includes(run('formatPeriodDate(getDailyLog()[25].Date)')));
  node('#fieldReviewTimeframe').value = '30';
  run('renderFieldReview()');
  assert.match(node('#fieldReviewDataStatus').textContent, /30 of 32 saved records/);
  run('setActiveView("overview")');
  assert.equal(app.readings.length, 1);
  assert.equal(node('#periodLimit').value, '14');
  assert.equal(node('#periodFocus').value, 'hydration');
  assert.equal(node('#periodEvidence').open, true);
  assert.equal(node('#periodFacts').innerHTML, facts);
  assert.deepEqual(app.writes, []);
});

test('a same-record observation, a withheld disputed pair and eligible unused pairs have separate roles', () => {
  const joint = setup([{ Date: '2025-01-01', Load_Score: 6, Sleep_Hours: 5.5 },
    { Date: '2025-01-02', Load_Score: 7, Sleep_Hours: 8 }]);
  joint.node('#periodFocus').value = 'activity';
  joint.run('readPeriod()');
  assert.match(joint.node('#periodFacts').innerHTML, /Recorded together.*1 of 2 comparable high-load dates/);
  assert.doesNotMatch(joint.node('#periodFacts').innerHTML, /Association ·/);
  const disputed = setup([...rows.slice(0, 10), { Date: rows[0].Date, Load_Score: 5 }]);
  disputed.node('#periodFocus').value = 'hydration';
  disputed.run('readPeriod()');
  assert.equal(disputed.readings[0].relationships[0].withheld, 'disputed_source_date');
  assert.match(disputed.node('#periodFacts').innerHTML, /Excluded information.*conflicting or partial entries/);
  assert.doesNotMatch(disputed.node('#periodFacts').innerHTML, /Association ·/);
  const context = setup(rows.slice(0, 10).map(r => ({ ...r, Activities: 'officeWork' })));
  context.node('#periodFocus').value = 'hydration';
  context.run('readPeriod()');
  assert.match(context.node('#periodFacts').innerHTML, /Eligible pairs left out of this reflection.*10 paired records/);
  assert.doesNotMatch(context.node('#periodFacts').innerHTML, /Association ·/);
});

test('legacy Signal Engine still evaluates six pairs and ranks only five, with record units', () => {
  const app = setup(rows.map((r, i) => ({ ...r, Caffeine_Score: i + 1, Sugar_Score: i + 1, Practice_Minutes: i })));
  const { run } = app;
  assert.equal(run('SIGNAL_RELATIONSHIP_PAIRS.length'), 6);
  assert.equal(run('getRankedSignalRelationships(buildSignalRelationshipCards(getDailyLog())).length'), 5);
  const html = run('renderSignalRelationshipEngine(getDailyLog(), "all")');
  assert.match(html, /32 paired records/);
  assert.match(html, /Up to 5 of 6 pairs/);
  assert.doesNotMatch(html, /paired days/);
});

test("localized comparison details use the same dates as the reading, with no writes or repeated composition", () => {
  const data = [
    { Date: '2025-12-01', Water_ml: 2400, Activities: 'officeWork' },
    { Date: '2025-12-02', Water_ml: 2500 },
    { Date: '2025-12-03', Water_ml: 3000, Activities: 'rest' }
  ];
  for (const [language, band, activity, load] of [
    ['th', /2,400–2,800 มล. · อยู่ในช่วง/, /ไม่มีบันทึกกิจกรรม/, /แต่ไม่มีคะแนน/],
    ['en', /2,400–2,800 ml · Within range/, /No activity recorded/, /None was recorded/],
    ['zh', /2,400–2,800 毫升 · 在范围内/, /未记录活动/, /没有记录/]
  ]) {
    const { node, run, values, writes, readings } = setup(data, language);
    node('#periodFocus').value = 'hydration';
    const before = [...values];
    const count = writes.length;
    run('readPeriod()');
    assert.equal(node('#periodEvidence').open, false);
    const html = node('#periodFacts').innerHTML;
    for (const pattern of [band, activity, load]) assert.match(html, pattern);
    assert.doesNotMatch(html, /missingActivity|missingLoad|hydration\.reference/);
    node('#periodEvidence').open = true;
    run('readPeriod()');
    assert.equal(node('#periodEvidence').open, false);
    run('readPeriod()');
    assert.equal(readings.length, 1);
    assert.equal(node('#periodFacts').innerHTML, html);
    assert.deepEqual([...values], before);
    assert.equal(writes.length, count);
  }
});

test("Overview uses the raw Profile address choice without changing the stored value", () => {
  const { node, run, values, writes } = setup(rows, 'th');
  const key = 'mhb_user_intention_profile_v1';
  node('#periodFocus').value = 'hydration';
  const count = writes.length;
  for (const [displayName, addressStyle, customAddressStyle, expected] of [
    ['ตูน', 'senior_name', '', 'พี่ตูน คะ '], ['Toon', 'polite_name', '', 'คุณ Toon คะ '],
    ['เมฆ May', 'name_only', '', 'เมฆ May คะ '], ['Nok Dee', 'senior_name', '', 'พี่ Nok Dee คะ '],
    ['Toon', 'custom', 'คุณ {name}', 'คุณ Toon คะ '], ['Toon', 'custom', 'คุณครู', 'จาก '],
    ['Toon', 'unknown', '', 'จาก '], ['', 'polite_name', '', 'จาก ']
  ]) {
    const raw = JSON.stringify({ displayName, addressStyle, customAddressStyle });
    values.set(key, raw);
    run('refreshPeriod("profile"); readPeriod()');
    assert.ok(node('#periodText').textContent.startsWith(expected));
    assert.equal(values.get(key), raw);
  }
  assert.equal(writes.length, count);
});
