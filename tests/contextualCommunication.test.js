const test = require('node:test');
const assert = require('node:assert/strict');
const { syntheticApp } = require('./helpers/syntheticApp');

const roots = ['auto', 'hydration', 'sleep_recovery', 'load_activity', 'drinks_caffeine_sweetness', 'mind_state', 'practice_context'];
const tones = ['', 'gentle', 'concise', 'data_first', 'friendly', 'mindful'];
const addresses = ['senior_name', 'polite_name', 'name_only'];
const languages = ['th', 'en', 'zh'];
const date = '2026-12-31';
const times = ['09:30', '14:30', '19:19', '23:30', 'historical'];
const rich = {
  waterMl: 2000, sleepHours: 4.5, energyCauses: ['unknown'], selectedState: { energy: 'ดี' },
  activities: ['lightCodingAiAssist','rest'], drinkProfiles: [{type:'black_coffee', caffeine:'medium', sweetness:'none'}],
  mindNoteFeeling: 'learning', mindNoteSupport: 'thank_self', practiceRoot: 'body', practiceType: 'breath_awareness', practiceMinutes: 8
};
const clone = obj => JSON.parse(JSON.stringify(obj));
function fixture(fields, language = 'en', profile = {}) {
  const app = syntheticApp({language, now: date + 'T09:30', values: {
    mhb_user_intention_profile_v1: JSON.stringify({schemaVersion: '1.0', ...profile})
  }});
  const {selectedState, ...rest} = fields;
  app.run('Object.assign(appState,' + JSON.stringify(rest) + '); Object.assign(appState.selectedState,' + JSON.stringify(selectedState || {}) + ')');
  app.read = (root, time = '19:19') => {
    app.setNow(time === 'historical' ? '2027-01-14T09:30' : date + 'T' + time);
    app.run('selectedReflectionRoot = ' + JSON.stringify(root));
    const result = app.run(`(() => {
      const temporal = reflectionTemporalContext(appState.date);
      const signals = buildSignals({forReflection:true, temporal});
      const plan = frameDailyReflection(planDailyReflection(selectedReflectionRoot, signals), temporal);
      const original = JSON.stringify(plan);
      const text = expressDailyPlan(plan, dailyVoice(readStoredUserIntentionProfile().raw));
      return {plan, text, unchanged:original === JSON.stringify(plan), replay:buildReflection(temporal)};
    })()`);
    assert.equal(result.unchanged, true);
    assert.equal(result.text, result.replay);
    assert.doesNotMatch(result.text, /undefined|NaN|\[object Object\]|options\.|This round|We can begin|รอบนี้หนู|วันนี้.*วันนี้|这一轮/);
    return clone(result);
  };
  return app;
}

test('R4 every Thai tone and address preserves all seven plans, dates, uncertainty and recorded choices', () => {
  const reference = fixture(rich);
  const expected = times.map(time => roots.map(root => reference.read(root,time).plan));
  for (const addressStyle of addresses) {
    for (const preferredTone of tones) {
      const app = fixture(rich,'th',{displayName:'เมฆ',addressStyle,preferredTone});
      const address = {senior_name:'พี่เมฆ',polite_name:'คุณเมฆ',name_only:'เมฆ'}[addressStyle];
      for (const [i,time] of times.entries()) {
        for (const [j,root] of roots.entries()) {
          const {plan,text} = app.read(root,time);
          assert.deepEqual(plan,expected[i][j]);
          assert.ok(text.includes(address));
          assert.equal(text.split('เมฆ').length,2);
          if (addressStyle !== 'senior_name') assert.doesNotMatch(text,/พี่/);
          if (addressStyle === 'name_only') assert.doesNotMatch(text,/คุณเมฆ/);
          assert.equal(text.split(date).length - 1, ['historical','23:30'].includes(time) ? 1 : 0);
          if (time === 'historical') assert.doesNotMatch(text,/วันนี้|พรุ่งนี้/);
          if (['auto','sleep_recovery'].includes(root)) assert.match(text,/4\.5.*ดี.*ยังไม่แน่ใจ/);
          if (['auto','load_activity'].includes(root)) assert.match(text,/โค้ดดิ้ง.*วันพัก/);
          if (['hydration','drinks_caffeine_sweetness'].includes(root)) {
            assert.match(text,/2,000/);
            assert.match(text,/กาแฟดำ/);
          }
          if (root === 'drinks_caffeine_sweetness') assert.match(text,/คาเฟอีน.*กลาง.*ความหวาน.*ไม่หวาน/);
          if (root === 'mind_state') assert.match(text,/กำลังเรียนรู้.*ขอบคุณตัวเอง/);
          if (root === 'practice_context') assert.match(text,/รู้ลมหายใจ.*8 นาที/);
        }
      }
      assert.deepEqual(app.writes,[]);
    }
  }
});

