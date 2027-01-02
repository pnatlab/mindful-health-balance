const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { syntheticApp } = require('./helpers/syntheticApp');

test('Feeling has one accessible question across three clusters, separate from Needs', () => {
  const html = fs.readFileSync(require.resolve('../index.html'), 'utf8');
  const start = html.indexOf('aria-labelledby="feelingQuestion"');
  const end = html.indexOf('mind-note-support-section');
  assert.ok(start > 0 && end > start);
  const question = html.slice(start, end);
  assert.match(question, /id="feelingQuestion" data-i18n="mindNoteFeelingLabel"/);
  assert.equal(question.match(/role="group" aria-labelledby="mindNoteFeeling/g).length, 3);
  assert.doesNotMatch(question, /data-mind-note-field="mindNoteSupport"/);
  assert.match(html.slice(end), /role="group"[^>]+id="mindNoteSupportGroup"/);
});

test('activity and cause buttons mirror multi-selection and clearing without storage writes', () => {
  const app = syntheticApp();
  const items = ['walk','rest','other'].map(activity => ({dataset:{activity},classList:{toggle(){}},
    setAttribute(key,value){this[key]=value;}}));
  const cause = {...items[0],dataset:{energyCause:'unknown'}};
  app.context.document.querySelectorAll = selector => selector === '[data-activity]' ? items : [cause];
  app.run('appState.activities=["walk","rest"];appState.energyCauses=["unknown"];updateActivityUI();updateEnergyCauseUI()');
  assert.deepEqual(items.map(item=>item['aria-pressed']), ['true','true','false']);
  assert.equal(cause['aria-pressed'],'true');
  app.run('appState.activities=[]; appState.energyCauses=[];updateActivityUI();updateEnergyCauseUI()');
  assert.ok([...items,cause].every(item=>item['aria-pressed']==='false'));
  assert.deepEqual(app.writes,[]);
});
