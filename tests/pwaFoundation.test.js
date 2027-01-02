const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');
const { syntheticApp } = require('./helpers/syntheticApp');

const root = path.resolve(__dirname, '..');
const read = relativePath => fs.readFileSync(path.join(root, relativePath), 'utf8');
const manifest = JSON.parse(read('manifest.webmanifest'));
const workerSource = read('sw.js');

function getWorkerConstants() {
  const context = {
    self: { registration: { scope: 'https://example.test/mindful-health-balance/' }, addEventListener() {} },
    caches: { open() {}, keys() {}, delete() {} },
    fetch() {},
    Request,
    Response,
    URL
  };
  vm.runInNewContext(`${workerSource}\n;globalThis.__mhbWorkerConstants = { CACHE_PREFIX, CACHE_NAME, SHELL_ASSETS };`, context);
  return context.__mhbWorkerConstants;
}

function createWorkerHarness({ failingPath = '' } = {}) {
  const constants = getWorkerConstants();
  const listeners = new Map();
  const deletedCaches = [];
  const cacheData = new Map([
    ['unrelated-app-cache-v4', new Map()],
    ['mhb-app-shell-v0.0.9', new Map()]
  ]);
  let fetchCalls = 0;

  const caches = {
    async open(name) {
      if (!cacheData.has(name)) cacheData.set(name, new Map());
      const data = cacheData.get(name);
      return {
        async put(request, response) { data.set(request.url, response.clone()); },
        async match(url) { return data.get(typeof url === 'string' ? url : url.url)?.clone(); },
        async addAll(requests) {
          const responses = await Promise.all(requests.map(async request => {
            const response = await context.fetch(request);
            if (!response.ok || response.type === 'opaque') throw Error('Shell asset unavailable');
            return [request, response];
          }));
          responses.forEach(([request, response]) => data.set(request.url, response.clone()));
        }
      };
    },
    async keys() { return [...cacheData.keys()]; },
    async delete(name) {
      deletedCaches.push(name);
      return cacheData.delete(name);
    }
  };
  const self = {
    registration: { scope: 'https://example.test/mindful-health-balance/' },
    addEventListener(type, handler) { listeners.set(type, handler); }
  };
  const context = {
    self,
    caches,
    Request,
    Response,
    URL,
    async fetch(request) {
      fetchCalls += 1;
      const pathname = new URL(request.url).pathname;
      if (pathname.endsWith(failingPath) && failingPath) return new Response('unavailable', { status: 503 });
      const relativePath = pathname.slice('/mindful-health-balance/'.length);
      const filePath = relativePath || 'index.html';
      const absolutePath = path.join(root, filePath);
      if (!fs.existsSync(absolutePath)) return new Response('missing', { status: 404 });
      return new Response(fs.readFileSync(absolutePath), { status: 200 });
    }
  };
  vm.runInNewContext(workerSource, context);

  return {
    constants,
    listeners,
    cacheData,
    deletedCaches,
    get fetchCalls() { return fetchCalls; },
    async dispatchLifecycle(type) {
      let pending;
      listeners.get(type)({ waitUntil(promise) { pending = promise; } });
      await pending;
    },
    async installAndCaptureError() {
      let pending;
      listeners.get('install')({ waitUntil(promise) { pending = promise; } });
      await assert.rejects(pending);
    },
    async dispatchFetch(request) {
      let responsePromise;
      listeners.get('fetch')({ request, respondWith(promise) { responsePromise = promise; } });
      return responsePromise;
    }
  };
}

