const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { syntheticApp } = require("./helpers/syntheticApp");
const { buildLivingOverviewEvidence } = require("../js/livingOverviewEvidence");
const { composePeriodReflection } = require("../js/livingOverviewReflection");

const row = (i, fields) => ({ Date: "2026-12-" + String(i).padStart(2, "0"), ...fields });
const evidence = (rows, limit = "all") => buildLivingOverviewEvidence(rows, { limit, referenceDate: "2026-12-31" });
const reflect = (rows, focus = "auto", language = "en") => composePeriodReflection(evidence(rows), { focus, language });
const series = (length, fields) => Array.from({ length }, (_, i) => row(i + 1, fields(i)));
const paired = series(10, i => ({ Water_ml: 1000 + 100 * i, Load_Score: 1 + i / 2 }));
const profile = caffeine => JSON.stringify([{ type: "tea", caffeine, sweetness: "none" }]);
const languages = ["th", "en", "zh"];

test("Auto chooses distinct-date coverage over an extreme, isolated observations and duplicate rows", () => {
  const rows = series(5, () => ({ Sleep_Hours: 7 }));
  rows.push(...Array.from({ length: 8 }, () => row(8, {
    Water_ml: 9000, Load_Score: 12, Mind_Note_Text: "private", Drinks: "tea"
  })));
  const result = reflect(rows);
  assert.deepEqual(result.selectedEvidenceIds, ["sleep.hours"]);
  assert.equal(result.coverage.selectedCount, 13);
  assert.equal(result.coverage.uniqueDateCount, 6);
  assert.equal(result.trace["sleep.hours"].denominator, 5);
  assert.equal(result.nextObservation, null);
});

test("Auto breaks equal coverage ties consistently, caps independent themes and never repeats the same fact", () => {
  const rows = series(4, i => ({ Water_ml: 1000 + i, Sleep_Hours: 7, Load_Score: 1, Mind: "Calm", Drinks: "tea" }));
  for (const input of [rows, rows.slice().reverse()]) {
    const result = reflect(input);
    assert.deepEqual(result.selectedEvidenceIds, ["hydration.water", "sleep.hours"]);
    assert.equal(result.relationships.filter(r => r.selected).length, 0);
  }
  assert.deepEqual(reflect([rows[0]]).selectedEvidenceIds, ["hydration.water"]);
});

test("focus locks to its domain in the presence of unrelated strong associations", () => {
  const rows = paired.map(r => ({ ...r, Sleep_Hours: 7, Drink_Profile_JSON: profile("low"), Mind_Note_Text: "private" }));
  for (const focus of ["hydration", "sleep", "activity", "drinks", "mindNote"]) {
    const result = reflect(rows, focus);
    assert.equal(result.focus, focus);
    assert.ok(result.claims[0].evidenceId.startsWith(focus + "."));
    if (["sleep", "drinks", "mindNote"].includes(focus)) {
      assert.equal(result.relationships[0].withheld, "outside_focus");
      assert.equal(result.claims.length, 1);
    }
  }
  assert.throws(() => reflect(rows, "meal"), RangeError);
  assert.throws(() => reflect(rows, "auto", "xx"), RangeError);
});

test("insufficient requested focus never falls back to Auto, even with a perfect unrelated coefficient", () => {
  for (const focus of ["sleep", "drinks", "mindNote"]) {
    const result = reflect(paired, focus);
    assert.equal(result.claims.length, 0);
    assert.equal(result.limitations[0].code, "insufficient");
    assert.equal(result.nextObservation, null);
    assert.ok(result.limitations[0].evidenceIds.every(id => id.startsWith(focus + ".")));
  }
  const empty = reflect([]);
  assert.equal(empty.limitations[0].code, "empty");
  assert.equal(empty.coverage.earliestDate, null);
  assert.equal(empty.nextObservation, null);
  assert.deepEqual(reflect([row(1, { Energy: "Good", Practice_Minutes: 20 })]).claims, []);
});

