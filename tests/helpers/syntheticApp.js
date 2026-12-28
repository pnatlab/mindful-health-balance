// Actual app functions, synthetic keyed storage, clock, DOM and workbook transport.
// Never connects to a browser, filesystem workbook, network or real localStorage.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '../..');
const runtime = require('../../js/mealCompositionRuntime.js');
const ui = require('../../js/mealCompositionUI.js');

function syntheticApp(options = {}) {
  let now = options.now || '2026-11-01T12:00:00Z';
  class Clock extends Date {
    constructor(...args) { super(...(args.length ? args : [now])); }
    static now() { return new Date(now).getTime(); }
  }
  const values = new Map(Object.entries({ mindfulHealthLanguage: options.language || 'en',
    mindfulHealthDailyLog: options.daily ?? '[]', ...options.values }));
  const writes = [], order = [], confirmations = [], alerts = [], listeners = {};
  const failures = { read: null, write: null, ignore: null, name: 'QuotaExceededError' };
  const storage = {
    getItem(key) { if (failures.read === key || failures.read === '*') throw Error('synthetic security restriction'); return values.get(key) ?? null; },
    setItem(key, value) {
      order.push('write:' + key);
      if (failures.write === key || failures.write === '*') {
        const error = Error('synthetic quota/security failure'); error.name = failures.name; throw error;
      }
      if (failures.ignore === key) return;
      writes.push(key); values.set(key, String(value));
    },
    removeItem(key) {
      if (failures.write === '*' || failures.write === key) throw Error('synthetic storage unavailable');
      writes.push(key);
      if (failures.ignore !== key) values.delete(key);
    }
  };
  const nodes = new Map();
  function node(selector) {
    if (selector === '#mealComposerTemplate' || selector === '#mealReflectionContextTemplate') {
      return { content: { cloneNode: () => ({}) }, replaceWith() {} };
    }
    if (!nodes.has(selector)) nodes.set(selector, { textContent: '', value: '', dataset: {}, attributes: {}, classList: { add() {}, remove() {}, toggle() {} },
      setAttribute(name, value) { this.attributes[name] = String(value); }, addEventListener(type, handler) { listeners[selector + ':' + type] = handler; }, querySelectorAll: () => [], focus() {} });
    return nodes.get(selector);
  }
  const plain = value => structuredClone(value);
  const xlsx = { read() { order.push('parse'); if (options.parseFailure) throw Error('synthetic malformed workbook'); return options.book; }, utils: {
    sheet_to_json(sheet, settings = {}) {
      if (settings.header === 1) return [sheet.headers || ['Date', 'Water_ml'], ...(sheet.rows || []).map(row => Object.values(row))];
      return plain(sheet.rows || []);
    }
  } };
  const context = { console, Date: Clock, structuredClone, setTimeout, clearTimeout, localStorage: storage,
    alert: message => alerts.push(message), confirm(message) {
      order.push('confirm'); confirmations.push(message);
      return options.confirm ? options.confirm(message, confirmations.length) : true;
    },
    document: { hidden: false, addEventListener(type, handler) { listeners[type] = handler; }, querySelector: node,
      querySelectorAll(selector) {
        if (selector === '.language-toggle') return [node('.language-toggle'), node('.welcome-preferences .language-toggle')];
        if (selector === '.theme-toggle') return [node('.theme-toggle'), node('.welcome-preferences .theme-toggle')];
        return [];
      } },
    FileReader: class { readAsArrayBuffer() { order.push('read'); this.onload({ target: { result: new ArrayBuffer(0) } }); } },
    XLSX: xlsx, window: { MHBMealRuntime: runtime, MHBMealExcelBridge: require('../../js/mealExcelBridge.js'), XLSX: xlsx,
      MHBLivingOverviewEvidence: require('../../js/livingOverviewEvidence.js'),
      MHBLivingOverviewReflection: require('../../js/livingOverviewReflection.js'),
      addEventListener(type, handler) { listeners[type] = handler; } }
  };
  vm.createContext(context);
  for (const file of ['js/config/appCapabilities.js', 'js/config/workbookSchema.js', 'js/config/reflectionRootMatrix.js', 'js/dailyLogStorageIntegrity.js', 'script.js']) {
    if (file === 'script.js' && options.mealEnabled === true) {
      context.window.MHBAppCapabilities = Object.freeze({ ...context.window.MHBAppCapabilities, meal: true });
    }
    vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), context, { filename: file });
  }
  const run = code => vm.runInContext(code, context);
  const productionSyncUI = context.syncUI;
  const productionWriteProfileForm = context.writeProfileForm;
  run('renderDailyLogTable = () => {}; syncUI = () => {}; resetTodayInputStep = () => {}; writeProfileForm = () => {};');
  const model = ui.createMealComposerModel({ runtime, storage, date: run('appState.date'), now: () => new Clock().toISOString() });
  context.fixtureMealPanel = {
    getDraft: () => model.getDraft(), getDate: () => model.getDate(),
    hasUnsavedDraft: () => Boolean(model.getDraft().mealId || model.getDraft().mealName || model.getDraft().items.length || model.getDraft().time || model.getDraft().mealType !== 'unspecified' || model.getDraft().mealLabel !== 'unnamed'),
    setDate: (date, settings) => model.setDate(date, settings)
  };
  if (options.mealEnabled === true) run('mealComposerUI = fixtureMealPanel;');
  writes.length = 0; order.length = 0;
  function mountMealUI() {
    if (options.mealEnabled !== true) throw Error('Meal UI tests must explicitly enable the capability');
    const handlers = {}, elements = new Map();
    const root = { contains: () => true, addEventListener: (type, handler) => { handlers[type] = handler; }, querySelector(selector) {
      if (!elements.has(selector)) elements.set(selector, { value: '', textContent: '', innerHTML: '', setAttribute() {}, focus() {}, scrollIntoView() {} });
      return elements.get(selector);
    } };
    const panel = ui.createMealComposerUI({ root, model, runtime, language: options.language || 'en', scheduleFrame: callback => callback(),
      beforeSave: input => context.prepareRecordingDateForSave(input), onSaved: () => context.refreshRecordingDate() });
    context.fixtureMealPanel = panel; run('mealComposerUI = fixtureMealPanel;');
    return { panel,
      content: () => root.querySelector('[data-meal-content]').innerHTML,
      status: () => root.querySelector('[data-meal-status]').textContent,
      type(value) { root.querySelector('[data-meal-name]').value = value; handlers.input({ target: { value, matches: selector => selector === '[data-meal-name]' } }); },
      click(attribute, dataset = {}) { handlers.click({ target: { closest: () => ({ dataset, hasAttribute: key => key === attribute, matches: key => key === `[${attribute}]` }) }, preventDefault() {} }); }
    };
  }
  return { context, run, storage, values, writes, failures, order, confirmations, alerts, listeners, node, model,
    mountMealUI,
    useProductionProfileForm() { context.writeProfileForm = productionWriteProfileForm; },
    useProductionFormSync() {
      // Keep the production state-to-form assignments. Only unrelated composed
      // widgets are omitted from this small synthetic DOM (no browser claimed).
      for (const name of ['renderTodayHydrationWelcome','updateHydrationVisual','updateReflectionPreview','updateStateButtons',
        'updateSleepHoursUI','updateMindNoteButtons','updatePracticeUI','updateDrinkUI','updateActivityUI','updateRunDetailUI',
        'updateEnergyCauseUI','updateTodayInputStepUI','updateTodaySignalCockpitUI','updateInputActiveCards','updateDailySaveStatus']) context[name] = () => {};
      context.syncUI = productionSyncUI;
    },
    setNow(value) { now = value; },
    import(recovery = false) { context.importMasterExcel({ target: { files: [{}], value: 'synthetic.xlsx', dataset: recovery ? { dailyLogRecovery: 'true' } : {} } }); },
    save() { context.saveTodayLog(); },
    daily: () => JSON.parse(values.get('mindfulHealthDailyLog')),
    status: () => node('#saveStatus').textContent
  };
}
module.exports = { syntheticApp };
