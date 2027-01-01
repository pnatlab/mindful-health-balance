const test = require('node:test');
const assert = require('node:assert/strict');
const { syntheticApp } = require('./helpers/syntheticApp');

const roots = ['auto', 'hydration', 'sleep_recovery', 'load_activity', 'drinks_caffeine_sweetness', 'mind_state', 'practice_context'];
const languages = ['th', 'en', 'zh'];
const periods = { morning: '09:30', daytime: '14:30', evening: '19:19', night: '23:30' };
const date = '2026-12-31';
const observations = {
  waterMl: 2000, sleepHours: 4.5, selectedState: { energy: 'ดี' }, energyCauses: ['unknown'],
  activities: ['lightCodingAiAssist', 'rest'],
  drinkProfiles: [{ type: 'black_coffee', caffeine: 'medium', sweetness: 'none' }]
};
const rich = { ...observations, mindNoteFeeling: 'learning', mindNoteSupport: 'thank_self',
  practiceRoot: 'body', practiceType: 'breath_awareness', practiceMinutes: 8 };
const json = value => JSON.parse(JSON.stringify(value));

function fixture(fields, language = 'en', owner = date) {
  const app = syntheticApp({ language, now: owner + 'T09:30:00' });
  const { selectedState = {}, ...rest } = fields;
  app.run('Object.assign(appState,' + JSON.stringify(rest) + '); Object.assign(appState.selectedState,' + JSON.stringify(selectedState) + ')');
  app.read = (root, time, local = date) => {
    app.setNow(local + 'T' + time + ':00');
    app.run('selectedReflectionRoot = ' + JSON.stringify(root));
    const { frame, ...plan } = json(app.run(`(() => {
      const temporal = reflectionTemporalContext(appState.date);
      const signals = buildSignals({ forReflection: true, temporal });
      return frameDailyReflection(planDailyReflection(selectedReflectionRoot, signals), temporal);
    })()`));
    const text = app.run('buildReflection()');
    assert.equal(text, app.run('buildReflection()'));
    assert.doesNotMatch(text, /undefined|NaN|nervous system|catch up|bedtime|last night|dehydrat|readiness|系统恢复|ระบบประสาท|\bmg\b/i);
    return { plan, frame, text };
  };
  return app;
}

test('R3-B all 1,440 local minute labels, half-open cuts and bad clock inputs', () => {
  const app = fixture({});
  const counts = { morning: 0, daytime: 0, evening: 0, night: 0 };
  for (let m = 0; m < 1440; m++) {
    const hour = Math.floor(m / 60);
    const expected = hour >= 21 || hour < 5 ? 'night' : hour >= 17 ? 'evening' : hour >= 12 ? 'daytime' : 'morning';
    const context = app.run('reflectionTemporalContext(appState.date, new Date(2026, 11, 31, ' + hour + ', ' + m % 60 + ', 59))');
    assert.equal(context.period, expected, String(m));
    counts[context.period]++;
  }
  assert.deepEqual(counts, { morning: 420, daytime: 300, evening: 240, night: 480 });
  for (const input of ['-1', '1440', 'NaN', 'null', '"720"', '0.1', 'Infinity']) assert.equal(app.run('reflectionPeriod(' + input + ')'), null);
  for (const input of ['new Date(NaN)', 'null', '{}', '123']) {
    const t = app.run('reflectionTemporalContext(appState.date, ' + input + ')');
    assert.equal(t.scope, 'unavailable');
    assert.equal(t.period, null);
  }
});

test('R3-B leap day, year/month rollover, invalid and future owners never borrow a period', () => {
  const app = fixture({});
  for (const [owner, local, scope] of [
    ['2024-02-29','2024-03-01','historical'], ['2026-02-29','2026-03-01','unavailable'],
    ['2026-04-31','2026-05-01','unavailable'], [date,'2027-01-01','historical'],
    ['2027-01-01',date,'future'], ['','2026-12-31','unavailable']
  ]) {
    app.setNow(local + 'T00:00:00');
    const t = app.run('reflectionTemporalContext(' + JSON.stringify(owner) + ')');
    assert.deepEqual(json(t), {selectedDate: owner, localDate: local, scope, period: null});
    assert.equal(Object.isFrozen(t), true);
  }
  for (const stamp of ['2026-12-31T23:59', '2027-01-01T00:00']) {
    app.setNow(stamp);
    assert.equal(app.run('reflectionTemporalContext(localCalendarDate()).period'), 'night');
  }
});

