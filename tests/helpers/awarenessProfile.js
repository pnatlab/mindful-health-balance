const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { syntheticApp } = require("./syntheticApp");
const registry = require("../../js/config/awarenessPolicy");
const { resolveAwarenessPolicy } = require("../../js/yesterdayContext");
const html = fs.readFileSync(path.join(__dirname, "../../index.html"), "utf8");
const preview = html.slice(html.indexOf('<section id="awarenessPreview"'), html.indexOf('<aside class="intention-context-trace"'));
const source = fs.readFileSync(path.join(__dirname, "../../js/awarenessProfile.js"), "utf8");

// Exercise the real preview script using the app's synthetic Profile and a
// minimal DOM for the separate controls. Browser tests cover native behavior.
function setup(language = "en", options = {}) {
  const app = syntheticApp({ language, daily: "[]", ...options });
  app.useProductionProfileForm();
  app.run("bindEvents(); loadUserIntentionProfileIntoForm()");
  const { context, node, listeners } = app;
  const panel = node("#awarenessPreview");
  const radios = ["off", "auto", "custom"].map(value => ({ value, checked: false }));
  const translated = Array.from(preview.matchAll(/data-aw="([^"]+)"/g), match => ({ dataset: { aw: match[1] } }));
  node("#awSources").open = false;
  panel.querySelector = node;
  panel.querySelectorAll = selector => selector === "[data-aw]" ? translated : radios;
  for (const selector of ["#awResult", "#awExplanation", "#awTarget"]) {
    const element = node(selector);
    element.replaceChildren = () => { element.children = []; };
    element.append = child => element.children.push(child);
    element.removeAttribute = name => { delete element.attributes[name]; };
  }
  context.document.documentElement = { lang: language === "zh" ? "zh-CN" : language };
  context.document.createElement = tag => ({ tag });
  context.MutationObserver = class {
    constructor(callback) { app.translate = callback; }
    observe() {}
  };
  const choices = [];
  context.window.MHBAwarenessPolicy = registry;
  context.window.MHBYesterdayContext = {
    resolveAwarenessPolicy(input) {
      const policy = resolveAwarenessPolicy(input);
      choices.push(policy);
      return policy;
    },
    evaluateYesterdayContext() { assert.fail("preview evaluated records"); }
  };
  const read = app.storage.getItem;
  app.storage.getItem = key => {
    assert.notEqual(key, "mindfulHealthDailyLog", "unexpected Daily Log access");
    return read(key);
  };
  context.fetch = () => assert.fail("preview fetched external data");
  app.run("buildReflection = buildReflectionDisplay = readPeriod = () => { throw Error('Unexpected reading'); }");
  context.window.MHBAwarenessPreferences = require("../../js/awarenessPreferences");
  context.window.localStorage = app.storage;
  context.window.confirm = context.confirm;
  context.window.updateProfileDataActions = context.updateProfileDataActions;
  vm.runInContext(source, context);
  listeners["DOMContentLoaded"]();
  const change = () => listeners["#awarenessPreview:change"]();
  const mode = value => {
    radios.forEach(input => { input.checked = input.value === value; });
    change();
  };
  const lines = id => node("#" + id).children.map(item => item.textContent);
  const click = id => listeners["#" + id + ":click"]();
  return { ...app, mode, change, lines, choices, radios, translated, click,
    profile: context.window.MHBAwarenessProfile, statusText: () => node("#awStatus").textContent,
    allowLogForImport() { app.storage.getItem = read; } };
}

module.exports = { setup, html, preview, source };
