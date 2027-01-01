const test = require('node:test');
const assert = require('node:assert/strict');
const { syntheticApp } = require('./helpers/syntheticApp');

const roots = ['auto', 'hydration', 'sleep_recovery', 'load_activity', 'drinks_caffeine_sweetness', 'mind_state', 'practice_context'];
const languages = ['th', 'en', 'zh'];
const coffee = { type: 'black_coffee', caffeine: 'medium', sweetness: 'none' };
const evening = {
  waterMl: 2000, sleepHours: 4.5, selectedState: { energy: 'ดี' }, energyCauses: ['unknown'],
  activities: ['lightCodingAiAssist', 'rest'], drinkProfiles: [coffee]
};
const personal = {
  mindNoteText: 'I had to unpick the whole seam twice. I thought about putting the cloth away until next week. I chose to keep the uneven stitch.',
  mindNoteFeeling: 'learning', mindNoteSupport: 'thank_self'
};
const practice = { practiceRoot: 'body', practiceType: 'breath_awareness', practiceMinutes: 8 };
const run = { activities: ['easyRun'], runDetail: { type: 'easyRun', distanceKm: 3.25, durationMin: 25, sweat: 'high' } };
const rich = { ...evening, ...personal, ...practice, ...run, selectedState: { energy: 'ดี', mind: 'ผ่อนคลาย' } };
const kinds = items => items.map(item => item.kind);
const json = value => JSON.parse(JSON.stringify(value));

function fixture(fields, { language = 'en', daily = [], profile } = {}) {
  const values = profile ? { mhb_user_intention_profile_v1: JSON.stringify({ schemaVersion: '1.0', ...profile }) } : {};
  const app = syntheticApp({ language, daily: JSON.stringify(daily), values });
  const { selectedState = {}, ...rest } = fields;
  app.run('Object.assign(appState,' + JSON.stringify(rest) + '); Object.assign(appState.selectedState,' + JSON.stringify(selectedState) + ')');
  app.read = (root = 'auto') => {
    app.run('setSelectedReflectionRoot(' + JSON.stringify(root) + ')');
    const plan = json(app.run('planDailyReflection(selectedReflectionRoot, buildSignals({forReflection:true}))'));
    const text = app.run('buildReflection()');
    assert.doesNotMatch(text, /undefined|\[object Object\]|options\.|NaN/);
    return { plan, text };
  };
  return app;
}

test('one rich record yields six independent manual leads and an inspectable Auto decision', () => {
  const expected = [
    ['hours'], ['water'], ['hours'], ['activities', 'run', 'appLoad'], ['drink'],
    ['overallMind', 'mindNote', 'feeling', 'need'], ['practice']
  ];
  const app = fixture(rich);
  const reads = roots.map(root => app.read(root));
  assert.deepEqual(reads.map(({ plan }) => kinds(plan.primary)), expected);
  assert.deepEqual(reads.map(({ plan }) => kinds(plan.support)), [
    ['energy'], ['activities', 'sweat'], ['energy'], ['energy'], ['water'], [], ['overallMind']
  ]);
  assert.equal(reads[0].plan.focus, 'sleep_recovery');
  assert.equal(reads[0].plan.requested, 'auto');
  assert.equal(reads[2].plan.reason, 'manual');
  for (const [i, root] of roots.entries()) {
    assert.equal(reads[i].plan.requested, root);
    assert.deepEqual(app.read(root), reads[i]);
    assert.doesNotMatch(reads[i].text, /dehydrat|nervous system|blood sugar|sleep debt|performance|attainment|several days/i);
  }
  assert.equal(app.writes.length, 0);
});

test('locale, address and tone affect expression only, across all seven requests', () => {
  const base = fixture(rich);
  const plans = roots.map(root => base.read(root).plan);
  for (const language of languages) {
    const neutral = fixture(rich, { language });
    for (const [i, preferredTone] of ['', 'gentle', 'concise', 'data_first', 'friendly', 'mindful'].entries()) {
      const profile = { displayName: 'Synthetic', addressStyle: ['polite_name','name_only','senior_name'][i % 3], preferredTone };
      const app = fixture(rich, { language, profile });
      for (const [index, root] of roots.entries()) {
        const { plan, text } = app.read(root);
        assert.deepEqual(plan, plans[index]);
        assert.equal(text.includes('Synthetic'), language === 'th');
        if (language === 'th') {
          const address = app.run('formatUserAddress(getUserIntentionProfileForReflection())');
          assert.equal(text.split(address).length, 2);
          assert.equal(app.run('dailyVoice(getUserIntentionProfileForReflection()).tone'), preferredTone);
        } else assert.equal(text, neutral.read(root).text);
        if (root === 'load_activity') assert.match(text, /3\.25.*25/);
        if (root === 'practice_context') assert.match(text, /8/);
        if (root === 'drinks_caffeine_sweetness') assert.ok(text.includes(app.run('t("options.caffeine.medium")')));
      }
    }
  }
});