test('R4 voice shapes Thai facts and limits without a boilerplate ending or English/Chinese preference leak', () => {
  for (const language of languages) {
    const readings = tones.map(preferredTone => fixture(rich, language, {preferredTone, displayName:'เมฆ', addressStyle:'polite_name'}).read('auto').text);
    if (language !== 'th') {
      assert.equal(new Set(readings).size,1);
      assert.doesNotMatch(readings[0], /เมฆ|พี่/);
      continue;
    }
    assert.equal(new Set(readings).size,6);
    assert.ok(readings[2].length < readings[0].length);
    for (const text of readings) {
      assert.match(text,/4\.5.*ดี.*ยังไม่แน่ใจ/);
      assert.doesNotMatch(text,/อ่านได้เท่านี้|กลับมาดูแลตัวเอง|ไม่ต้องรีบสรุปทุกอย่าง/);
    }
    assert.match(readings[1], /เมฆ คะ/);
    assert.match(readings[3], /4\.5 ชั่วโมง · พลังงาน/);
    assert.match(readings[4], /เราเห็นว่า/);
    assert.match(readings[5], /สังเกตได้/);
  }
  assert.doesNotMatch(fixture({},'th',{addressStyle:'name_only'}).read('auto').text,/พี่|คุณ/);
});

test('R4 full author quotations survive every voice, while long, multiline and nested notes stay private', () => {
  const quote = 'พี่  คุณ $& วันที่เดิม 🧵';
  for (const preferredTone of tones) {
    const profile = {displayName:'เมฆ', addressStyle:'name_only', preferredTone};
    for (const [root,key] of [['mind_state','mindNoteText'],['practice_context','practiceNote']]) {
      const app = fixture({[key]:quote},'th',profile);
      assert.ok(app.read(root).text.includes('“' + quote + '”'));
      assert.doesNotMatch(app.read('auto').text,/วันที่เดิม/);
      for (const note of [quote + 'x'.repeat(91), quote+'\nsecond',quote+' “nested”']) {
        const {text,plan} = fixture({[key]:note},'th',profile).read(root);
        assert.equal(plan.primary[0].quote,null);
        assert.doesNotMatch(text,/วันที่เดิม|พี่|…/);
      }
    }
  }
});

test('R4 rich paragraphs keep each relationship once and only offer permitted, proportionate questions', () => {
  for (const language of languages) {
    const app = fixture(rich,language);
    for (const time of times) for (const root of roots) {
      const {plan,text} = app.read(root,time);
      const possible = (root === 'hydration' && time === '14:30') || (root === 'load_activity' && time === '19:19');
      const questions = text.match(/\?|？|ไหมคะ|บ้างคะ/g) || [];
      assert.equal(questions.length,possible ? 1 : 0, text);
      if (possible) assert.ok(plan.frame.invitation);
      assert.equal(new Set(text.split('\n\n')).size,text.split('\n\n').length);
      if (plan.frame.pairedEnergy) {
        const pair = text.split('\n\n').find(p => p.includes('4.5'));
        assert.ok(pair.includes(app.run('t("options.energyCauses.unknown")')));
        assert.equal(text.split('4.5').length,2);
      }
      if (root === 'hydration') assert.doesNotMatch(text,/caffeine|คาเฟอีน|咖啡因/i);
      if (time === 'historical' || time === '23:30') assert.doesNotMatch(text,/tomorrow|add one|bedtime|พรุ่งนี้|明天/);
    }
  }
});

