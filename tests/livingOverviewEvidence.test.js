const test = require("node:test");
const assert = require("node:assert/strict");
const vm = require("node:vm");
const fs = require("node:fs");
const { selectSavedRecords, buildLivingOverviewEvidence } = require("../js/livingOverviewEvidence");
const { syntheticApp } = require("./helpers/syntheticApp");

const referenceDate = "2026-12-26";
const build = (records, limit = 7, date = referenceDate) =>
  buildLivingOverviewEvidence(records, { limit, referenceDate: date });
const day = n => "2026-12-" + String(n).padStart(2, "0");
const series = n => Array.from({ length: n }, (_, i) => ({
  Date: new Date(Date.UTC(2026, 10, i + 1)).toISOString().slice(0, 10),
  Water_ml: 1200 + i * 100, Load_Score: i + 1, Sleep_Hours: 8 - i / 10,
  Practice_Minutes: i, Sugar_Score: i + 1, Caffeine_Score: i + 1
}));

test("latest 7, 14, 30 and all select eligible rows by date across gaps, independent of input order", () => {
  const records = series(35).reverse();
  records.push({ Date: "2021-01-01" }, { Date: referenceDate }, { Date: day(27) }, { Date: "bad" });
  for (const limit of [7, "14", 30, "all"]) {
    const { selected, coverage } = selectSavedRecords(records, { limit, referenceDate });
    const count = limit === "all" ? 37 : Number(limit);
    assert.equal(coverage.selectedCount, count);
    assert.equal(coverage.eligibleCount, 37);
    assert.equal(coverage.latestDate, referenceDate);
    assert.equal(coverage.earliestDate, limit === "all" ? "2021-01-01" : series(37 - count).at(-1).Date);
    assert.ok(coverage.calendarSpanDays > count);
    assert.equal(coverage.invalidDateCount, 1);
    assert.equal(coverage.futureDateCount, 1);
    assert.ok(selected.every(entry => entry.record === records[entry.index]));
  }
  assert.equal(build(records.slice(0, 3), 30).coverage.selectedCount, 3);
  assert.throws(() => build([], 8), RangeError);
  assert.throws(() => build([], 7, "2025-02-29"), RangeError);
  assert.throws(() => build([], 7, ""), RangeError);
});

test("local reference date includes today, admits future rows at midnight and never ages out sparse records", () => {
  const records = [19, 20, 26, 27].map(n => ({ Date: day(n) }));
  records.push({ Date: "2026-02-30" });
  const first = build(records).coverage;
  assert.deepEqual([first.earliestDate, first.latestDate, first.selectedCount, first.calendarSpanDays], [day(19), day(26), 3, 8]);
  const next = build(records, 7, day(27)).coverage;
  assert.deepEqual([next.earliestDate, next.latestDate, next.selectedCount, next.calendarSpanDays], [day(19), day(27), 4, 9]);
  assert.equal(next.invalidDateCount, 1);
  assert.equal(next.futureDateCount, 0);
  const leap = build(["2024-02-28", "2024-02-29", "2024-03-01", "2023-02-29", "2024-2-29", null]
    .map(Date => ({ Date })), 7, "2024-03-01").coverage;
  assert.equal(leap.calendarSpanDays, 3);
  assert.equal(leap.invalidDateCount, 3);
});

test("empty and fully excluded snapshots return unavailable metrics without fabricated zero observations", () => {
  for (const records of [[], [{ Date: day(27) }, {}, null]]) {
    const { coverage, domains, correlations } = build(records);
    assert.deepEqual([coverage.selectedCount, coverage.uniqueDateCount, coverage.calendarSpanDays], [0, 0, 0]);
    assert.equal(coverage.earliestDate, null);
    assert.equal(coverage.latestDate, null);
    assert.equal(domains.hydration.water.date.average, null);
    assert.equal(domains.hydration.water.record.status, "insufficient");
    assert.ok(correlations.every(pair => pair.coefficient === null));
  }
});

