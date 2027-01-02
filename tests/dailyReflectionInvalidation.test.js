const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { syntheticApp } = require('./helpers/syntheticApp');

const date = '2026-11-01';
const draftKey = 'mindfulHealthBalance:' + date;
const saved = { Date: date, Water_ml: 250, Reflection_Text: 'Previously saved words', Reflection_Root: 'hydration' };

function setup(options = {}) {
  const app = syntheticApp({ daily: JSON.stringify([saved]), ...options });
  const { context, node, run, listeners } = app;
  const paragraphs = [];
  context.document.body = { dataset: {} };
  context.document.createDocumentFragment = () => ({ append: span => { if (typeof span !== "string") paragraphs.push(span.textContent); } });
  context.document.createElement = () => ({ style: { setProperty() {} } });
  node('#reflectionPreviewText').append = () => {};
  context.setTimeout = callback => { app.finish = callback; return 1; };
  context.clearTimeout = () => { app.finish = null; };
  run(`bindEvents();
    let fullCalls = 0, displayCalls = 0;
    const full = buildReflection, display = buildReflectionDisplay;
    buildReflection = (...args) => { fullCalls++; return full(...args); };
    buildReflectionDisplay = () => { displayCalls++; return display(); };
    if (!getGeneratedPreview()?.root) setSelectedReflectionRoot("hydration");`);
  const hidden = new Set();
  node('#generateReflection').classList = {
    toggle(name, value) { if (value) hidden.add(name); else hidden.delete(name); },
    contains: name => hidden.has(name)
  };
  app.press = id => listeners['#' + id + ':click']();
  app.text = () => run('appState.generatedReflection');
  app.draft = () => JSON.parse(app.values.get(draftKey));
  app.preview = () => paragraphs.join('\n\n') || node('#reflectionPreviewText').textContent;
  app.render = () => { paragraphs.length = 0; run('updateReflectionPreview()'); };
  app.generate = () => { app.press('generateReflection'); app.finish(); app.render(); };
  app.reload = () => setup({ values: Object.fromEntries(app.values), now: app.run('new Date().toISOString()') });
  return app;
}

test('sparse-day continuity preserves the earlier topic without inferring a current recovery need', () => {
  const cues = [
    [{ Load_Score: 6, Water_ml: 1250 }, "previousLoad"],
    [{ Load_Level: "High load" }, "previousLoad"],
    [{ Activities: "แบดมินตัน", Load_Score: 3 }, "previousLoad"],
    [{ Water_ml: 1250 }, "previousWater"],
    [{ Sleep_Hours: 5 }, "previousSleep"]
  ];
  for (const language of ["th", "en", "zh"]) {
    for (const [fields, cue] of cues) {
      const history = [{ Date: "2026-10-27", ...fields }];
      const app = setup({ language, daily: JSON.stringify(history), now: date + 'T12:00' });
      app.run('setSelectedReflectionRoot("auto")');
      assert.equal(app.run("getPreviousLogContinuityCue(buildSignals().continuity.rows).key"), cue);
      app.generate();
      const body = app.text();
      const topics = {previousLoad: /activity|กิจกรรม|活动/, previousWater: /water|น้ำ|饮水/, previousSleep: /sleep|การนอน|睡眠/};
      assert.match(body, topics[cue]);
      assert.match(body, /Earlier|ก่อนหน้า|之前/);
      assert.equal(app.preview(), body);
      assert.doesNotMatch(body, /ร่างกาย|พัก|เร่งเพิ่มงาน|recovery|rest|恢复|休息/i);
      assert.deepEqual(app.daily(), history);
      const reloaded = app.reload();
      assert.equal(reloaded.text(), app.text());
      assert.deepEqual(reloaded.draft().reflectionProvenance, app.draft().reflectionProvenance);
    }
  }
});

test('current observations and the three-row history limit keep their own communication branches', () => {
  const app = setup({ daily: JSON.stringify([
    { Date: "2026-10-25", Load_Score: 8 },
    { Date: "2026-10-27", Water_ml: 1250 },
    { Date: "2026-10-29", Water_ml: 1800 },
    { Date: "2026-10-30", Water_ml: 2000 }
  ]) });
  assert.equal(app.run("getPreviousLogContinuityCue(buildSignals().continuity.rows).key"), "previousWater");
  app.run("appState.waterMl = 500");
  select(app, 'auto');
  app.generate();
  assert.match(app.text(), /500 ml/);
  assert.doesNotMatch(app.text(), /Earlier water entries/);
  app.run('appState.activities = ["แบดมินตัน"]; appState.sleepHours = 7');
  app.generate();
  assert.match(app.text(), /Badminton/i);
  assert.doesNotMatch(app.text(), /Earlier water entries/);
});

test('only the Orb composes once per request, with a frozen display until a changed source is saved', () => {
  for (const language of ['th', 'en', 'zh']) {
    const app = setup({ language });
    const { run, node, press } = app;
    app.render();
    assert.equal(app.preview(), '');
    press('saveDailyLog');
    assert.equal(app.daily()[0].Reflection_Text, saved.Reflection_Text);
    assert.equal(run('fullCalls + displayCalls'), 0);
    app.generate();
    const original = app.text();
    const preview = app.preview();
    assert.ok(original && preview);
    run('appState.waterMl = 750; persistCurrentFormDraft()');
    app.render();
    assert.equal(app.preview(), preview);
    assert.equal(app.text(), original);
    press('saveTodayFromStepOne');
    app.render();
    assert.equal(app.preview(), '');
    assert.equal(app.text(), '');
    assert.equal(node('#generateReflection').textContent, run('t("dailyOrb." + reflectionTemporalContext(appState.date).period)'));
    assert.equal(run('selectedReflectionRoot'), 'hydration');
    assert.equal(run('fullCalls + displayCalls'), 1);
    assert.equal(app.daily()[0].Water_ml, 750);
    assert.equal(app.daily()[0].Reflection_Text, saved.Reflection_Text);
    assert.equal(app.draft().generatedReflection, '');
    assert.equal(run('loadState().generatedReflection'), '');
    run('setActiveView("today"); setActiveView("reflection"); refreshRecordingDate()');
    assert.equal(app.text(), '');
    app.generate();
    assert.notEqual(app.text(), original);
    assert.equal(run('fullCalls + displayCalls'), 2);
    assert.equal(app.text(), run('ensureReflectionSignature(full())'));
    press('saveDailyLog');
    assert.equal(app.daily()[0].Reflection_Text, app.text());
  }
});

test('saved daily signals and Mind Note invalidate only their relevant layers', () => {
  for (const [change, action] of [
    ['appState.sleepHours = 5.5', 'saveTodayFromStepOne'],
    ['appState.activities = ["เดินเยอะ"]', 'saveTodayFromStepOne'],
    ['appState.drinkProfiles = [normalizeDrinkProfile({type: drinkTypeOptions[0].type})]', 'saveTodayFromStepOne'],
    ['appState.selectedState.energy = "กลาง"', 'saveTodayFromStepOne'],
    ['appState.mindNoteText = "Synthetic note"', 'saveTodayFromStepTwo'],
    ['appState.mindNoteFeeling = "worried"', 'saveTodayFromStepTwo'],
    ['appState.mindNoteSupport = "rest_first"', 'saveTodayFromStepTwo']
  ]) {
    const app = setup();
    app.generate();
    app.run(change);
    if (action === 'saveTodayFromStepTwo') {
      app.press('saveTodayFromStepOne');
      assert.ok(app.text());
    }
    app.press(action);
    assert.equal(app.text(), '', change);
    assert.equal(app.draft().generatedReflection, '');
    assert.equal(app.daily()[0].Reflection_Text, saved.Reflection_Text);
    assert.equal(app.run('fullCalls + displayCalls'), 1);
    if (change.includes('mindNoteText')) assert.equal(app.daily()[0].Mind_Note_Text, 'Synthetic note');
  }
});

test('unnamed Thai readings keep saved wording across tone edits, with concise phrasing only on regeneration', () => {
  const app = setup({ language: 'th' });
  const { run, node, press } = app;
  app.useProductionProfileForm();
  run('setSelectedReflectionRoot("auto"); appState.sleepHours = 7; appState.activities = ["เดินเยอะ"]');
  app.generate();
  const original = [app.preview(), app.text()];
  const provenance = app.draft().reflectionProvenance;
  press('saveDailyLog');
  node('#intentionPreferredTone').value = 'concise';
  app.listeners['#intentionPreferredTone:change']();
  press('saveIntentionProfile');
  assert.equal(run('fullCalls + displayCalls'), 1);
  assert.deepEqual(app.draft().reflectionProvenance, provenance);
  assert.equal(app.daily()[0].Reflection_Text, original[1]);
  assert.deepEqual(app.reload().draft().reflectionProvenance, provenance);
  run('clearGeneratedReflection()');
  app.generate();
  assert.match(node('#intentionTonePreview').textContent, /ตัวอย่างสมมติ.*500/);
  assert.equal(app.text(), app.preview());
  assert.equal(app.daily()[0].Reflection_Text, original[1]);
  for (const output of [app.preview(), app.text()]) {
    assert.match(output, /7 ชั่วโมง/);
    assert.match(output, /เดินเยอะ/);
    assert.doesNotMatch(output, /500|วันนี้อ่านได้เท่านี้/);
    assert.ok(output.length < original[1].length);
  }
  // Identical human-authored words are content. Never deduplicate them.
  run('appState.mindNoteText="บันทึก  บันทึก  บันทึก"');
  select(app,'mind_state');
  app.generate();
  assert.ok(app.text().includes('“บันทึก  บันทึก  บันทึก”'));
});

test('Mind Note saves that skip an empty signal group preserve the matching reading', () => {
  const app = setup();
  app.generate();
  const text = app.text();
  app.run('appState.waterMl = 0; appState.practiceNote = "Synthetic practice"');
  app.press('saveTodayFromStepTwo');
  assert.equal(app.daily()[0].Water_ml, 250);
  assert.equal(app.daily()[0].Practice_Note, 'Synthetic practice');
  assert.equal(app.text(), text);
  app.press('saveTodayFromStepOne');
  assert.equal(app.daily()[0].Water_ml, 0);
  assert.equal(app.text(), '');
});

test('saving a stale reflection from the Reflection page preserves the earlier saved wording', () => {
  const app = setup();
  app.generate();
  app.run('appState.waterMl = 500');
  app.press('saveDailyLog');
  assert.equal(app.daily()[0].Water_ml, 250);
  assert.equal(app.daily()[0].Reflection_Text, saved.Reflection_Text);
  assert.equal(app.daily()[0].Reflection_Root, saved.Reflection_Root);
  assert.match(app.text(), /250/);
  assert.equal(app.run('fullCalls + displayCalls'), 1);
});

test('unchanged saves, navigation, resume, theme and root selection preserve a reading', () => {
  const app = setup();
  app.generate();
  const text = app.text();
  const preview = app.preview();
  app.press('saveTodayFromStepOne');
  app.press('saveTodayFromStepTwo');
  app.run('setActiveView("today"); setActiveView("reflection"); refreshRecordingDate(); applyThemePreference("dark"); setSelectedReflectionRoot("mind")');
  app.render();
  assert.equal(app.text(), text);
  assert.equal(app.preview(), preview);
  assert.equal(app.run('fullCalls + displayCalls'), 1);
  assert.equal(app.draft().generatedReflection, text);
});

test('cancelled and failed writes preserve the in-memory and persisted preview', () => {
  for (const failure of ['cancel', 'draft', 'log']) {
    const app = setup({ confirm: () => failure !== 'cancel' });
    app.generate();
    const text = app.text();
    app.run('appState.waterMl = 750');
    if (failure !== 'cancel') app.failures.write = failure === 'draft' ? draftKey : 'mindfulHealthDailyLog';
    app.press('saveTodayFromStepOne');
    assert.equal(app.text(), text);
    assert.equal(app.draft().generatedReflection, text);
    assert.equal(app.daily()[0].Water_ml, 250);
    assert.equal(app.run('fullCalls + displayCalls'), 1);
  }
});

