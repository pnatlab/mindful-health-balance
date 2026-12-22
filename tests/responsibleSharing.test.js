const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const { syntheticApp } = require('./helpers/syntheticApp');

const root = path.resolve(__dirname, '..');
const read = relativePath => fs.readFileSync(path.join(root, relativePath), 'utf8');

test('About has localized developer, privacy, and data continuity guidance', () => {
  const fixture = syntheticApp();
  for (const [language, checks, networkPhrase, deletePhrase] of [
    ['th', ['ข้อความเล็ก ๆ จากผู้พัฒนา', 'ความเป็นส่วนตัวและข้อมูลของคุณ', 'บันทึกและเก็บรักษาข้อมูลของคุณ', 'localStorage', 'cdn.sheetjs.com'], 'ไม่มี endpoint อัปโหลดบันทึก', 'เคลียร์หน้าปัจจุบัน'],
    ['en', ['A note from the developer', 'Privacy & Data Ownership', 'Record & Keep Your Data', 'localStorage', 'cdn.sheetjs.com'], 'no record-upload endpoint', 'Reset Current Form'],
    ['zh', ['开发者的一段话', '隐私与数据归属', '记录并保存您的数据', 'localStorage', 'cdn.sheetjs.com'], '没有记录上传接口', '重置当前表单']
  ]) {
    fixture.run(`currentLanguage = '${language}'`);
    for (const key of [
      'developerMessageTitle', 'developerMessageBody', 'developerMessageContact',
      'developerMessageSensitiveReminder', 'privacyDataTitle', 'aboutData',
      'privacyDataStorageLimit', 'privacyDataOrigin', 'privacyDataNetwork',
      'privacyHostingNote', 'dataGuideTitle', 'dataGuideSaveText',
      'dataGuideExportText', 'dataGuideImportText', 'dataGuideWarning'
    ]) assert.ok(fixture.run(`t('${key}')`), `${language} ${key}`);
    const combined = ['developerMessageTitle', 'privacyDataTitle', 'aboutData', 'privacyDataStorageLimit',
      'privacyDataOrigin', 'privacyDataNetwork', 'privacyHostingNote', 'dataGuideTitle',
      'dataGuideSaveText', 'dataGuideExportText', 'dataGuideImportText', 'dataGuideWarning']
      .map(key => fixture.run(`t('${key}')`)).join('\n');
    for (const phrase of checks) assert.ok(combined.includes(phrase), `${language} disclosure contains ${phrase}`);
    assert.ok(fixture.run("t('privacyDataNetwork')").includes(networkPhrase), `${language} network disclosure describes the inspected active path`);
    assert.ok(fixture.run("t('privacyDataStorageLimit')").includes(deletePhrase), `${language} storage disclosure names the draft deletion control`);
  }
  assert.deepEqual(fixture.writes, [], 'copy and language lookup do not write personal storage');
});

