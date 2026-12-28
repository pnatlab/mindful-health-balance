const test = require("node:test");
const assert = require("node:assert/strict");
const { setup } = require("./helpers/awarenessProfile");
const { key, createStore } = require("../js/awarenessPreferences");
const { copy } = require("../js/awarenessProfile");

const profileKey = "mhb_user_intention_profile_v1";
const logKey = "mindfulHealthDailyLog";
const legacyAuto = { schemaVersion: 1, policyVersion: "0.1", mode: "auto", revision: 1 };
const auto = { ...legacyAuto, reflectionConsent: true };
const custom = {
  ...auto, mode: "custom",
  custom: { water: { choice: "target", targetMl: 2000 }, load: { choice: "app" } }
};
const saved = record => ({ values: { [key]: JSON.stringify(record) } });
const inUse = (labels, mode) => labels.activeMode.replace("{mode}", labels[mode]);

function chooseCustom(f) {
  f.mode("custom");
  f.node("#awWater").checked = true;
  f.node("#awChoice").value = "target";
  f.node("#awTarget").value = "2000";
  f.node("#awLoad").checked = true;
  f.change();
}

test("new and existing profiles start Off and only the dedicated Save establishes consent", () => {
  for (const values of [{}, { [profileKey]: '{"displayName":"Synthetic"}' }]) {
    const f = setup("en", { values });
    const before = [...f.values];
    assert.equal(f.profile.effective().mode, "off");
    assert.equal(f.statusText(), [copy.en.missing, inUse(copy.en, "off")].join("\n"));
    f.mode("auto");
    assert.equal(f.profile.effective().mode, "off");
    assert.equal(f.statusText(), [copy.en.dirty, inUse(copy.en, "off")].join("\n"));
    assert.deepEqual([...f.values], before);
    assert.deepEqual(f.writes, []);
    f.click("awSave");
    assert.deepEqual(JSON.parse(f.values.get(key)), auto);
    assert.equal(f.profile.effective().mode, "auto");
    assert.equal(f.statusText(), [copy.en.saved, inUse(copy.en, "auto")].join("\n"));
    assert.equal(f.node("#awSave").disabled, true);
    f.click("awSave");
    assert.deepEqual(f.writes, [key]);
    assert.equal(f.values.get(profileKey), values[profileKey]);
    assert.equal(setup("en", saved(auto)).profile.effective().mode, "auto");
  }
});

test("localized status separates the action from the confirmed mode, including a failed change", () => {
  for (const language of ["th", "en", "zh"]) {
    const labels = copy[language];
    const f = setup(language, saved(auto));
    assert.equal(f.statusText(), inUse(labels, "auto"));
    chooseCustom(f);
    assert.equal(f.statusText(), [labels.dirty, inUse(labels, "auto")].join("\n"));
    f.failures.write = key;
    f.click("awSave");
    assert.equal(f.statusText(), [labels.failed, inUse(labels, "auto")].join("\n"));
    f.failures.write = null;
    f.click("awSave");
    assert.equal(f.statusText(), [labels.saved, inUse(labels, "custom")].join("\n"));
    f.mode("off");
    f.values.set(key, JSON.stringify({ ...legacyAuto, mode: "off", revision: 3 }));
    f.listeners.storage({ key });
    assert.equal(f.statusText(), [labels.conflict, inUse(labels, "off")].join("\n"));
    assert.equal(f.node("#awSave").disabled, true);
  }
});

test("Custom survives reload, discard restores saved fields and Off retains only the last confirmed choices", () => {
  const f = setup();
  chooseCustom(f);
  f.click("awSave");
  assert.deepEqual(JSON.parse(f.values.get(key)), custom);
  const next = setup("en", saved(custom));
  assert.equal(next.node("#awTarget").value, "2000");
  assert.equal(next.node("#awLoad").checked, true);
  assert.equal(next.profile.effective().comparisons[0].threshold, 2000);
  next.node("#awTarget").value = "2500";
  next.change();
  assert.equal(next.profile.effective().comparisons[0].threshold, 2000);
  next.click("awDiscard");
  assert.equal(next.node("#awTarget").value, "2000");
  assert.deepEqual(next.writes, []);
  next.node("#awTarget").value = "3000";
  next.change();
  next.mode("off");
  next.click("awSave");
  assert.equal(next.profile.effective().mode, "off");
  const off = JSON.parse(next.values.get(key));
  assert.deepEqual(off, { ...legacyAuto, custom: custom.custom, revision: 2, mode: "off" });
  const reloaded = setup("en", saved(off));
  reloaded.mode("custom");
  assert.equal(reloaded.node("#awTarget").value, "2000");
  assert.equal(reloaded.profile.effective().mode, "off");
  reloaded.click("awForget");
  assert.equal(reloaded.values.has(key), false);
  assert.equal(reloaded.node("#awTarget").value, "");
  assert.equal(reloaded.node("#awLoad").checked, false);
  assert.equal(reloaded.profile.effective().mode, "off");
  assert.ok(reloaded.statusText().includes(copy.en.forgotten));
});