test('R4 explicit zero, a conflict and a sparse request never elicit a replacement topic', () => {
  for (const language of languages) {
    const blank = fixture({},language);
    const zero = fixture({sleepHours:0},language);
    const conflicting = fixture({sleepHours:4.5, selectedState:{sleep:'ดี'}},language);
    for (const time of times) {
      const missing = blank.read('sleep_recovery',time);
      assert.equal(missing.plan.status,'missing');
      assert.doesNotMatch(missing.text,/0 hours|0 ชั่วโมง|0 小时/);
      assert.match(zero.read('sleep_recovery',time).text,/0 hours|0 ชั่วโมง|0 小时/);
      const conflict = conflicting.read('sleep_recovery',time);
      assert.equal(conflict.plan.status,'conflict');
      assert.match(conflict.text,/disagree|ไม่ตรงกัน|不一致/);
      assert.doesNotMatch(conflict.text,/4\.5/);
      for (const root of roots) {
        const {text,plan} = blank.read(root,time);
        assert.equal(plan.requested,root);
        assert.equal(text.split('\n\n').length, ['historical','23:30'].includes(time) ? 2 : 1);
        assert.doesNotMatch(text,/Light Load|rest day|add one|วันพัก|休息日/i);
      }
    }
  }
});

test('R4 Auto attention stays stable when another topic is rich, even if variety would be welcome', () => {
  for (const time of times) {
    const a = fixture(rich).read('auto',time);
    const b = fixture({...rich,practiceMinutes:18,waterMl:500,mindNoteText:'Synthetic detail'}).read('auto',time);
    assert.equal(a.plan.reason,'unexplainedEnergy');
    assert.equal(a.plan.focus,'sleep_recovery');
    assert.equal(b.plan.reason,a.plan.reason);
    assert.match(a.text,/2,000/);
    assert.equal(a.text.replace('2,000','500'),b.text);
    assert.equal(fixture({...rich,energyCauses:[]}).read('auto',time).plan.reason,'expressedNeed');
    assert.equal(fixture({practiceType:'breath_awareness',practiceMinutes:8}).read('auto',time).plan.focus,null);
  }
});

test('Auto keeps the expressed need after one localized water and drink observation', () => {
  const fields = { ...rich, energyCauses: [], waterMl: 1750,
    drinkProfiles: [...rich.drinkProfiles, {type:'tea'}, {type:'invalid'}] };
  for (const language of languages) {
    const app = fixture(fields,language);
    for (const time of times) {
      const {plan,text} = app.read('auto',time);
      assert.equal(plan.reason,'expressedNeed');
      assert.deepEqual(plan.foundation,{kind:'water',ml:1750,drinkCount:2});
      const need = app.run('t("options.mindNote.support.thank_self")');
      assert.equal(text.split('1,750').length,2);
      assert.ok(text.indexOf(need) > text.indexOf('1,750'));
      assert.equal(text.match(/เครื่องดื่มแยกอีก 2 รายการ|2 separate drink entries|2 条饮品记录/g)?.length,1);
      assert.doesNotMatch(text,/coffee|กาแฟ|咖啡|4\.5|dehydrat|target|because|เนื่องจาก|导致|[?？]/i);
      if (time === 'historical') assert.doesNotMatch(text,/today|วันนี้|今天/i);
      assert.doesNotMatch(app.read('mind_state',time).text,/1,750/);
    }
  }
});

test('R4 the renderer relies only on the framed plan and explicit voice', () => {
  const app = fixture(rich);
  const { plan, text } = app.read('auto');
  app.context.frozenPlan = plan;
  app.failures.read = '*';
  app.run('appState=null; buildSignals=planDailyReflection=chooseDailyAttention=()=>{throw Error("unplanned evidence access")}');
  assert.equal(app.run('expressDailyPlan(frozenPlan, {tone:"",address:""})'),text);
  assert.deepEqual(app.writes,[]);
});