test("sparse hydration uses eligible positive dates and keeps ambiguous values distinct from missing", () => {
  const rows = [row(1, { Water_ml: 2000 }), row(1, { Water_ml: 2000 }), row(9, { Water_ml: 0 }), row(10, {}), row(26, { Water_ml: 3000 })];
  const result = reflect(rows, "hydration");
  assert.equal(result.heading, "2026-12-01 – 2026-12-26 · 5 records · 4 dates");
  assert.equal(result.coverage.calendarSpanDays, 26);
  const fact = result.trace["hydration.water"];
  assert.equal(fact.denominator, 2);
  assert.equal(fact.recordCount, 3);
  assert.deepEqual(fact.recordExclusions, { ambiguous: 1, invalid: 0, missing: 1 });
  assert.deepEqual(result.claims[0].facts, { average: 2500, min: 2000, max: 3000 });
  assert.match(result.text, /2 dates with a positive water amount/);
  assert.equal(result.limitations[0].code, "ambiguous");
  assert.equal(result.nextObservation.evidenceId, "hydration.water");
  assert.equal(reflect([row(1, { Water_ml: 0 })], "hydration").claims.length, 0);
});

test("conflicting totals and a partial boundary cannot create an average or a trend", () => {
  const rows = [row(1, { Water_ml: 600 }), row(1, { Water_ml: 1200 }), row(3, { Water_ml: 1800 })];
  const result = reflect(rows, "hydration");
  assert.equal(result.claims[0].rule, "waterSnapshot");
  assert.equal(result.claims[0].facts.ml, 1800);
  assert.equal(result.limitations[0].code, "conflicting_dates");
  assert.equal(result.nextObservation, null);
  assert.deepEqual(reflect(rows.slice(0, 2), "hydration").claims, []);
  const split = composePeriodReflection(evidence([...rows.slice(0, 2), ...series(6, () => ({})).map((_, i) => row(i + 2, {}))], 7),
    { focus: "hydration" });
  assert.equal(split.coverage.selectedCount, 7);
  assert.equal(split.coverage.partialDate, "2026-12-01");
  assert.deepEqual(split.claims, []);
  assert.ok(split.limitations.some(l => l.code === "partial_date"));
});

test("zero duration is a logged value, a category is not a duration, support may coexist with difficulty", () => {
  const zero = reflect([row(1, { Sleep_Hours: 0 })], "sleep");
  assert.deepEqual(zero.claims[0].facts, { hours: 0 });
  assert.match(zero.text, /logged as 0 hours/);
  assert.equal(zero.nextObservation, null);
  assert.equal(reflect([row(1, { Sleep: "Low" })], "sleep").claims[0].rule, "sleepCategory");
  const mixed = reflect([row(1, { Sleep_Hours: 5, Load_Score: 6 }), row(2, { Sleep_Hours: 8, Load_Score: 1 }),
    row(3, { Sleep_Hours: 7, Load_Score: 1 })]);
  assert.deepEqual(mixed.claims.map(c => c.facts), [{ min: 5, max: 8 }, { count: 1 }]);
  assert.deepEqual(mixed.selectedEvidenceIds, ["sleep.hours", "activity.highLoad"]);
  assert.equal(mixed.nextObservation, null);
});

test("contextual hydration comparison carries its own denominator and avoids unsupported references", () => {
  const result = reflect([row(1, { Water_ml: 2300, Activities: "rest", Load_Score: 0 }),
    row(2, { Water_ml: 3300, Activities: "longRun", Load_Score: 4 }), row(3, { Water_ml: 1200 })], "hydration");
  assert.equal(result.trace["hydration.water"].denominator, 3);
  assert.equal(result.trace["hydration.reference"].denominator, 2);
  assert.deepEqual(result.claims[1].facts, { below: 0, within: 2, above: 0 });
  assert.ok(result.trace["hydration.reference"].limitations.includes("contextual_not_medical"));
});

test("recovery and energy context require same-row evidence and preserve evaluable high-load denominator", () => {
  const rows = [row(1, { Load_Score: 6, Sleep_Hours: 5.5 }), row(2, { Load_Score: 7, Sleep_Hours: 7 }),
    row(3, { Load_Score: 6 }), row(3, { Sleep_Hours: 4 })];
  const result = reflect(rows, "activity");
  assert.equal(result.claims[1].rule, "sameRecord");
  assert.deepEqual(result.claims[1].facts, { count: 1 });
  const trace = result.trace["activity.highLoad+lowRecovery"];
  assert.deepEqual(result.trace["activity.highLoad"].matchingDates, ["2026-12-01", "2026-12-02", "2026-12-03"]);
  assert.deepEqual(trace.dates, ["2026-12-01"]);
  assert.equal(trace.denominator, 2);
  assert.ok(trace.limitations.includes("non_causal"));
  assert.equal(reflect(rows.slice(2), "activity").claims.length, 1);
  assert.equal(reflect([row(1, { Energy: "Low", Load_Score: 6 })], "activity").claims[1].evidenceId, "activity.highLoad+lowEnergy");
});