test("seven records across 26 days disclose conflicting totals, gaps and distinct denominators", () => {
  const records = [1, 4, 9, 12, 12, 21, 26].map((n, i) => ({
    Date: day(n), Water_ml: [2000, 3000, 0, 900, 1600, 0, null][i], Sugar_Score: 0, Caffeine_Score: 0
  }));
  const { coverage, domains, rows } = build(records);
  assert.deepEqual([coverage.requestedLimit, coverage.selectedCount, coverage.uniqueDateCount,
    coverage.earliestDate, coverage.latestDate, coverage.calendarSpanDays, coverage.gapDays],
    [7, 7, 6, day(1), day(26), 26, 20]);
  assert.deepEqual(coverage.duplicateDates, [{ date: day(12), indices: [3, 4], availableCount: 2 }]);
  const water = domains.hydration.water;
  assert.deepEqual(water.counts, { missing: 1, ambiguous: 2, invalid: 0 });
  assert.equal(water.record.denominator, 4);
  assert.equal(water.date.denominator, 2);
  assert.equal(water.date.average, 2500);
  assert.equal(water.date.min, 2000);
  assert.equal(water.date.max, 3000);
  assert.equal(water.date.conflictCount, 1);
  assert.deepEqual(water.date.exclusions[0].entries, [{ index: 3, value: 900 }, { index: 4, value: 1600 }]);
  assert.equal(domains.drinks.caffeineScore.record.eligibleCount, 0);
  assert.equal(domains.drinks.sugarScore.record.eligibleCount, 0);
  assert.equal(rows.length, 7);
});

test("identical values count once per date, one supported value survives blanks and a split tie never expands N", () => {
  const rows = [1, 1, 2, 2, 3, 4, 5, 6].map((n, i) => ({
    Date: day(n), Water_ml: i === 3 ? "" : 2000, Sleep_Hours: i === 3 ? 5 : 7, Updated_At: 100 - i
  }));
  const all = build(rows, "all");
  assert.equal(all.domains.hydration.water.record.denominator, 7);
  assert.equal(all.domains.hydration.water.date.denominator, 6);
  assert.equal(all.domains.sleep.hours.date.conflictCount, 1);
  const selected = build(rows);
  assert.deepEqual(selected.rows.map(r => r.index), [1, 2, 3, 4, 5, 6, 7]);
  assert.deepEqual(selected.coverage.partialBoundary, { date: day(1), indices: [1], availableCount: 2 });
  assert.equal(selected.domains.hydration.water.date.exclusions[0].reason, "partial_date");
  assert.equal(selected.domains.hydration.water.date.eligibleCount, 5);
});

test("field-specific zero, invalid, missing and derived states retain provenance and never turn blanks into rest", () => {
  const { rows, domains } = build([
    { Date: day(1), Water_ml: 0, Load_Score: 0, Sleep_Hours: 0, Practice_Minutes: "0", Caffeine_Score: 0, Sugar_Score: 0 },
    { Date: day(2), Water_ml: " ", Sleep_Hours: "", Practice_Minutes: null },
    { Date: day(3), Water_ml: -1, Sleep_Hours: 17, Practice_Minutes: 1441, Load_Score: false, Sugar_Score: "bad" },
    { Date: day(4), Activities: "วันพัก", Load_Score: 0, Sleep: "Low", Energy: "低", Practice_Type: "none", Practice_Minutes: 0 }
  ]);
  for (const key of ["water", "load", "caffeineScore", "sugarScore"]) assert.equal(rows[0].fields[key].state, "ambiguous");
  for (const key of ["hours", "minutes"]) assert.equal(rows[0].fields[key].state, "explicit_zero");
  for (const key of ["water", "hours", "minutes", "activity", "caffeineScore", "sugarScore"]) assert.equal(rows[1].fields[key].state, "missing");
  for (const key of ["water", "hours", "minutes", "load", "sugarScore"]) assert.equal(rows[2].fields[key].state, "invalid");
  assert.equal(rows[3].fields.load.state, "derived");
  assert.equal(rows[3].fields.minutes.state, "derived");
  assert.equal(rows[3].fields.recoveryOnly.value, true);
  assert.equal(domains.sleep.lowRecovery.record.trueCount, 2);
  assert.equal(domains.activity.activity.record.eligibleCount, 1);
  assert.equal(domains.energy.lowEnergy.record.trueCount, 1);
});

test("positive hydration mean and contextual ranges agree with Field Review on supported inputs, unlike workbook denominator", () => {
  const records = [0, 0, 2000, 3000].map((Water_ml, i) => ({ Date: day(i + 1), Water_ml, Activities: "officeWork", Load_Score: 1 }));
  const app = syntheticApp();
  app.context.fixture = records;
  const result = build(records).domains.hydration;
  assert.equal(result.water.record.average, 2500);
  assert.equal(result.water.record.denominator, 2);
  assert.equal(app.run("getFieldReviewStats(fixture).averageWater"), 2500);
  assert.equal(app.run("buildMasterSummary(fixture).Average_Water_ml"), 1250);
  assert.equal(app.run("buildFieldReview(fixture).Average_Water_ml"), 1250);
  assert.deepEqual(result.reference.record.comparisons, { below: 1, within: 0, above: 1 });
  assert.equal(build([{ Date: day(1), Water_ml: 2000 }]).domains.hydration.reference.record.status, "insufficient");
});

