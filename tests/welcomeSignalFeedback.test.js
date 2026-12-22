const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const { syntheticApp } = require('./helpers/syntheticApp');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(root, 'style.css'), 'utf8');
const plain = value => JSON.parse(JSON.stringify(value));

function makeControl(dataset) {
  const classes = new Set();
  return {
    dataset,
    attributes: {},
    classList: { toggle(name, enabled) { enabled ? classes.add(name) : classes.delete(name); } },
    setAttribute(name, value) { this.attributes[name] = String(value); },
    hasClass(name) { return classes.has(name); }
  };
}

test('Welcome and About expose the same localized language and theme preferences', () => {
  const welcome = html.match(/<div class="welcome-preferences"[^>]*>([\s\S]*?)<\/div>\s*<div class="welcome-actions">/);
  assert.ok(welcome, 'Welcome settings appear before the existing actions');
  assert.deepEqual([...welcome[1].matchAll(/data-lang="([^"]+)"/g)].map(match => match[1]), ['th', 'en', 'zh']);
  assert.deepEqual([...welcome[1].matchAll(/data-theme-value="([^"]+)"/g)].map(match => match[1]), ['auto', 'light', 'dark']);
  assert.match(welcome[1], /data-i18n-aria-label="languageControlLabel"/);
  assert.match(welcome[1], /data-i18n-aria-label="themeControlLabel"/);
  assert.match(html, /id="beginWelcome"[\s\S]*?id="openIntentionProfile"/);
  assert.equal((html.match(/class="language-toggle"/g) || []).length, 2);
  assert.equal((html.match(/class="theme-toggle"/g) || []).length, 2);
  assert.match(css, /\.welcome-preferences[\s\S]*?min-height: 44px/);

  const fixture = syntheticApp({ language: 'en' });
  const languageButtons = ['th', 'en', 'zh', 'th', 'en', 'zh'].map(lang => makeControl({ lang }));
  const themeButtons = ['auto', 'light', 'dark', 'auto', 'light', 'dark'].map(themeValue => makeControl({ themeValue }));
  fixture.context.document.querySelectorAll = selector => selector === '[data-lang]'
    ? languageButtons
    : selector === '[data-theme-value]' ? themeButtons : [];
  fixture.context.document.body = { dataset: {} };

  for (const language of ['th', 'en', 'zh']) {
    assert.equal(fixture.run(`setLanguagePreference(${JSON.stringify(language)})`), true);
    assert.equal(fixture.values.get('mindfulHealthLanguage'), language);
    for (const button of languageButtons) {
      const active = button.dataset.lang === language;
      assert.equal(button.hasClass('is-active'), active);
      assert.equal(button.attributes['aria-pressed'], String(active));
    }
  }
  assert.equal(fixture.run('setLanguagePreference("xx")'), false);

  for (const theme of ['auto', 'light', 'dark']) {
    fixture.run(`setThemePreference(${JSON.stringify(theme)})`);
    assert.equal(fixture.values.get('mindfulHealthTheme'), theme);
    for (const button of themeButtons) {
      const active = button.dataset.themeValue === theme;
      assert.equal(button.hasClass('is-active'), active);
      assert.equal(button.attributes['aria-pressed'], String(active));
    }
  }
});

test('Daily Signal cards restore original three-dot availability states and recorded summaries without writes', () => {
  const fixture = syntheticApp({ language: 'en' });
  const expectedCards = [
    ['state', 'State', 'cockpitStateSummary', 'cockpitStateDots'],
    ['hydration', 'Hydration', 'cockpitHydrationSummary', 'cockpitHydrationDots'],
    ['drinks', 'Drinks', 'cockpitDrinksSummary', 'cockpitDrinksDots'],
    ['load', 'Load', 'cockpitLoadSummary', 'cockpitLoadDots']
  ];
  for (const [key, domKey, summaryId, dotsId] of expectedCards) {
    const button = html.match(new RegExp(`<button[^>]*data-today-signal="${key}"[\\s\\S]*?<\\/button>`));
    assert.ok(button, `${key} card exists`);
    assert.match(button[0], new RegExp(`id="${summaryId}"`));
    assert.match(button[0], new RegExp(`id="${dotsId}" aria-hidden="true"><span><\\/span><span><\\/span><span><\\/span><\\/span>`));
  }
  assert.doesNotMatch(html, /dailyBalanceCount|dailyBalanceOrb/);
  assert.match(css, /\.signal-cockpit-item \.signal-cockpit-summary\s*\{[\s\S]*?display: block/);

  const before = [...fixture.values.entries()];
  fixture.context.document.body = { dataset: {} };
  fixture.run('updateTodaySignalCockpitUI()');
  for (const [key, domKey, summaryId, dotsId] of expectedCards) {
    assert.equal(fixture.node(`#${dotsId}`).dataset.signalProgress, '0', `${key} begins unrecorded`);
    assert.notEqual(fixture.node(`#${summaryId}`).textContent, '', `${key} has an explicit empty summary`);
    assert.match(fixture.node(`[data-today-signal="${key}"]`).attributes['aria-label'], /Empty/);
  }

  fixture.run('appState.selectedState.energy="กลาง"; appState.waterMl=250; updateTodaySignalCockpitUI()');
  assert.equal(fixture.node('#cockpitStateDots').dataset.signalProgress, '1');
  assert.equal(fixture.node('#cockpitHydrationDots').dataset.signalProgress, '1');
  assert.notEqual(fixture.node('#cockpitStateSummary').textContent, 'No inner state yet');
  assert.match(fixture.node('#cockpitHydrationSummary').textContent, /250 ml/);
  assert.match(fixture.node('[data-today-signal="hydration"]').attributes['aria-label'], /Started/);

  fixture.run('appState.selectedState.mind="เฉย ๆ"; appState.waterMl=1250; appState.drinkProfiles=[{type:"coffee", sweetness:"none", caffeine:"low", milk:"no", amount:"1 glass"}]; appState.activities=["longWalk"]; updateTodaySignalCockpitUI()');
  for (const [, , , dotsId] of expectedCards) assert.equal(fixture.node(`#${dotsId}`).dataset.signalProgress, '3');
  assert.match(fixture.node('#cockpitDrinksSummary').textContent, /1 item/);
  assert.match(fixture.node('#cockpitLoadSummary').textContent, /walking/i);
  assert.deepEqual([...fixture.values.entries()], before);
  assert.deepEqual(fixture.writes, []);
});
