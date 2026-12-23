const assert = require('node:assert/strict');
const test = require('node:test');
const { syntheticApp } = require('./helpers/syntheticApp');

test('new activity options are localized and use category-only arithmetic means', () => {
  const f = syntheticApp();
  const actual = JSON.parse(JSON.stringify(f.run(`({
    work: activityOptions.filter(x => x.group === 'work' && x.key !== 'otherMeaningfulWork').map(x => x.score),
    sports: activityOptions.filter(x => x.group === 'sports' && x.key !== 'otherPhysicalActivity').map(x => x.score),
    workMean: activityOptions.find(x => x.key === 'otherMeaningfulWork').score,
    sportsMean: activityOptions.find(x => x.key === 'otherPhysicalActivity').score
  })`)));
  assert.deepEqual(actual.work, [1, 1, 3, 2, 3, 3, 3, 2]);
  assert.deepEqual(actual.sports, [3, 3, 2, 3, 4, 2]);
  assert.equal(actual.workMean, 18 / 8);
  assert.equal(actual.sportsMean, 17 / 6);
  for (const [lang, work, sports] of [
    ['th', 'งานอื่น ๆ ที่คุณให้ความสำคัญ', 'การออกกำลังกายอื่น ๆ'],
    ['en', 'Other meaningful work', 'Other physical activities'],
    ['zh', '其他对你重要的工作', '其他运动活动']
  ]) {
    f.run(`currentLanguage = '${lang}'`);
    assert.equal(f.run("t('options.activities.otherMeaningfulWork')"), work);
    assert.equal(f.run("t('options.activities.otherPhysicalActivity')"), sports);
  }
});

test('new activity selection adds its mean load and uses neutral reflection anchors', () => {
  const f = syntheticApp();
  const baseline = f.run(`activityOptions.filter(x => !['otherMeaningfulWork','otherPhysicalActivity'].includes(x.key)).map(x => [x.key,x.score])`);
  f.run("currentLanguage = 'th'");
  f.run(`appState.activities = ['งานอื่น ๆ ที่คุณให้ความสำคัญ'];`);
  assert.equal(f.run('calculateLoadScore()'), 2.25);
  assert.deepEqual(JSON.parse(JSON.stringify(f.run('getActivityLoadRoots(appState.activities)'))), ['general_activity']);
  assert.match(f.run('getActivityRootReflections(buildSignals()).join(" ")'), /กิจกรรมอีกประเภทหนึ่ง/);
  f.run(`appState.activities = ['การออกกำลังกายอื่น ๆ'];`);
  assert.equal(f.run('calculateLoadScore()'), 17 / 6);
  assert.deepEqual(JSON.parse(JSON.stringify(f.run('getActivityLoadRoots(appState.activities)'))), ['general_activity']);
  assert.deepEqual(JSON.parse(JSON.stringify(f.run(`activityOptions.filter(x => !['otherMeaningfulWork','otherPhysicalActivity'].includes(x.key)).map(x => [x.key,x.score])`))), JSON.parse(JSON.stringify(baseline)));
  assert.equal(f.run('MEAL_ENABLED'), false);
});

test('new activity chips select and deselect through the existing draft-only interaction', () => {
  const f = syntheticApp();
  f.run('bindEvents()');
  const clickActivity = (label) => f.listeners['#activitiesList:click']({
    target: { closest: () => ({ dataset: { activity: label } }) }
  });
  const work = 'งานอื่น ๆ ที่คุณให้ความสำคัญ';

  f.run(`appState.activities = ['Easy run'];`);
  clickActivity(work);
  assert.deepEqual(JSON.parse(JSON.stringify(f.run('appState.activities'))), ['Easy run', work]);
  assert.equal(f.run('calculateLoadScore()'), 4.25);
  assert.deepEqual(f.daily(), []);
  assert.ok(f.writes.every(key => key !== 'mindfulHealthDailyLog'));

  clickActivity(work);
  assert.deepEqual(JSON.parse(JSON.stringify(f.run('appState.activities'))), ['Easy run']);
  assert.equal(f.run('calculateLoadScore()'), 2);
});

test('new activity values survive a synthetic Daily Log Excel import and export', async () => {
  const labels = [
    ['th', 'งานอื่น ๆ ที่คุณให้ความสำคัญ'],
    ['en', 'Other meaningful work'],
    ['zh', '其他对你重要的工作']
  ];
  const f = syntheticApp();
  for (const [language, label] of labels) {
    f.run(`currentLanguage = '${language}'`);
    assert.equal(f.run(`getActivityOptionByValue(${JSON.stringify(label)}).key`), 'otherMeaningfulWork');
    assert.deepEqual(JSON.parse(JSON.stringify(f.run(`normalizeActivityValuesForState([${JSON.stringify(label)}])`))), ['งานอื่น ๆ ที่คุณให้ความสำคัญ']);
  }

  const activity = 'งานอื่น ๆ ที่คุณให้ความสำคัญ';
  const imported = syntheticApp({ book: { Sheets: { Daily_Log: { rows: [
    { Date: '2026-11-01', Activities: activity, Water_ml: 800 }
  ] }, Meal_Log: { rows: [] } } } });
  imported.import();
  assert.equal(imported.daily()[0].Activities, activity);
  assert.ok(imported.run("DAILY_LOG_COLUMNS.includes('Activities')"));

  const xlsx = imported.context.XLSX;
  xlsx.utils.book_new = () => ({ SheetNames: [], Sheets: {} });
  xlsx.utils.json_to_sheet = (rows, settings = {}) => ({
    rows: JSON.parse(JSON.stringify(rows)),
    headers: settings.header || Object.keys(rows[0] || {}),
    '!ref': 'A1:K1'
  });
  xlsx.utils.book_append_sheet = (book, sheet, name) => {
    book.SheetNames.push(name);
    book.Sheets[name] = sheet;
  };
  xlsx.writeFile = book => { xlsx.generated = book; };
  await imported.context.exportMasterExcel();
  assert.equal(xlsx.generated.Sheets.Daily_Log.rows[0].Activities, activity);
});
