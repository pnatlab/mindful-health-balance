const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { setup, html } = require("./helpers/awarenessProfile");
const { key } = require("../js/awarenessPreferences");
const engine = require("../js/yesterdayContext");
const surface = require("../js/yesterdaySurface");

const logKey = "mindfulHealthDailyLog";
const date = "2026-10-31";
const row = { Date: date, Water_ml: 1250, Load_Score: 6, Reflection_Text: "Synthetic history" };
const legacy = { schemaVersion: 1, policyVersion: "0.1", mode: "auto", revision: 1 };
const auto = { ...legacy, reflectionConsent: true };
const custom = { ...auto, mode: "custom", custom: { water: { choice: "target", targetMl: 2000 } } };
const load = { ...custom, custom: { load: { choice: "app" } } };

function fixture(preference, rows = [row], options = {}) {
  const values = preference ? { [key]: JSON.stringify(preference) } : {};
  const app = setup(options.language, { values, daily: JSON.stringify(rows), ...options });
  app.allowLogForImport();
  const { node, context, run } = app;
  const panel = node("#yesterdayContext");
  panel.ownerDocument = context.document;
  panel.hidden = true;
  panel.querySelector = node;
  const details = node("details");
  details.open = false;
  details.querySelector = node;
  for (const id of ["#yesterdayFacts", "#yesterdayExplanation"]) {
    const element = node(id);
    element.replaceChildren = () => { element.children = []; };
    element.append = child => element.children.push(child);
  }
  context.document.createElement = tag => ({
    tag, children: [], append(child) { this.children.push(child); }, setAttribute() {}
  });
  let reads = 0, evaluations = 0;
  const read = context.getDailyLogStorageState;
  context.getDailyLogStorageState = () => { reads++; return read(); };
  context.window.MHBYesterdayContext = {
    evaluateYesterdayContext(input) { evaluations++; return engine.evaluateYesterdayContext(input); }
  };
  context.window.MHBYesterdaySurface = surface;
  const open = () => run('setActiveView("reflection")');
  const refresh = () => run("refreshYesterdaySurface()");
  const facts = () => (node("#yesterdayFacts").children || []).map(item => item.children[1].textContent);
  const explanation = () => app.lines("yesterdayExplanation").join("\n");
  const replace = records => {
    app.values.set(logKey, JSON.stringify(records));
    refresh();
  };
  return { ...app, open, refresh, facts, explanation, replace, panel, details, reads: () => reads, evaluations: () => evaluations };
}

test("the hidden strip precedes the heading and sits outside the Orb and its live region", () => {
  const start = html.indexOf('data-view-panel="reflection"');
  const strip = html.indexOf('id="yesterdayContext"');
  assert.ok(start < strip && strip < html.indexOf('id="reflectionViewTitle"'));
  assert.ok(strip < html.indexOf('id="reflectionPreview"'));
  const markup = html.slice(strip, html.indexOf("</aside>", strip));
  assert.match(markup, /aria-labelledby="yesterdayTitle" hidden/);
  assert.match(markup, /<details>\s*<summary>/);
  assert.doesNotMatch(markup, /aria-live|<button|<input|<form/);
  const worker = fs.readFileSync(path.join(__dirname, "../sw.js"), "utf8");
  assert.ok(worker.includes('"./js/yesterdaySurface.js"'));
  assert.ok(html.indexOf("js/awarenessProfile.js") < html.indexOf("js/yesterdaySurface.js"));
});

test("inactive, incompatible and empty preferences exit before evaluation or a log read", () => {
  for (const preference of [null, legacy, { ...legacy, mode: "off" }, { ...auto, mode: "custom", custom: {} },
    { ...auto, policyVersion: "0.0" }, { ...auto, schemaVersion: 2 }, { ...auto, reflectionConsent: "true" }]) {
    const app = fixture(preference);
    app.open();
    assert.equal(app.panel.hidden, true);
    assert.equal(app.reads(), 0);
    assert.equal(app.evaluations(), 0);
    assert.deepEqual(app.writes, []);
  }
});

test("C.2 Auto and Custom are review drafts until a fresh dedicated Save confirms the surface", () => {
  for (const preference of [legacy, { ...legacy, mode: "custom", custom: custom.custom }]) {
    const app = fixture(preference);
    app.open();
    assert.equal(app.profile.effective().mode, "off");
    assert.equal(app.node("#awSave").disabled, false);
    assert.equal(app.values.get(key), JSON.stringify(preference));
    app.run('setActiveView("intention-profile")');
    app.click("awSave");
    assert.deepEqual(JSON.parse(app.values.get(key)), { ...preference, revision: 2, reflectionConsent: true });
    app.open();
    assert.equal(app.facts().length, preference.mode === "auto" ? 2 : 1);
    assert.equal(app.reads(), 1);
  }
});