test('synthetic UAT 1 acknowledges uncertainty, work and rest, with no historical or causal verdict', () => {
  for (const language of languages) {
    const app = fixture(evening, { language, daily: [{ Date: '2026-10-31', Activities: 'deepWork', Mind_Note_Text: 'worried' }] });
    const { plan, text } = app.read();
    assert.equal(plan.reason, 'unexplainedEnergy');
    assert.equal(plan.relation, 'differentPerspectives');
    assert.deepEqual(plan.support[0], { kind: 'energy', rating: 'ดี', uncertain: true, attributed: [] });
    assert.deepEqual(plan.support[1].keys, evening.activities);
    assert.match(text, /4\.5/);
    for (const key of ['energy.good', 'energyCauses.unknown', 'activities.rest', 'activities.lightCodingAiAssist']) {
      assert.ok(text.includes(app.run('t("options.' + key + '")')), text);
    }
    assert.doesNotMatch(text, /ระบบประสาท|หลายวัน|หลายวันที่|recovery|cognitive|nervous|several days|神经系统|连续几天/i);
    assert.equal(plan.earlier, null);
    assert.doesNotMatch(app.read('sleep_recovery').text, /2,000|coffee|กาแฟ|咖啡/);
    assert.equal(app.run('buildSignals({forReflection:true}).energySleep.energyCausePattern.hasDepletion'), false);
  }
});

test('synthetic UAT 2 keeps both choices and acknowledges a long note without quoting a misleading prefix', () => {
  for (const language of languages) {
    const app = fixture(personal, { language });
    const { plan, text } = app.read('mind_state');
    assert.deepEqual(kinds(plan.primary), ['mindNote', 'feeling', 'need']);
    assert.equal(plan.primary[0].quote, null);
    assert.deepEqual(plan.boundaries, ['mindOwnership']);
    assert.doesNotMatch(text, /unpick|uneven|…/);
    for (const key of ['feeling.learning','support.thank_self']) assert.ok(text.includes(app.run('t("options.mindNote.' + key + '")')));
    assert.equal(app.run('appState.mindNoteText'), personal.mindNoteText);
  }
});

test('short manual quotes remain literal, complete and private to their own topic', () => {
  for (const language of languages) {
    const note = 'พี่  $& dedupe <b>synthetic</b> 🧵';
    const app = fixture({ mindNoteText: note, practiceNote: 'other synthetic note' },
      { language, profile: { displayName: 'Synthetic', addressStyle: 'name_only' } });
    assert.ok(app.read('mind_state').text.includes(note));
    assert.doesNotMatch(app.read('mind_state').text, /other synthetic/);
    assert.ok(app.read('practice_context').text.includes('other synthetic note'));
    assert.doesNotMatch(app.read('practice_context').text, /dedupe/);
    assert.doesNotMatch(JSON.stringify(app.read()), /dedupe|other synthetic/);
  }
  for (const note of ['a'.repeat(91), 'one\ntwo', 'nested “word”']) {
    assert.equal(fixture({ mindNoteText: note }).read('mind_state').plan.primary[0].quote, null);
  }
  assert.equal(fixture({ mindNoteText: 'x'.repeat(90) }).read('mind_state').plan.primary[0].quote.length, 90);
});

test('sparse manual requests keep the requested topic, Auto cannot consume practice or infer missing facts', () => {
  for (const language of languages) {
    const app = fixture({}, { language });
    for (const root of roots) {
      const { plan, text } = app.read(root);
      assert.equal(plan.status, 'missing');
      assert.equal(plan.focus, root === 'auto' ? null : root);
      assert.deepEqual([...plan.primary, ...plan.support, ...plan.boundaries], []);
      assert.ok(text.trim());
    }
    assert.deepEqual(fixture(practice, { language }).read(), app.read());
  }
});