test('R3-B Bangkok and Los Angeles disagree on date at one instant, New York DST skips and repeats', () => {
  const prior = process.env.TZ;
  try {
    const app = fixture({});
    for (const [zone, stamp, local, hour, period] of [
      ['Asia/Bangkok','2026-12-31T17:30Z','2027-01-01',0,'night'],
      ['America/Los_Angeles','2026-12-31T17:30Z',date,9,'morning'],
      ['America/New_York','2026-03-08T06:59Z','2026-03-08',1,'night'],
      ['America/New_York','2026-03-08T07:00Z','2026-03-08',3,'night'],
      ['America/New_York','2026-11-01T05:30Z','2026-11-01',1,'night'],
      ['America/New_York','2026-11-01T06:30Z','2026-11-01',1,'night']
    ]) {
      process.env.TZ = zone;
      app.setNow(stamp);
      assert.equal(app.run('new Date().getHours()'), hour);
      assert.equal(app.run('localCalendarDate()'), local);
      assert.equal(app.run('reflectionTemporalContext(localCalendarDate()).period'), period);
    }
  } finally {
    if (prior == null) delete process.env.TZ;
    else process.env.TZ = prior;
  }
});

test('R3-B rich and sparse, seven requests by four periods by three languages plus dated reviews', () => {
  for (const fields of [rich, {}]) {
    const reference = fixture(fields);
    for (const language of languages) {
      const app = fixture(fields, language);
      for (const root of roots) {
        const expected = reference.read(root, '09:30').plan;
        const bodies = new Set();
        for (const [period, time] of Object.entries(periods)) {
          const { plan, frame, text } = app.read(root, time);
          assert.deepEqual(plan, expected);
          assert.equal(plan.requested, root);
          assert.equal(frame.temporal.period, period);
          assert.ok(text.trim());
          if (period === 'night') assert.ok(text.includes(date));
          if (root === 'auto' || period === 'night' || period === 'morning' || fields !== rich) assert.equal(frame.invitation, null);
          if (fields === rich) {
            assert.equal(plan.focus, root === 'auto' ? 'sleep_recovery' : root);
            const keys = {
              auto: ['energy.good', 'energyCauses.unknown', 'activities.rest'],
              sleep_recovery: ['energy.good', 'energyCauses.unknown'],
              load_activity: ['activities.lightCodingAiAssist','activities.rest'],
              drinks_caffeine_sweetness: ['caffeine.medium','sweetness.none'],
              mind_state: ['mindNote.feeling.learning','mindNote.support.thank_self'],
              practice_context: ['practiceTypes.breath_awareness']
            };
            for (const key of keys[root] || []) assert.ok(text.includes(app.run('t("options.' + key + '")')), text);
            if (root === 'hydration') assert.match(text, /2,?000/);
            if (root === 'practice_context') assert.match(text, /8/);
            if (frame.pairedEnergy) assert.match(text, /4\.5/);
            // New readings lead directly with facts. Exclude only the Night date anchor.
            bodies.add(period === 'night' ? text.split('\n\n').slice(1).join(' ') : text);
          } else {
            assert.deepEqual(plan.primary, []);
            assert.doesNotMatch(text, /Light Load|Rest day|0 ml|0 hours|[?？]/);
          }
        }
        if (fields === rich) assert.ok(bodies.size > 1, root + language);
        const dated = app.read(root, '14:30', '2027-04-13');
        assert.equal(dated.frame.temporal.period, null);
        assert.equal(dated.frame.invitation, null);
        assert.equal(dated.frame.perspective, 'dated');
        assert.deepEqual(dated.plan, { ...expected, current: false });
        assert.ok(dated.text.includes(date));
        assert.doesNotMatch(dated.text, /today|今天|วันนี้/i);
      }
      assert.deepEqual(app.writes, []);
    }
  }
});

test('R3-B zero, missing, conflicting, private and unobserved events keep their boundaries', () => {
  const zero = fixture({ sleepHours: 0 });
  const conflict = fixture({ sleepHours: 4.5, selectedState: { sleep: 'ดี' } });
  const blank = fixture({});
  const practice = fixture({ practiceRoot:'body', practiceType:'breath_awareness', practiceMinutes:8 });
  const note = fixture({ mindNoteText: 'My synthetic note ends here.', mindNoteSupport:'thank_self' });
  for (const time of Object.values(periods)) {
    assert.match(zero.read('sleep_recovery',time).text, /0 hours/);
    assert.doesNotMatch(blank.read('sleep_recovery',time).text, /0 hours/);
    const disputed = conflict.read('sleep_recovery',time);
    assert.equal(disputed.plan.status,'conflict');
    assert.doesNotMatch(disputed.text,/4\.5/);
    assert.equal(practice.read('auto',time).plan.focus, null);
    assert.doesNotMatch(practice.read('auto',time).text, /8 minutes/);
    const mind = note.read('mind_state',time);
    assert.match(mind.text, /“My synthetic note ends here\.”/);
    assert.equal(mind.frame.invitation, null);
    assert.doesNotMatch(fixture(observations).read('drinks_caffeine_sweetness',time).text, /drank|this morning|tonight|before sleep/i);
  }
});
