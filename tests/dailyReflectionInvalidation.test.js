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
  context.document.createDocumentFragment = () => ({ append: span => paragraphs.push(span.textContent) });
  context.document.createElement = () => ({ style: { setProperty() {} } });
  node('#reflectionPreviewText').append = () => {};
  context.setTimeout = callback => { app.finish = callback; return 1; };
  context.clearTimeout = () => { app.finish = null; };
  run(`bindEvents();
    let fullCalls = 0, displayCalls = 0;
    const full = buildReflection, display = buildReflectionDisplay;
    buildReflection = () => { fullCalls++; return full(); };
    buildReflectionDisplay = () => { displayCalls++; return display(); };
    setSelectedReflectionRoot("hydration");`);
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
      const app = setup({ language, daily: JSON.stringify(history) });
      app.run('setSelectedReflectionRoot("auto")');
      assert.equal(app.run("getPreviousLogContinuityCue(buildSignals().continuity.rows).key"), cue);
      app.generate();
      const body = app.run(`t("lowDataReflection.${cue}")`).replace(/^สวัสดีค่ะ\s*/, "");
      assert.ok(app.text().includes(body));
      assert.ok(app.preview().includes(body));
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
  assert.equal(app.run("buildLowDataNuTuenSaiReflection(buildSignals())"), app.run('t("lowDataReflection.thinData")'));
  app.run('appState.activities = ["แบดมินตัน"]; appState.sleepHours = 7');
  assert.equal(app.run("buildLowDataNuTuenSaiReflection(buildSignals())"), "");
});

test('only the Orb calls the composers, with a frozen display until a changed source is saved', () => {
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
    assert.equal(node('#generateReflection').textContent, run('t("reflectToday")'));
    assert.equal(run('selectedReflectionRoot'), 'hydration');
    assert.equal(run('fullCalls + displayCalls'), 2);
    assert.equal(app.daily()[0].Water_ml, 750);
    assert.equal(app.daily()[0].Reflection_Text, saved.Reflection_Text);
    assert.equal(app.draft().generatedReflection, '');
    assert.equal(run('loadState().generatedReflection'), '');
    run('setActiveView("today"); setActiveView("reflection"); refreshRecordingDate()');
    assert.equal(app.text(), '');
    app.generate();
    assert.notEqual(app.text(), original);
    assert.equal(run('fullCalls + displayCalls'), 4);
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
    assert.equal(app.run('fullCalls + displayCalls'), 2);
    if (change.includes('mindNoteText')) assert.equal(app.daily()[0].Mind_Note_Text, 'Synthetic note');
  }
});

test('unnamed Thai readings retain their original line breaks and duplicate lines before the closing', () => {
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
  assert.equal(run('fullCalls + displayCalls'), 2);
  assert.deepEqual(app.draft().reflectionProvenance, provenance);
  assert.equal(app.daily()[0].Reflection_Text, original[1]);
  assert.deepEqual(app.reload().draft().reflectionProvenance, provenance);
  run('clearGeneratedReflection()');
  app.generate();
  const closing = node('#intentionTonePreview').textContent.split('\n')[0].replace('รายวัน · ', '');
  for (const [index, output] of [app.preview(), app.text()].entries()) {
    assert.equal(output, original[index].replace(/ 🩵$/, '') + '\n\n' + closing);
  }
  const repeated = 'บันทึก\n\nบันทึก\nบันทึก';
  assert.equal(run('personalizeReflectionOutput(' + JSON.stringify(repeated) + ')'),
    repeated + '\n\n' + closing);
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
  assert.equal(app.daily()[0].Water_ml, 500);
  assert.equal(app.daily()[0].Reflection_Text, saved.Reflection_Text);
  assert.equal(app.daily()[0].Reflection_Root, saved.Reflection_Root);
  assert.equal(app.text(), '');
  assert.equal(app.run('fullCalls + displayCalls'), 2);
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
  assert.equal(app.run('fullCalls + displayCalls'), 2);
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
    assert.equal(app.run('fullCalls + displayCalls'), 2);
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
    assert.equal(app.run('fullCalls + displayCalls'), 2);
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
  assert.equal(app.run('fullCalls + displayCalls'), 2);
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
  assert.equal(restored.node('#generateReflection').textContent, 'Reflect');
  assert.equal(restored.draft().reflectionProvenance, undefined);
  assert.equal(restored.reload().text(), '');
  assert.equal(restored.daily()[1].Water_ml, 750);
  assert.equal(restored.daily()[1].Reflection_Text, saved.Reflection_Text);
  assert.equal(restored.daily()[0].Reflection_Text, earlier.Reflection_Text);
  assert.equal(restored.daily()[0].Water_ml, earlier.Water_ml);
  assert.equal(restored.run('fullCalls + displayCalls'), 0);
  restored.generate();
  assert.notEqual(restored.text(), first);
  assert.equal(restored.run('fullCalls + displayCalls'), 2);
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
  assert.equal(restored.run('fullCalls + displayCalls'), 2);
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
    assert.equal(app.run('fullCalls + displayCalls'), 4);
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