test("invalid Custom, unsupported domains and malformed storage fail closed without automatic repair", () => {
  for (const raw of ["{broken", "null", "[]", JSON.stringify({ ...auto, revision: 0 }),
    JSON.stringify({ ...auto, revision: undefined }), JSON.stringify({ ...auto, schemaVersion: 2 }),
    JSON.stringify({ ...auto, mode: "other" }), JSON.stringify({ ...auto, policyVersion: undefined }),
    JSON.stringify({ ...custom, custom: {} }), JSON.stringify({ ...custom, custom: { mind: { choice: "app" } } }),
    JSON.stringify({ ...auto, mode: "off", custom: { caffeine: { choice: "app" } } }),
    JSON.stringify({ ...auto, reflectionConsent: "true" }), JSON.stringify({ ...auto, reflectionConsent: false }),
    JSON.stringify({ ...auto, extra: 1 }), JSON.stringify({ ...custom, custom: { water: { choice: "target", targetMl: 501 } } })]) {
    const f = setup("en", { values: { [key]: raw } });
    assert.equal(f.profile.effective().mode, "off");
    assert.ok(f.statusText().includes(copy.en.invalidStored));
    f.mode("auto");
    assert.equal(f.node("#awSave").disabled, true);
    f.click("awSave");
    assert.equal(f.values.get(key), raw);
    assert.deepEqual(f.writes, []);
    f.click("awForget");
    assert.equal(f.values.has(key), false);
  }
  const f = setup();
  f.mode("custom");
  f.click("awSave");
  assert.deepEqual(f.writes, []);
  chooseCustom(f);
  f.node("#awTarget").value = "0";
  f.change();
  f.click("awSave");
  assert.deepEqual(f.writes, []);
});

test("a changed policy version preserves a reviewable draft but needs explicit reconfirmation", () => {
  for (const language of ["th", "en", "zh"]) {
    const old = { ...custom, policyVersion: "0.0" };
    const f = setup(language, saved(old));
    assert.equal(f.profile.effective().mode, "off");
    assert.equal(f.node("#awTarget").value, "2000");
    assert.equal(f.statusText(), [copy[language].review, inUse(copy[language], "off")].join("\n"));
    assert.deepEqual(f.writes, []);
    f.click("awSave");
    assert.deepEqual(JSON.parse(f.values.get(key)), { ...custom, revision: 2 });
    assert.equal(f.profile.effective().mode, "custom");
    assert.ok(f.statusText().includes(copy[language].saved));
  }
});

test("quota, blocked writes, ignored writes and removals preserve the confirmed preference", () => {
  for (const failure of ["write", "ignore"]) {
    const f = setup("en", saved(auto));
    chooseCustom(f);
    f.failures[failure] = key;
    f.click("awSave");
    assert.equal(f.profile.effective().mode, "auto");
    assert.equal(f.node("#awTarget").value, "2000");
    assert.ok(f.statusText().includes(copy.en.failed));
    assert.ok(!f.statusText().includes(copy.en.saved));
    assert.deepEqual(JSON.parse(f.values.get(key)), auto);
    f.failures[failure] = null;
    f.click("awSave");
    assert.equal(f.profile.effective().mode, "custom");
  }
  const f = setup("en", saved(custom));
  f.failures.write = key;
  f.click("awForget");
  assert.ok(f.statusText().includes(copy.en.removeFailed));
  assert.equal(f.profile.effective().mode, "custom");
  assert.deepEqual(JSON.parse(f.values.get(key)), custom);
  f.failures.write = null;
  f.click("awForget");
  assert.equal(f.values.has(key), false);
});

test("unavailable reads and failed verification never report success or activate an uncertain write", () => {
  const f = setup("en", saved(auto));
  f.failures.read = key;
  f.profile.refresh();
  assert.equal(f.profile.effective().mode, "off");
  assert.ok(f.statusText().includes(copy.en.unavailable));
  f.failures.read = null;
  f.click("awDiscard");
  assert.equal(f.profile.effective().mode, "auto");
  chooseCustom(f);
  const write = f.storage.setItem;
  f.storage.setItem = (name, value) => {
    write(name, value);
    f.failures.read = key;
  };
  f.click("awSave");
  assert.equal(f.profile.effective().mode, "off");
  assert.ok(f.statusText().includes(copy.en.unavailable));
  assert.ok(!f.statusText().includes(copy.en.saved));
  assert.equal(f.node("#awTarget").value, "2000");
  f.failures.read = null;
  f.click("awDiscard");
  assert.equal(f.profile.effective().mode, "custom");
  const store = createStore(() => { throw Error("blocked"); });
  assert.equal(store.read().status, "unavailable");
});