test('a previously edited draft survives a source save, reload and explicit reflection save verbatim', () => {
  const text = '  My own wording.\n\nAnother thought.\n';
  const draft = { date, waterMl: 250, generatedReflection: text, reflectionProvenance: { version: 1, kind: 'human_edited' } };
  const app = setup({ values: { [draftKey]: JSON.stringify(draft) } });
  app.run('appState.waterMl = 1000');
  app.press('saveTodayFromStepOne');
  app.render();
  assert.equal(app.preview(), text);
  assert.equal(app.text(), text);
  assert.equal(app.daily()[0].Reflection_Text, saved.Reflection_Text);
  const reloaded = setup({ values: Object.fromEntries(app.values) });
  reloaded.render();
  assert.equal(reloaded.preview(), text);
  reloaded.run('appState.waterMl = 1250');
  reloaded.press('saveTodayFromStepOne');
  assert.equal(reloaded.text(), text);
  reloaded.press('saveDailyLog');
  assert.equal(reloaded.daily()[0].Reflection_Text, text);
  assert.deepEqual(reloaded.draft().reflectionProvenance, draft.reflectionProvenance);
  assert.equal(reloaded.run('fullCalls + displayCalls'), 0);
});

test('pending generation is cancelled by a changed save or rejected at reveal after draft changes', () => {
  for (const save of [true, false]) {
    const app = setup();
    app.press('generateReflection');
    assert.equal(app.run('isGeneratingReflection'), true);
    app.run('appState.waterMl = 750; persistCurrentFormDraft()');
    if (save) {
      app.press('saveTodayFromStepOne');
      assert.equal(app.finish, null);
    } else app.finish();
    assert.equal(app.run('isGeneratingReflection'), false);
    assert.equal(app.text(), '');
    assert.equal(app.draft().generatedReflection, '');
    assert.equal(app.run('fullCalls + displayCalls'), 1);
  }
});

test('rollover keeps the previous day’s text with its date and never shows it on the new day', () => {
  const app = setup();
  app.generate();
  const previous = app.text();
  app.setNow('2026-11-02T12:00:00Z');
  app.run('refreshRecordingDate(); prepareRecordingDateForSave()');
  assert.equal(app.run('appState.date'), '2026-11-02');
  assert.equal(app.text(), '');
  assert.equal(app.draft().generatedReflection, previous);
  assert.equal(app.daily()[0].Reflection_Text, saved.Reflection_Text);
  app.run('restoreCurrentFormFromDailyLog()');
  assert.equal(app.text(), '');
  assert.equal(app.run('fullCalls + displayCalls'), 1);
});

test('clearing the last source and saving cannot revive old saved reflection text on reload', () => {
  const app = setup();
  app.generate();
  app.run('appState.waterMl = 0; saveTodayLog()');
  const reloaded = setup({ values: Object.fromEntries(app.values) });
  assert.equal(reloaded.text(), '');
  assert.equal(reloaded.daily()[0].Reflection_Text, saved.Reflection_Text);
  assert.equal(reloaded.run('fullCalls + displayCalls'), 0);
});

test('generated provenance survives reload and a changed save clears only the current reading', () => {
  const earlier = { Date: '2026-10-30', Water_ml: 1200, Reflection_Text: 'Earlier saved words' };
  const app = setup({ daily: JSON.stringify([earlier, saved]) });
  app.generate();
  const first = app.text();
  const preview = app.preview();
  const original = app.draft().reflectionProvenance;
  assert.equal(original.kind, 'generated');
  assert.equal(original.source.date, date);
  assert.equal(original.text, first);
  const restored = app.reload();
  restored.render();
  assert.equal(restored.preview(), preview);
  assert.equal(restored.text(), first);
  assert.deepEqual(restored.writes, []);
  restored.run('appState.waterMl = 750; persistCurrentFormDraft()');
  restored.press('saveTodayFromStepOne');
  restored.render();
  assert.equal(restored.text(), '');
  assert.equal(restored.preview(), '');
  assert.equal(restored.node('#generateReflection').textContent, restored.run('t("dailyOrb." + reflectionTemporalContext(appState.date).period)'));
  assert.equal(restored.draft().reflectionProvenance, undefined);
  assert.equal(restored.reload().text(), '');
  assert.equal(restored.daily()[1].Water_ml, 750);
  assert.equal(restored.daily()[1].Reflection_Text, saved.Reflection_Text);
  assert.equal(restored.daily()[0].Reflection_Text, earlier.Reflection_Text);
  assert.equal(restored.daily()[0].Water_ml, earlier.Water_ml);
  assert.equal(restored.run('fullCalls + displayCalls'), 0);
  restored.generate();
  assert.notEqual(restored.text(), first);
  assert.equal(restored.run('fullCalls + displayCalls'), 1);
  assert.equal(restored.text(), restored.run('ensureReflectionSignature(full())'));
});

test('an identical save after reload keeps both the original preview and its source', () => {
  const app = setup();
  app.generate();
  const restored = app.reload();
  restored.press('saveTodayFromStepOne');
  restored.press('saveTodayFromStepTwo');
  restored.render();
  assert.deepEqual(restored.draft().reflectionProvenance, app.draft().reflectionProvenance);
  assert.equal(restored.preview(), app.preview());
  assert.equal(restored.run('fullCalls + displayCalls'), 0);
});

test('reload between draft entry and save compares with the source at generation', () => {
  const app = setup();
  app.generate();
  app.run('appState.mindNoteText = "New note"; persistCurrentFormDraft()');
  const restored = app.reload();
  assert.equal(restored.run('appState.mindNoteText'), 'New note');
  restored.press('saveTodayFromStepOne');
  assert.equal(restored.text(), app.text());
  restored.press('saveTodayFromStepTwo');
  assert.equal(restored.text(), '');
  assert.equal(restored.daily()[0].Mind_Note_Text, 'New note');
  assert.equal(restored.daily()[0].Reflection_Text, saved.Reflection_Text);
  assert.equal(restored.run('fullCalls + displayCalls'), 0);
});

test('previously edited words retain human provenance even when identical to generated text', () => {
  const app = setup();
  app.generate();
  const original = app.text();
  assert.equal(app.draft().reflectionProvenance.kind, 'generated');
  const legacyEdit = text => setup({ values: { [draftKey]: JSON.stringify({
    ...app.draft(), generatedReflection: text, reflectionProvenance: { version: 1, kind: 'human_edited' }
  }) } });
  const restored = legacyEdit('  My own wording.\n').reload();
  assert.equal(restored.text(), '  My own wording.\n');
  restored.run('appState.waterMl = 600');
  restored.press('saveTodayFromStepOne');
  assert.equal(restored.text(), '  My own wording.\n');
  const sameWords = legacyEdit(original).reload();
  sameWords.run('appState.waterMl = 800');
  sameWords.press('saveTodayFromStepOne');
  assert.equal(sameWords.text(), original);
  assert.deepEqual(sameWords.draft().reflectionProvenance, { version: 1, kind: 'human_edited' });
  assert.equal(sameWords.run('fullCalls + displayCalls'), 0);
});

test('legacy, mismatched, incomplete and malformed metadata protect the stored text', () => {
  const app = setup();
  app.generate();
  for (const change of [
    draft => delete draft.reflectionProvenance,
    draft => { draft.reflectionProvenance = null; },
    draft => { draft.reflectionProvenance.version = 2; },
    draft => { draft.reflectionProvenance.kind = 'unknown'; },
    draft => { draft.generatedReflection = 'Edited outside this session'; },
    draft => { draft.date = '2026-10-30'; },
    draft => { draft.reflectionProvenance.source.date = '2026-10-30'; },
    draft => delete draft.reflectionProvenance.source,
    draft => delete draft.reflectionProvenance.display,
    draft => delete draft.reflectionProvenance.text,
    draft => { draft.reflectionProvenance.source.signals.pop(); },
    draft => { draft.reflectionProvenance.source.signals[0] = '{'; },
    draft => { draft.reflectionProvenance.source.signals[1] = '[null]'; },
    draft => { draft.reflectionProvenance.source.signals[0] = '[{},5]'; },
    draft => { draft.reflectionProvenance.source.mind = '[]'; }
  ]) {
    const draft = app.draft();
    change(draft);
    const restored = setup({ values: { [draftKey]: JSON.stringify(draft) } });
    assert.equal(restored.text(), draft.generatedReflection);
    assert.deepEqual(restored.writes, []);
    restored.run('appState.waterMl = 900');
    restored.press('saveTodayFromStepOne');
    assert.equal(restored.text(), draft.generatedReflection);
    assert.equal(restored.draft().reflectionProvenance, undefined);
    assert.equal(restored.daily()[0].Reflection_Text, saved.Reflection_Text);
    assert.equal(restored.run('fullCalls + displayCalls'), 0);
  }
});

test('clear, regenerate and interrupted generation leave only the appropriate provenance', () => {
  const app = setup();
  app.generate();
  const first = app.draft().reflectionProvenance;
  app.press('clearReflection');
  assert.equal(app.draft().reflectionProvenance, undefined);
  assert.equal(app.reload().text(), '');
  app.run('appState.waterMl = 600');
  app.generate();
  assert.notEqual(app.draft().reflectionProvenance.source.signals[1], first.source.signals[1]);
  const restored = app.reload();
  restored.press('clearReflection');
  restored.press('generateReflection');
  restored.run('appState.waterMl = 700; persistCurrentFormDraft()');
  restored.finish();
  assert.equal(restored.text(), '');
  assert.equal(restored.draft().reflectionProvenance, undefined);
  assert.equal(restored.reload().text(), '');
  assert.equal(restored.run('fullCalls + displayCalls'), 1);
});

test('rollover retains provenance on the original day and never carries it into a new draft', () => {
  const app = setup();
  app.generate();
  const original = app.draft().reflectionProvenance;
  const restored = app.reload();
  restored.setNow('2026-11-02T12:00:00Z');
  restored.run('refreshRecordingDate(); prepareRecordingDateForSave(); persistCurrentFormDraft()');
  assert.equal(restored.run('appState.date'), '2026-11-02');
  assert.equal(restored.text(), '');
  assert.deepEqual(restored.draft().reflectionProvenance, original);
  const next = JSON.parse(restored.values.get('mindfulHealthBalance:2026-11-02'));
  assert.equal(next.reflectionProvenance, undefined);
  assert.equal(next.generatedReflection, '');
  assert.equal(restored.daily()[0].Reflection_Text, saved.Reflection_Text);
  assert.equal(restored.run('fullCalls + displayCalls'), 0);
});

test('failed log writes restore the staged provenance without regenerating', () => {
  const app = setup();
  app.generate();
  const restored = app.reload();
  restored.failures.write = 'mindfulHealthDailyLog';
  restored.run('appState.waterMl = 500');
  restored.press('saveTodayFromStepOne');
  assert.deepEqual(restored.draft().reflectionProvenance, app.draft().reflectionProvenance);
  assert.equal(restored.reload().text(), app.text());
  assert.equal(restored.run('fullCalls + displayCalls'), 0);
  restored.failures.write = null;
  restored.press('saveTodayFromStepOne');
  assert.equal(restored.text(), '');
  assert.equal(restored.draft().reflectionProvenance, undefined);
});

test('Daily Reflection has no editing surface or handler in any locale, and both source shortcuts still work', () => {
  const html = fs.readFileSync(require.resolve('../index.html'), 'utf8');
  const panel = html.split('data-view-panel="reflection"')[1].split('data-view-panel="overview"')[0];
  assert.doesNotMatch(panel, /textarea|contenteditable|toggleReflectionEdit|reflectionOutput|editReflection/i);
  assert.match(panel, /<pre class="reflection-preview-text" id="reflectionPreviewText">/);
  for (const language of ['th', 'en', 'zh']) {
    const app = setup({ language });
    const { run, press, listeners } = app;
    assert.equal(listeners['#toggleReflectionEdit:click'], undefined);
    assert.equal(listeners['#reflectionOutput:input'], undefined);
    assert.equal(run('translations[currentLanguage].editReflection'), undefined);
    app.generate();
    const original = app.text();
    press('backToTodayStepOne');
    assert.equal(run('currentView'), 'today');
    assert.equal(run('todayInputStep'), 1);
    listeners['#sleepHoursInput:input']({ target: { value: '6.5' } });
    assert.equal(app.text(), original);
    press('saveTodayFromStepOne');
    assert.equal(app.text(), '');
    app.generate();
    press('backToTodayStepTwo');
    assert.equal(run('todayInputStep'), 2);
    listeners['#mindNoteText:input']({ target: { value: 'My note' } });
    press('saveTodayFromStepTwo');
    assert.equal(app.text(), '');
    assert.equal(app.daily()[0].Mind_Note_Text, 'My note');
    assert.equal(app.run('fullCalls + displayCalls'), 2);
    app.generate();
    const generated = app.run('ensureReflectionSignature(full())');
    assert.equal(app.draft().reflectionProvenance.kind, 'generated');
    assert.equal(app.draft().reflectionProvenance.text, generated);
    assert.equal(app.daily()[0].Reflection_Text, saved.Reflection_Text);
    const restored = app.reload();
    restored.press('saveDailyLog');
    assert.equal(restored.daily()[0].Reflection_Text, generated);
    assert.equal(restored.run('fullCalls + displayCalls'), 0);
  }
});