test('Auto uses stable relationship priority and can move between domains without ranking severity', () => {
  for (const [fields, focus, reason] of [
    [{ ...evening, ...personal }, 'sleep_recovery', 'unexplainedEnergy'],
    [{ ...evening, ...personal, energyCauses: [] }, 'mind_state', 'expressedNeed'],
    [{ ...evening, energyCauses: [] }, 'sleep_recovery', 'sleepAndEnergy'],
    [{ ...run, waterMl: 250 }, 'hydration', 'waterAndSweat'],
    [{ ...run, waterMl: 2900 }, 'hydration', 'waterAndSweat'],
    [{ activities: ['officeWork', 'rest'], drinkProfiles: [coffee] }, 'load_activity', 'restAndActivity'],
    [{ drinkProfiles: [{ type: 'tea' }, coffee], sleepHours: 8 }, 'drinks_caffeine_sweetness', 'drinkAttributes'],
    [{ selectedState: { energy: 'ดี' } }, 'energy', 'energyEntry'],
    [{ mindNoteText: 'Synthetic' }, 'mind_state', 'personalEntry'],
    [{ sleepHours: 0, waterMl: 2000 }, 'sleep_recovery', 'sleepEntry'],
    [{ energyCauses: ['sleep_low'] }, null, 'insufficient']
  ]) {
    const app = fixture(fields);
    const first = app.read();
    assert.deepEqual([first.plan.focus, first.plan.reason], [focus, reason]);
    app.read('practice_context');
    assert.deepEqual(app.read(), first);
  }
});

test('Auto uses one water observation across standalone, activity, sleep and beverage focuses', () => {
  const tea = {type:'tea'};
  for (const [fields,focus,count] of [
    [{},'hydration',null],
    [{activities:['officeWork','rest']},'load_activity',null],
    [{...evening},'sleep_recovery',1],
    [{drinkProfiles:[tea,tea]},'hydration',2],
    [{...run,drinkProfiles:[coffee]},'hydration',1],
    [{drinkProfiles:[coffee]},'drinks_caffeine_sweetness',1],
    [{drinkProfiles:[tea,coffee]},'drinks_caffeine_sweetness',2]
  ]) {
    const {plan,text} = fixture({...fields,waterMl:850}).read();
    assert.equal(plan.focus,focus);
    assert.equal(plan.requested,'auto');
    const facts = [plan.foundation,...plan.primary,...plan.support].filter(Boolean);
    assert.deepEqual(facts.filter(x=>x.kind==='water'),[{kind:'water',ml:850,drinkCount:count}]);
    assert.equal(text.split('850 ml').length,2);
    assert.equal(text.match(/separate drink entr/g)?.length || 0,count ? 1 : 0);
    if (focus==='sleep_recovery') assert.match(text,/4\.5.*Good.*Not sure/);
    if (focus==='load_activity') assert.match(text,/Rest day/);
    if (focus==='drinks_caffeine_sweetness') assert.match(text,/coffee/i);
  }
});

test('Auto skips ambiguous water and keeps independent beverage evidence', () => {
  for (const waterMl of [undefined,null,0,'0',false,true,-1,'many','', '1,000']) {
    const sparse = fixture({waterMl}).read();
    assert.equal(sparse.plan.focus,null);
    const {plan,text} = fixture({waterMl,drinkProfiles:[coffee]}).read();
    assert.equal(plan.foundation,null);
    assert.equal(plan.focus,'drinks_caffeine_sweetness');
    assert.match(text,/coffee/i);
    assert.doesNotMatch(text,/water| ml|dehydrat/i);
  }
});

test('attribution belongs to the user and cannot create measured sleep, activity or water', () => {
  const app = fixture({ selectedState: { energy: 'Good' }, energyCauses: ['unknown','low_water','sleep_low','low_water','deep_work','bad'] });
  const { plan, text } = app.read();
  assert.deepEqual(plan.primary, [{ kind: 'energy', rating: 'ดี', uncertain: true, attributed: ['sleep_low','low_water','deep_work'] }]);
  assert.match(text, /possible context/);
  assert.match(text, /Not sure yet/);
  for (const root of ['hydration','sleep_recovery','load_activity']) assert.equal(app.read(root).plan.status, 'missing');
  assert.doesNotMatch(fixture({ sleepHours: 4, selectedState: { energy: 'ดี' } }).read().text, /not sure/i);
});

test('reported sleep zero, missing, invalid, conflict and independent ratings are distinct', () => {
  for (const [fields, status] of [[{},'missing'], [{ sleepHours: 0 },'supported'], [{ sleepHours: ' ' },'invalid'],
    [{ sleepHours: 17 },'invalid'], [{ sleepHours: 4.5, selectedState: { sleep: 'ดี' } },'conflict']]) {
    const { plan, text } = fixture(fields).read('sleep_recovery');
    assert.equal(plan.status, status);
    if (status === 'supported') assert.match(text, /0 hours/);
    else assert.deepEqual(plan.primary, []);
  }
  assert.equal(fixture({ sleepHours: 8, selectedState: { energy: 'ต่ำ' } }).read().plan.relation, 'differentPerspectives');
  assert.equal(fixture({ selectedState: { sleep: 'ดี', energy: 'ดี' } }).read().plan.relation, 'coexist');
});