test("only successful awareness Save changes the surface, including target, Off and Forget", () => {
  const app = fixture();
  app.mode("auto");
  app.open();
  assert.equal(app.panel.hidden, true);
  app.failures.write = key;
  app.click("awSave");
  app.refresh();
  assert.equal(app.reads(), 0);
  app.failures.write = null;
  app.click("awSave");
  app.refresh();
  assert.equal(app.facts().length, 2);
  app.mode("custom");
  app.node("#awWater").checked = true;
  app.node("#awChoice").value = "target";
  app.node("#awTarget").value = "2000";
  app.change();
  app.click("awSave");
  app.refresh();
  assert.match(app.facts()[0], /2,000 ml/);
  app.node("#awTarget").value = "2500";
  app.change();
  app.refresh();
  assert.match(app.facts()[0], /2,000 ml/);
  app.click("awSave");
  app.refresh();
  assert.match(app.facts()[0], /2,500 ml/);
  app.mode("off");
  app.click("awSave");
  app.refresh();
  assert.equal(app.panel.hidden, true);
  app.mode("auto");
  app.click("awSave");
  app.refresh();
  app.click("awForget");
  app.refresh();
  assert.equal(app.panel.hidden, true);
  assert.equal(app.values.has(key), false);
  assert.deepEqual(app.daily(), [row]);
});

test("water boundaries use inclusive Auto and strict personal comparisons with full displayed precision", () => {
  for (const [value, automatic, personal] of [
    [undefined, false, false], [0, false, false], [1250, true, true], [1500, true, true],
    [1501, false, true], [1800, false, true], [1999, false, true], [1999.9999, false, true], [2000, false, false]
  ]) {
    for (const [preference, visible] of [[auto, automatic], [custom, personal]]) {
      const app = fixture(preference, [{ Date: date, Water_ml: value }]);
      app.open();
      assert.equal(app.panel.hidden, !visible);
      if (visible) {
        assert.ok(app.facts()[0].includes(value.toLocaleString("en", { maximumSignificantDigits: 21 })));
        assert.match(app.explanation(), preference === auto ? /at or below 1,500 ml · MHB rule/ : /below 2,000 ml · Your target confirmed in Profile/);
      }
    }
  }
});

test("load-only and both-domain decisions preserve independent suppression and duplicate integrity", () => {
  const app = fixture(load);
  app.open();
  assert.equal(app.facts().length, 1);
  assert.match(app.explanation(), /at or above 6 app points · MHB rule/);
  for (const [score, visible] of [[5.99, false], [6, true], [7, true], [undefined, false], ["bad", false]]) {
    app.replace([{ ...row, Load_Score: score }]);
    assert.equal(app.panel.hidden, !visible);
  }
  app.values.set(key, JSON.stringify(auto));
  app.replace([row, row]);
  assert.equal(app.facts().length, 2);
  assert.match(app.facts()[0], /water/);
  assert.match(app.facts()[1], /load/);
  for (const Water_ml of [0, "invalid", 1450]) {
    app.replace([row, { ...row, Water_ml }]);
    assert.equal(app.facts().length, 1);
    assert.match(app.facts()[0], /load/);
  }
  app.replace([{ ...row, Load_Level: "Light Load" }]);
  assert.equal(app.facts().length, 1);
  assert.match(app.facts()[0], /water/);
  app.replace([{ ...row, Water_ml: 0, Load_Score: 5.99, Load_Level: "High Load" }]);
  assert.equal(app.panel.hidden, true);
});

test("an exact local predecessor is required, with factual historical copy and no gap or draft substitution", () => {
  const app = fixture(auto, [row, { ...row, Date: "2026-10-29" }]);
  app.open();
  assert.equal(app.node("time").dateTime, date);
  app.run('setRecordingDate("2026-10-30")');
  assert.equal(app.node("time").dateTime, "2026-10-29");
  assert.match(app.node("time").textContent, /Day before Oct 30, 2026 · Oct 29, 2026/);
  assert.equal(app.node("#yesterdayInvitation").textContent, "");
  app.run('setRecordingDate("2026-10-31"); appState.waterMl = 900');
  assert.equal(app.panel.hidden, true);
  const prior = app.reads();
  app.run('setRecordingDate("2026-11-02")');
  assert.equal(app.panel.hidden, true);
  assert.equal(app.reads(), prior);
  for (const [selected, previous] of [["2026-01-01", "2025-12-31"], ["2024-03-01", "2024-02-29"]]) {
    app.replace([{ ...row, Date: previous }]);
    app.run(`setRecordingDate("${selected}")`);
    assert.equal(app.node("time").dateTime, previous);
  }
});