test('explicit save writes the full generated result exactly and leaves other dates intact', () => {
  const earlier = { Date: '2026-10-29', Water_ml: 500, Reflection_Text: '  Earlier writing.\n' };
  const app = setup({ daily: JSON.stringify([earlier, saved]) });
  app.generate();
  const expected = app.run('ensureReflectionSignature(full())');
  const restored = app.reload();
  restored.press('saveDailyLog');
  assert.equal(restored.daily()[1].Reflection_Text, expected);
  assert.deepEqual(restored.daily()[0], earlier);
  assert.equal(restored.run('fullCalls + displayCalls'), 0);
  assert.equal(restored.daily()[1].reflectionProvenance, undefined);
  restored.press('clearReflection');
  assert.equal(restored.daily()[1].Reflection_Text, expected);
});

test('unknown text remains literal and unclassified through reload, source save and explicit save', () => {
  const text = '  <b>My words</b>\n\n  Keep this spacing.\n';
  const draft = { date, waterMl: 250, generatedReflection: text };
  const app = setup({ values: { [draftKey]: JSON.stringify(draft) } });
  app.render();
  assert.equal(app.preview(), text);
  app.run('appState.waterMl = 400');
  app.press('saveTodayFromStepOne');
  assert.equal(app.daily()[0].Reflection_Text, saved.Reflection_Text);
  const restored = app.reload();
  restored.press('saveDailyLog');
  assert.equal(restored.daily()[0].Reflection_Text, text);
  assert.equal(restored.draft().reflectionProvenance, undefined);
  assert.equal(restored.run('fullCalls + displayCalls'), 0);
});

const roots = ['auto', 'hydration', 'sleep_recovery', 'load_activity', 'drinks_caffeine_sweetness', 'mind_state', 'practice_context'];
const rootFields = ['Reflection_Root', 'Reflection_Root_Label', 'Reflection_Root_Source', 'Reflection_Root_Declaration'];
const practice = 'Object.assign(appState, {practiceRoot:"body", practiceType:"breath_awareness", practiceMinutes:8})';
const rich = `${practice}; appState.sleepHours=4.5; appState.activities=["แบดมินตัน"];
  appState.drinkProfiles=[{type:"black_coffee", caffeine:"medium", sweetness:"normal", milk:"no", amount:"1 glass"}];
  appState.selectedState.mind="ผ่อนคลาย"; appState.mindNoteFeeling="worried"; appState.mindNoteSupport="rest_first"`;

function select(app, root) {
  app.listeners['#reflectionRootOptions:change']({ target: { value: root } });
}

async function exportSheets(app) {
  const xlsx = app.context.XLSX;
  xlsx.utils.book_new = () => ({ Sheets: {}, SheetNames: [] });
  xlsx.utils.json_to_sheet = (rows, options = {}) => ({
    rows: JSON.parse(JSON.stringify(rows)), headers: options.header || Object.keys(rows[0] || {}), '!ref': 'A1:K1'
  });
  xlsx.utils.book_append_sheet = (book, sheet, name) => {
    book.SheetNames.push(name);
    book.Sheets[name] = sheet;
  };
  xlsx.writeFile = book => { xlsx.output = book; };
  await app.context.exportMasterExcel();
  return xlsx.output.Sheets;
}

test('R2-A picker changes leave the original reading and both workbook projections bound to its root', async () => {
  for (const [root, next] of [['hydration', 'sleep_recovery'], ['practice_context', 'auto']]) {
    const app = setup();
    app.run(practice);
    select(app, root);
    app.generate();
    const original = app.text();
    const metadata = app.run('getReflectionRootMetadata()');
    select(app, next);
    app.press('saveDailyLog');
    const sheets = await exportSheets(app);
    for (const row of [app.daily()[0], sheets.Daily_Log.rows[0], sheets.Reflections.rows[0]]) {
      assert.deepEqual(rootFields.map(key => row[key]), [root, metadata.label, 'manual_picker', metadata.declaration]);
    }
    assert.equal(sheets.Reflections.rows[0].Reflection_Text, original);
    assert.equal(app.text(), original);
    assert.equal(app.node('#reflectionPreviewStatus').textContent.includes(metadata.label), true);
    assert.equal(app.node('#generateReflection').classList.contains('is-hidden'), false);
  }
});

test('R2-A practice changes invalidate a generated reading at save, including after reload', () => {
  for (const reload of [false, true]) {
    for (const change of ['practiceMinutes=18', 'practiceMinutes=""', 'practiceType="walking"', 'practiceNote="A pause"', 'practiceRoot="mind_thought"']) {
      let app = setup();
      app.run(practice);
      select(app, 'practice_context');
      app.generate();
      assert.match(app.text(), /8 minutes/);
      app.run('appState.' + change + '; persistCurrentFormDraft()');
      if (reload) app = app.reload();
      app.press('saveTodayFromStepTwo');
      app.render();
      assert.equal(app.text(), '', change);
      assert.equal(app.preview(), '');
      assert.equal(app.reload().text(), '');
      assert.equal(app.daily()[0].Reflection_Text, saved.Reflection_Text);
      assert.equal(app.daily()[0].Reflection_Root, saved.Reflection_Root);
      if (change === 'practiceMinutes=18') {
        app.generate();
        assert.match(app.text(), /18 minutes/);
        app.press('saveDailyLog');
        assert.equal(app.daily()[0].Reflection_Root, 'practice_context');
        assert.equal(app.daily()[0].Reflection_Text, app.text());
      }
    }
  }
});

test('R2-A an empty activity record does not supply Light Load, even with a derived level or score', () => {
  for (const input of ['', 'appState.loadScore=2', 'appState.activities=["unknown"]', 'appState.activities=["longWalk","unknown"]']) {
    const app = setup({ daily: '[]' });
    app.run(input);
    select(app, 'load_activity');
    app.generate();
    assert.doesNotMatch(app.text(), /Light Load|unknown|used some of the day/);
    assert.match(app.text(), /activity/i);
  }
  for (const activity of ['rest', 'officeWork']) {
    const app = setup();
    app.run('appState.activities=["' + activity + '"]');
    select(app, 'load_activity');
    app.generate();
    assert.match(app.text(), activity === 'rest' ? /Rest day/ : /Office work/i);
  }
});

test('R2-A every root has one signed reading across display, draft, save and Excel in three locales', async () => {
  for (const language of ['th', 'en', 'zh']) {
    for (const root of roots) {
      const app = setup({ language });
      app.run(rich);
      select(app, root);
      app.generate();
      const text = app.text();
      assert.ok(text.endsWith('🩵'));
      assert.equal(app.draft().reflectionProvenance.display, text);
      assert.equal(app.preview(), text);
      const expected = app.run('getReflectionRootMetadata()');
      const restored = app.reload();
      restored.render();
      assert.equal(restored.preview(), text);
      restored.run('currentLanguage = "zh"; setSelectedReflectionRoot("sleep_recovery")');
      restored.press('saveDailyLog');
      const sheets = await exportSheets(restored);
      const imported = syntheticApp({ book: { Sheets: { Daily_Log: sheets.Daily_Log, Reflections: sheets.Reflections } } });
      imported.import();
      for (const row of [restored.daily()[0], sheets.Daily_Log.rows[0], sheets.Reflections.rows[0], imported.daily()[0]]) {
        assert.deepEqual(rootFields.map(key => row[key]), [root, expected.label, 'manual_picker', expected.declaration]);
      }
      assert.equal(sheets.Reflections.rows[0].Reflection_Text, text);
      assert.equal(imported.daily()[0].Reflection_Text, text);
    }
  }
});

test('R2-A a same-date restore preserves saved words without inferring a new root', () => {
  const app = setup();
  app.run('restoreCurrentFormFromDailyLog()');
  assert.equal(app.text(), saved.Reflection_Text);
  select(app, 'sleep_recovery');
  app.press('saveDailyLog');
  assert.equal(app.daily()[0].Reflection_Text, saved.Reflection_Text);
  assert.equal(app.daily()[0].Reflection_Root, saved.Reflection_Root);
  assert.equal(app.daily()[0].Reflection_Root_Source, '');
});

test('R2-A Auto stays Auto until a new manual request completes', () => {
  const app = setup();
  app.run('appState.sleepHours=4.5; appState.selectedState.energy="ดี"');
  select(app, 'auto');
  app.generate();
  const old = app.text();
  select(app, 'hydration');
  assert.equal(app.text(), old);
  assert.equal(app.run('getGeneratedPreview().root.root'), 'auto');
  app.press('generateReflection');
  app.press('saveDailyLog');
  assert.equal(app.daily()[0].Reflection_Text, saved.Reflection_Text);
  app.finish();
  assert.notEqual(app.text(), old);
  assert.match(old, /4\.5 hours/);
  assert.match(app.text(), /250 ml/);
  assert.doesNotMatch(app.text(), /4\.5 hours/);
  app.press('saveDailyLog');
  assert.equal(app.daily()[0].Reflection_Root, 'hydration');
  assert.equal(app.daily()[0].Reflection_Text, app.text());
});

test('R2-A pending callbacks cannot publish after a root switch, date change or replacement', () => {
  for (const action of ['picker', 'date', 'practice']) {
    const app = setup();
    app.run(practice);
    select(app, 'practice_context');
    app.press('generateReflection');
    const obsolete = app.finish;
    assert.equal(app.text(), '');
    assert.equal(app.reload().text(), '');
    if (action === 'picker') select(app, 'sleep_recovery');
    if (action === 'date') app.run('setRecordingDate("2026-10-31")');
    if (action === 'practice') {
      app.run('appState.practiceMinutes=18; persistCurrentFormDraft()');
      app.press('saveTodayFromStepTwo');
    }
    assert.equal(app.run('isGeneratingReflection'), false);
    app.press('generateReflection');
    obsolete();
    assert.equal(app.text(), '');
    assert.equal(app.run('isGeneratingReflection'), true);
    app.finish();
    assert.equal(app.run('appState.reflectionProvenance.source.date'), app.run('appState.date'));
    assert.equal(app.run('appState.reflectionProvenance.root.root'), app.run('selectedReflectionRoot'));
    if (action === 'practice') assert.match(app.text(), /18 minutes/);
  }
});

test('R2-A changing only practice respects the original root and the saved source layer', () => {
  for (const root of roots) {
    const app = setup();
    app.run(practice + ';appState.mindNoteFeeling="worried"');
    select(app, root);
    app.generate();
    const original = app.text();
    app.run('appState.practiceMinutes="8.0";appState.practiceNote="   "');
    app.press('saveTodayFromStepTwo');
    assert.equal(app.text(), original);
    app.run('appState.practiceMinutes=18');
    app.press('saveTodayFromStepOne');
    assert.equal(app.text(), original);
    app.press('saveTodayFromStepTwo');
    assert.equal(app.text(), ['practice_context', 'mind_state'].includes(root) ? '' : original, root);
    assert.equal(app.daily()[0].Reflection_Text, saved.Reflection_Text);
  }
});

