const assert = require('node:assert/strict');
const test = require('node:test');
const { syntheticApp } = require('./helpers/syntheticApp');

function hydrationFixture(width = 390) {
  const daily = JSON.stringify([
    { Date: '2026-10-31', Water_ml: 500 },
    { Date: '2026-11-01', Water_ml: 750, Mind_Note_Text: 'Synthetic note' }
  ]);
  const f = syntheticApp({ daily, now: '2026-11-01T12:00:00' });
  const { document, window } = f.context;
  const frames = [];
  const scrolls = [];
  window.innerWidth = width;
  window.requestAnimationFrame = callback => frames.push(callback);
  document.body = f.node('body');
  const hydration = f.node('[data-today-signal-detail="hydration"]');
  hydration.dataset.todaySignalDetail = 'hydration';
  hydration.dataset.todayStep = '1';
  hydration.scrollIntoView = options => scrolls.push(options.behavior);
  const water = f.node('[data-water="250"]');
  water.dataset.water = '250';
  const drinks = f.node('[data-today-signal-detail="drinks"]');
  drinks.dataset.todaySignalDetail = 'drinks';
  drinks.dataset.todayStep = '1';
  drinks.scrollIntoView = options => scrolls.push(options.behavior);
  const queryAll = document.querySelectorAll;
  document.querySelectorAll = selector => {
    if (selector === '[data-water]') return [water];
    if (selector === '[data-today-signal-detail]' || selector === '[data-today-step]') return [hydration, drinks];
    return queryAll(selector);
  };
  const { updateTodayInputStepUI, updateTodaySignalCockpitUI, updateHydrationVisual } = f.context;
  f.useProductionFormSync();
  Object.assign(f.context, { updateTodayInputStepUI, updateTodaySignalCockpitUI, updateHydrationVisual });
  f.node('.water-glass-visual').style = { setProperty(name, value) { this[name] = value; } };
  // Register the real startup event handlers without unrelated widgets or timers.
  for (const name of ['applyThemePreference', 'applyTranslations', 'renderDrinkOptions', 'renderActivityOptions',
    'renderEnergyCauseOptions', 'renderPracticeOptions', 'loadUserIntentionProfileIntoForm', 'initWelcome',
    'startThemeAutoRefresh', 'updateTodayStateOrb', 'startTodayStateOrbRefresh']) {
    f.context[name] = () => {};
  }
  f.listeners.DOMContentLoaded();
  return { f, daily, frames, scrolls, hydration };
}

test('mobile Hydration selection finishes scrolling before the first water tap', () => {
  const { f, daily, frames, scrolls, hydration } = hydrationFixture();
  f.listeners['.signal-cockpit-list:click']({
    target: { closest: () => ({ dataset: { todaySignal: 'hydration' } }) }
  });
  assert.equal(hydration.hidden, false);
  assert.deepEqual(scrolls, ['instant']);
  assert.equal(frames.length, 0, 'no deferred scroll can run during the tap');
  f.listeners['[data-water="250"]:click']();
  assert.deepEqual(scrolls, ['instant']);
  assert.equal(f.run('appState.waterMl'), 1000);
  assert.equal(f.run('todayInputStep'), 1);
  assert.equal(f.run('activeTodaySignal'), 'hydration');
  assert.equal(f.node('[data-living-value="hydration"]').textContent, '1,000 ml');
  assert.equal(f.node('.water-glass-visual').style['--water-level'], `${1000 / 2200 * 100}%`);
  assert.equal(f.values.get('mindfulHealthDailyLog'), daily);
  assert.equal(f.writes.filter(key => key === 'mindfulHealthBalance:2026-11-01').length, 1);
});

test('desktop Hydration selection and form updates do not request scrolling', () => {
  const { f, frames, scrolls } = hydrationFixture(1280);
  f.run('setActiveTodaySignal("hydration", { userInitiated: true })');
  f.listeners['[data-water="250"]:click']();
  assert.deepEqual(scrolls, []);
  assert.equal(frames.length, 0);
});

test('a pending scroll for another signal cannot retarget Hydration', () => {
  const { f, frames, scrolls } = hydrationFixture();
  f.run('setActiveTodaySignal("drinks", { userInitiated: true })');
  assert.equal(frames.length, 1);
  f.run('setActiveTodaySignal("hydration", { userInitiated: true })');
  frames.shift()();
  assert.deepEqual(scrolls, ['instant']);
  f.run('setActiveTodaySignal("drinks", { userInitiated: true })');
  frames.shift()();
  assert.deepEqual(scrolls, ['instant', 'smooth']);
});

test('startup and resume preserve explicit Today navigation and save only the draft per tap', () => {
  const { f, daily, scrolls, hydration } = hydrationFixture();
  const tap = () => {
    f.listeners.pointerdown();
    f.listeners.focusin();
    f.listeners['[data-water="250"]:click']();
  };
  tap();
  f.listeners['#goTodayStepTwo:click']();
  assert.equal(hydration.hidden, true);
  f.listeners['#goTodayStepOne:click']();
  f.context.document.hidden = true;
  f.listeners.visibilitychange();
  f.context.document.hidden = false;
  f.listeners.visibilitychange();
  f.listeners.focus();
  assert.equal(f.run('todayInputStep'), 1);
  assert.equal(hydration.hidden, false);
  tap();
  assert.equal(f.run('appState.waterMl'), 1250);
  assert.equal(f.run('currentView'), 'today');
  assert.equal(f.run('activeTodaySignal'), 'hydration');
  assert.equal(f.run('appState.mindNoteText'), 'Synthetic note');
  assert.deepEqual(scrolls, []);
  assert.equal(f.values.get('mindfulHealthDailyLog'), daily);
  const draftKey = 'mindfulHealthBalance:2026-11-01';
  assert.equal(f.writes.filter(key => key === draftKey).length, 2);
  assert.equal(JSON.parse(f.values.get(draftKey)).waterMl, 1250);
  f.listeners['#saveTodayFromStepOne:click']();
  assert.equal(f.daily().length, 2);
  assert.equal(f.daily().find(row => row.Date === '2026-11-01').Water_ml, 1250);
  assert.equal(f.daily().find(row => row.Date === '2026-10-31').Water_ml, 500);
  f.listeners['#resetWater:click']();
  assert.equal(f.run('appState.waterMl'), 0);
  f.run('renderPracticeTypeOptions = () => {}; resetDrinkProfileForm = () => {}');
  f.listeners['#restoreCurrentForm:click']();
  assert.equal(f.run('appState.waterMl'), 1250);
  assert.equal(f.run('todayInputStep'), 1);
  assert.deepEqual(scrolls, []);
});
