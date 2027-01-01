const test = require('node:test');
const assert = require('node:assert/strict');
const { syntheticApp } = require('./helpers/syntheticApp');

const date = '2026-12-29';
const other = '2026-12-30';
const water = { Date: date, Water_ml: 2000, Reflection_Root: 'hydration' };
const sleep = { Date: date, Water_ml: 900, Reflection_Root: 'auto' };
const first = { Date: date, Reflection_Root: 'hydration', Reflection_Text: 'น้ำ 2,000 มล. 🩵' };
const last = { Date: date, Reflection_Root: 'auto', Reflection_Text: '睡眠 4.5 小时。🩵' };
const stored = {
  mindfulHealthDailyLog: JSON.stringify([{ Date: date, Water_ml: 100, Reflection_Text: 'Prior reading' }]),
  ['mindfulHealthBalance:' + date]: JSON.stringify({ date, waterMl: 100, generatedReflection: 'Prior draft' }),
  mhb_user_intention_profile_v1: JSON.stringify({displayName:'Original'}),
  mhb_awareness_preferences_v1: JSON.stringify({mode:'off',revision:1,schemaVersion:1,policyVersion:'0.1'}),
  mhb_meal_records_v1: '[]',
  mindfulHealthReleaseNotice: 'gentle-yesterday-context-introduction'
};

function fixture(rows, reflections, options = {}) {
  const Sheets = { Daily_Log: { rows } };
  if (reflections) Sheets.Reflections = { rows: reflections };
  const app = syntheticApp({ book: { Sheets }, values: stored, now: date+'T12:00', ...options });
  app.context.XLSX.SSF = { parse_date_code: value => ({ y: 2026, m: 12, d: value - 46356 }) };
  const before = [...app.values];
  app.import();
  return { app, before };
}

function rejected(rows, reflections, dates=[date]) {
  for (const language of ['th','en','zh']) {
    const { app, before } = fixture(rows, reflections, {language});
    assert.deepEqual([...app.values],before);
    assert.deepEqual(app.writes,[]);
    assert.deepEqual(app.confirmations,[]);
    for (const day of dates) assert.ok(app.status().includes(day),app.status());
    assert.match(app.status(),/สะท้อน|reflection|回顾/i);
  }
}

test('A1 ambiguous dates stop before confirmation and preserve every storage value', () => {
  rejected([water,sleep],[first,last]);
  rejected([water,{...sleep,Date:46385}],[first,{...last,Date:46385}]);
  rejected([water],[first,last]);
  rejected([water,sleep],[first]);
  rejected([water,sleep],undefined);
  rejected([water],[last]);
  rejected([{...water,Reflection_Root:'unrecognized'}],[first]);
  rejected([water],[{...first,Date:other}], [other]);
  rejected([water],[first,{...first,Reflection_Root:'auto'}]);
  rejected([water],[first,{...first,Reflection_Text:'Different'}]);
  rejected([water,sleep,{...water,Date:other},{...sleep,Date:other}],[first,last], [date,other]);
});

test('A1 missing partners and conflicting metadata cannot be resolved by row order or equal words', () => {
  const rows = [{Date:date,Water_ml:500},{Date:date,Water_ml:600}];
  rejected(rows,[first]);
  rejected(rows,[first,{Date:date}]);
  rejected(rows,[first,{...first,Reflection_Root_Label:'Other'}]);
  rejected(rows,[first,{...first,Reflection_Root_Source:'Other'}]);
  rejected(rows,[first,{...first,Reflection_Root_Declaration:'Other'}]);
  rejected([water],[first,first]);
  rejected([{...water,Reflection_Text:'Older words'}],[first]);
  rejected([{Date:date,Reflection:'Earlier legacy words'}],[first]);
});

test('A1 duplicate rows without guidance or with a uniform full association are retained', () => {
  const rows = [{Date:date,Water_ml:500},{Date:date,Water_ml:600}];
  for (const reflections of [undefined, [{Date:date},{Date:date}], [first,first]]) {
    const {app} = fixture(rows,reflections);
    assert.equal(app.confirmations.length,1);
    assert.deepEqual(app.daily().map(r=>r.Water_ml),[500,600]);
    assert.deepEqual(app.daily().map(r=>r.Reflection_Text), reflections?.[0].Reflection_Text ? [first.Reflection_Text,first.Reflection_Text] : ['','']);
  }
});

test('A1 cancellation preserves the destination and unique legacy imports restore literal text', () => {
  const rows = [{Date:date,Water_ml:750,Sleep_Hours:0,Tomorrow_Focus:'旧记录',NuTuenSai_Reminder:'  ข้อความเดิม  '}];
  const reflections = [{Date:date,Reflection_Text:'Legacy words'}];
  const cancelled = fixture(rows,reflections,{confirm:()=>false});
  assert.deepEqual(cancelled.app.writes,[]);
  assert.deepEqual([...cancelled.app.values],cancelled.before);
  const {app} = fixture(rows,reflections);
  const row = app.daily()[0];
  assert.equal(row.Reflection_Root,'');
  assert.equal(row.Sleep_Hours,0);
  assert.equal(row.Tomorrow_Focus,rows[0].Tomorrow_Focus);
  assert.equal(row.NuTuenSai_Reminder,rows[0].NuTuenSai_Reminder);
  app.run('restoreCurrentFormFromDailyLog()');
  assert.equal(app.run('appState.generatedReflection'),'Legacy words');
});