test('R2-A changed source groups invalidate every root and equivalent activity labels retain the reading', () => {
  for (const root of roots) {
    const app = setup();
    app.run(rich);
    select(app, root);
    app.generate();
    const original = app.text();
    app.run('appState.activities=["badminton"]; appState.sleepHours="4.50"; appState.waterMl="250"');
    app.press('saveTodayFromStepOne');
    assert.equal(app.text(), original);
    app.run('appState.waterMl=750');
    app.press('saveTodayFromStepOne');
    assert.equal(app.text(), '');
    assert.equal(app.daily()[0].Reflection_Text, saved.Reflection_Text);
  }
});

test('R2-A a failed practice save preserves the bound preview and retry invalidates it', () => {
  for (const key of [draftKey, 'mindfulHealthDailyLog']) {
    const app = setup();
    app.run(practice);
    select(app, 'practice_context');
    app.generate();
    const original = app.draft().reflectionProvenance;
    app.run('appState.practiceMinutes=18; persistCurrentFormDraft()');
    app.failures.write = key;
    app.press('saveTodayFromStepTwo');
    assert.deepEqual(app.draft().reflectionProvenance, original);
    assert.equal(app.text(), original.text);
    assert.equal(app.daily()[0].Reflection_Text, saved.Reflection_Text);
    app.failures.write = null;
    app.press('saveTodayFromStepTwo');
    assert.equal(app.text(), '');
    assert.equal(app.daily()[0].Practice_Minutes, 18);
  }
});

test('R2-A older v1 and ambiguous drafts never acquire an inferred picker root', () => {
  const app = setup();
  app.run(practice);
  select(app, 'practice_context');
  app.generate();
  const original = app.draft();
  for (const modify of [
    p => { delete p.root; delete p.language; delete p.source.practice; },
    p => { p.root.root = 'sleep_recovery'; },
    p => { delete p.source.practice; },
    p => { p.display = 'A different reading'; },
    p => { p.language = 'zh'; }
  ]) {
    const draft = structuredClone(original);
    modify(draft.reflectionProvenance);
    const restored = setup({ values: { [draftKey]: JSON.stringify(draft) } });
    select(restored, 'sleep_recovery');
    restored.writes.length = 0;
    restored.press('saveDailyLog');
    assert.deepEqual(restored.writes, []);
    restored.press('saveTodayFromStepTwo');
    restored.press('saveDailyLog');
    assert.equal(restored.daily()[0].Reflection_Text, original.generatedReflection);
    assert.deepEqual(rootFields.map(key => restored.daily()[0][key]), ['', '', '', '']);
  }
});

test('R2-A sparse manual roots stop at the missing topic when only supporting evidence exists', () => {
  for (const language of ['th', 'en', 'zh']) {
    for (const root of roots) {
      const app = setup({ language, daily: '[]' });
      if (root !== 'hydration') app.run('appState.waterMl=500');
      if (root !== 'load_activity') app.run('appState.activities=["officeWork"]');
      if (root === 'sleep_recovery') app.run('appState.energyCauses=["sleep_low"]');
      select(app, root);
      app.generate();
      assert.equal(app.text(), app.draft().reflectionProvenance.display);
      if (root === 'auto') continue;
      assert.match(app.text(), /enough recorded detail|ข้อมูลไม่พอ|还不足以/);
      const label = app.run('getReflectionRootOptionLabel(selectedReflectionRoot)');
      assert.ok(app.text().toLowerCase().includes(label.toLowerCase()), root);
      assert.equal(app.draft().reflectionProvenance.root.root, root);
      assert.doesNotMatch(app.text(), /500|Light Load/);
    }
  }
});

test('R2-A explicit zero, explicit rest and no practice differ from missing, invalid and conflicting evidence', () => {
  for (const [root, input, expected] of [
    ['sleep_recovery', 'appState.sleepHours=0', /0 hours/],
    ['sleep_recovery', 'appState.selectedState.sleep="ดี"', /Good/],
    ['sleep_recovery', 'appState.sleepHours=7; appState.selectedState.sleep="น้อย"', /enough recorded detail/],
    ['sleep_recovery', 'appState.sleepHours=99', /enough recorded detail/],
    ['load_activity', 'appState.activities=["rest"]', /Rest day/],
    ['load_activity', 'appState.activities=["rest","rest"]', /enough recorded detail/],
    ['load_activity', 'appState.runDetail={type:"longRun",distanceKm:9}', /enough recorded detail/],
    ['practice_context', 'appState.practiceType="none"', /No practice/],
    ['practice_context', 'appState.practiceType="none";appState.practiceMinutes=8', /enough recorded detail/],
    ['practice_context', 'appState.practiceMinutes=0', /enough recorded detail/],
    ['mind_state', 'appState.mindNoteFeeling="worried"', /Worried/],
    ['mind_state', 'appState.selectedState.mind="unknown"', /enough recorded detail/]
  ]) {
    const app = setup();
    app.run(input);
    select(app, root);
    app.generate();
    assert.match(app.text(), expected, input);
  }
});

test('R2-A partial drink profiles and legacy names retain the item without importing caffeine defaults', () => {
  for (const input of ['appState.drinkProfiles=[{type:"black_coffee"}]', 'appState.drinks=["กาแฟดำ"]']) {
    const app = setup();
    app.run(input + ';persistCurrentFormDraft()');
    const restored = app.reload();
    select(restored, 'drinks_caffeine_sweetness');
    restored.generate();
    assert.match(restored.text(), /Black coffee/);
    assert.doesNotMatch(restored.text(), /caffeine came from|brought caffeine|recorded with sweetness/);
    restored.press('saveDailyLog');
    restored.run('restoreCurrentFormFromDailyLog()');
    restored.generate();
    assert.doesNotMatch(restored.text(), /caffeine came from|brought caffeine/);
  }
});

test('R2-A a peer practice save clears only an affected reading and never writes over the peer draft', () => {
  for (const root of ['practice_context', 'hydration']) {
    const app = setup();
    app.run(practice);
    select(app, root);
    app.generate();
    app.press('saveDailyLog');
    const before = app.values.get('mindfulHealthDailyLog');
    const original = app.text();
    const peer = app.reload();
    peer.run('appState.practiceMinutes=18; saveTodayLog({source:"today_2"})');
    const after = peer.values.get('mindfulHealthDailyLog');
    app.values.set(draftKey, peer.values.get(draftKey));
    app.values.set('mindfulHealthDailyLog', after);
    app.writes.length = 0;
    app.run('invalidateReflectionFromOtherTab(' + JSON.stringify({ oldValue: before, newValue: after }) + ')');
    assert.equal(app.text(), root === 'practice_context' ? '' : original);
    assert.deepEqual(app.writes, []);
    assert.equal(app.daily()[0].Reflection_Text, original);
    assert.equal(app.reload().text(), app.text());
  }
});

test('R2-A a changed draft is marked previous on re-entry and the Orb is available without a save', () => {
  const app = setup();
  app.run(practice);
  select(app, 'practice_context');
  app.generate();
  const original = app.text();
  app.run('appState.practiceMinutes=18; persistCurrentFormDraft(); setActiveView("reflection")');
  assert.equal(app.node('#reflectionPreviewStatus').textContent, 'Previous reading · Practice Context');
  assert.equal(app.node('#generateReflection').classList.contains('is-hidden'), false);
  assert.equal(app.text(), original);
  assert.equal(app.daily()[0].Reflection_Text, saved.Reflection_Text);
  assert.equal(app.run('fullCalls+displayCalls'), 1);
  const restored = app.reload();
  restored.render();
  assert.equal(restored.node('#reflectionPreviewStatus').textContent, 'Previous reading · Practice Context');
  restored.generate();
  assert.match(restored.text(), /18 minutes/);
});

test('R2-A Mind ignores practice when primary and support already fill the reading', () => {
  const app = setup();
  app.run(practice + '; appState.mindNoteFeeling="worried"; appState.mindNoteSupport="rest_first"');
  select(app, 'mind_state');
  app.generate();
  const original = app.text();
  assert.doesNotMatch(original, /minutes/);
  app.run('appState.practiceMinutes=18');
  app.press('saveTodayFromStepTwo');
  assert.equal(app.text(), original);
});

test('R2-A Auto excludes disputed earlier dates and cannot turn a default into a claim', () => {
  const prior = [{ Date: '2026-10-30', Water_ml: 1000 }, { Date: '2026-10-30', Water_ml: 2500 }];
  const app = setup({ daily: JSON.stringify(prior) });
  select(app, 'auto');
  app.generate();
  assert.doesNotMatch(app.text(), /Earlier water entries|Light Load|extra drinks|low sleep/i);
  app.run('appState.sleepHours=7; appState.mindNoteFeeling="worried"');
  app.generate();
  assert.doesNotMatch(app.text(), /light load|extra drinks|low sleep|water is still low|hydration was enough/i);
  app.press('saveDailyLog');
  const row = app.daily().at(-1);
  assert.doesNotMatch(row.NuTuenSai_Reminder, /load is light|hydration was enough/i);
  assert.doesNotMatch(row.Tomorrow_Focus, /small water-sipping/i);
});

test('R2-A explicit restoration preserves exact same-day history and keeps other dates separate', () => {
  const historical = { ...saved, Reflection_Text: '  Literal history\n', Reflection_Root_Label: ' Old label ',
    Reflection_Root_Source: 'manual_picker', Reflection_Root_Declaration: 'Earlier wording' };
  const app = setup({ daily: JSON.stringify([historical]) });
  app.run('restoreCurrentFormFromDailyLog()');
  assert.equal(app.text(), historical.Reflection_Text);
  app.run('appState.waterMl=800');
  app.press('saveTodayFromStepOne');
  const row = app.daily()[0];
  for (const key of [...rootFields, 'Reflection_Text']) assert.equal(row[key], historical[key]);
  const other = setup({ daily: JSON.stringify([{ ...historical, Date: '2026-10-30' }]) });
  other.run('restoreCurrentFormFromDailyLog()');
  assert.equal(other.run('appState.waterMl'), historical.Water_ml);
  assert.equal(other.text(), '');
  assert.equal(other.daily()[0].Reflection_Text, historical.Reflection_Text);
});

test('R2-B correcting a disputed sleep or practice entry during the pulse rejects the old result', () => {
  for (const [root, conflict, correction] of [
    ['sleep_recovery', 'appState.sleepHours=7; appState.selectedState.sleep="น้อย"', 'appState.selectedState.sleep="ดี"'],
    ['practice_context', 'appState.practiceType="none"; appState.practiceMinutes=8', 'appState.practiceMinutes=0']
  ]) {
    const app = setup({ daily: '[]' });
    select(app, root);
    app.run(conflict);
    app.press('generateReflection');
    assert.match(app.run('pendingReflection.text'), /disagree/);
    app.run(correction);
    app.finish();
    assert.equal(app.text(), '');
    app.generate();
    assert.doesNotMatch(app.text(), /disagree/);
    assert.match(app.text(), /7 hours|No practice/);
  }
});

test('R2-B changing Auto attention needs an explicit new generation and leaves old saved words intact', async () => {
  const app = setup({ daily: '[]' });
  select(app, 'auto');
  app.run('appState.sleepHours=4.5;appState.selectedState.energy="ดี";appState.energyCauses=["unknown"];appState.mindNoteSupport="thank_self"');
  app.generate();
  const original = app.text();
  assert.match(original, /Not sure yet/);
  app.press('saveDailyLog');
  const reopened = app.reload();
  assert.equal(reopened.text(), original);
  reopened.run('appState.energyCauses=[]');
  reopened.press('saveTodayFromStepOne');
  assert.equal(reopened.daily()[0].Reflection_Text, original);
  assert.equal(reopened.text(), '');
  assert.equal(reopened.run('fullCalls'), 0);
  reopened.generate();
  assert.match(reopened.text(), /Thank myself/);
  assert.doesNotMatch(reopened.text(), /Not sure yet/);
  reopened.run('currentLanguage="zh"');
  select(reopened, 'hydration');
  reopened.press('saveDailyLog');
  const sheets = await exportSheets(reopened);
  for (const row of [reopened.daily()[0], sheets.Daily_Log.rows[0], sheets.Reflections.rows[0]]) {
    assert.equal(row.Reflection_Root, 'auto');
    assert.equal(row.Reflection_Root_Label, 'Auto');
    assert.equal(row.Reflection_Root_Source, 'manual_picker');
    assert.equal(row.focus, undefined);
  }
  assert.equal(sheets.Reflections.rows[0].Reflection_Text, reopened.text());
  assert.equal(reopened.draft().reflectionProvenance.focus, undefined);
});