test("clean external updates refresh the controls and dirty updates preserve the draft until discard", () => {
  const f = setup("en", saved(auto));
  f.values.set(key, JSON.stringify({ ...custom, revision: 2 }));
  f.listeners.storage({ key: "unrelated" });
  assert.equal(f.profile.effective().mode, "auto");
  f.listeners.storage({ key });
  assert.equal(f.profile.effective().mode, "custom");
  assert.equal(f.node("#awTarget").value, "2000");
  f.node("#awTarget").value = "2500";
  f.change();
  f.values.set(key, JSON.stringify({ ...legacyAuto, mode: "off", revision: 3 }));
  f.listeners.storage({ key });
  assert.equal(f.profile.effective().mode, "off");
  assert.equal(f.node("#awTarget").value, "2500");
  assert.ok(f.statusText().includes(copy.en.conflict));
  assert.equal(f.node("#awSave").disabled, true);
  f.click("awSave");
  f.click("awDiscard");
  assert.equal(f.node("#awTarget").value, "");
  assert.equal(f.radios[0].checked, true);
  f.values.set(key, "{broken");
  f.listeners.storage({ key });
  assert.equal(f.profile.effective().mode, "off");
  assert.ok(f.statusText().includes(copy.en.invalidStored));
  f.values.delete(key);
  f.listeners.storage({ key: null });
  assert.equal(f.statusText(), [copy.en.missing, inUse(copy.en, "off")].join("\n"));
  assert.deepEqual(f.writes, []);
});

test("stale Save and Forget recheck the exact stored bytes even before a storage event arrives", () => {
  for (const action of ["awSave", "awForget"]) {
    const f = setup("en", saved(auto));
    chooseCustom(f);
    const replacement = JSON.stringify({ ...legacyAuto, mode: "off" });
    f.values.set(key, replacement);
    f.click(action);
    assert.equal(f.values.get(key), replacement);
    assert.deepEqual(f.writes, []);
    assert.equal(f.profile.effective().mode, "off");
    assert.ok(f.statusText().includes(copy.en.conflict));
    assert.equal(f.node("#awTarget").value, "2000");
  }
});

test("Profile actions and awareness changes stay independent from the existing reading and provenance", () => {
  const f = setup("th", { values: { [profileKey]: '{"displayName":"เมฆ","preferredTone":"concise"}' } });
  f.run('appState.generatedReflection = "Synthetic text"; appState.reflectionProvenance = {version:1,kind:"generated",text:appState.generatedReflection,display:"Synthetic display",source:dailyReflectionSource()}');
  const before = f.run("JSON.stringify(appState)");
  const name = f.values.get(profileKey);
  chooseCustom(f);
  f.click("awSave");
  assert.equal(f.values.get(profileKey), name);
  assert.equal(f.run("JSON.stringify(appState)"), before);
  const preference = f.values.get(key);
  f.click("clearIntentionProfile");
  assert.equal(f.values.get(key), preference);
  f.click("awForget");
  assert.equal(f.values.has(key), false);
  assert.equal(f.values.has(profileKey), true);
  assert.equal(f.run("JSON.stringify(appState)"), before);
});

test("full Profile deletion covers awareness, verifies removal first and reports partial failure", () => {
  const f = setup("en", saved(auto));
  assert.equal(f.node("#intentionProfileDataActions").hidden, false);
  f.click("deleteEntireIntentionProfile");
  assert.equal(f.values.has(key), false);
  assert.equal(f.node("#intentionProfileDataActions").hidden, true);
  const values = { ...saved(auto).values, [profileKey]: '{"displayName":"Synthetic"}' };
  const blocked = setup("en", { values });
  blocked.failures.write = key;
  blocked.click("deleteEntireIntentionProfile");
  assert.equal(blocked.values.get(profileKey), values[profileKey]);
  assert.equal(blocked.values.get(key), values[key]);
  const partial = setup("en", { values });
  partial.failures.write = profileKey;
  partial.click("deleteEntireIntentionProfile");
  assert.equal(partial.values.has(key), false);
  assert.equal(partial.values.get(profileKey), values[profileKey]);
  assert.equal(partial.node("#intentionProfileStatus").textContent, partial.run('t("profileDeletePartial")'));
});

test("the synthetic Excel import and Profile projection never transfer awareness preferences", () => {
  for (const values of [{}, saved(custom).values]) {
    const book = { Sheets: {
      Daily_Log: { rows: [{ Date: "2026-11-03", Water_ml: 900 }] },
      User_Intention_Profile: { headers: ["Profile_Schema_Version", "Display_Name"],
        rows: [{ Profile_Schema_Version: "1.0", Display_Name: "Synthetic" }] },
      Awareness: { rows: [auto] }
    } };
    const f = setup("en", { values, book, daily: '[{"Date":"2026-11-01","Water_ml":1000}]' });
    f.allowLogForImport();
    f.import();
    assert.equal(f.daily()[0].Date, "2026-11-03");
    assert.equal(JSON.parse(f.values.get(profileKey)).displayName, "Synthetic");
    assert.equal(f.values.get(key), values[key]);
    assert.ok(!f.writes.includes(key));
    assert.equal(f.profile.effective().mode, values[key] ? "custom" : "off");
    const exported = f.run("buildUserIntentionProfileExportRow(getSavedUserIntentionProfileForExport().profile)");
    assert.doesNotMatch(JSON.stringify(exported), /awareness|targetMl|policyVersion|custom"/i);
    assert.doesNotMatch(f.values.get(logKey), /awareness|targetMl|policyVersion|custom"/i);
  }
});
