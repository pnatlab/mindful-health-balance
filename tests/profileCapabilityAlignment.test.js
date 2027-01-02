const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { syntheticApp } = require('./helpers/syntheticApp');

const key = 'mhb_user_intention_profile_v1';
const legacy = { schemaVersion: '1.0', displayName: 'Synthetic name', addressStyle: 'polite_name', preferredTone: 'concise',
  birthDate: '2000-02-29', birthYear: '2000', userContextNote: 'Synthetic context', doNotAssumeNote: 'Synthetic boundary',
  customAddressStyle: 'Earlier style', futureField: { retained: true }, updatedAt: '2026-01-01T00:00:00Z' };
const dailyKey = 'mindfulHealthDailyLog';
const mealKey = 'mhb_meal_records_v1';
const daily = '[{"Date":"2026-11-01","Water_ml":250}]';
const meals = '[{"meal_id":"synthetic-old","date":"2026-11-01","meal_name":"Synthetic meal","items":[]}]';
const open = (extra = {}) => {
  const f = syntheticApp({ language: 'th', daily, values: { [key]: JSON.stringify(legacy), [mealKey]: meals }, ...extra });
  f.useProductionProfileForm();
  f.context.loadUserIntentionProfileIntoForm({ showMalformedNotice: true });
  return f;
};

test('profile release exposes name, address and limited Thai tone; extended controls remain inert', () => {
  const f = open();
  assert.equal(f.run('EXTENDED_PERSONAL_CONTEXT_ENABLED'), false);
  assert.equal(f.context.window.MHBAppCapabilities.mealFoodType, false);
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  const profile = html.slice(html.indexOf('class="view-panel intention-profile-view"'), html.indexOf('data-view-panel="reflection"'));
  const active = profile.replace(/<template\b[^>]*>[\s\S]*?<\/template>/, '');
  for (const id of ['intentionDisplayName', 'intentionAddressStyle', 'intentionPreferredTone', 'saveIntentionProfile', 'clearIntentionProfile', 'deleteEntireIntentionProfile']) assert.ok(active.includes(`id="${id}"`));
  assert.doesNotMatch(active, /id="intention(BirthDay|BirthMonth|BirthYear|ContextNote|DoNotAssume)"/);
  const trace = active.match(/<aside class="intention-context-trace"[\s\S]*?<\/aside>/)[0];
  assert.doesNotMatch(trace, /<input|<select|<textarea|<button|<a\b/);
  for (const lang of ['th', 'en', 'zh']) {
    f.run(`currentLanguage = '${lang}'`);
    assert.notEqual(f.run('t("profileContextTrace")'), 'profileContextTrace');
    assert.notEqual(f.run('t("profileDeleteConfirm")'), 'profileDeleteConfirm');
  }
});

test('live tone samples use a fixed Thai Daily example and the actual Overview ending and leave the saved profile and readings alone', () => {
  const tones = ['', 'gentle', 'concise', 'data_first', 'friendly', 'mindful'];
  for (const language of ['th', 'en', 'zh']) {
    const f = open({ language });
    const { node, run, listeners } = f;
    run('bindEvents()');
    const before = [...f.values];
    f.failures.read = '*';
    run('buildReflection = buildReflectionDisplay = readPeriod = () => { throw Error("Unexpected reading"); }');
    for (const name of ['', 'เมฆ']) {
      node('#intentionDisplayName').value = name;
      listeners['#intentionDisplayName:input']();
      for (const style of ['senior_name', 'polite_name', 'name_only']) {
        node('#intentionAddressStyle').value = style;
        listeners['#intentionAddressStyle:change']();
        const greeting = node('#intentionAddressPreview').textContent;
        if (name) assert.ok(greeting.includes(name));
        for (const tone of tones) {
          node('#intentionPreferredTone').value = tone;
          listeners['#intentionPreferredTone:change']();
          const sample = node('#intentionTonePreview').textContent;
          assert.equal(node('#intentionAddressPreview').textContent, greeting);
          if (language !== 'th') assert.equal(sample, run('t("profileToneUnavailable")'));
          else {
            const daily = run('ensureReflectionSignature(expressDailyPlan({focus:"hydration",status:"supported",primary:[{kind:"water",ml:500}],support:[],boundaries:[],frame:{perspective:"alongside"}}, {address:"",tone:"' + tone + '"}))');
            const overview = f.context.window.MHBLivingOverviewReflection.thaiStyle({ preferredTone: tone }).closing;
            assert.equal(sample, 'รายวัน (ตัวอย่างสมมติ) · ' + daily + (overview ? '\nภาพรวมช่วงเวลา · ' + overview : ''));
            if (!tone) assert.match(sample, /หนูเห็นว่า/);
            assert.match(sample,/500 มล/);
            assert.doesNotMatch(sample,/250|Synthetic|เมฆ/);
          }
        }
      }
    }
    assert.deepEqual([...f.values], before);
    assert.deepEqual(f.writes, []);
    f.failures.read = null;
    run('loadUserIntentionProfileIntoForm()');
    assert.equal(node('#intentionPreferredTone').value, 'concise');
    run('clearSavedUserIntentionProfileFromForm()');
    if (language === 'th') assert.match(node('#intentionTonePreview').textContent,/ตัวอย่างสมมติ.*หนูเห็นว่า.*500/);
    else assert.equal(node('#intentionTonePreview').textContent, run('t("profileToneUnavailable")'));
  }
});

