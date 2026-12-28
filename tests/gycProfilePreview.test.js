const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { setup, html, preview, source } = require("./helpers/awarenessProfile");
const registry = require("../js/config/awarenessPolicy");
const { previewAssets } = require("../tools/gyc-profile-preview/serve.cjs");
const { copy } = require("../js/awarenessProfile");

test("production Profile and the local review server use the same awareness section and assets", () => {
  assert.ok(html.indexOf('id="saveIntentionProfile"') < html.indexOf('id="awarenessPreview"'));
  assert.equal(html.match(/id="awarenessPreview"/g).length, 1);
  assert.equal(preview.match(/type="radio"/g).length, 3);
  assert.equal(preview.match(/type="checkbox"/g).length, 2);
  assert.equal(preview.match(/<select /g).length, 2);
  assert.equal(preview.match(/<button /g).length, 3);
  assert.match(preview, /<details id="awSources">\s*<summary/);
  assert.match(preview, /role="status" aria-atomic="true"/);
  assert.match(preview, /aria-labelledby="awTitle"/);
  assert.match(preview, /aria-describedby="awResult"/);
  assert.doesNotMatch(preview, /<form|type="submit"|<input[^>]*name="(?!awMode)/);
  const review = previewAssets().get("/index.html").body;
  assert.ok(review.includes(preview));
  assert.doesNotMatch(review, /cdn\.sheetjs|js\/pwa\.js|manifest\.webmanifest/);
  const scripts = ["config/awarenessPolicy", "yesterdayContext", "awarenessPreferences", "awarenessProfile"];
  let offset = 0;
  for (const name of scripts) {
    const asset = "js/" + name + ".js";
    assert.ok(html.indexOf(asset) > offset);
    offset = html.indexOf(asset);
    assert.ok(review.includes(asset));
    assert.ok(fs.readFileSync(path.join(__dirname, "../sw.js"), "utf8").includes(asset));
  }
  assert.doesNotMatch(html, /tools\/gyc-profile-preview/);
  assert.doesNotMatch(source, /sessionStorage|evaluateYesterdayContext|getDailyLog|fetch\(|buildReflection|readPeriod/);
});

test("Off, Auto, empty Custom and the two independent switches resolve through the real engine", () => {
  const f = setup();
  const { node, mode, lines, choices, change } = f;
  assert.equal(node("#awarenessPreview").hidden, false);
  assert.equal(node("#awSources").open, false);
  assert.equal(choices.at(-1).mode, "off");
  assert.deepEqual(lines("awResult"), [copy.en.inactive]);
  mode("auto");
  assert.deepEqual(choices.at(-1).activeDomains, ["water", "load"]);
  assert.equal(node("#awCustom").hidden, true);
  mode("custom");
  assert.equal(node("#awCustom").hidden, false);
  assert.equal(choices.at(-1).reason, "empty_custom");
  assert.equal(node("#awSave").disabled, true);
  assert.deepEqual(lines("awResult"), [copy.en.empty]);
  node("#awLoad").checked = true;
  change();
  assert.deepEqual(choices.at(-1).activeDomains, ["load"]);
  node("#awWater").checked = true;
  change();
  assert.deepEqual(choices.at(-1).activeDomains, ["water", "load"]);
  assert.equal(node("#awTargetLabel").hidden, true);
  node("#awLoad").checked = false;
  change();
  assert.deepEqual(choices.at(-1).activeDomains, ["water"]);
  mode("off");
  mode("custom");
  assert.deepEqual(choices.at(-1).activeDomains, ["water"]);
  node("#awWater").checked = false;
  change();
  assert.equal(choices.at(-1).reason, "empty_custom");
  assert.equal(node("#awSave").disabled, true);
  assert.deepEqual(f.writes, []);
});

test("the target menu uses registry steps and invalid values never substitute a default or enable load", () => {
  const f = setup();
  const { node, mode, change, choices, lines } = f;
  const target = node("#awTarget");
  const { min, max, step } = registry.rules[0].custom.target;
  const expected = [""];
  for (let value = min; value <= max; value += step) expected.push(String(value));
  assert.deepEqual(target.children.map(item => item.value), expected);
  mode("custom");
  node("#awWater").checked = true;
  node("#awLoad").checked = true;
  node("#awChoice").value = "target";
  for (const value of ["", "0", "2100", "4250", "1e3", "0x7d0", "bad", "2000.5"]) {
    target.value = value;
    change();
    assert.equal(choices.at(-1).reason, "invalid_custom");
    assert.equal(target.attributes["aria-invalid"], "true");
    assert.equal(node("#awSave").disabled, true);
    assert.deepEqual(lines("awResult"), [copy.en.invalidTarget]);
  }
  for (const value of expected.slice(1)) {
    target.value = value;
    change();
    assert.equal(target.attributes["aria-invalid"], undefined);
    assert.equal(choices.at(-1).comparisons[0].threshold, Number(value));
    assert.equal(choices.at(-1).comparisons[0].operator, "lt");
    assert.equal(choices.at(-1).comparisons[0].source, "userDeclaration");
  }
  node("#awChoice").value = "app";
  change();
  assert.equal(choices.at(-1).comparisons[0].operator, "lte");
  assert.equal(choices.at(-1).comparisons[0].source, "mhbHeuristic");
  assert.equal(node("#awTargetLabel").hidden, true);
});

test("all locales present the same rule ownership, comparator, version and offline source attribution", () => {
  for (const lang of ["th", "en", "zh"]) {
    const f = setup(lang);
    const labels = copy[lang];
    assert.deepEqual(Object.keys(labels), Object.keys(copy.en));
    for (const item of f.translated) assert.equal(item.textContent, labels[item.dataset.aw]);
    f.mode("auto");
    const summary = f.lines("awResult");
    const explanation = f.lines("awExplanation");
    assert.ok(explanation.includes(labels.defaults.replace("{version}", registry.policyVersion)));
    assert.ok(explanation.includes(labels.offline) && explanation.includes(labels.research));
    assert.ok(explanation.some(line => line.includes("2,000")));
    for (const [i, comparison] of f.choices.at(-1).comparisons.entries()) {
      const formatted = labels[comparison.unit].replace("{value}", comparison.threshold.toLocaleString("en"));
      assert.ok(summary[i].includes(labels[comparison.operator].replace("{amount}", formatted)));
      assert.ok(summary[i].includes(labels[comparison.source]));
      assert.ok(explanation.includes(summary[i]));
      assert.ok(explanation.includes(labels[comparison.explanation.why]));
      assert.ok(explanation.includes(labels[comparison.explanation.limit]));
    }
    const links = f.node("#awExplanation").children.filter(item => item.tag === "a");
    assert.equal(links.length, 3);
    for (const [i, [id, metadata]] of Object.entries(registry.sources).entries()) {
      assert.equal(links[i].href, metadata.url);
      assert.equal(links[i].rel, "noopener noreferrer");
      assert.ok(links[i].textContent.includes(metadata.title));
      assert.ok(links[i].textContent.includes(metadata.organization));
      assert.ok(links[i].textContent.includes(String(metadata.year)));
      assert.ok(explanation.includes(labels[id]));
    }
    f.mode("custom");
    f.node("#awWater").checked = true;
    f.node("#awChoice").value = "target";
    f.node("#awTarget").value = "2000";
    f.change();
    assert.ok(f.lines("awResult")[0].includes(labels.lt.replace("{amount}", labels.ml.replace("{value}", "2,000"))));
    assert.ok(f.lines("awResult")[0].includes(labels.userDeclaration));
    assert.ok(f.lines("awExplanation").includes(labels["aw.waterTargetWhy"]));
    assert.deepEqual(f.writes, []);
  }
});

test("language changes preserve the draft and discard restores only awareness settings", () => {
  const f = setup("th");
  const { node, mode, change, lines, run } = f;
  node("#intentionDisplayName").value = "เมฆ";
  node("#intentionAddressStyle").value = "polite_name";
  node("#intentionPreferredTone").value = "concise";
  run("renderIntentionProfileScaffold()");
  const original = [node("#intentionAddressPreview").textContent, node("#intentionTonePreview").textContent];
  mode("custom");
  node("#awWater").checked = true;
  node("#awChoice").value = "target";
  node("#awTarget").value = "2000";
  change();
  node("#awSources").open = true;
  f.context.document.documentElement.lang = "zh-CN";
  f.translate();
  assert.ok(lines("awResult")[0].includes(copy.zh.userDeclaration));
  assert.equal(node("#awTarget").value, "2000");
  assert.equal(node("#awSources").open, true);
  f.listeners["#awDiscard:click"]();
  assert.equal(node("#awTarget").value, "");
  assert.equal(node("#awWater").checked, false);
  assert.deepEqual(lines("awResult"), [copy.zh.inactive]);
  assert.deepEqual([node("#intentionAddressPreview").textContent, node("#intentionTonePreview").textContent], original);
  assert.equal(node("#intentionDisplayName").value, "เมฆ");
  assert.equal(node("#intentionPreferredTone").value, "concise");
  assert.deepEqual(f.writes, []);
});

test("Profile Save and Clear retain their own scope, and an unsaved draft starts Off on reload", () => {
  const f = setup("th");
  const { node, mode, change, listeners, values, run } = f;
  const key = "mhb_user_intention_profile_v1";
  const before = [...values];
  mode("custom");
  node("#awWater").checked = true;
  node("#awChoice").value = "target";
  node("#awTarget").value = "2000";
  change();
  assert.deepEqual([...values], before);
  assert.deepEqual(f.writes, []);
  f.failures.read = null;
  node("#intentionDisplayName").value = "เมฆ";
  node("#intentionPreferredTone").value = "friendly";
  listeners["#saveIntentionProfile:click"]();
  const saved = JSON.parse(values.get(key));
  assert.equal(saved.displayName, "เมฆ");
  assert.equal(saved.preferredTone, "friendly");
  assert.doesNotMatch(values.get(key), /awareness|targetMl|policyVersion|custom"/);
  assert.deepEqual(f.writes, [key]);
  assert.equal(node("#awTarget").value, "2000");
  assert.equal(run("appState.generatedReflection"), "");
  assert.equal(run("appState.reflectionProvenance"), undefined);
  listeners["#clearIntentionProfile:click"]();
  assert.equal(node("#awTarget").value, "2000");
  assert.equal(JSON.parse(values.get(key)).preferredTone, "");
  assert.deepEqual(f.writes, [key, key]);
  const fresh = setup("th");
  assert.equal(fresh.choices.at(-1).mode, "off");
  assert.equal(fresh.node("#awTarget").value, "");
  assert.equal(fresh.node("#awSources").open, false);
});