test("all registered activity aliases and hydration ranges match the runtime, including outdoor combinations", () => {
  const app = syntheticApp();
  const cases = app.run(`activityOptions.flatMap(a => [
    a.key, a.label, ...(a.legacyLabels || []), ...Object.values(translations).map(t => t.options.activities[a.key])
  ].map(Activities => ({ Activities, Load_Score: a.score, key: a.key })))`);
  cases.push({ Activities: "outdoorWork | badminton", Load_Score: 6 }, { Activities: "longRun | outdoorWork", Load_Score: 6 });
  for (const row of cases) {
    app.context.fixture = row;
    const expected = app.run("getHydrationReferenceForLogRow(fixture)");
    const { fields } = build([{ ...row, Date: day(1), Water_ml: 2600 }]).rows[0];
    if (row.key) assert.deepEqual(fields.activity.value, [row.key]);
    assert.equal(fields.load.value, row.Load_Score);
    assert.deepEqual([fields.reference.value.min, fields.reference.value.max], [expected.rangeMin, expected.rangeMax]);
  }
});

test("drink profiles preserve coverage, explicitly selected levels and missing attributes without applying defaults", () => {
  const profile = value => JSON.stringify([value]);
  const { rows, domains } = build([
    { Date: day(1), Drinks: "กาแฟดำ", Drink_Profile_JSON: profile({ type: "black_coffee" }), Sugar_Score: 0, Caffeine_Score: 2 },
    { Date: day(2), Drink_Profile_JSON: profile({ type: "tea", caffeine: "none", sweetness: "high" }), Sugar_Score: 3, Caffeine_Score: 0 },
    { Date: day(3), Drink_Profile_JSON: "[]", Sugar_Score: 0, Caffeine_Score: 0 },
    { Date: day(4), Drink_Profile_JSON: "{", Sugar_Score: 2 },
    { Date: day(5), Drink_Profile_JSON: profile({ type: "tea", caffeine: "high", sweetness: "low" }), Caffeine_Score: 0 }
  ]);
  assert.equal(rows[0].fields.caffeine.state, "ambiguous");
  assert.equal(rows[0].fields.caffeineScore.state, "ambiguous");
  assert.equal(rows[1].fields.caffeineScore.state, "derived");
  assert.equal(rows[1].fields.highSugar.value, true);
  assert.equal(rows[2].fields.drinks.state, "missing");
  assert.equal(rows[3].fields.sweetness.state, "invalid");
  assert.equal(rows[4].fields.caffeineScore.reason, "profile_score_mismatch");
  assert.equal(domains.drinks.drinks.record.eligibleCount, 3);
});

test("Mind Note presence, legacy support and practice context remain separate and exclude free text", () => {
  const result = build([
    { Date: day(1), Mind: "Neutral", Mind_Note_Feeling: "calm", Support_Need: "rest_first", Mind_Note_Text: "  " },
    { Date: day(2), Mind_Note_Text: "synthetic-private-note", Practice_Context_JSON: JSON.stringify({
      root: "body", type: "walking", minutes: 12, note: "synthetic-private-practice"
    }) }
  ]);
  assert.equal(result.domains.mindNote.note.record.denominator, 2);
  assert.equal(result.domains.mindNote.note.record.eligibleCount, 1);
  assert.equal(result.domains.mindNote.need.date.observations[0].value, "rest_first");
  assert.equal(result.domains.practice.minutes.date.observations[0].value, 12);
  assert.equal(result.domains.practice.practiceNote.record.eligibleCount, 1);
  assert.doesNotMatch(JSON.stringify(result), /synthetic-private/);
});

test("co-occurrence requires the same row, separates high-load coverage and does not join duplicate dates", () => {
  const { coOccurrences, domains } = build([
    { Date: day(1), Load_Score: 6, Sleep_Hours: 5.5, Energy: "Low" },
    { Date: day(2), Load_Score: 6 },
    { Date: day(2), Sleep_Hours: 4 },
    { Date: day(3), Load_Score: 3, Sleep_Hours: 7, Energy: "Good" },
    { Date: day(4), Load_Score: 2.25, Energy_Causes: "sleep_low" }
  ]);
  assert.equal(domains.activity.highLoad.record.trueCount, 2);
  assert.equal(domains.sleep.lowRecovery.record.trueCount, 3);
  assert.equal(domains.activity.level.date.observations.at(-1).value, "light");
  for (const pair of coOccurrences) {
    assert.equal(pair.record.denominator, 1);
    assert.equal(pair.record.highWithoutContext, 1);
    assert.equal(pair.date.count, 1);
    assert.deepEqual(pair.date.dates, [day(1)]);
  }
});