test('active profile edit and clear preserve raw dormant values and existing health records', () => {
  const f = open();
  assert.equal(f.node('#intentionDisplayName').value, legacy.displayName);
  assert.match(f.node('#todayHydrationWelcomeMain').textContent, /คุณ Synthetic name/);
  assert.match(f.run('buildReflection()'), /คุณ Synthetic name/);
  const initial = f.run('buildReflectionDisplay()');
  assert.equal(initial, f.run('buildReflection()'));
  assert.match(initial, /น้ำ 250 มล/);
  f.node('#intentionDisplayName').value = 'Edited synthetic';
  f.node('#intentionAddressStyle').value = 'name_only';
  f.node('#intentionPreferredTone').value = 'gentle';
  f.context.saveUserIntentionProfileFromForm();
  const updated = JSON.parse(f.values.get(key));
  assert.equal(updated.displayName, 'Edited synthetic');
  assert.equal(updated.addressStyle, 'name_only');
  assert.equal(updated.preferredTone, 'gentle');
  for (const field of ['birthDate', 'birthYear', 'userContextNote', 'doNotAssumeNote', 'customAddressStyle', 'futureField']) assert.deepEqual(updated[field], legacy[field]);
  assert.match(f.node('#todayHydrationWelcomeMain').textContent, /Edited synthetic/);
  assert.match(f.run('buildReflection()'), /Edited synthetic/);
  assert.match(f.run('buildReflection()'), /Edited synthetic คะ .*250 มล. นะคะ/);
  assert.doesNotMatch(f.run('buildReflection()'), /พี่|คุณ Edited/);
  assert.doesNotMatch(f.run('buildReflection()'), /Synthetic context|Synthetic boundary/);
  const row = f.run('buildUserIntentionProfileExportRow(getSavedUserIntentionProfileForExport().profile)');
  assert.equal(row.Birth_Date, legacy.birthDate);
  assert.equal(row.User_Context_Note, legacy.userContextNote);
  assert.equal(row.Do_Not_Assume_Note, legacy.doNotAssumeNote);
  f.context.clearSavedUserIntentionProfileFromForm();
  const cleared = JSON.parse(f.values.get(key));
  assert.equal(cleared.displayName, '');
  assert.equal(cleared.addressStyle, 'senior_name');
  assert.equal(cleared.preferredTone, '');
  for (const field of ['birthDate', 'birthYear', 'userContextNote', 'doNotAssumeNote', 'customAddressStyle', 'futureField']) assert.deepEqual(cleared[field], legacy[field]);
  assert.equal(f.node('#todayHydrationWelcomeMain').textContent, 'สวัสดีค่ะ 🩵');
  assert.equal(f.values.get(dailyKey), daily);
  assert.equal(f.values.get(mealKey), meals);
  f.context.deleteEntireUserIntentionProfileFromForm();
  assert.equal(f.values.has(key), false);
  assert.equal(f.values.get(dailyKey), daily);
  assert.equal(f.values.get(mealKey), meals);
  assert.equal(f.node('#intentionProfileDataActions').hidden, true);
});

test('profile save fails closed on unreadable data or failed writes; deletion needs consent', () => {
  for (const raw of ['{invalid', 'null', '[]']) {
    const f = open({ values: { [key]: raw } });
    f.node('#intentionDisplayName').value = 'Synthetic edit';
    f.context.saveUserIntentionProfileFromForm();
    assert.equal(f.values.get(key), raw);
    assert.equal(f.node('#intentionProfileStatus').textContent, f.run('t("profileUnreadable")'));
    f.context.clearSavedUserIntentionProfileFromForm();
    assert.equal(f.values.get(key), raw);
    f.context.deleteEntireUserIntentionProfileFromForm();
    assert.equal(f.values.has(key), false);
  }
  const f = open({ confirm: () => false });
  const raw = f.values.get(key);
  f.node('#intentionDisplayName').value = 'Unsaved';
  f.failures.ignore = key;
  f.context.saveUserIntentionProfileFromForm();
  assert.equal(f.values.get(key), raw);
  assert.equal(f.node('#intentionProfileStatus').textContent, f.run('t("profileWriteFailed")'));
  f.context.clearSavedUserIntentionProfileFromForm();
  f.context.deleteEntireUserIntentionProfileFromForm();
  assert.equal(f.values.get(key), raw);
  const blocked = open();
  blocked.failures.write = '*';
  blocked.context.deleteEntireUserIntentionProfileFromForm();
  assert.equal(blocked.values.get(key), raw);
  assert.equal(blocked.node('#intentionProfileStatus').textContent, blocked.run('t("profileDeleteFailed")'));
  const unsupportedDormant = { ...legacy, birthDate: 'unrecognized legacy date', birthYear: 'unknown' };
  const retained = open({ values: { [key]: JSON.stringify(unsupportedDormant) } });
  retained.node('#intentionDisplayName').value = 'Updated name only';
  retained.context.saveUserIntentionProfileFromForm();
  const saved = JSON.parse(retained.values.get(key));
  assert.equal(saved.birthDate, unsupportedDormant.birthDate);
  assert.equal(saved.birthYear, unsupportedDormant.birthYear);
});