test('R4.1 Default speaks from the entry, with one address and no invented explanation', () => {
  for (const [style, name, address] of [
    ['senior_name','เมฆ','พี่เมฆ'], ['polite_name','เมฆ','คุณเมฆ'],
    ['name_only','เมฆ','เมฆ'], ['custom','เมฆ',''], ['name_only','','']
  ]) {
    const app = fixture(rich,'th',{displayName:name,addressStyle:style,preferredTone:'default'});
    for (const time of times) {
      const { text, plan } = app.read('sleep_recovery',time);
      if (address) assert.equal(text.split(address).length,2);
      else assert.doesNotMatch(text,/พี่|คุณ|เมฆ/);
      assert.match(text,/4\.5.*ดี.*ยังไม่แน่ใจ.*อยู่ด้วยกันได้/);
      assert.doesNotMatch(text,/แต่|แม้ว่า|พร้อมแล้ว|ฟื้นตัว|ควร|ต้องดื่ม/);
      assert.equal(plan.support[0].uncertain,true);
      if (time === 'historical' || time === '23:30') {
        assert.doesNotMatch(text,/วันนี้|พรุ่งนี้|หนูเห็นว่า|ไหมคะ/);
        assert.ok(text.includes(date));
      } else {
        assert.match(text,/หนูเห็นว่า/);
      }
    }
  }
});

test('R4.1 sparse Thai requests preserve the topic across every voice without a fabricated lead', () => {
  for (const preferredTone of tones) {
    const app = fixture({}, 'th', {displayName:'เมฆ',addressStyle:'polite_name',preferredTone});
    for (const time of times) for (const root of roots) {
      const { text,plan } = app.read(root,time);
      assert.equal(plan.status,'missing');
      assert.match(text,/คุณเมฆ.*ข้อมูล.*ไม่พอ/);
      assert.doesNotMatch(text,/หนูเห็นว่า|วันพัก|คำแนะนำ|พรุ่งนี้|ไหมคะ|พี่/);
      if (root !== 'auto') assert.ok(text.includes(app.run('getReflectionRootOptionLabel(selectedReflectionRoot)')));
    }
  }
});

test('R4.1 uncertainty and authorship stay intact across all voices including protected quotations', () => {
  const note = 'พี่  คุณ หนู ยังไม่แน่ใจ $& 🧵';
  for (const preferredTone of tones) for (const addressStyle of addresses) {
    const app = fixture({...rich,mindNoteText:note},'th',{displayName:'เมฆ',preferredTone,addressStyle});
    const mind = app.read('mind_state');
    assert.equal(mind.text.split('“'+note+'”').length,2);
    assert.doesNotMatch(mind.text,/ไหมคะ|บ้างคะ/);
    const auto = app.read('auto');
    assert.doesNotMatch(auto.text,/🧵|ไหมคะ|บ้างคะ/);
    assert.match(auto.text,/ยังไม่แน่ใจ/);
    assert.equal(auto.plan.focus,'sleep_recovery');
    assert.equal(app.run('appState.mindNoteText'),note);
  }
});