test("only admitted, relevant relationships supply direction, sample phase and non-causal qualifications", () => {
  for (const [n, sign, phase] of [[10, 1, "tentative"], [30, -1, "observed"]]) {
    const data = series(n, i => ({ Water_ml: 1000 + 30 * i, Load_Score: 4 + sign * i / 10 }));
    const result = reflect(data, "hydration");
    const claim = result.claims[1];
    assert.equal(claim.rule, "exploratoryAssociation");
    assert.equal(claim.facts.phase, phase);
    assert.equal(claim.facts.direction, sign > 0 ? "positive" : "negative");
    assert.equal(result.trace[claim.evidenceId].denominator, n);
    assert.match(claim.text, sign > 0 ? /same direction/ : /opposite directions/);
    assert.match(claim.text, /cannot establish cause and effect/);
    assert.equal(result.nextObservation, null);
    assert.equal(reflect(data).relationships[0].selected, false);
  }
});

test("O2-A exclusions prevail over a numerical legacy result, small samples and constant or unclear pairs", () => {
  const rows = [...paired, row(11, { Water_ml: 1800, Load_Score: 0 })];
  const app = syntheticApp();
  app.context.fixture = rows;
  assert.ok(app.run("buildSignalRelationshipCards(fixture)[0].hasCoefficient"));
  const result = reflect(rows, "hydration");
  assert.equal(result.relationships.length, app.run("SIGNAL_RELATIONSHIP_PAIRS.length"));
  assert.deepEqual(result.relationships[0].reasons, ["ambiguous_normalization"]);
  assert.equal(result.relationships[0].denominator, 10);
  assert.equal(result.claims.length, 1);
  assert.equal(result.relationships[0].withheld, "foundation_exclusion");
  const cases = [
    [paired.slice(0, 9), "insufficient_pairs"],
    [paired.map(r => ({ ...r, Load_Score: 3 })), "constant_input"],
    [[...paired, paired[0]], "duplicate_paired_date"]
  ];
  for (const [input, reason] of cases) {
    const reading = reflect(input, "hydration");
    assert.ok(reading.relationships[0].reasons.includes(reason));
    assert.equal(reading.claims.length, 1);
  }
  const unclear = reflect(paired.map((r, i) => ({ ...r, Load_Score: Math.abs(4.5 - i) })), "hydration");
  assert.equal(unclear.relationships[0].withheld, "limited_directional_support");
});

test("a duplicate disputing only one side of a pair blocks that pair even when O2-A admits its coefficient", () => {
  const rows = [...paired, row(1, { Load_Score: 2 })];
  const result = reflect(rows, "hydration");
  assert.equal(result.relationships[0].status, "eligible");
  assert.equal(result.relationships[0].withheld, "disputed_source_date");
  assert.equal(result.claims.length, 1);
});

test("no profile defaults turn missing beverage attributes into a claim of abstention", () => {
  const rows = [row(1, { Caffeine_Score: 0, Sugar_Score: 0 }), row(2, { Drink_Profile_JSON: '[{"type":"tea"}]' })];
  assert.deepEqual(reflect(rows, "drinks").selectedEvidenceIds, ["drinks.drinks"]);
  assert.equal(reflect(rows.slice(0, 1), "drinks").claims.length, 0);
  const drink = reflect([row(1, { Drink_Profile_JSON: profile("high") }), row(3, { Drink_Profile_JSON: profile("none") })], "drinks");
  assert.deepEqual(drink.claims[0].facts, { varied: true });
});

