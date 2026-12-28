const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { execFileSync } = require("node:child_process");
const registry = require("../js/config/awarenessPolicy");
const { resolveAwarenessPolicy, previousCalendarDate, evaluateYesterdayContext } = require("../js/yesterdayContext");
const { syntheticApp } = require("./helpers/syntheticApp");

const today = "2026-12-27";
const yesterday = "2026-12-26";
const auto = { schemaVersion: 1, policyVersion: "0.1", mode: "auto" };
const custom = settings => ({ ...auto, mode: "custom", custom: settings });
const appRule = { choice: "app" };
const target = targetMl => custom({ water: { choice: "target", targetMl } });
const row = fields => ({ Date: yesterday, ...fields });
const evaluate = (records, preferences = auto, dates = {}) =>
  evaluateYesterdayContext({ preferences, selectedDate: today, today, records, ...dates });
const domains = result => result.observations.map(item => item.domain);
const decision = (result, domain) => result.trace.find(item => item.domain === domain);
const water = registry.rules.find(rule => rule.domain === "water");
const load = registry.rules.find(rule => rule.domain === "load");

test("the registry is immutable, limited to two policies and identifies research as context", () => {
  assert.deepEqual(registry.rules.map(rule => rule.id), ["gyc.water", "gyc.load"]);
  assert.equal(registry.policyVersion, "0.1");
  assert.equal(registry.schemaVersion, 1);
  for (const rule of registry.rules) {
    assert.equal(rule.available, true);
    assert.equal(rule.auto, true);
    assert.equal(rule.defaultRule.source, "mhbHeuristic");
    assert.ok(rule.internal.length && rule.rationale && rule.limitation && rule.copy.why && rule.copy.limit);
    for (const id of rule.context) {
      const source = registry.sources[id];
      assert.equal(source.role, "researchContext");
      assert.ok(source.title && source.organization && source.year && source.scope && source.limitation);
      assert.match(source.url, /^https:\/\//);
      assert.equal(Object.hasOwn(source, "threshold"), false);
    }
  }
  assert.deepEqual(water.defaultRule, { operator: "lte", threshold: 1500, source: "mhbHeuristic" });
  assert.deepEqual(load.defaultRule, { operator: "gte", threshold: 6, source: "mhbHeuristic" });
  assert.deepEqual(water.custom.target, { operator: "lt", source: "userDeclaration", min: 500, max: 4000, step: 250 });
  assert.deepEqual(load.custom, { app: "defaultRule" });
  assert.ok(Object.isFrozen(registry.rules) && Object.isFrozen(water.custom.target));
  assert.ok(Object.isFrozen(load.context) && Object.isFrozen(registry.sources.efsaWater2010));
});

test("one history yields only explicitly enabled domains, in registry order", () => {
  const records = [row({ Water_ml: 1500, Load_Score: 6, Mind: "กดดัน", Sugar_Score: 5, Caffeine_Score: 5 })];
  for (const [preferences, expected] of [
    [{ mode: "off" }, []],
    [auto, ["water", "load"]],
    [custom({ water: appRule }), ["water"]],
    [custom({ load: appRule }), ["load"]],
    [custom({ load: appRule, water: { choice: "target", targetMl: 2000 } }), ["water", "load"]],
    [{ ...auto, custom: target(1000).custom }, ["water", "load"]]
  ]) {
    const result = evaluate(records, preferences);
    assert.deepEqual(result.policy.activeDomains, expected);
    assert.deepEqual(domains(result), expected);
    if (expected.length) {
      assert.deepEqual(result.trace.map(item => item.domain), ["water", "load"]);
      assert.deepEqual(result.trace.map(item => item.outcome),
        ["water", "load"].map(domain => expected.includes(domain) ? "triggered" : "disabled"));
    }
  }
  const sameDay = [row({ Water_ml: 1800, Load_Score: 6 })];
  assert.deepEqual(domains(evaluate(sameDay)), ["load"]);
  assert.deepEqual(domains(evaluate(sameDay, target(2000))), ["water"]);
});

test("inactive preferences fail closed before accessing dates or records", () => {
  const cases = [
    [undefined, "missing_preference"], [null, "missing_preference"],
    [{ mode: "off", policyVersion: "old" }, "off"],
    ["auto", "invalid_preference"], [[], "invalid_preference"], [{}, "invalid_preference"],
    [{ ...auto, mode: "AUTO" }, "unsupported_mode"], [{ ...auto, mode: "default" }, "unsupported_mode"],
    [{ mode: "auto" }, "incompatible_version"], [{ ...auto, schemaVersion: 2 }, "incompatible_version"],
    [{ ...auto, policyVersion: "0.2" }, "incompatible_version"], [{ ...auto, policyVersion: 0.1 }, "incompatible_version"],
    [{ ...auto, revision: -1 }, "invalid_preference"], [{ ...auto, preferredTone: "gentle" }, "invalid_preference"],
    [custom({}), "empty_custom"], [custom(null), "invalid_custom"], [custom([]), "invalid_custom"],
    [custom({ water: true }), "invalid_custom"], [custom({ load: { choice: "target", targetMl: 6 } }), "invalid_custom"],
    [custom({ load: { choice: "app", threshold: 4 } }), "invalid_custom"],
    [custom({ water: { choice: "app", targetMl: 2000 } }), "invalid_custom"],
    [custom({ water: { choice: "target" } }), "invalid_custom"],
    [custom({ water: { choice: "unknown" } }), "invalid_custom"],
    [custom({ water: { get choice() { assert.fail("non-data preference"); } } }), "invalid_custom"],
    [custom({ load: { choice: ["app"] } }), "invalid_custom"],
    [Object.create(auto), "invalid_preference"]
  ];
  for (const domain of ["sweetness", "caffeine", "mind", "sleep", "recovery", "drinks", "unknown", "__proto__"]) {
    const settings = { water: appRule, [domain]: appRule };
    cases.push([custom(settings), "invalid_custom"], [{ ...auto, custom: settings }, "invalid_custom"]);
  }
  for (const [preferences, reason] of cases) {
    const input = {
      preferences,
      get selectedDate() { assert.fail("inactive date access"); },
      get records() { assert.fail("inactive record access"); }
    };
    const result = evaluateYesterdayContext(input);
    assert.deepEqual(result, {
      status: "inactive", observations: [],
      policy: { mode: "off", policyVersion: "0.1", reason, activeDomains: [], comparisons: [] }
    });
  }
});

test("all supported target steps resolve exactly, and invalid targets disable the entire policy", () => {
  for (let ml = 500; ml <= 4000; ml += 250) {
    const policy = resolveAwarenessPolicy(target(ml));
    assert.equal(policy.comparisons[0].threshold, ml);
    assert.deepEqual(domains(evaluate([row({ Water_ml: ml - 1 })], target(ml))), ["water"]);
    assert.deepEqual(domains(evaluate([row({ Water_ml: ml })], target(ml))), []);
  }
  for (const ml of [0, 250, 499, 501, 2100, 2000.1, 4250, "2000", null, undefined, NaN, Infinity, true, {}, [2000]]) {
    const preferences = custom({ ...target(ml).custom, load: appRule });
    const result = evaluate([row({ Water_ml: 500, Load_Score: 6 })], preferences);
    assert.equal(result.policy.reason, "invalid_custom");
    assert.deepEqual(result.observations, []);
  }
});

test("calendar arithmetic handles month, year, leap and century boundaries", () => {
  for (const [selectedDate, previous] of [
    ["2027-01-01", "2026-12-31"], ["2026-05-01", "2026-04-30"], ["2028-03-01", "2028-02-29"],
    ["2027-03-01", "2027-02-28"], ["2000-03-01", "2000-02-29"], ["1900-03-01", "1900-02-28"]
  ]) {
    assert.equal(previousCalendarDate(selectedDate), previous);
    const result = evaluate([{ Date: previous, Water_ml: 500 }], auto, { selectedDate, today: "2030-01-01" });
    assert.equal(result.yesterday, previous);
    assert.equal(result.observations[0].date, previous);
  }
});

test("calendar labels remain stable across DST transitions and widely separated time zones", () => {
  const modulePath = require.resolve("../js/yesterdayContext");
  const code = `const {previousCalendarDate} = require(${JSON.stringify(modulePath)});
    console.log(JSON.stringify(["2026-03-09", "2026-11-02", "2026-03-30", "2026-10-26"].map(previousCalendarDate)))`;
  for (const TZ of ["America/New_York", "Europe/Berlin", "Asia/Bangkok", "Pacific/Kiritimati"]) {
    const output = execFileSync(process.execPath, ["-e", code], { env: { ...process.env, TZ }, encoding: "utf8" });
    assert.deepEqual(JSON.parse(output), ["2026-03-08", "2026-11-01", "2026-03-29", "2026-10-25"]);
  }
});

test("invalid, future or unresolved dates stop before accessing the saved snapshot", () => {
  function check(dates, status) {
    const result = evaluateYesterdayContext({
      preferences: auto, today, ...dates, get records() { assert.fail("unexpected record access"); }
    });
    assert.equal(result.status, status);
    assert.deepEqual(result.observations, []);
  }
  for (const selectedDate of ["", "2026-2-03", "2026-02-29", "2026-04-31", "2026-12-27T00:00:00Z",
    " 2026-12-27", null, undefined, 20261227, new Date(), "0000-01-01"]) {
    assert.equal(previousCalendarDate(selectedDate), null);
    check({ selectedDate }, "invalid_date");
  }
  for (const [dates, status] of [
    [{ selectedDate: today, today: undefined }, "invalid_date"],
    [{ selectedDate: "2026-12-28" }, "future_date"],
    [{ selectedDate: today, rolloverPending: true }, "rollover_pending"]
  ]) {
    check(dates, status);
  }
});

test("only the exact prior day contributes, with original indices and no gap substitution", () => {
  const other = ["2026-12-20", today, "2026-12-28", "2026-02-30", "2026-12-26 ", "2026-12-25"]
    .map(Date => ({ Date, get Water_ml() { assert.fail("out-of-window evidence"); } }));
  for (const records of [[], other, [other[1]], [other[2]], [other[0]]]) {
    const result = evaluate(records);
    assert.equal(result.status, "missing_yesterday");
    assert.deepEqual(result.observations, []);
    assert.ok(result.trace.every(item => item.evidence.reason === "missing_yesterday"));
  }
  const result = evaluate([...other, row({ Water_ml: 750 })]);
  assert.deepEqual(result.observations[0].indices, [6]);
  assert.equal(result.selectedDate, today);
  assert.equal(result.yesterday, yesterday);
  assert.equal(evaluate(null).status, "unavailable_records");
  assert.equal(evaluate([row({ Water_ml: 750 }), null]).status, "invalid_records");
});

test("water eligibility precedes both comparators, including ambiguous zero and strict numeric representations", () => {
  for (const value of [undefined, null, "", "  ", 0, "0.00", -1, NaN, Infinity, -Infinity, "1,500", "1.5 L",
    "1e3", "0x10", ".5", "1.", false, true, [500], {}, 1n]) {
    const record = row({ Water_ml: value });
    const a = decision(evaluate([record]), "water");
    const b = decision(evaluate([record], target(2000)), "water");
    assert.equal(a.outcome, "suppressed");
    assert.equal(b.outcome, "suppressed");
    assert.deepEqual(a.evidence, b.evidence);
    assert.equal(Object.hasOwn(a.evidence, "value"), false);
  }
  for (const [value, state, reason] of [
    [undefined, "missing", "missing_observation"], [0, "ambiguous", "normalized_zero"],
    [-1, "invalid", "invalid_number"], [true, "unsupported", "unsupported_representation"]
  ]) {
    const evidence = decision(evaluate([row({ Water_ml: value })]), "water").evidence;
    assert.deepEqual(evidence, { state, reason, indices: [0] });
  }
});

test("water uses inclusive Auto and app rules, with strict personal comparison at full precision", () => {
  for (const [value, app, personal] of [
    [0.5, true, true], [250, true, true], [" 1500.0 ", true, true], [1500, true, true],
    [1500.01, false, true], [1501, false, true], [1800, false, true], [1999, false, true],
    [2000, false, false], [2250, false, false]
  ]) {
    const records = [row({ Water_ml: value })];
    for (const [preferences, match] of [[auto, app], [custom({ water: appRule }), app], [target(2000), personal]]) {
      const result = evaluate(records, preferences);
      const trace = decision(result, "water");
      assert.equal(trace.evidence.value, Number(value));
      assert.equal(trace.outcome, match ? "triggered" : "quiet");
      assert.deepEqual(domains(result), match ? ["water"] : []);
    }
  }
});

test("numeric load retains fractional precision and requires no activity reconstruction", () => {
  for (const [score, outcome] of [
    [undefined, "suppressed"], [null, "suppressed"], [0, "suppressed"], [-1, "suppressed"],
    [Infinity, "suppressed"], ["6 points", "suppressed"], [true, "suppressed"], [5.99, "quiet"],
    [17 / 6, "quiet"], [6, "triggered"], [6.01, "triggered"], [" 6.00 ", "triggered"]
  ]) {
    const result = evaluate([row({ Load_Score: score })], custom({ load: appRule }));
    assert.equal(decision(result, "load").outcome, outcome);
  }
  const occupational = row({ Load_Score: 6, Activities: "ทำงานกลางแจ้ง | หมอฟัน" });
  assert.equal(evaluate([occupational]).observations[0].value, 6);
  assert.equal(decision(evaluate([row({ Load_Level: "High Load" })]), "load").evidence.state, "missing");
});

test("load accepts supported canonical, legacy and translated labels and rejects both directions of mismatch", () => {
  for (const [score, labels] of [
    [6, ["High load", "High Load", "Load สูง", "Load 高", "high"]],
    [3, ["Moderate Load", "Load กลาง", "Load 中", "medium"]],
    [2.99, ["Light Load", "Load เบา", "Load 轻", "light"]]
  ]) {
    for (const label of labels) {
      const trace = decision(evaluate([row({ Load_Score: score, Load_Level: label })]), "load");
      assert.equal(trace.evidence.state, "eligible");
      assert.equal(trace.outcome, score === 6 ? "triggered" : "quiet");
    }
  }
  for (const [score, label] of [[6, "Light Load"], [6, "Load กลาง"], [5.99, "High load"], [2, "Load 高"],
    [3, "Light Load"], [2.99, "Moderate Load"]]) {
    const trace = decision(evaluate([row({ Load_Score: score, Load_Level: label })]), "load");
    assert.equal(trace.outcome, "suppressed");
    assert.equal(trace.evidence.reason, "load_label_mismatch");
  }
  for (const label of ["heavy", "HIGH", 6, false]) {
    const trace = decision(evaluate([row({ Load_Score: 6, Load_Level: label })]), "load");
    assert.equal(trace.evidence.reason, "unsupported_load_level");
  }
});

test("rest alone corroborates zero, while a positive score on a rest-only day is disputed", () => {
  for (const Activities of ["rest", "วันพัก", "Rest day", "休息日"]) {
    const zero = decision(evaluate([row({ Activities, Load_Score: 0 })]), "load");
    assert.equal(zero.outcome, "quiet");
    assert.equal(zero.evidence.value, 0);
    const positive = decision(evaluate([row({ Activities, Load_Score: 6 })]), "load");
    assert.equal(positive.evidence.reason, "rest_score_mismatch");
  }
  const zero = decision(evaluate([row({ Load_Score: 0, Activities: "Long run" })]), "load");
  assert.equal(zero.evidence.reason, "normalized_zero");
});

test("identical observations collapse once with all contributing indices, missing fields cast no vote", () => {
  const records = [
    row({ Water_ml: 1250, Load_Score: 6 }), row({}), { Date: today, Water_ml: 2250 },
    row({ Water_ml: "1250.0", Load_Score: "6", Load_Level: "High Load" }), row({ Water_ml: 1250 })
  ];
  const result = evaluate(records);
  assert.deepEqual(domains(result), ["water", "load"]);
  assert.deepEqual(result.observations.map(item => item.indices), [[0, 3, 4], [0, 3]]);
  assert.deepEqual(result.observations.map(item => item.value), [1250, 6]);
});

test("conflicting values never combine, even when both would match the same rule", () => {
  for (const records of [
    [row({ Water_ml: 1250, Load_Score: 6 }), row({ Water_ml: 1500, Load_Score: 6 })],
    [row({ Water_ml: 1500, Load_Score: 6 }), row({ Water_ml: 1250, Load_Score: 6 })]
  ]) {
    const result = evaluate(records);
    assert.deepEqual(domains(result), ["load"]);
    assert.deepEqual(decision(result, "water").evidence,
      { state: "conflicting", reason: "conflicting_values", indices: [0, 1] });
  }
  const result = evaluate([row({ Water_ml: 750, Load_Score: 6 }), row({ Load_Score: 7 })]);
  assert.deepEqual(domains(result), ["water"]);
  assert.equal(decision(result, "load").evidence.reason, "conflicting_values");
});

test("competing invalid, ambiguous or unsupported data suppresses only its own domain", () => {
  for (const Water_ml of [0, -1, "invalid", false]) {
    const result = evaluate([row({ Water_ml: 1250, Load_Score: 6 }), row({ Water_ml })], target(2000));
    assert.deepEqual(domains(result), []);
    assert.equal(decision(result, "water").evidence.reason, "disputed_evidence");
    assert.equal(decision(result, "load").outcome, "disabled");
  }
  for (const competing of [{ Load_Score: 0 }, { Load_Score: -1 }, { Load_Level: "unknown" },
    { Load_Level: "Light Load" }, { Activities: "Rest day" }]) {
    const result = evaluate([row({ Water_ml: 1250, Load_Score: 6 }), row(competing)]);
    assert.deepEqual(domains(result), ["water"]);
    assert.equal(decision(result, "load").evidence.state, "conflicting");
  }
});

test("effective comparisons are shared across evaluation and explanation, with distinct ownership", () => {
  const records = [row({ Water_ml: 1500, Load_Score: 6 })];
  for (const preferences of [auto, custom({ load: appRule, water: appRule }), target(2000)]) {
    const result = evaluate(records, preferences);
    assert.deepEqual(result.policy, resolveAwarenessPolicy(preferences));
    for (const item of result.observations) {
      const rule = registry.rules.find(rule => rule.domain === item.domain);
      const personal = preferences.custom?.[item.domain]?.choice === "target";
      const definition = personal ? rule.custom.target : rule.defaultRule;
      const comparator = item.comparison;
      assert.equal(comparator, decision(result, item.domain).comparison);
      assert.equal(comparator, result.policy.comparisons.find(c => c.domain === item.domain));
      assert.equal(comparator.policyId, rule.id);
      assert.equal(comparator.policyVersion, registry.policyVersion);
      assert.equal(comparator.mode, preferences.mode);
      assert.equal(comparator.operator, definition.operator);
      assert.equal(comparator.threshold, personal ? 2000 : definition.threshold);
      assert.equal(comparator.source, definition.source);
      assert.equal(comparator.unit, rule.unit);
      assert.equal(comparator.explanation.why, personal ? rule.copy.targetWhy : rule.copy.why);
      assert.equal(comparator.explanation.limit, rule.copy.limit);
      assert.deepEqual(comparator.explanation.context, rule.context);
    }
  }
});

test("quiet, suppressed and disabled results are distinct and carry no health conclusion", () => {
  const quiet = evaluate([row({ Water_ml: 1800, Load_Score: 5.99 })]);
  assert.deepEqual(quiet.observations, []);
  assert.deepEqual(quiet.trace.map(item => item.outcome), ["quiet", "quiet"]);
  const partial = evaluate([row({ Water_ml: 0 })], custom({ water: appRule }));
  assert.deepEqual(partial.trace.map(item => item.outcome), ["suppressed", "disabled"]);
  assert.deepEqual(partial.trace[1], { domain: "load", outcome: "disabled" });
  assert.deepEqual(partial.observations, []);
  assert.equal(Object.hasOwn(quiet, "health"), false);
});

test("frozen inputs, irrelevant fields and repeated runs preserve privacy and deterministic output", () => {
  const preferences = Object.freeze({ ...auto, mode: "custom", revision: 4,
    custom: Object.freeze({ load: Object.freeze({ choice: "app" }), water: Object.freeze({ choice: "target", targetMl: 2000 }) }) });
  const record = Object.freeze({
    Date: yesterday, Water_ml: 1800, Load_Score: 6, Reflection_Text: "PRIVATE", Mind_Note_Text: "PRIVATE",
    get Mind() { assert.fail("mind access"); }, get Drink_Profile_JSON() { assert.fail("drink access"); }
  });
  const records = Object.freeze([record]);
  const first = evaluate(records, preferences);
  assert.deepEqual(first, evaluate(records, preferences));
  assert.deepEqual(domains(first), ["water", "load"]);
  assert.doesNotMatch(JSON.stringify(first), /PRIVATE|Mind_Note|Reflection_Text|Drink_Profile_JSON/);
  assert.equal(evaluate([{ Date: yesterday, Water_ml: 1500, get Load_Score() { assert.fail("disabled load access"); } }],
    custom({ water: appRule })).observations.length, 1);
  assert.equal(evaluate([{ Date: yesterday, Load_Score: 6, get Water_ml() { assert.fail("disabled water access"); } }],
    custom({ load: appRule })).observations.length, 1);
});

test("the registry agrees with current MHB water cues, feedback and load bands in every locale", () => {
  for (const language of ["th", "en", "zh"]) {
    const app = syntheticApp({ language, daily: "[]" });
    assert.equal(app.run("getHydrationBaseTarget()"), 2000);
    assert.equal(app.run("getHydrationStatus(1800)"), app.run('t("hydrationFeedback.balanced")'));
    for (const value of [250, 750, 1500, 1501, 1800, 1999, 2000, 2201]) {
      const match = decision(evaluate([row({ Water_ml: value })]), "water").outcome === "triggered";
      assert.equal(match, app.run(`rowHasLowOrModerateWaterCue({Water_ml: ${value}})`));
    }
    for (const score of [2.99, 3, 5.99, 6, 6.01]) {
      const label = app.run(`getLoadLevel(${score})`);
      const trace = decision(evaluate([row({ Load_Score: score, Load_Level: label })]), "load");
      assert.equal(trace.evidence.state, "eligible");
      assert.equal(trace.outcome === "triggered", app.run(`getRecoveryLoadSignal(${score}).high`));
    }
    assert.equal(app.run('appState.activities = ["longRun", "deepWork"]; calculateLoadScore()'), 6);
    assert.deepEqual(app.writes, []);
  }
});

test("standalone loading and evaluation touch no storage, network, DOM, timers or composers", () => {
  const accesses = [];
  const sandbox = { window: {} };
  for (const name of ["localStorage", "sessionStorage", "fetch", "XMLHttpRequest", "document", "setTimeout",
    "setInterval", "buildReflection", "buildReflectionDisplay", "composePeriodReflection"]) {
    for (const object of [sandbox, sandbox.window]) {
      Object.defineProperty(object, name, { get() { accesses.push(name); throw Error(name); } });
    }
  }
  const context = vm.createContext(sandbox);
  for (const file of ["../js/config/awarenessPolicy.js", "../js/yesterdayContext.js"]) {
    vm.runInContext(fs.readFileSync(path.join(__dirname, file), "utf8"), context);
  }
  const input = { preferences: auto, today, selectedDate: today, records: [row({ Water_ml: 1500, Load_Score: 6 })] };
  const result = sandbox.window.MHBYesterdayContext.evaluateYesterdayContext(input);
  assert.deepEqual(JSON.parse(JSON.stringify(result)), evaluateYesterdayContext(input));
  assert.deepEqual(accesses, []);
  for (const file of ["script.js", "js/awarenessProfile.js", "js/awarenessPreferences.js"]) {
    const source = fs.readFileSync(path.join(__dirname, "..", file), "utf8");
    assert.doesNotMatch(source, /evaluateYesterdayContext|previousCalendarDate/);
  }
});