test('R3-B direct activation after midnight reconciles the retained draft before composing', () => {
  const app = setup({ daily: '[]', confirm: (_, n) => n === 2 });
  app.run('appState.waterMl = 500');
  app.setNow('2026-11-02T00:30:00');
  app.generate();
  assert.match(app.text(), /2026-11-01/);
  assert.doesNotMatch(app.text(), /today/i);
  assert.match(app.text(), /500 ml/);
  assert.equal(app.run('recordingDateDecisionPending'), true);
  assert.equal(app.confirmations.length, 0);
  assert.deepEqual(app.daily(), []);
  app.press('saveDailyLog');
  assert.equal(app.confirmations.length, 2);
  assert.equal(app.daily()[0].Date, date);
  assert.equal(app.daily()[0].Reflection_Text, app.text());
});

test('R3-B reversing a clock jump retires only the obsolete rollover decision', () => {
  const app = setup({ daily: '[]', confirm: () => false });
  app.run('appState.waterMl = 500');
  app.setNow('2026-11-02T00:30:00');
  app.run('refreshRecordingDate()');
  assert.equal(app.run('recordingDateDecisionPending'), true);
  app.setNow('2026-11-01T23:30:00');
  app.run('refreshRecordingDate(); prepareRecordingDateForSave()');
  assert.deepEqual(app.confirmations, []);
  assert.equal(app.run('recordingDateDecisionPending'), false);
  assert.equal(app.run('recordingDateFollowsToday'), true);
  assert.equal(app.run('appState.waterMl'), 500);
  assert.deepEqual(app.writes, []);
});

test('R3-B clean rollover cannot redirect direct, pointer or keyboard requests to the next form', () => {
  for (const type of ['direct', 'pointerdown', 'keydown']) {
    const app = setup({ daily: '[]' });
    app.render();
    app.setNow('2026-11-02T00:30:00');
    if (type !== 'direct') {
      app.context.gesture = { type, key: 'Enter', target: app.node('#generateReflection') };
      app.run('reconcileRecordingGesture(gesture)');
    }
    app.press('generateReflection');
    assert.equal(app.run('appState.date'), '2026-11-02');
    assert.equal(app.run('isGeneratingReflection || fullCalls > 0'), false);
    assert.deepEqual(app.writes, []);
    app.generate();
    assert.match(app.text(), /2026-11-02/);
    assert.equal(app.run('appState.reflectionProvenance.source.date'), '2026-11-02');
  }
});

test('R3-B unavailable, ambiguous and future owners pause without losing a previous reading', () => {
  for (const problem of ['unreadable', 'mismatched', 'future', 'invalidClock', 'invalidOwner']) {
    const app = setup({ daily: '[]' });
    app.run('appState.waterMl = 500');
    app.generate();
    const original = app.text();
    select(app, 'sleep_recovery');
    app.writes.length = 0;
    app.setNow(problem === 'future' ? '2026-10-31T23:30' : problem === 'invalidClock' ? 'bad' : '2026-11-02T00:30');
    if (problem === 'mismatched') app.values.set(draftKey, JSON.stringify({date:'2026-11-02'}));
    if (problem === 'unreadable') app.failures.read = draftKey;
    if (problem === 'invalidOwner') app.run('appState.date = "2026-02-30"');
    app.press('generateReflection');
    assert.equal(app.run('isGeneratingReflection'), false, problem);
    assert.equal(app.text(), original);
    assert.equal(app.run('fullCalls'), 1);
    assert.deepEqual(app.writes, []);
    assert.deepEqual(app.confirmations, []);
    assert.equal(app.node('#generateReflection').disabled, true, problem);
  }
});

test('R3-B failed clean transition and a peer replacement of a retained draft stop publication', () => {
  const clean = setup({ daily: '[]' });
  clean.setNow('2026-11-02T00:30');
  clean.failures.read = 'mindfulHealthBalance:2026-11-02';
  clean.press('generateReflection');
  assert.equal(clean.run('appState.date'), date);
  assert.equal(clean.run('isGeneratingReflection'), false);
  assert.deepEqual(clean.writes, []);
  clean.run('appState.waterMl=250');
  clean.press('generateReflection');
  assert.equal(clean.run('isGeneratingReflection'), false);
  assert.equal(clean.node('#generateReflection').disabled, true);
  assert.equal(clean.run('appState.waterMl'), 250);
  const dirty = setup({ daily:'[]' });
  dirty.run('appState.waterMl=500; persistCurrentFormDraft()');
  dirty.setNow('2026-11-02T00:30');
  dirty.press('generateReflection');
  const replacement = JSON.stringify({ date, waterMl:250 });
  dirty.values.set(draftKey, replacement);
  dirty.finish();
  assert.equal(dirty.text(), '');
  assert.equal(dirty.values.get(draftKey), replacement);
});

test('R3-B activation wins over stale invitation, pulse, subsequent periods, profile, locale and save', async () => {
  const app = setup({ daily: '[]', now: date + 'T11:59:59' });
  app.run('appState.waterMl=500; appState.drinkProfiles=[{type:"black_coffee"}]');
  app.render();
  const button = app.node('#generateReflection');
  assert.equal(button.textContent,'Reflect so far');
  app.setNow(date + 'T12:00:00');
  app.press('generateReflection');
  const pending = app.run('pendingReflection.text');
  assert.match(pending, /which entry catches your attention\?/i);
  assert.equal(button.textContent,'Check in today');
  assert.equal(button.dataset.period, 'daytime');
  app.setNow(date + 'T17:00:00');
  app.run('updateReflectionInvitation()');
  assert.equal(button.textContent,'Check in today');
  assert.equal(button.dataset.period, 'daytime');
  app.finish();
  app.render();
  assert.equal(app.preview(), pending);
  const bound = app.draft().reflectionProvenance;
  assert.deepEqual(Object.keys(bound).sort(), ['display','kind','language','root','source','text','version']);
  assert.equal(button.classList.contains('is-hidden'), true);
  app.writes.length = 0;
  app.setNow(date + 'T21:00:00');
  app.values.set('mhb_user_intention_profile_v1', JSON.stringify({schemaVersion:'1.0',displayName:'Synthetic',preferredTone:'gentle'}));
  app.run('currentLanguage="zh"; refreshRecordingDate(); updateReflectionInvitation()');
  select(app, 'sleep_recovery');
  assert.equal(button.textContent,'轻轻回顾');
  assert.equal(button.dataset.period, 'night');
  assert.ok(app.node('#reflectionPreviewStatus').textContent.includes('饮水'));
  assert.deepEqual(app.writes, []);
  assert.equal(app.text(), pending);
  app.failures.write = 'mindfulHealthDailyLog';
  app.press('saveDailyLog');
  assert.deepEqual(app.daily(), []);
  assert.equal(app.text(), pending);
  app.failures.write = null;
  app.press('saveDailyLog');
  const sheets = await exportSheets(app);
  for (const row of [app.daily()[0], sheets.Daily_Log.rows[0], sheets.Reflections.rows[0]]) {
    assert.equal(row.Reflection_Root, 'hydration');
    assert.equal(row.Reflection_Root_Declaration, bound.root.declaration);
    assert.doesNotMatch(Object.keys(row).join(' '), /observation.time|timezone|reflection.period/i);
  }
  assert.equal(sheets.Reflections.rows[0].Reflection_Text, pending);
  assert.equal(app.daily()[0].Reflection_Text, pending);
  assert.deepEqual(app.reload().draft().reflectionProvenance, bound);
});

test('R3-B midnight in the pulse keeps the original request and both Save choices intact', () => {
  for (const move of [true, false]) {
    const app = setup({ daily:'[]', now:date+'T23:59:59', confirm: (_, n) => move || n === 2 });
    app.run('appState.waterMl=500');
    app.press('generateReflection');
    const original = app.run('pendingReflection.text');
    app.setNow('2026-11-02T00:30');
    app.run('refreshRecordingDate(); updateReflectionInvitation()');
    app.finish();
    assert.equal(app.text(), original);
    assert.match(original, /quiet look.*2026-11-01/);
    assert.deepEqual(app.daily(), []);
    app.press('saveDailyLog');
    assert.equal(app.confirmations.length, move ? 1 : 2);
    assert.equal(app.draft().generatedReflection, original);
    if (move) {
      assert.equal(app.run('appState.date'),'2026-11-02');
      assert.equal(app.text(), '');
      assert.deepEqual(app.daily(), []);
    } else {
      assert.equal(app.daily()[0].Date,date);
      assert.equal(app.daily()[0].Reflection_Text,original);
    }
  }
});

test('R3-B December 31 synthetic Auto readings retain facts, focus, provenance and date', () => {
  const owner = '2026-12-31';
  const next = '2027-01-01';
  for (const [date, day, time, expected] of [
    [owner,owner,'09:30',/so far/i], [owner,owner,'14:30',/Alongside/],
    [owner,owner,'19:19',/Looking back/], [owner,owner,'23:30',/quiet look.*2026-12-31/],
    [owner,next,'00:30',/Your entry for 2026-12-31/], [next,next,'00:30',/quiet look.*2027-01-01/],
    [owner,'2027-05-10','19:19',/Your entry for 2026-12-31/]
  ]) {
    const app = setup({daily:'[]',now:date+'T09:30'});
    select(app,'auto');
    app.run('Object.assign(appState, { waterMl:2000, sleepHours:4.5, energyCauses:["unknown"], activities:["lightCodingAiAssist","rest"], drinkProfiles:[{type:"black_coffee",caffeine:"medium",sweetness:"none"}] }); appState.selectedState.energy="ดี"');
    if (day === '2027-05-10') app.run('setRecordingDate(appState.date)');
    app.setNow(day+'T'+time);
    app.generate();
    const reading = app.text();
    assert.equal(app.preview(),reading);
    assert.match(reading,expected);
    for (const fact of ['4.5 hours','Good','Not sure yet','Light coding','Rest day']) assert.ok(reading.includes(fact));
    assert.match(reading,/2,000 ml of water and 1 separate drink entry/);
    assert.doesNotMatch(reading,/coffee|foundation|nervous|[?]/i);
    assert.equal(app.run('planDailyReflection("auto",buildSignals({forReflection:true})).focus'),'sleep_recovery');
    assert.equal(app.run('appState.reflectionProvenance.root.root'),'auto');
    assert.equal(app.run('appState.reflectionProvenance.source.date'),date);
  }
});

test('The seven Daily roots share the localized invitation palette across every boundary', () => {
  const samples = [
    ['04:59', 'night'], ['05:00', 'morning'], ['11:59', 'morning'], ['12:00', 'daytime'],
    ['16:59', 'daytime'], ['17:00', 'evening'], ['20:59', 'evening'], ['21:00', 'night'],
    ['23:59', 'night']
  ];
  for (const language of ['th','en','zh']) {
    const app = setup({ language, daily: '[]', now: date + 'T04:59' });
    const button = app.node('#generateReflection');
    const roots = app.run('REFLECTION_ROOT_OPTIONS');
    assert.equal(roots.length, 7);
    for (const [time, period] of samples) {
      app.setNow(date + 'T' + time);
      for (const root of roots) {
        select(app, root);
        assert.equal(button.dataset.period, period);
        assert.equal(button.textContent, app.run('t("dailyOrb.' + period + '")'));
      }
    }
    app.setNow('2026-11-02T00:00');
    app.run('refreshRecordingDate(); updateReflectionInvitation()');
    assert.equal(button.dataset.period, 'night');
    app.run('setRecordingDate("2026-11-01", {preserveDraft:false})');
    assert.equal(button.dataset.period, 'historical');
    assert.equal(button.textContent, app.run('t("dailyOrb.historical")'));
    app.run('setRecordingDate("2026-11-03", {preserveDraft:false})');
    assert.equal(button.dataset.period, 'paused');
    assert.equal(button.disabled, true);
    assert.equal(app.run('fullCalls'), 0);
    assert.deepEqual(app.writes, []);
  }
});