test("conflicting source values cannot re-enter date evidence through matching categories or flags", () => {
  const { domains, coOccurrences } = build([
    { Date: day(1), Load_Score: 6, Sleep_Hours: 5, Energy: "Low" },
    { Date: day(1), Load_Score: 7, Sleep_Hours: 5.5, Energy: "Low" },
    { Date: day(2), Load_Score: 2, Load_Level: "High load" }
  ]);
  assert.equal(domains.activity.highLoad.date.exclusions[0].reason, "conflicting_source");
  assert.equal(domains.activity.highLoad.counts.ambiguous, 1);
  assert.equal(domains.sleep.lowRecovery.date.eligibleCount, 0);
  assert.equal(domains.energy.lowEnergy.date.trueCount, 1);
  for (const pair of coOccurrences) {
    assert.equal(pair.record.count, 2);
    assert.equal(pair.date.count, 0);
    assert.equal(pair.date.status, "insufficient");
  }
});

test("a missing non-default input omits only its own pair; zero sleep and practice remain eligible", () => {
  const records = series(11);
  records[0].Sleep_Hours = 0;
  records[0].Practice_Minutes = 0;
  records[1].Sleep_Hours = "";
  records[1].Water_ml = 0;
  const { correlations } = build(records, "all");
  for (const i of [0, 1, 5]) {
    assert.equal(correlations[i].denominator, 10);
    assert.equal(correlations[i].status, "eligible");
    assert.equal(correlations[i].exclusions[0].reason, "unpaired");
  }
});

test("six existing correlations match runtime coefficients and n=9/10/29/30 boundaries on supported pairs", () => {
  const app = syntheticApp();
  for (const n of [9, 10, 29, 30]) {
    app.context.fixture = series(n);
    const legacy = app.run("buildSignalRelationshipCards(fixture)");
    const { correlations } = build(app.context.fixture, "all");
    assert.equal(correlations.length, 6);
    correlations.forEach((pair, i) => {
      assert.equal(pair.denominator, legacy[i].n);
      assert.equal(pair.phase, n < 10 ? null : n < 30 ? "tentative" : "observed");
      if (n < 10) assert.equal(pair.coefficient, null);
      else {
        assert.ok(Math.abs(pair.coefficient - legacy[i].r) < 1e-12);
        assert.equal(pair.strength, "strong");
      }
    });
  }
});

test("constant inputs, duplicate pairs and normalized defaults withhold coefficients even when legacy r exists", () => {
  const rows = series(11);
  const constant = build(rows.map(r => ({ ...r, Sleep_Hours: 7 })), "all").correlations[1];
  assert.deepEqual(constant.reasons, ["constant_input"]);
  const duplicate = build([...rows, rows[0]], "all").correlations[0];
  assert.ok(duplicate.reasons.includes("duplicate_paired_date"));
  const app = syntheticApp();
  app.context.fixture = rows.map((r, i) => i ? r : { ...r, Load_Score: 0, Caffeine_Score: "", Sugar_Score: 0 });
  const result = build(app.context.fixture, "all");
  const legacy = app.run("buildSignalRelationshipCards(fixture)");
  for (const pair of result.correlations.slice(0, 5)) {
    assert.equal(pair.denominator, 10);
    assert.equal(pair.coefficient, null);
    assert.ok(pair.reasons.includes("ambiguous_normalization"));
    assert.equal(pair.status, "ineligible");
  }
  assert.ok(legacy.slice(0, 5).every(pair => pair.hasCoefficient));
  assert.equal(result.correlations[5].status, "eligible");
});

test("frozen snapshots produce deterministic evidence without changing any storage, draft, notes or nested inputs", () => {
  const app = syntheticApp();
  const writes = app.writes.length;
  const records = Object.freeze([Object.freeze({
    Date: day(1), Sleep_Hours: 7, Mind_Note_Text: "synthetic-private-note",
    nested: Object.freeze({ values: Object.freeze([1, 2]) }),
    get Reflection_Text() { throw new Error("Reflection read"); },
    get Meal_Log() { throw new Error("Meal read"); }
  })]);
  const sandbox = { window: {}, localStorage: app.storage };
  vm.runInNewContext(fs.readFileSync(require.resolve("../js/livingOverviewEvidence"), "utf8"), sandbox);
  const first = build(records);
  const browserResult = sandbox.window.MHBLivingOverviewEvidence.buildLivingOverviewEvidence(records, { limit: 7, referenceDate });
  assert.equal(JSON.stringify(browserResult), JSON.stringify(first));
  assert.deepEqual(build(records), first);
  assert.equal(first.domains.hydration.water.id, "hydration.water");
  assert.equal(app.writes.length, writes);
  assert.deepEqual(records[0].nested.values, [1, 2]);
  assert.doesNotMatch(JSON.stringify(first), /synthetic-private|Reflection_Text|Meal_Log|narrative/);
});
