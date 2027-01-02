const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');

test('Today State keeps sleep first and preserves its complete labeled section', () => {
  const stateStart = html.indexOf('id="todaySignalStateDetail"');
  const stateEnd = html.indexOf('</article>', stateStart);
  assert.ok(stateStart >= 0 && stateEnd > stateStart);
  const state = html.slice(stateStart, stateEnd);
  const sleepIndex = state.indexOf('<div class="choice-group" data-field="sleep">');
  const energyIndex = state.indexOf('<div class="choice-group" data-field="energy">');
  const causeIndex = state.indexOf('<div class="choice-group">', energyIndex);
  const mindIndex = state.indexOf('<div class="choice-group" data-field="mind">');

  assert.ok(sleepIndex >= 0 && sleepIndex < energyIndex);
  assert.ok(energyIndex < causeIndex && causeIndex < mindIndex);
  const sleep = state.slice(sleepIndex, energyIndex);
  for (const content of [
    'id="sleepHoursInput"',
    'data-i18n="sleepHoursUnit"',
    'data-i18n-placeholder="sleepHoursPlaceholder"',
    'id="sleepDerivedBadge"',
    'data-i18n="sleepFallbackHelper"',
    'aria-label="Sleep"',
    'data-option-group="sleep"'
  ]) assert.ok(sleep.includes(content), content);
  assert.equal((sleep.match(/data-option-group="sleep"/g) || []).length, 3);
});

test('sleep and running distance retain decimal inputs with the new shell revision', () => {
  for (const id of ['sleepHoursInput', 'runDistanceInput']) {
    const input = html.match(new RegExp('<input[^>]*id="' + id + '"[^>]*>'))?.[0] || '';
    assert.match(input, /type="text"/);
    assert.match(input, /inputmode="decimal"/);
  }
  const worker = fs.readFileSync(path.join(__dirname, '../sw.js'), 'utf8');
  assert.match(worker, /v0\.1\.41/);
});