test('R3-B minute and resume updates change only the available invitation and leave pending GYC suppressed', () => {
  const app = setup({ now:date+'T04:59', daily:'[]' });
  let tick, gyc;
  app.context.setInterval = (callback, delay) => { assert.equal(delay,60000); tick = callback; return 1; };
  app.context.window.MHBYesterdaySurface = { clear() {}, refresh(_panel, options) { gyc = options; } };
  app.run('appState.waterMl=500; setActiveView("reflection"); startTodayStateOrbRefresh()');
  const button = app.node('#generateReflection');
  assert.equal(button.textContent, 'Reflect gently');
  for (const [time,label] of [['05:00','Reflect so far'], ['12:00','Check in today'], ['17:00','Look back on today'], ['21:00','Reflect gently']]) {
    app.setNow(date+'T'+time);
    tick();
    assert.equal(button.textContent, label);
  }
  app.setNow('2026-11-02T00:30');
  tick();
  assert.equal(button.textContent, 'Reflect on this date');
  assert.equal(button.dataset.period, 'historical');
  assert.equal(gyc.rolloverPending, true);
  assert.equal(gyc.selectedDate, date);
  app.failures.read = draftKey;
  app.run('updateReflectionInvitation()');
  assert.equal(button.disabled,true);
  assert.equal(button.dataset.period, 'paused');
  app.failures.read = null;
  app.run('refreshRecordingDate(); updateReflectionInvitation()');
  assert.equal(button.disabled,false);
  assert.equal(app.run('fullCalls'),0);
  assert.deepEqual(app.writes,[]);
  app.generate();
  assert.equal(gyc.rolloverPending,true);
  assert.equal(app.run('recordingDateDecisionPending'),true);
});

test('R3-B sparse Night Auto keeps earlier topics without requests for more logging', () => {
  for (const language of ['th','en','zh']) {
    const app = setup({ language, now:date+'T23:30', daily:JSON.stringify([{Date:'2026-10-31', Water_ml:750}]) });
    select(app,'auto');
    app.generate();
    assert.match(app.text(), /water|น้ำ|饮水/);
    assert.doesNotMatch(app.text(), /750|add one|ลองเติม|ถ้าอยากเติม|写下/i);
    assert.ok(app.text().includes(date));
  }
});

test('R4 identical one-fact text still changes generation identity only on explicit completion', async () => {
  const app = setup({ daily:'[]', now:date+'T09:30' });
  app.run('appState.waterMl=500');
  select(app,'auto');
  app.generate();
  const original = app.draft().reflectionProvenance;
  select(app,'hydration');
  app.press('saveDailyLog');
  assert.equal(app.daily()[0].Reflection_Root,'auto');
  app.press('generateReflection');
  assert.equal(app.run('getGeneratedPreview().root.root'),'auto');
  app.finish();
  app.render();
  const next = app.draft().reflectionProvenance;
  assert.equal(next.text, original.text);
  assert.equal(app.preview(),next.text);
  assert.equal(next.root.root,'hydration');
  assert.notEqual(next.root.declaration,original.root.declaration);
  app.press('saveDailyLog');
  const sheets = await exportSheets(app);
  for (const row of [app.daily()[0], sheets.Daily_Log.rows[0], sheets.Reflections.rows[0]]) {
    assert.deepEqual(rootFields.map(key=>row[key]),[next.root.root,next.root.label,next.root.source,next.root.declaration]);
  }
  assert.equal(sheets.Reflections.rows[0].Reflection_Text,next.text);
  assert.deepEqual(app.reload().draft().reflectionProvenance,next);
});

test('R4.1 imported guidance stays distinct from signed text across full and partial saves', async () => {
  const legacy = {Date:date, Sleep_Hours:4.5, Tomorrow_Focus:'  Earlier focus  ', NuTuenSai_Reminder:'My own words'};
  const app = setup({ daily:'[]', book:{Sheets:{Daily_Log:{rows:[legacy]}}} });
  app.import();
  assert.equal(app.daily()[0].NuTuenSai_Reminder,legacy.NuTuenSai_Reminder);
  assert.equal(app.daily()[0].Tomorrow_Focus,legacy.Tomorrow_Focus);
  app.run('appState.sleepHours=4.5;appState.selectedState.energy="ดี";appState.energyCauses=["unknown"]');
  select(app,'sleep_recovery');
  app.generate();
  app.press('saveDailyLog');
  const first = app.daily()[0];
  assert.match(first.Reflection_Text,/Not sure yet/);
  assert.doesNotMatch(first.Reflection_Text,/recovery first/i);
  assert.equal(first.Tomorrow_Focus,legacy.Tomorrow_Focus);
  assert.equal(first.NuTuenSai_Reminder,legacy.NuTuenSai_Reminder);
  assert.match(app.confirmations.at(-1),/earlier reminder/);
  assert.match(app.run('displayDailyLogCell("Tomorrow_Focus",getDailyLog()[0].Tomorrow_Focus)'),/Earlier text/);
  app.run('appState.sleepHours=8; appState.selectedState.sleep="ดี"; persistCurrentFormDraft()');
  app.press('saveTodayFromStepOne');
  assert.equal(app.text(),'');
  const saved = app.daily()[0];
  assert.equal(Number(saved.Sleep_Hours),8);
  const sheets = await exportSheets(app);
  assert.equal(sheets.Reflections.rows[0].Reflection_Text, first.Reflection_Text);
  for (const field of ['Tomorrow_Focus','NuTuenSai_Reminder']) {
    assert.equal(saved[field],first[field]);
    assert.equal(sheets.Daily_Log.rows[0][field],first[field]);
    assert.equal(Object.hasOwn(sheets.Reflections.rows[0],field),false);
  }
});

test('R4.1 work and rest with the R4 hydration fixture leave guidance empty', () => {
  const app = setup({daily:'[]'});
  app.run('Object.assign(appState,{waterMl:2000,sleepHours:4.5,energyCauses:["unknown"],activities:["lightCodingAiAssist","rest"],drinkProfiles:[{type:"black_coffee",caffeine:"medium",sweetness:"none"}]});appState.selectedState.energy="ดี"');
  select(app,'auto');
  app.generate();
  app.press('saveDailyLog');
  const row = app.daily()[0];
  assert.deepEqual([row.NuTuenSai_Reminder, row.Tomorrow_Focus], ['', '']);
});

test('R4.1 sleep duration alone cannot supply readiness or recovery guidance', () => {
  const app = setup({daily:'[]'});
  app.run('appState.sleepHours=4.5');
  app.press('saveTodayFromStepOne');
  assert.deepEqual([app.daily()[0].Tomorrow_Focus, app.daily()[0].NuTuenSai_Reminder], ['', '']);
});

test('R4.1 a partial sleep correction retires the preview without retaining generated guidance', () => {
  const app = setup({daily:'[]'});
  app.run('appState.sleepHours=4.5;appState.selectedState.energy="ดี";appState.energyCauses=["unknown"]');
  select(app,'sleep_recovery');
  app.generate();
  app.press('saveDailyLog');
  const first = app.daily()[0];
  app.run('appState.sleepHours=8;appState.selectedState.sleep="ดี";persistCurrentFormDraft()');
  app.press('saveTodayFromStepOne');
  assert.equal(app.text(),'');
  const row = app.daily()[0];
  assert.equal(Number(row.Sleep_Hours),8);
  assert.equal(row.Reflection_Text,first.Reflection_Text);
  assert.deepEqual([row.NuTuenSai_Reminder, row.Tomorrow_Focus], ['', '']);
});

test('R4.1 all new rows keep guidance empty across saves, changes of voice and explicit regeneration', async () => {
  for (const language of ['th','en','zh']) {
    const app = setup({daily:'[]', language, now:date+'T09:30'});
    const check = () => {
      const row = app.daily()[0];
      assert.deepEqual([row.Tomorrow_Focus, row.NuTuenSai_Reminder],['','']);
    };
    app.press('saveTodayFromStepOne');
    check();
    app.run('appState.sleepHours=4.5;appState.selectedState.energy="ดี";appState.energyCauses=["unknown"]');
    select(app,'auto');
    app.generate();
    const original = app.text();
    app.press('saveDailyLog');
    check();
    app.setNow(date+'T23:30');
    app.values.set('mhb_user_intention_profile_v1',JSON.stringify({preferredTone:'concise',displayName:'เมฆ'}));
    select(app,'sleep_recovery');
    app.press('saveTodayFromStepOne');
    check();
    assert.equal(app.text(),original);
    assert.equal(app.daily()[0].Reflection_Root,'auto');
    app.run('appState.sleepHours=8;appState.selectedState.sleep="ดี";persistCurrentFormDraft()');
    const savedLog = app.values.get('mindfulHealthDailyLog');
    app.failures.write = 'mindfulHealthDailyLog';
    app.press('saveTodayFromStepOne');
    assert.equal(app.values.get('mindfulHealthDailyLog'),savedLog);
    assert.equal(app.text(),original);
    app.failures.write = null;
    app.press('saveTodayFromStepOne');
    check();
    assert.equal(app.text(),'');
    assert.equal(app.daily()[0].Reflection_Text,original);
    app.generate();
    assert.ok(app.text().includes(date));
    assert.ok(app.text().includes('8'));
    app.press('saveDailyLog');
    check();
    const sheets = await exportSheets(app);
    assert.equal(sheets.Reflections.rows[0].Reflection_Text,app.preview());
    assert.equal(sheets.Daily_Log.rows[0].Tomorrow_Focus,'');
    assert.equal(sheets.Daily_Log.rows[0].NuTuenSai_Reminder,'');
    const imported = setup({daily:'[]',book:{Sheets:sheets}});
    imported.import();
    assert.equal(imported.daily()[0].Reflection_Text,app.text());
    assert.equal(imported.daily()[0].Tomorrow_Focus,'');
    assert.equal(imported.daily()[0].NuTuenSai_Reminder,'');
  }
});

test('R4.1 unknown legacy words survive restore, peer changes and failed writes with a visible history label', async () => {
  const old = {...saved, NuTuenSai_Reminder:'My own note', Tomorrow_Focus:'Earlier thought'};
  const app = setup({daily:JSON.stringify([old])});
  app.run('restoreCurrentFormFromDailyLog()');
  assert.equal(app.text(),old.Reflection_Text);
  const before = app.values.get('mindfulHealthDailyLog');
  app.failures.write = 'mindfulHealthDailyLog';
  app.press('saveDailyLog');
  assert.equal(app.values.get('mindfulHealthDailyLog'),before);
  app.failures.write = null;
  app.generate();
  app.press('saveDailyLog');
  const peer = app.reload();
  const base = app.values.get('mindfulHealthDailyLog');
  peer.run('appState.waterMl=750;persistCurrentFormDraft()');
  peer.press('saveTodayFromStepOne');
  const after = peer.values.get('mindfulHealthDailyLog');
  app.values.set('mindfulHealthDailyLog',after);
  app.run('invalidateReflectionFromOtherTab('+JSON.stringify({oldValue:base,newValue:after})+')');
  assert.equal(app.text(),'');
  assert.equal(app.daily()[0].NuTuenSai_Reminder,old.NuTuenSai_Reminder);
  assert.equal(app.daily()[0].Tomorrow_Focus,old.Tomorrow_Focus);
  const sheets = await exportSheets(app);
  assert.equal(sheets.Daily_Log.rows[0].NuTuenSai_Reminder,old.NuTuenSai_Reminder);
  for (const language of ['th','en','zh']) {
    app.run('currentLanguage="'+language+'"');
    const label = app.run('t("earlierGuidance")');
    assert.ok(app.run('displayDailyLogCell("NuTuenSai_Reminder","My own note")').startsWith(label));
    assert.equal(app.run('displayDailyLogCell("Tomorrow_Focus","")'),'');
  }
});