test("Thai presentation uses only supported name, address and closing preferences without affecting evidence", () => {
  const snapshot = evidence(paired);
  const names = { name_only: "นที คะ ", polite_name: "คุณนที คะ ", senior_name: "พี่นที คะ " };
  const baseline = composePeriodReflection(snapshot);
  for (const [addressStyle, prefix] of Object.entries(names)) {
    const personalization = { displayName: " นที ", addressStyle, preferredTone: "gentle",
      get birthDate() { throw Error("Dormant read"); }, get doNotAssumeNote() { throw Error("Boundary read"); } };
    const result = composePeriodReflection(snapshot, { personalization });
    assert.ok(result.text.startsWith(prefix));
    assert.ok(result.text.endsWith("ก็พอนะคะ"));
    assert.deepEqual(result.claims, baseline.claims);
    assert.deepEqual(result.trace, baseline.trace);
    for (const language of ["en", "zh"]) {
      assert.deepEqual(composePeriodReflection(snapshot, { language, personalization }),
        composePeriodReflection(snapshot, { language }));
    }
  }
});

test("each substantive claim and invitation resolves to scoped evidence in all three languages", () => {
  const inputs = [
    [paired, "hydration"], [series(3, i => ({ Sleep_Hours: 5 + i })), "sleep"],
    [series(2, () => ({ Mind_Note_Text: "synthetic-private" })), "mindNote"],
    [series(3, () => ({ Load_Score: 7, Energy: "Low" })), "activity"],
    [series(2, i => ({ Drink_Profile_JSON: profile(i ? "medium" : "none") })), "drinks"],
    [[row(1, { Water_ml: 0 })], "auto"], [[], "auto"]
  ];
  for (const [rows, focus] of inputs) {
    const snapshot = evidence(rows);
    const baseline = reflect(rows, focus);
    for (const language of languages) {
      const result = reflect(rows, focus, language);
      assert.deepEqual(result.trace, baseline.trace);
      assert.deepEqual(result.claims.map(({ rule, facts }) => [rule, facts]), baseline.claims.map(({ rule, facts }) => [rule, facts]));
      for (const claim of [...result.claims, result.nextObservation].filter(Boolean)) {
        const trace = result.trace[claim.evidenceId];
        assert.equal(trace.status, "eligible");
        assert.ok(trace.denominator > 0);
        assert.ok((trace.indices || []).every(index => snapshot.rows.some(r => r.index === index)));
        if (claim !== result.nextObservation) assert.ok(result.text.includes(claim.text));
      }
      for (const limit of result.limitations) assert.ok(limit.evidenceIds.every(id => id === "coverage" || result.trace[id]));
      assert.doesNotMatch(result.text, /synthetic-private|diagnos|depress|risk score|must record|you are fine|caused by|trend|วินิจฉัย|ซึมเศร้า|คะแนนสุขภาพ|ต้องบันทึก|แนวโน้ม|导致|诊断|必须每天|趋势/i);
      if (focus === "hydration") assert.match(result.text, /เบื้องต้น|early observation|初步/);
    }
  }
});