test("midnight follows a clean date, hides an unresolved draft and leaves an explicit historical date pinned", () => {
  for (const state of ["clean", "dirty", "pinned"]) {
    const app = fixture(auto, [row, { ...row, Date: "2026-11-01", Water_ml: 1000 }]);
    app.open();
    if (state === "dirty") app.run("appState.waterMl = 450");
    if (state === "pinned") app.run('setRecordingDate("2026-11-01")');
    app.setNow("2026-11-02T12:00:00Z");
    app.run("refreshRecordingDate()");
    assert.equal(app.panel.hidden, state === "dirty");
    if (state === "clean") assert.equal(app.node("time").dateTime, "2026-11-01");
    if (state === "pinned") assert.equal(app.node("time").dateTime, date);
    if (state === "dirty") {
      assert.equal(app.run("recordingDateDecisionPending"), true);
      assert.equal(app.run("appState.waterMl"), 450);
    }
  }
});

test("changes, removal, unavailable storage and malformed snapshots never leave stale facts or disclosure", () => {
  const app = fixture(auto);
  app.open();
  app.details.open = true;
  app.refresh();
  assert.equal(app.details.open, true);
  app.run('setDailyLog([{Date:"2026-10-31", Water_ml:1000}])');
  assert.equal(app.details.open, false);
  assert.match(app.facts()[0], /1,000/);
  app.run("clearDailyLog()");
  assert.equal(app.panel.hidden, true);
  assert.equal(app.values.has(key), true);
  app.replace([row]);
  for (const failure of [logKey, key]) {
    app.failures.read = failure;
    app.refresh();
    assert.equal(app.panel.hidden, true);
    assert.deepEqual(app.facts(), []);
    app.failures.read = null;
    app.refresh();
    assert.equal(app.panel.hidden, false);
  }
  app.values.set(logKey, "{broken");
  app.refresh();
  assert.equal(app.panel.hidden, true);
  app.replace([]);
  assert.equal(app.panel.hidden, true);
});

test("confirmed synthetic Excel replacement refreshes the source without changing or inferring consent", () => {
  for (const preference of [null, custom]) {
    const book = { Sheets: { Daily_Log: { rows: [{ Date: date, Water_ml: 1800 }] } } };
    const app = fixture(preference, [row], { book });
    app.open();
    const saved = app.values.get(key);
    app.import();
    assert.equal(app.values.get(key), saved);
    assert.equal(app.panel.hidden, !preference);
    if (preference) assert.match(app.facts()[0], /1,800 ml/);
    assert.doesNotMatch(app.values.get(logKey), /reflectionConsent|targetMl|observations|policyVersion/);
  }
});

test("localized facts, source and policy explanations stay independent from reading and saved text", () => {
  for (const language of ["th", "en", "zh"]) {
    const app = fixture(auto, [row], { language });
    app.run('appState.generatedReflection = "Frozen"; appState.reflectionProvenance = {kind:"generated", text:"Frozen", source:dailyReflectionSource()}');
    const before = app.run("JSON.stringify([appState, periodReading])");
    app.open();
    assert.equal(app.facts().length, 2);
    assert.equal(app.node("time").dateTime, date);
    assert.ok(app.explanation().includes(app.run('formatPeriodDate("2026-10-31")')));
    assert.match(app.explanation(), /Daily Log.*0\.1/);
    assert.doesNotMatch(app.explanation(), /Synthetic history|indices|disputed_evidence|undefined/);
    app.details.open = true;
    app.refresh();
    app.values.set(key, JSON.stringify(custom));
    app.refresh();
    assert.equal(app.details.open, false);
    app.values.set(key, JSON.stringify({ ...legacy, mode: "off" }));
    app.refresh();
    assert.equal(app.panel.hidden, true);
    assert.equal(app.run("JSON.stringify([appState, periodReading])"), before);
    assert.deepEqual(app.daily(), [row]);
    assert.deepEqual(app.writes, []);
  }
});