test('Saved root history follows successful Reflection Save, including replacement and Excel replay', async () => {
  const app = setup({daily:'[]', now:date+'T09:30'});
  const counts = () => JSON.parse(app.run('JSON.stringify(savedReflectionRootHistory(getDailyLog()))'));
  app.run('appState.waterMl=500; appState.sleepHours=4.5; appState.selectedState.energy="ดี"; appState.energyCauses=["unknown"]');
  app.generate();
  assert.equal(counts().known,0);
  app.press('saveDailyLog');
  assert.equal(counts().counts.hydration,1);
  const first = app.daily()[0];
  select(app,'sleep_recovery');
  app.generate();
  assert.deepEqual(app.daily()[0],first);
  const unsaved = app.text();
  app.setNow(date+'T21:30');
  app.run('currentLanguage="zh"; updateReflectionInvitation()');
  assert.equal(app.text(),unsaved);
  const accept = app.context.confirm;
  app.context.confirm = () => false;
  app.press('saveDailyLog');
  assert.deepEqual(app.daily()[0],first);
  app.context.confirm = accept;
  app.failures.write = 'mindfulHealthDailyLog';
  app.press('saveDailyLog');
  assert.deepEqual(app.daily()[0],first);
  app.failures.write = null;
  app.press('saveDailyLog');
  app.press('saveDailyLog');
  assert.equal(counts().counts.hydration,0);
  assert.equal(counts().counts.sleep_recovery,1);
  assert.equal(counts().known,1);
  assert.equal(app.daily()[0].Reflection_Text,unsaved);
  app.run('appState.sleepHours=8;appState.selectedState.sleep="ดี";persistCurrentFormDraft()');
  app.press('saveTodayFromStepOne');
  assert.equal(app.text(),'');
  assert.equal(counts().counts.sleep_recovery,1);
  app.setNow('2026-11-02T09:30');
  app.run('setRecordingDate("2026-11-02",{preserveDraft:false});appState.sleepHours=4.5;appState.selectedState.energy="ดี";appState.energyCauses=["unknown"]');
  select(app,'auto');
  app.generate();
  app.press('saveDailyLog');
  assert.equal(counts().counts.auto,1);
  assert.equal(counts().known,2);
  assert.equal(app.daily()[1].Reflection_Root,'auto');
  const reload = app.reload();
  assert.deepEqual(reload.daily(),app.daily());
  const sheets = await exportSheets(reload);
  const sections = Object.fromEntries(sheets.Field_Context.rows.map(row=>[row.Section,row.Value]));
  assert.equal(sections.Saved_Reflection_Known_Dates,2);
  assert.equal(sections.Saved_Reflection_Root_auto,1);
  assert.equal(sections.Saved_Reflection_Root_sleep_recovery,1);
  assert.equal(sections.Saved_Reflection_Root_hydration,0);
  const imported = syntheticApp({book:{Sheets:sheets}});
  imported.import();
  assert.deepEqual(JSON.parse(imported.run('JSON.stringify(savedReflectionRootHistory(getDailyLog()))')),counts());
});

test('Saved root history excludes unknown, incomplete and duplicate associations without changing rows', () => {
  const app = setup({daily:'[]'});
  app.run(`const rows = REFLECTION_ROOT_OPTIONS.map((root,i) => {
    const meta = getReflectionRootMetadata(root, ["th","en","zh"][i%3]);
    return {Date:"2026-11-0"+(i+1), Reflection_Text:"Synthetic", Reflection_Root:root,
      Reflection_Root_Label:meta.label,Reflection_Root_Source:meta.source,Reflection_Root_Declaration:meta.declaration};
  });
  rows.push({...rows[0],Date:"2026-11-08",Reflection_Text:" "},
    {Date:"2026-11-09",Reflection_Text:"Unknown"},
    {...rows[1],Date:"2026-11-10",Reflection_Root:"auto"},
    {...rows[2],Date:"2026-11-11",Reflection_Root_Source:""},
    {...rows[1],Date:"2026-11-12"},{...rows[2],Date:"2026-11-12"},
    {...rows[3],Date:"2026-11-13"},{...rows[3],Date:"2026-11-13"},
    {...rows[0],Date:"2026-02-30"});
  const before = JSON.stringify(rows)`);
  const history = JSON.parse(app.run('JSON.stringify(savedReflectionRootHistory(rows))'));
  assert.equal(history.known,7);
  assert.equal(history.unknown,3);
  assert.equal(history.ambiguous,2);
  assert.equal(history.withoutReflection,1);
  assert.deepEqual(Object.values(history.counts),[1,1,1,1,1,1,1]);
  assert.equal(app.run('JSON.stringify(rows)===before'),true);
  assert.deepEqual(app.writes,[]);
});

test('Reflection Save copy is localized, dated and separate from the independent note', () => {
  const html = fs.readFileSync(require.resolve('../index.html'),'utf8');
  assert.match(html,/id="reflectionViewTitle"[^]*?id="reflectionSaveMeaning"[^]*?data-i18n="reflectionViewHelper"/);
  assert.match(html,/id="reflectionSaveBehavior"[^]*?<\/p>\s*<p id="reflectionSaveStatus"[^>]*><\/p>\s*<button[^>]*id="saveDailyLog" aria-describedby="reflectionSaveBehavior"/);
  for(const language of ['th','en','zh']){
    const app = setup({language,now:date+'T09:30'});
    app.render();
    assert.equal(app.node('#reflectionSaveMeaning').textContent,app.run('t("reflectionSaveMeaning")'));
    assert.match(app.run('t("reflectionSaveBehavior")'),/สำเร็จ|successfully|成功/);
    app.run('setRecordingDate("2026-10-30");updateReflectionInvitation()');
    assert.equal(app.node('#reflectionSaveMeaning').textContent,app.run('t("reflectionSaveMeaningDated")'));
    assert.doesNotMatch(app.node('#reflectionSaveMeaning').textContent,/today|วันนี้|今天/);
    assert.equal(app.run('fullCalls'),0);
  }
});

for (const imported of [false,true]) test('Slice A protects omitted sleep and note on Reflection Save ' + (imported ? 'after import' : 'after clear'), () => {
  const row = { Date:date, Water_ml:1200, Sleep_Hours:7, Mind_Note_Text:'Synthetic saved note' };
  const a = setup({daily:'[]', book:{Sheets:{Daily_Log:{headers:Object.keys(row),rows:[row]}}}});
  if (imported) {
    a.run('appState.waterMl=250;persistCurrentFormDraft()');
    a.import();
  } else {
    a.run('Object.assign(appState,{waterMl:1200,sleepHours:7,mindNoteText:"Synthetic saved note"})');
    a.press('saveTodayFromStepOne');
    a.run('resetDrinkProfileForm=()=>{}');
    a.press('resetCurrentForm');
    a.run('appState.waterMl=250');
  }
  a.generate();
  const before = a.daily();
  assert.equal(before[0].Sleep_Hours,7);
  assert.equal(before[0].Mind_Note_Text,row.Mind_Note_Text);
  a.writes.length=0;
  a.press('saveDailyLog');
  assert.deepEqual(a.daily(),before);
  assert.deepEqual(a.writes,[]);
  assert.match(a.status(),/Review/);
});

for (const retained of [false,true]) test('Slice A stale Save writes nothing, retained=' + retained, () => {
  const a=setup({daily:'[]'});
  a.run('appState.waterMl=500');
  a.generate();
  if (retained) a.press('saveDailyLog');
  a.run('appState.waterMl=750;syncUIAndPersistDraft();setActiveView("reflection")');
  const before=[...a.values];
  a.writes.length=0;
  a.press('saveDailyLog');
  assert.deepEqual([...a.values],before);
  assert.deepEqual(a.writes,[]);
  assert.match(a.text(),/500/);
  assert.match(a.status(),/generate/i);
});

test('Slice A distinguishes retention, generation and unsaved groups through navigation, reload and reversion', () => {
  for (const [language, water, earlier, unsaved] of [
    ['en', /Water/, /earlier information/, /reading is unsaved/],
    ['th', /น้ำ/, /ก่อนแก้ไข/, /ยังไม่ได้บันทึกข้อความนี้/],
    ['zh', /饮水/, /修改前/, /尚未保存/]
  ]) {
    let a = setup({ language, daily:'[]' });
    const message = () => a.node('#readingAlignmentText').textContent;
    a.run('appState.waterMl=500;setActiveView("reflection")');
    a.generate();
    assert.match(a.node('#reflectionSaveStatus').textContent, unsaved);
    assert.doesNotMatch(message(), unsaved);
    assert.match(message(), water);
    assert.doesNotMatch(message(), earlier);
    a.press('saveDailyLog');
    assert.equal(message(), '');
    a.run('setActiveView("today");appState.waterMl=750;syncUIAndPersistDraft();setActiveView("reflection")');
    assert.match(message(), earlier);
    assert.match(message(), water);
    assert.doesNotMatch(a.node('#reflectionSaveStatus').textContent, unsaved);
    a = a.reload();
    a.run('setActiveView("reflection"); updateReflectionStatus()');
    assert.match(message(), earlier);
    a.run('appState.waterMl=500;updateReflectionStatus()');
    assert.equal(message(), '');
    assert.equal(a.daily()[0].Water_ml, 500);
  }
});

test('Slice A explicit removal requires source confirmation and keeps saved text and unrelated note', () => {
  const row = {...saved, Sleep_Hours:7, Mind_Note_Text:'Retain this note'};
  const a = setup({daily:JSON.stringify([row]),confirm:(_,n)=>n===2});
  a.run('appState.sleepHours="";appState.selectedState.sleep="";appState.waterMl=750');
  a.generate();
  a.writes.length=0;
  a.press('saveDailyLog');
  assert.deepEqual(a.writes, []);
  assert.equal(a.confirmations.length, 0);
  a.press('saveTodayFromStepOne');
  assert.match(a.confirmations[0], /Water/);
  assert.match(a.confirmations[0], /remove saved entries.*\nSleep/);
  assert.deepEqual(a.writes, []);
  assert.deepEqual(a.daily(), [row]);
  a.press('saveTodayFromStepOne');
  const after=a.daily()[0];
  assert.equal(after.Sleep_Hours,'');
  assert.equal(after.Water_ml,750);
  assert.equal(after.Mind_Note_Text,row.Mind_Note_Text);
  assert.equal(after.Reflection_Text,saved.Reflection_Text);
  assert.equal(after.Reflection_Root,saved.Reflection_Root);
});

test('Slice A combined save names all groups, protects cancellation and failure, then commits signed reading', () => {
  const a=setup({confirm:(_,n)=>n>1});
  a.run('appState.waterMl=750;appState.mindNoteText="Sample";setActiveView("reflection")');
  a.generate();
  const text=a.text();
  assert.match(a.node('#readingAlignmentText').textContent,/Water.*Mind Note/);
  a.writes.length=0;
  a.press('saveDailyLog');
  assert.match(a.confirmations[0],/Water.*Mind Note/);
  assert.deepEqual(a.writes,[]);
  assert.deepEqual(a.daily(),[saved]);
  a.failures.write='mindfulHealthDailyLog';
  a.press('saveDailyLog');
  assert.deepEqual(a.daily(),[saved]);
  assert.equal(a.text(),text);
  assert.equal(a.status(),a.run('t("dailyLogSaveFailed")'));
  a.failures.write=null;
  a.press('saveDailyLog');
  const row=a.daily()[0];
  assert.equal(row.Date,date);
  assert.equal(row.Water_ml,750);
  assert.equal(row.Mind_Note_Text,'Sample');
  assert.equal(row.Reflection_Text,text);
  assert.equal(row.Reflection_Root,'hydration');
  assert.equal(a.draft().reflectionProvenance.root.root,'hydration');
  assert.equal(a.draft().reflectionProvenance.text,text);
  assert.match(a.status(),/Reflection saved/);
  assert.equal(a.node('#readingAlignment').hidden,true);
});

test('Slice A rejects duplicate owners and discloses unverified restored text', () => {
  const a=setup({daily:JSON.stringify([saved,saved])});
  a.generate();
  a.writes.length=0;
  for (const action of ['saveDailyLog','saveTodayFromStepOne','saveTodayFromStepTwo']) {
    a.press(action);
    assert.match(a.status(),/Multiple entries/);
    assert.deepEqual(a.writes,[]);
  }
  const b=setup({values:{[draftKey]:JSON.stringify({date,waterMl:250,generatedReflection:saved.Reflection_Text})}});
  b.run('setActiveView("reflection");updateReflectionStatus()');
  assert.match(b.node('#readingAlignmentText').textContent,/unverified/);
  b.press('saveDailyLog');
  assert.equal(b.daily()[0].Reflection_Root,'hydration');
  assert.equal(b.daily()[0].Reflection_Text,saved.Reflection_Text);
  assert.match(b.status(),/Earlier text saved/);
});