test('About offers a user-initiated email link and Log links to the guide without adding navigation', () => {
  const html = read('index.html');
  const appInfo = html;
  assert.match(appInfo, /href="mailto:peeranat\.earth@gmail\.com"/);
  assert.doesNotMatch(appInfo.match(/href="mailto:[^"]+"/)[0], /[?&](?:subject|body|attach)=/i);
  assert.match(appInfo, /Please avoid|unnecessary personal|ไม่จำเป็น|不必要/);
  assert.match(appInfo, /href="https:\/\/docs\.github\.com\/en\/site-policy\/privacy-policies\/github-general-privacy-statement"[^>]*target="_blank"[^>]*rel="noopener noreferrer"/);
  assert.match(html, /id="openDataContinuityGuide"/);
  assert.match(html, /id="dataContinuityGuide"/);
  assert.equal((html.match(/<button type="button" data-view=/g) || []).length, 5);
  assert.match(read('script.js'), /#openDataContinuityGuide[\s\S]*?setActiveView\("about"\)[\s\S]*?#dataGuideTitle/);
});

test('storage and network wording reflects the actual active boundaries', () => {
  const fixture = syntheticApp({ values: {
    mindfulHealthDailyLog: JSON.stringify([{ Date: '2026-12-22', Water_ml: 250, Mind_Note_Text: 'Synthetic note' }]),
    'mindfulHealthBalance:2026-12-22': JSON.stringify({ date: '2026-12-22', waterMl: 250 }),
    mhb_user_intention_profile_v1: JSON.stringify({ displayName: 'Synthetic', addressStyle: 'neutral' }),
    mhb_meal_records_v1: JSON.stringify([{ meal_id: 'synthetic-id', meal_name: 'Synthetic meal' }]),
    mindfulHealthLanguage: 'en', mindfulHealthTheme: 'dark'
  } });
  assert.equal(fixture.run('MEAL_ENABLED'), false);
  assert.equal(fixture.run('MEAL_VISION_ENABLED'), false);
  assert.equal(fixture.run('DAILY_LOG_KEY'), 'mindfulHealthDailyLog');
  assert.equal(fixture.run('USER_INTENTION_PROFILE_KEY'), 'mhb_user_intention_profile_v1');
  assert.equal(fixture.run('MEAL_RECORDS_KEY'), 'mhb_meal_records_v1');
  assert.equal(fixture.run('storageKey("2026-12-22")'), 'mindfulHealthBalance:2026-12-22');
  assert.match(read('index.html'), /<script async src="https:\/\/cdn\.sheetjs\.com\/xlsx-latest\/package\/dist\/xlsx\.full\.min\.js"><\/script>/);
  assert.doesNotMatch(read('script.js'), /navigator\.sendBeacon|new WebSocket|new EventSource/);
  assert.doesNotMatch(read('script.js'), /fetch\s*\(/);
  assert.match(read('js/localVisionProvider.mjs'), /http:\/\/127\.0\.0\.1:11434/);
  assert.match(read('js/config/appCapabilities.js'), /meal: false, mealVision: false/);
});

test('Excel guide matches export sheets, import replacement, and excluded data', () => {
  const script = read('script.js');
  const html = read('index.html');
  for (const sheet of ['Daily_Log', 'Summary', 'Reflections', 'Field_Context', 'Field_Review', 'Column_Guide', 'AI_Context', 'Meal_Log']) {
    assert.match(script, new RegExp(`book_append_sheet\\(workbook, [^;]+, "${sheet}"\\)`), `${sheet} export`);
  }
  assert.match(script, /appendUserIntentionProfileSheetIfAvailable\(workbook\)/);
  assert.match(script, /function setDailyLog\(rows/);
  assert.match(script, /Replace the entire browser Daily Log/);
  assert.match(script, /mealLogNotImported/);
  assert.match(script, /function saveCurrentForm/);
  assert.match(script, /function saveCurrentDailyLog/);
  assert.match(html, /data-i18n="exportMasterExcel"/);
  assert.match(html, /data-i18n="importMasterExcel"/);
});

test('PWA shell version advances without adding external or personal file cache entries', () => {
  const worker = read('sw.js');
  assert.match(worker, /CACHE_PREFIX = "mhb-app-shell-"/);
  assert.match(worker, /v0\.1\.8/);
  assert.doesNotMatch(worker, /sheetjs\.com|\.xlsx|Mindful_Health_Balance_Master/);
  assert.match(worker, /startsWith\(CACHE_PREFIX\)/);
  assert.match(worker, /await cache\.addAll\(requests\)/);
  assert.match(worker, /await caches\.delete\(CACHE_NAME\)/);
  const readme = read('README.md');
  assert.match(readme, /P1\.6 — Responsible Sharing & Data Transparency/);
  assert.match(read('docs/design_notes/README.md'), /MHB_RESPONSIBLE_SHARING_AND_DATA_TRANSPARENCY_V0_1\.md/);
});