test('manifest uses stable project-relative identity and all local icon sizes', () => {
  assert.equal(manifest.id, './');
  assert.equal(manifest.start_url, './');
  assert.equal(manifest.scope, './');
  assert.equal(manifest.name, 'Mindful Health Balance');
  assert.equal(manifest.short_name, 'MHB');
  assert.equal(manifest.display, 'standalone');
  assert.equal(manifest.orientation, 'any');

  const deploymentBase = 'https://example.test/mindful-health-balance/';
  for (const icon of manifest.icons) {
    const resolved = new URL(icon.src, new URL('manifest.webmanifest', deploymentBase));
    assert.equal(resolved.pathname.startsWith('/mindful-health-balance/assets/pwa/'), true);
    const dimensions = icon.sizes.split('x').map(Number);
    assert.equal(dimensions[0], dimensions[1]);
    assert.equal(fs.existsSync(path.join(root, resolved.pathname.slice('/mindful-health-balance/'.length))), true);
    assert.equal(icon.purpose, 'any');
  }

  for (const size of [180, 192, 512]) {
    const bytes = fs.readFileSync(path.join(root, `assets/pwa/mhb-app-icon-${size}.png`));
    assert.equal(bytes.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
    assert.equal(bytes.readUInt32BE(16), size);
    assert.equal(bytes.readUInt32BE(20), size);
  }
});

test('entry points use local PWA metadata and optional network dependencies cannot block startup', () => {
  const index = read('index.html');
  const imagePrep = read('image-prep.html');
  const registration = read('js/pwa.js');

  assert.match(index, /<link rel="manifest" href="\.\/manifest\.webmanifest">/);
  assert.match(index, /apple-mobile-web-app-capable/);
  assert.match(index, /apple-touch-icon[^>]+assets\/pwa\/mhb-app-icon-180\.png/);
  assert.match(imagePrep, /<link rel="manifest" href="\.\/manifest\.webmanifest">/);
  assert.match(index, /<script async src="https:\/\/cdn\.sheetjs\.com/);
  assert.doesNotMatch(index, /fonts\.googleapis\.com|fonts\.gstatic\.com/);
  assert.match(registration, /register\("\.\/sw\.js"/);
  assert.match(registration, /scope: "\.\/"/);
  assert.match(registration, /updateViaCache: "none"/);
  assert.doesNotMatch(registration, /localStorage|skipWaiting|location\.reload/);

  const fixture = syntheticApp({ daily: '[]' });
  fixture.context.window.XLSX = undefined;
  fixture.import();
  assert.match(fixture.status(), /SheetJS/);
  assert.deepEqual(fixture.daily(), []);
  assert.equal(fixture.writes.length, 0);
});

test('every declared shell asset is local, in scope and available in this checkout', () => {
  const { SHELL_ASSETS } = getWorkerConstants();
  assert.equal(new Set(SHELL_ASSETS).size, SHELL_ASSETS.length);

  for (const asset of SHELL_ASSETS) {
    assert.match(asset, /^\.\//);
    assert.doesNotMatch(asset, /\.xlsx?$|\.csv$|\.tsv$|backup|health-record/i);
    assert.doesNotMatch(asset, /^https?:/);
    const localPath = asset === './' ? 'index.html' : asset.slice(2);
    assert.equal(fs.existsSync(path.join(root, localPath)), true, `missing shell asset ${asset}`);
  }

  assert.doesNotMatch(workerSource, /localStorage|sessionStorage|\.skipWaiting\(|clients\.claim\(/);
});

test('the shared manual-only release configuration is cached in both entry points', () => {
  const fixture = syntheticApp();
  assert.equal(fixture.run('MEAL_VISION_ENABLED'), false);
  assert.equal(fixture.context.window.MHBAppCapabilities.mealVision, false);
  assert.equal(Object.isFrozen(fixture.context.window.MHBAppCapabilities), true);
  const index = read('index.html');
  const imagePrep = read('image-prep.html');
  for (const entry of [index, imagePrep]) {
    assert.match(entry, /<script defer src="js\/config\/appCapabilities\.js"><\/script>/);
  }
  assert.match(index, /id="visionVocabularyAudit" hidden/);
  assert.match(read('script.js'), /visionEnabled: MEAL_VISION_ENABLED/);
  assert.match(read('script.js'), /function initializeVisionVocabularyAuditPanel\(\) \{\s*if \(!MEAL_VISION_ENABLED\) return;/);
  const inline = imagePrep.match(/<script defer>\s*([^]*?)<\/script>/)[1];
  for (const [meal, enabled] of [[false, false], [false, true], [true, false], [true, true]]) {
    const calls = [];
    const window = { MHBAppCapabilities: { meal, mealVision: enabled }, location: { replace: url => calls.push(url) },
      MHBImagePrepUI: { createImagePrepUI: () => calls.push('initialize') }, addEventListener: (_type, callback) => callback() };
    vm.runInNewContext(inline, { window, document: { querySelector: () => ({}) } });
    assert.deepEqual(calls, [meal && enabled ? 'initialize' : './index.html']);
  }
  const { CACHE_NAME, SHELL_ASSETS } = getWorkerConstants();
  assert.equal(CACHE_NAME, 'mhb-app-shell-v0.1.41');
  for (const module of ['livingOverviewEvidence', 'livingOverviewReflection']) {
    assert.ok(SHELL_ASSETS.includes(`./js/${module}.js`));
    assert.ok(index.indexOf(`src="js/${module}.js"`) >= 0);
    assert.ok(index.indexOf(`src="js/${module}.js"`) < index.indexOf('src="script.js"'));
  }
  assert.ok(SHELL_ASSETS.includes('./js/config/appCapabilities.js'));
});

test('the current product identity is aligned across locales and distinct from the PWA cache version', () => {
  const fixture = syntheticApp({
    daily: JSON.stringify([{ Date: '2026-12-22', Water_ml: 250, Energy: 'steady' }]),
    values: {
      mhb_user_intention_profile_v1: JSON.stringify({ displayName: 'Synthetic', addressStyle: 'neutral' }),
      mhb_meal_records_v1: JSON.stringify([{ id: 'synthetic-meal-1', mealName: 'Synthetic meal' }])
    }
  });
  const persistedBefore = [...fixture.values.entries()];
  const productLabel = 'v2.6.8 — In Tune with Life';
  assert.equal(fixture.context.window.MHBAppCapabilities.meal, false);
  assert.equal(fixture.run('MEAL_ENABLED'), false);

  for (const language of ['th', 'en', 'zh']) {
    fixture.run(`currentLanguage = '${language}'`);
    assert.equal(fixture.run('t("version")'), productLabel, `${language} product label`);
  }

  const index = read('index.html');
  assert.match(index, /<p class="version" data-i18n="version">v2\.6\.8 — In Tune with Life<\/p>/);
  assert.doesNotMatch(index, /v2\.3/);

  const { CACHE_NAME } = getWorkerConstants();
  assert.equal(CACHE_NAME, 'mhb-app-shell-v0.1.41');
  assert.notEqual(CACHE_NAME, productLabel);

  for (const guide of ['USER_GUIDE_EN.md', 'USER_GUIDE_TH.md', 'USER_GUIDE_ZH.md']) {
    const guideText = read(guide);
    assert.ok(guideText.includes(productLabel), `${guide} current product label`);
    assert.doesNotMatch(guideText, /MHB 2\.3/);
  }
  assert.match(read('README.md'), /\*\*v2\.6\.8 — In Tune with Life\*\*/);
  assert.match(read('docs/MINDFUL_HEALTH_BALANCE_CONTEXT_BUNDLE.md'), /v2\.6\.8 — In Tune with Life/);
  assert.match(read('docs/design_notes/MHB_BACK_TO_THE_CORE_V0_1.md'), /P1\.4 remains the engineering milestone/);
  assert.deepEqual([...fixture.values.entries()], persistedBefore, 'synthetic records and profile are unchanged');
  assert.deepEqual(fixture.writes, [], 'the version label does not write to personal storage');
});

test('the existing app information card discloses the rule-based reflection mechanism in each language', () => {
  const f = syntheticApp({ values: { mhb_user_intention_profile_v1: JSON.stringify({ displayName: 'Synthetic', addressStyle: 'polite_name', preferredTone: 'concise' }) } });
  const html = read('index.html');
  const info = html.slice(html.indexOf('<section class="app-info-settings"'), html.indexOf('<div class="app-settings-controls">'));
  assert.match(info, /data-i18n="noticeTitle"/);
  assert.match(info, /data-i18n="noticeText"/);
  assert.equal((html.match(/data-i18n="noticeText"/g) || []).length, 1);
  assert.equal((html.match(/data-view="/g) || []).length, 5);
  for (const [lang, noModel, rules, nonMedical] of [
    ['th', /ไม่มีโมเดลภาษาขนาดใหญ่ \(LLM\)/, /กฎและรูปแบบภาษา/, /ไม่ใช่เครื่องมือทางการแพทย์/],
    ['en', /without a live large language model \(LLM\)/, /predefined rules and language patterns/, /not a medical tool/],
    ['zh', /没有实时运行的大语言模型（LLM）/, /预先设计的规则和语言模板/, /并非医疗工具/]
  ]) {
    f.run(`currentLanguage = '${lang}'`);
    const body = f.run('t("noticeText")');
    assert.match(body, /MindfulSystem × AI \(MSxAI\)/);
    assert.match(body, /NuTuenSai/);
    assert.match(body, noModel);
    assert.match(body, rules);
    assert.match(body, nonMedical);
    assert.doesNotMatch(f.run('buildReflection()'), noModel);
  }
  f.run('currentLanguage = "th"');
  assert.match(f.run('buildReflection()'), /คุณ Synthetic/);
  assert.deepEqual(f.writes, []);
});

test('shell installation is complete before activation and keeps new releases waiting', async () => {
  const harness = createWorkerHarness();
  await harness.dispatchLifecycle('install');

  const cache = harness.cacheData.get(harness.constants.CACHE_NAME);
  assert.equal(cache.size, harness.constants.SHELL_ASSETS.length);
  assert.equal(harness.fetchCalls, harness.constants.SHELL_ASSETS.length);
  assert.equal(harness.deletedCaches.length, 0);

  await harness.dispatchLifecycle('activate');
  assert.deepEqual(harness.deletedCaches, ['mhb-app-shell-v0.0.9']);
  assert.equal(harness.cacheData.has('unrelated-app-cache-v4'), true);

  const shellUrl = 'https://example.test/mindful-health-balance/script.js?release=ignored';
  const cached = await harness.dispatchFetch(new Request(shellUrl));
  assert.equal(cached.status, 200);
  assert.match(await cached.text(), /saveCurrentDailyLog/);

  const scriptUrl = new URL('./script.js', 'https://example.test/mindful-health-balance/').href;
  harness.cacheData.get(harness.constants.CACHE_NAME).delete(scriptUrl);
  const fetchCallsBeforeCacheMiss = harness.fetchCalls;
  const incomplete = await harness.dispatchFetch(new Request(scriptUrl));
  assert.equal(incomplete.status, 503);
  assert.match(await incomplete.text(), /cannot be opened offline/);
  assert.equal(harness.fetchCalls, fetchCallsBeforeCacheMiss);

  let intercepted = false;
  harness.listeners.get('fetch')({
    request: new Request('https://example.test/another-app/data.json'),
    respondWith() { intercepted = true; }
  });
  assert.equal(intercepted, false);
});

test('an incomplete shell install removes only its staging cache and leaves prior caches intact', async () => {
  const harness = createWorkerHarness({ failingPath: 'image-prep.html' });
  await harness.installAndCaptureError();

  assert.deepEqual(harness.deletedCaches, [harness.constants.CACHE_NAME]);
  assert.equal(harness.cacheData.has('mhb-app-shell-v0.0.9'), true);
  assert.equal(harness.cacheData.has('unrelated-app-cache-v4'), true);
});

test('a waiting worker reports an update without forcing activation or reloading', async () => {
  const notices = [];
  const handlers = {};
  const installedHandlers = {};
  const installation = {
    state: 'installing',
    addEventListener(type, handler) { installedHandlers[type] = handler; }
  };
  const registration = {
    waiting: {},
    installing: installation,
    addEventListener(type, handler) { handlers[type] = handler; }
  };
  const serviceWorker = {
    controller: {},
    async register(scriptUrl, options) {
      assert.equal(scriptUrl, './sw.js');
      assert.deepEqual({ ...options }, { scope: './', updateViaCache: 'none' });
      return registration;
    }
  };
  const context = {
    window: { isSecureContext: true, navigator: { serviceWorker } },
    document: { querySelector(selector) {
      assert.equal(selector, '#pwaUpdateNotice');
      const notice = { hidden: true };
      notices.push(notice);
      return notice;
    } }
  };
  vm.runInNewContext(read('js/pwa.js'), context);
  await new Promise(resolve => setImmediate(resolve));

  assert.equal(notices[0].hidden, false);
  assert.equal(typeof handlers.updatefound, 'function');
  handlers.updatefound();
  installation.state = 'installed';
  installedHandlers.statechange();
  assert.equal(notices[0].hidden, false);
});