test('load classification is app-owned and run details require a compatible recorded run', () => {
  assert.doesNotMatch(fixture({}).read('load_activity').text, /rest day|light load/i);
  assert.match(fixture({ activities: ['rest'] }).read('load_activity').text, /Rest day/);
  assert.match(fixture({ activities: ['officeWork'] }).read('load_activity').text, /app.*Light Load/);
  for (const activities of [[], ['officeWork'], ['longRun'], ['easyRun','longRun'], ['easyRun','bad']]) {
    const app = fixture({ ...run, activities, waterMl: 500 });
    for (const root of ['hydration','load_activity']) assert.doesNotMatch(app.read(root).text, /3\.25|25 minutes|sweat/i);
  }
  const app = fixture({ ...run, waterMl: 500 });
  assert.match(app.read('load_activity').text, /3\.25 km and 25 minutes/);
  assert.match(app.read('hydration').text, /Sweat was marked “High”/);
  assert.doesNotMatch(app.read('hydration').text, /3\.25|target|enough water/i);
});

test('drink ordinals stay with their own items, partial evidence cannot acquire defaults', () => {
  const app = fixture({ drinkProfiles: [{ type: 'tea', sweetness: 'high' }, coffee], waterMl: 0 });
  const { plan, text } = app.read('drinks_caffeine_sweetness');
  assert.equal(plan.primary[0].caffeine, null);
  assert.equal(plan.primary[1].sweetness, 'none');
  assert.deepEqual(plan.support, []);
  assert.doesNotMatch(text, /\bmg\b|grams|sleep|0 ml|blood sugar/i);
  assert.doesNotMatch(text.split('Black coffee')[0], /caffeine “/i);
  assert.equal(fixture({ drinkProfiles: [{ type: 'tea' }, coffee] }).read().plan.primary[0].type, 'black_coffee');
  for (const waterMl of [0, -5, true, 'unknown']) assert.equal(fixture({ waterMl }).read('hydration').plan.status, waterMl === 0 ? 'missing' : 'invalid');
  const repeated = fixture({ drinkProfiles: [coffee, coffee, { type: 'tea' }] }).read('drinks_caffeine_sweetness');
  assert.deepEqual(repeated.plan.primary.map(item => item.type), ['black_coffee', 'tea']);
  assert.equal(repeated.text.match(/Black coffee/g).length, 1);
});

test('practice group, declared none, conflict, duration and personal meaning remain distinct', () => {
  for (const [fields, status, kindsExpected] of [
    [{ practiceRoot: 'body' }, 'missing', []],
    [{ practiceType: 'none' }, 'supported', ['practice']],
    [{ practiceType: 'none', practiceMinutes: 8 }, 'conflict', []],
    [{ practiceNote: 'A synthetic thought' }, 'supported', ['practiceNote']],
    [practice, 'supported', ['practice']]
  ]) {
    const { plan, text } = fixture(fields).read('practice_context');
    assert.equal(plan.status, status);
    assert.deepEqual(kinds(plan.primary), kindsExpected);
    assert.doesNotMatch(text, /progress|attainment|spiritual|points|quality score/i);
  }
  assert.deepEqual(fixture(practice).read('practice_context').plan.boundaries, ['noDurationTarget','practiceOwnership']);
  assert.deepEqual(fixture({ ...practice, practiceMinutes: 18 }).read('practice_context').plan.boundaries, ['durationOnly','practiceOwnership']);
});

test('a selected earlier date uses that entry alone and never turns later records into its history', () => {
  const app = fixture({ date: '2026-10-24', sleepHours: 4.5 }, { daily: [{ Date: '2026-10-25', Water_ml: 1000 }] });
  const { plan, text } = app.read();
  assert.equal(plan.date, '2026-10-24');
  assert.equal(plan.current, false);
  assert.match(text, /2026-10-24/);
  assert.doesNotMatch(text, /today|yesterday|water/i);
  app.run('appState.sleepHours=""');
  assert.equal(app.read().plan.earlier, null);
});

test('earlier text never supplies mood or a trend, and no prior cue can override a current observation', () => {
  const app = fixture({}, { daily: [{ Date: '2026-10-30', Mind_Note_Text: 'worried', Activities: 'deepWork' }] });
  assert.equal(app.read().plan.earlier, 'previousGeneric');
  app.run('appState.activities=["lightCodingAiAssist"]');
  const { plan, text } = app.read();
  assert.equal(plan.earlier, null);
  assert.doesNotMatch(text, /multi.day|nervous|several days|pressure|worried/i);
});