test("frozen evidence and guarded runtime support deterministic composition without raw notes, storage or draft access", () => {
  const snapshot = evidence([row(1, { Mind_Note_Text: "private one", Practice_Note: "private two" })]);
  const freeze = value => {
    if (value && typeof value === "object") {
      Object.values(value).forEach(freeze);
      Object.freeze(value);
    }
  };
  freeze(snapshot);
  const guarded = { ...snapshot, get rows() { throw Error("Row access"); } };
  const result = composePeriodReflection(guarded, { focus: "mindNote" });
  assert.doesNotMatch(JSON.stringify(result), /private one|private two/);
  assert.deepEqual(composePeriodReflection(guarded, { focus: "mindNote" }), result);
  const sandbox = { window: {} };
  for (const key of ["localStorage", "document", "appState", "fetch", "saveReflectionDraft"]) {
    Object.defineProperty(sandbox, key, { get() { throw Error(key); } });
  }
  vm.runInNewContext(fs.readFileSync(require.resolve("../js/livingOverviewReflection"), "utf8"), sandbox);
  assert.equal(JSON.stringify(sandbox.window.MHBLivingOverviewReflection.composePeriodReflection(guarded, { focus: "mindNote" })),
    JSON.stringify(result));
  const app = fs.readFileSync(path.resolve(__dirname, "..", "script.js"), "utf8");
  assert.equal(app.match(/\.composePeriodReflection\(/g).length, 1);
  assert.match(app, /function readPeriod\(\)[^]*?\.composePeriodReflection\(/);
});

test("all six runtime pairs match O2-A column order and can only support a related direct observation", () => {
  const app = syntheticApp();
  const inventory = JSON.parse(app.run("JSON.stringify(SIGNAL_RELATIONSHIP_PAIRS)"));
  const columns = { water: "Water_ml", hours: "Sleep_Hours", load: "Load_Score",
    caffeineScore: "Caffeine_Score", sugarScore: "Sugar_Score", minutes: "Practice_Minutes" };
  const focuses = ["hydration", "sleep", "sleep", "drinks", "drinks", "sleep"];
  assert.equal(inventory.length, focuses.length);
  for (const [i, { x, y }] of inventory.entries()) {
    const data = series(10, j => ({ [x]: j + 1, [y]: j + 1 }));
    const result = reflect(data, focuses[i]);
    const pair = result.relationships[i];
    assert.deepEqual(pair.sources.map(key => columns[key]), [x, y]);
    assert.equal(pair.selected, true);
    assert.equal(result.claims[1].evidenceId, pair.id);
    assert.equal(result.trace[pair.id].basis, "record");
    assert.equal(result.trace[pair.id].denominator, 10);
  }
});

test("equal positive amounts, drink level labels and support selections stay within their own evidence", () => {
  const stable = reflect(series(3, () => ({ Water_ml: 1800 })), "hydration");
  assert.equal(stable.claims[0].rule, "sameWaterAmount");
  assert.equal(stable.nextObservation, null);
  const none = reflect([row(1, { Drink_Profile_JSON: profile("none") })], "drinks");
  assert.equal(none.claims[0].facts.level, "none");
  assert.doesNotMatch(none.text, /did not drink|consumed no|caffeine.free/i);
  const needs = reflect([row(2, { Mind_Note_Support: "rest_first", Energy: "Low" })], "mindNote");
  assert.deepEqual(needs.selectedEvidenceIds, ["mindNote.need"]);
  assert.doesNotMatch(needs.text, /rest_first|tired|low energy/);
});

test("attention uses unambiguous date coverage and never promotes disputed values through a second theme", () => {
  const data = [row(1, { Water_ml: 700, Sleep_Hours: 8 }), row(1, { Water_ml: 1200 }),
    row(2, { Water_ml: 2000, Sleep_Hours: 6 }), row(3, { Water_ml: 2500 })];
  const result = reflect(data);
  assert.deepEqual(result.selectedEvidenceIds, ["sleep.hours", "hydration.water"]);
  assert.deepEqual(result.claims[1].facts, { min: 2000, max: 2500, average: 2250 });
  assert.deepEqual(result.limitations[0].evidenceIds, ["hydration.water"]);
  assert.deepEqual(result.trace["hydration.water"].indices, [2, 3]);
});

test("the seven-date water reading and trace share the admitted comparison and explain the two omissions", () => {
  const rows = [1000, 2000, 2500, 3000, 4000, 2500, 3000].map((Water_ml, i) => row(i + 10, {
    Water_ml, Activities: ["rest", "officeWork", "officeWork", "rest", "officeWork", "", "rest"][i],
    Load_Score: [0, 1, 1, 0, 1, 1, ""][i]
  }));
  const snapshot = evidence(rows, 7);
  const before = JSON.stringify(snapshot);
  const { reference } = snapshot.domains.hydration;
  for (const language of languages) {
    const result = composePeriodReflection(snapshot, { focus: "hydration", language });
    assert.deepEqual(result.selectedEvidenceIds, ["hydration.water", "hydration.reference"]);
    assert.deepEqual(result.claims.map(c => c.facts), [
      { average: 2571, min: 1000, max: 4000 }, { below: 2, within: 1, above: 2 }
    ]);
    const trace = result.trace["hydration.reference"];
    assert.equal(trace.denominator, 5);
    assert.equal(trace.dateDetails.length, 7);
    assert.deepEqual(trace.dateDetails.slice(0, 5), reference.date.observations.map(({ date, value }, i) =>
      ({ date, ml: rows[i].Water_ml, ...value })));
    assert.deepEqual(trace.dateDetails.slice(5), [
      { date: rows[5].Date, ml: 2500, reason: "missingActivity" },
      { date: rows[6].Date, ml: 3000, reason: "missingLoad" }
    ]);
    assert.match(result.text, /2,571.*1,000.*4,000/);
    assert.match(result.text, /5.*7.*2.*1.*2|7.*5.*2.*1.*2/);
    assert.match(result.text, /ไม่ได้บอกว่าร่างกายต้องการน้ำเท่าไร|don’t tell you how much water|不能说明身体需要多少水/);
    assert.doesNotMatch(result.text, /dehydrated|recommended|ควรดื่ม|建议饮水/);
  }
  assert.equal(JSON.stringify(snapshot), before);
});

test("all three comparison categories reconcile, including zero counts and exact endpoints", () => {
  for (const [values, expected] of [
    [[1000, 1999.99], [2, 0, 0]], [[2000, 2400], [0, 2, 0]],
    [[2400.01, 4000], [0, 0, 2]], [[2000], [0, 1, 0]]
  ]) {
    const rows = values.map((Water_ml, i) => row(i + 1, { Water_ml, Activities: "rest", Load_Score: 0 }));
    for (const language of languages) {
      const result = reflect(rows, "hydration", language);
      const { below, within, above } = result.claims[1].facts;
      assert.deepEqual([below, within, above], expected);
      assert.equal(below + within + above, result.trace["hydration.reference"].denominator);
      assert.match(result.claims[1].text, new RegExp(expected.join(".*")));
    }
    if (rows.length === 1) assert.deepEqual(reflect(rows).selectedEvidenceIds, ["hydration.water"]);
  }
});

test("water coverage distinguishes missing, zero, unusable and disputed dates without inventing ranges", () => {
  const rows = [
    row(1, {}), row(2, { Water_ml: 0 }), row(3, { Water_ml: -1 }),
    row(4, { Water_ml: 1500, Activities: "unknown" }),
    row(5, { Water_ml: 2000, Activities: "rest", Load_Score: "?" }),
    row(6, { Water_ml: 2000, Activities: "officeWork" }), row(6, { Water_ml: 2000, Activities: "officeWork" }),
    row(7, { Water_ml: 2000, Activities: "officeWork" }), row(7, { Water_ml: 3000, Activities: "officeWork" }),
    row(8, { Water_ml: 2500, Activities: "officeWork" }), row(8, { Water_ml: 2500, Activities: "rest", Load_Score: 0 })
  ];
  const result = reflect(rows, "hydration");
  assert.equal(result.coverage.selectedCount, 11);
  assert.equal(result.coverage.uniqueDateCount, 8);
  assert.equal(result.trace["hydration.water"].denominator, 4);
  const details = result.trace["hydration.reference"].dateDetails;
  assert.deepEqual(details.map(d => d.reason || d.comparison),
    ["missingWater", "zeroWater", "invalidWater", "unusableActivity", "unusableLoad", "below", "conflict", "conflict"]);
  assert.equal(details[6].ml, undefined);
  assert.equal(details[7].ml, 2500);
  assert.equal(details[7].min, undefined);
  const without = reflect(rows.slice(0, 5), "hydration");
  assert.deepEqual(without.selectedEvidenceIds, ["hydration.water"]);
  assert.doesNotMatch(without.text, /comparison range/);
  assert.equal(without.trace["hydration.water"].dateDetails[3].reason, "unusableActivity");
  const split = composePeriodReflection(evidence([...rows.slice(5), row(9, {}), row(10, {})], 7), { focus: "hydration" });
  assert.equal(split.trace["hydration.water"].dateDetails[0].reason, "partial");
});

test("C Thai water wording excludes zero and missing dates for both equal and varied amounts", () => {
  for (const second of [1000, 2000]) {
    const result = reflect([row(1, { Water_ml: 1000 }), row(2, { Water_ml: second }),
      row(3, { Water_ml: 0 }), row(4, {})], "hydration", "th");
    assert.equal(result.coverage.uniqueDateCount, 4);
    assert.equal(result.trace["hydration.water"].denominator, 2);
    assert.match(result.text, /2 วันที่มีบันทึกปริมาณน้ำ \(ไม่นับค่า 0\)/);
    assert.match(result.text, /1,000 มล\.|1,000–2,000 มล\./);
    assert.equal(result.claims.length, 1);
    assert.equal(result.limitations[0].code, "ambiguous");
  }
});