test('Slice A peer replacement during confirmation pauses before staging either write', () => {
  const peer = [{...saved, Mind_Note_Text:'Newer entry'}];
  const a = setup({confirm:()=>{
    a.values.set('mindfulHealthDailyLog', JSON.stringify(peer));
    return true;
  }});
  a.generate();
  a.writes.length=0;
  a.press('saveDailyLog');
  assert.deepEqual(a.daily(),peer);
  assert.deepEqual(a.writes,[]);
  assert.equal(a.status(),a.run('t("dailyLogChanged")'));
});

test('Slice A preserves zero sleep and checks the reading separately when the form matches the log again', () => {
  const row={...saved,Sleep_Hours:0};
  const a=setup({daily:JSON.stringify([row])});
  a.run('appState.waterMl=500');
  a.generate();
  a.run('appState.waterMl=250;setActiveView("reflection")');
  assert.match(a.node('#readingAlignmentText').textContent,/earlier information/);
  assert.doesNotMatch(a.node('#readingAlignmentText').textContent,/Form differs/);
  assert.equal(a.node('#reviewSaveSources').dataset.group,'hydration');
  a.run('appState.sleepHours="";appState.selectedState.sleep=""');
  a.generate();
  a.writes.length=0;
  a.press('saveDailyLog');
  assert.deepEqual(a.writes,[]);
  assert.deepEqual(a.daily(),[row]);
  a.run('appState.sleepHours=0;appState.waterMl=750');
  a.press('saveTodayFromStepOne');
  assert.equal(a.text(),'');
  assert.equal(a.daily()[0].Reflection_Text,saved.Reflection_Text);
  assert.equal(a.daily()[0].Sleep_Hours,0);
  a.generate();
  a.press('saveDailyLog');
  assert.match(a.daily()[0].Reflection_Text,/750/);
  assert.equal(a.daily()[0].Reflection_Text,a.text());
  assert.equal(a.daily()[0].Water_ml,750);
});

test('Reading space separates ordinary retention from integrity and describes both on Save', () => {
  const html = fs.readFileSync(require.resolve('../index.html'), 'utf8');
  assert.ok(html.indexOf('id="readingAlignment"') < html.indexOf('id="reflectionPreviewText"'));
  assert.ok(html.indexOf('class="reflection-save-action"') < html.indexOf('id="reflectionSaveStatus"'));
  const app = setup({ daily: JSON.stringify([{ Date: date, Water_ml: 500 }]) });
  app.run('setActiveView("reflection")');
  app.generate();
  const status = app.node('#reflectionSaveStatus');
  const panel = app.node('#readingAlignment');
  const save = app.node('#saveDailyLog');
  assert.equal(panel.hidden, true);
  assert.match(status.textContent, /unsaved/);
  assert.equal(status.attributes['aria-live'], 'polite');
  assert.equal(save.attributes['aria-describedby'], 'reflectionSaveBehavior reflectionSaveStatus');
  const before = [...app.values];
  app.writes.length = 0;
  app.run('updateReflectionStatus(); updateReflectionStatus()');
  assert.deepEqual(app.writes, []);
  assert.deepEqual([...app.values], before);
  app.failures.write = 'mindfulHealthDailyLog';
  app.press('saveDailyLog');
  assert.equal(app.status(), app.run('t("dailyLogSaveFailed")'));
  assert.match(status.textContent, /unsaved/);
  assert.equal(app.daily()[0].Reflection_Text, undefined);
  app.failures.write = null;
  app.press('saveDailyLog');
  assert.match(status.textContent, /in Daily Log/);
  assert.equal(status.attributes['aria-live'], 'off');
  assert.equal(app.daily()[0].Reflection_Text, app.text());
  const savedRow = app.daily();
  const restored = app.reload();
  restored.run('setActiveView("reflection")');
  assert.match(restored.node('#reflectionSaveStatus').textContent, /in Daily Log/);
  select(restored, 'sleep_recovery');
  assert.match(restored.node('#reflectionSaveStatus').textContent, /in Daily Log/);
  restored.generate();
  assert.match(restored.node('#reflectionSaveStatus').textContent, /unsaved/);
  restored.run('appState.waterMl=750; updateReflectionStatus()');
  assert.match(restored.node('#readingAlignmentText').textContent, /Water.*\n.*earlier/);
  assert.match(restored.node('#reflectionSaveStatus').textContent, /unsaved/);
  assert.equal(restored.node('#saveDailyLog').attributes['aria-describedby'],
    'reflectionSaveBehavior readingAlignmentText reflectionSaveStatus');
  restored.press('clearReflection');
  assert.equal(restored.node('#reflectionSaveStatus').textContent, '');
  assert.equal(restored.node('#readingAlignment').hidden, true);
  assert.deepEqual(restored.daily(), savedRow);
});

test('Historical restored text can be retained while its source remains unverified', () => {
  const row = { ...saved, Date: '2026-10-30' };
  const app = setup({daily: JSON.stringify([row])});
  app.run('setRecordingDate("2026-10-30"); restoreCurrentFormFromDailyLog(); setActiveView("reflection")');
  assert.match(app.node('#readingAlignmentText').textContent, /unverified/);
  assert.match(app.node('#reflectionSaveStatus').textContent, /in Daily Log/);
  assert.equal(app.text(), row.Reflection_Text);
  assert.deepEqual(app.daily(), [row]);
  app.run('setRecordingDate("2026-11-01"); updateReflectionStatus()');
  assert.equal(app.node('#reflectionSaveStatus').textContent, '');
  assert.equal(app.node('#readingAlignment').hidden, true);
});

test('Only an explicit completed generation reveals the reading and Save during reveal retains all words', () => {
  const app = setup({daily:'[]'});
  const preview = app.node('#reflectionPreviewText');
  const classes = new Set();
  preview.classList = {
    toggle(name, active) { if (active) classes.add(name); else classes.delete(name); },
    remove(name) { classes.delete(name); }
  };
  app.run('appState.waterMl=500;setActiveView("reflection")');
  app.press('generateReflection');
  assert.equal(classes.has('is-revealed'),false);
  app.finish();
  assert.equal(classes.has('is-revealed'),true);
  const text = app.text();
  const provenance = app.draft().reflectionProvenance;
  app.run('updateReadingAlignment()');
  assert.equal(classes.has('is-revealed'),true);
  app.press('saveDailyLog');
  assert.equal(app.daily()[0].Reflection_Text,text);
  assert.equal(app.daily()[0].Reflection_Root,provenance.root.root);
  assert.deepEqual(app.draft().reflectionProvenance,provenance);
  app.render();
  assert.equal(classes.has('is-revealed'),false);
  app.run('setActiveView("today");setActiveView("reflection")');
  assert.equal(classes.has('is-revealed'),false);
  assert.equal(app.run('fullCalls'),1);
});

test('Reduced motion has no presentation wait or reveal class', () => {
  const app = setup();
  app.context.window.matchMedia = () => ({matches:true});
  const classes = new Set();
  app.node('#reflectionPreviewText').classList.toggle = (name, active) => {
    if (active) classes.add(name); else classes.delete(name);
  };
  app.run('setActiveView("reflection")');
  assert.equal(app.run('getReflectionGenerationDelay()'),0);
  app.press('generateReflection');
  app.finish();
  assert.equal(classes.has('is-revealed'),false);
  assert.equal(app.text(),app.draft().reflectionProvenance.text);
});

test('Paragraph reveal retains Unicode and original separators with bounded staggering', () => {
  const app = setup();
  const parts = [];
  const delays = [];
  app.context.document.createDocumentFragment = () => ({append: part => parts.push(part)});
  app.context.document.createElement = () => ({style:{setProperty(key,value) { delays.push(value); }}});
  const text = 'น้ำหอม 🌿\n\n今天。\n\nA pause.\n\n🩵\n\n👩‍👩‍👧‍👦';
  app.run('renderReflectionPreviewText(document.querySelector("#reflectionPreviewText"),'+JSON.stringify(text)+')');
  assert.equal(parts.map(p=>typeof p === 'string' ? p : p.textContent).join(''),text);
  assert.deepEqual(delays,['0ms','140ms','280ms','280ms','280ms']);
});

test('B1 an older signed reading survives preference changes and reload until explicit regeneration and Save', async () => {
  const key = 'mhb_user_intention_profile_v1';
  const app = setup({language:'th',daily:'[]',values:{
    [key]:JSON.stringify({schemaVersion:'1.0', displayName:'Toon',addressStyle:'senior_name',preferredTone:'gentle'})
  }});
  app.run('appState.waterMl=1000;setActiveView("reflection")');
  app.generate();
  const old = 'พี่ Toonคะ บันทึกน้ำไว้ 1,000 มล. นะคะ 🩵';
  // Substitute the earlier release's signed words without changing its evidence or tuple.
  const draft = app.draft();
  draft.generatedReflection = old;
  draft.reflectionProvenance.text = old;
  draft.reflectionProvenance.display = old;
  app.values.set(draftKey, JSON.stringify(draft));
  const restored = app.reload();
  restored.render();
  assert.equal(restored.preview(),old);
  restored.press('saveDailyLog');
  const committed = restored.values.get('mindfulHealthDailyLog');
  restored.values.set(key,JSON.stringify({schemaVersion:'1.0',displayName:'ตูน',addressStyle:'polite_name'}));
  const changed = restored.reload();
  changed.run('setActiveView("reflection")');
  changed.render();
  assert.equal(changed.text(),old);
  assert.deepEqual(changed.draft().reflectionProvenance,draft.reflectionProvenance);
  assert.equal(changed.values.get('mindfulHealthDailyLog'),committed);
  assert.equal(changed.run('fullCalls'),0);
  const sheets = await exportSheets(changed);
  assert.equal(sheets.Reflections.rows[0].Reflection_Text,old);
  changed.press('clearReflection');
  changed.press('generateReflection');
  changed.finish();
  assert.match(changed.text(),/คุณตูน คะ/);
  assert.equal(changed.values.get('mindfulHealthDailyLog'),committed);
  assert.deepEqual(changed.draft().reflectionProvenance.source,draft.reflectionProvenance.source);
  changed.press('saveDailyLog');
  const next = await exportSheets(changed);
  assert.equal(next.Reflections.rows[0].Reflection_Text,changed.text());
  assert.equal(changed.daily()[0].Reflection_Text,changed.text());
  assert.equal(changed.daily()[0].Reflection_Root,'hydration');
});

test('LP-2A keeps a stale reading separate from a matching form and gives rejection priority over a match', () => {
  const app = setup({ daily: JSON.stringify([saved]) });
  app.run('appState.waterMl=500;setActiveView("reflection")');
  app.generate();
  app.run('appState.waterMl=250;updateReflectionStatus();updateLivingPresence()');
  assert.match(app.node('#readingAlignmentText').textContent, /earlier information/);
  assert.equal(app.node('#livingPresence').dataset.state, 'matched');
  assert.equal(app.node('#livingPresenceSave').hidden, true);
  const before = [...app.values];
  app.writes.length = 0;
  app.press('saveDailyLog');
  assert.deepEqual(app.writes, []);
  assert.deepEqual([...app.values], before);
  assert.equal(app.node('#livingPresence').dataset.state, 'integrity');
  assert.equal(app.node('#livingPresenceHeart').hidden, true);
  assert.match(app.text(), /500/);
  app.run('setActiveView("today")');
  assert.equal(app.node('#livingPresence').dataset.state, 'integrity');
});

test('LP-2A a successful reading-only Save does not announce a new source save', () => {
  const app = setup({ daily: JSON.stringify([saved]) });
  app.run('setActiveView("reflection")');
  app.generate();
  const text = app.text();
  app.press('saveDailyLog');
  assert.equal(app.daily()[0].Reflection_Text, text);
  assert.equal(app.daily()[0].Water_ml, saved.Water_ml);
  assert.equal(app.node('#livingPresence').dataset.state, 'matched');
  assert.equal(app.node('#livingPresenceAnnouncement').textContent, '');
  assert.equal(app.node('#livingPresenceSave').hidden, true);
});