test('B1 Daily vocatives honor explicit styles, script boundaries and legacy patterns without writing Profile', () => {
  const key = 'mhb_user_intention_profile_v1';
  const cases = [
    ['senior_name', 'pnat', '', 'พี่ pnat'],
    ['senior_name', 'Toon', '', 'พี่ Toon'],
    ['senior_name', 'ตูน', '', 'พี่ตูน'],
    ['polite_name', 'เมฆ', '', 'คุณเมฆ'],
    ['name_only', 'Nok  Dee', '', 'Nok  Dee'],
    ['polite_name', 'มะลิ May', '', 'คุณ มะลิ May'],
    ['custom', 'Toon', 'คุณ {name}', 'คุณ Toon'],
    ['custom', 'Toon', '{name}', 'Toon'],
    ['custom', 'Toon', 'พี่ {name}', 'พี่ Toon'],
    ['custom', 'Toon', 'คุณครู', ''],
    ['custom', 'Toon', 'พี่ {name} {name}', ''],
    ['custom', 'Toon', null, ''],
    ['custom', 'Toon', {}, ''],
    ['neutral', 'Toon', '', ''],
    ['polite_name', '', '', ''],
    ['senior_name', '  ', '', ''],
    ['name_only', '', '', ''],
    ['senior_name', {}, '', '']
  ];
  for (const [addressStyle, displayName, customAddressStyle, address] of cases) {
    const app = fixture(rich, 'th', {addressStyle, displayName, customAddressStyle, preferredTone:'gentle'});
    const before = app.values.get(key);
    const {text} = app.read('auto','14:30');
    if (address) {
      assert.ok(text.startsWith(address + ' คะ '), text);
      assert.equal(text.split(address).length, 2);
    } else assert.doesNotMatch(text, /พี่|คุณ|Toon|\[object Object\]/);
    assert.equal(app.values.get(key), before);
    assert.deepEqual(app.writes, []);
  }
  for (const value of [null, 'invalid json', '[]', 'null']) {
    const app = fixture(rich,'th');
    if (value === null) app.values.delete(key);
    else app.values.set(key, value);
    assert.doesNotMatch(app.read('hydration').text, /พี่|คุณ/);
    assert.equal(app.values.get(key), value ?? undefined);
    assert.deepEqual(app.writes, []);
  }
});

test('B1 Thai particles and explicit uncertainty remain separate from quotes and unrecorded causes', () => {
  const note = 'พี่ Toonคะ  1000 มล. นะคะ';
  for (const language of languages) {
    const app = fixture({...rich, waterMl:2571, mindNoteText:note}, language,
      {displayName:'Toon',addressStyle:'senior_name'});
    const reading = app.read('auto','19:19');
    assert.match(reading.text, /2,571 (มล\.|ml|毫升)/);
    assert.ok(reading.text.includes(app.run('t("options.energyCauses.unknown")')));
    assert.equal(reading.plan.support[0].uncertain,true);
    assert.ok(app.read('mind_state').text.includes('“' + note + '”'));
    const missing = fixture({...rich, energyCauses:[]},language).read('sleep_recovery');
    assert.equal(missing.plan.support[0].uncertain,false);
    assert.ok(!missing.text.includes(app.run('t("options.energyCauses.unknown")')));
    const mixed = fixture({...rich,energyCauses:['unknown','sleep_low']},language).read('sleep_recovery');
    assert.ok(mixed.text.includes(app.run('t("options.energyCauses.sleep_low")')));
    assert.ok(mixed.text.includes(app.run('t("options.energyCauses.unknown")')));
    if (language === 'en') assert.match(reading.text, /You marked the reason as “Not sure yet”/);
    if (language === 'zh') assert.match(reading.text, /你选了“还不确定”/);
    if (language === 'th') assert.match(reading.text, /พี่ Toon คะ [\s\S]*สำหรับเหตุผลที่รู้สึกมีพลังงานระดับนี้ เลือกไว้ว่า “ยังไม่แน่ใจ”/);
  }
});

test('C Thai energy uncertainty refers to the recorded state in full and compact readings', () => {
  for (const preferredTone of tones) {
    const app = fixture(rich, 'th', { preferredTone, displayName: 'ตูน', addressStyle: 'name_only' });
    const compact = ['concise', 'data_first'].includes(preferredTone);
    const wording = compact ? '· เหตุผลที่รู้สึกมีพลังงานระดับนี้' : 'สำหรับเหตุผลที่รู้สึกมีพลังงานระดับนี้ เลือกไว้ว่า';
    for (const time of ['09:30', 'historical']) {
      const { text, plan } = app.read('sleep_recovery', time);
      assert.equal(plan.support[0].uncertain, true);
      assert.ok(text.includes(wording + ' “ยังไม่แน่ใจ”'));
      assert.doesNotMatch(text, /ที่มาของพลังงาน|พี่ตูน/);
      if (time === 'historical') assert.doesNotMatch(text, /วันนี้/);
    }
  }
});
