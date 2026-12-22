# MHB — Personal Mobile PWA v0.1

## 1. Executive Summary

**Discovery verdict — READY WITH CONDITIONS** (P0, 22 December 2026).

- **VERIFIED:** MHB is already a responsive, no-build static web app. The expected R1/R2 and first-click Meal Save baseline is current. No PWA manifest or Service Worker exists.
- **INFERRED:** Online personal phone use is close to viable. Home Screen launch may already work on iOS 26; reliable offline launch and a deliberate icon/standalone configuration need a small app-shell change. The owner's device and published URL remain unverified.
- **VERIFIED:** Daily Log is localStorage-backed and the Excel bridge can carry accumulated Daily Log, reflection and intention-profile records. `Meal_Log` is a one-way projection of saved Meals. The current import cannot restore even the exported Meal IDs into the new device's Meal store. Replacing a historical Master with a phone export can therefore discard historical Meal rows from the workbook.
- **PROPOSED:** Two patches, approximately 2–3.5 engineering days plus owner testing. Retain the existing repository, application, storage keys, data contracts and Excel schema. Confirm the host and the owner's Meal continuity requirement before implementation. A third patch is conditional on observed defects.

Evidence labels — **VERIFIED** means repository or synthetic execution evidence, **INFERRED** means source-based judgment or platform behavior applied to MHB, **NOT VERIFIED** marks a remaining evidence gap, and **PROPOSED** denotes future design.

## 2. Verified Repository Baseline

| Item | Observation |
| --- | --- |
| Repository | `~/Desktop/MindfulSystem_xAi/apps/mindful-health-balance` |
| Branch / HEAD | `main` / `e55076d9e7a8a733538e600141dfb61c528ac933` |
| Commit | `fix(mhb): harden data integrity and resolve first-click meal save` |
| Working tree before P0 | Clean, `main...origin/main` (local remote-tracking ref) |
| Origin | `https://github.com/pnatlab/mindful-health-balance.git` |
| Structure | `index.html`, `style.css`, `script.js`, feature modules under `js/`, `image-prep.html`, `assets/`, `tests/`, documentation and local launcher/tools |
| Build/test | Static scripts with `defer`, dynamic ES modules for optional image/AI features, no package manifest or bundler. Node v24.14.1 synthetic tests and separate zsh launcher tests. |
| Current documents | `README.md`, `USER_GUIDE_EN.md`, `USER_GUIDE_TH.md`, `USER_GUIDE_ZH.md`, `docs/design_notes/DAILY_LOG_PERSISTENCE_INTEGRITY_AUDIT.md`, `MEAL_MOMENT_V2_CONTRACT.md`, `MEAL_SAVE_FIRST_CLICK_BUG_RESOLUTION.md`, `SCRIPT_MODULARIZATION_PLAN.md`. |

**VERIFIED:** `node --test tests/*.test.js tests/*.test.mjs` passed **79/79** reported Node test entries, including 58 named R1/R2 cases and additional file-level assertion suites. The zsh launcher tests were outside this mobile assessment. No dependency was installed. Repository deployment configuration was inspected using the tracked-file inventory; no `.github/workflows/`, `CNAME`, `.nojekyll`, manifest or worker is tracked.

**NOT VERIFIED:** Live remote HEAD, repository visibility, GitHub Pages enabled state, publishing source and deployed revision. The source describes Pages compatibility, but the Pages settings are remote configuration. The candidate URL `https://pnatlab.github.io/mindful-health-balance/` and public repository could not be opened through the research tool. `gh` is unavailable. Confirm Settings → Pages and the exact HTTPS URL with pnat before P1. [GitHub Pages overview](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)

## 3. Current Architecture and PWA Readiness

**VERIFIED:** `index.html:5–27` declares a responsive viewport, Google Fonts, SheetJS, 15 deferred local feature scripts plus `script.js`; `script.js:3594–3621` initializes Today, Meal, Log, profile and date/visibility handlers. The Mac launcher (`tools/mhb_local_launcher.sh`) serves the repository at canonical `http://127.0.0.1:4173`. A phone cannot use the Mac's loopback address. Static HTTPS hosting is the simplest shared distribution path.

| Experience | Readiness | Minimum additional work |
| --- | --- | --- |
| Online mobile web | **INFERRED:** promising, see section 4 | Confirm HTTPS deployment and real-device usability. |
| Home Screen / standalone | **INFERRED:** iOS/iPadOS 26 can add an existing website as a web app with the Open as Web App setting. Earlier versions require appropriate standalone metadata for this experience. | Manifest, `display: standalone`, stable name/short name and icon, Apple touch icon and compatible standalone metadata. Service Worker is unnecessary for the basic iOS Home Screen action. |
| Reliable offline | **VERIFIED:** absent | Complete versioned static cache, first online preparation, local pinned SheetJS, network-independent presentation and a safe update lifecycle. |

Platform references (behavior varies by OS version): [Apple iPhone Home Screen instructions](https://support.apple.com/en-az/guide/iphone/iphea86e5236/26/ios/26), [WebKit Safari 26 installation behavior](https://webkit.org/blog/17333/), [MDN Service Worker API](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API).

## 4. Mobile UX Findings

**VERIFIED source / synthetic Chromium emulation:** a disposable Chrome profile served only tracked application assets under `/mindful-health-balance/` on loopback. External script/font requests were blocked. Thai default UI, synthetic records, mobile metrics and emulated touch were used. No actual Safari, iPhone, iPad or Android hardware was involved.

| Viewport (CSS px) | Page width observed | Key findings |
| --- | --- | --- |
| 375 × 667 | 375 | Meal name/save, Daily Save and Excel Export controls measured 44 px high. Log table scroll area 315 px wide. |
| 390 × 844 | 390 | Meal name/save and Daily Save controls measured 44 px high; Log table scroll area 330 px. |
| 768 × 1024 | 768 | Tablet layout remained inside viewport; table scroll area 680 px, controls 44 px. |
| 800 × 1280 | 800 | Tablet layout remained inside viewport; table scroll area 680 px, controls 44 px. |

All four probes reached one saved synthetic Meal and one Daily Log row; the Meal name field computed to 16 px. The viewport probes used a programmatic click to open the Meal Composer after emulated taps did not reliably open it. Subsequent name entry, Save and Log navigation exercised the browser with emulated touch. No runtime exceptions were reported in the completed viewport pass. Emulated scroll/tap probes did not reliably activate hydration, Add Drink or Meal disclosure. At 390 × 844 the behavior persisted with added scroll settling and touch delay. Programmatic DOM clicks then added 250 ml and one drink; the acknowledgement surface measured 354 × 306 px with a 46 px acknowledgement button. After the synthetic Meal and Daily Save, reload restored 250 ml, one drink, one Daily row and one Meal, with no runtime exceptions. This verifies the browser handler and persistence paths while leaving physical touch/scroll timing unqualified. Reproduce the tap behavior first in P1 and fix a confirmed defect before mobile acceptance.

| Area | Finding and action |
| --- | --- |
| Layout | **VERIFIED:** `style.css:7856–8270` supplies 820 and 520 px breakpoints, single-column Today layouts, responsive navigation and cockpit. `style.css:8547–8551` stacks Meal metadata/actions. **INFERRED:** basic phone and tablet layout needs little work. |
| Touch | **VERIFIED:** `style.css:4389–4409,4656–4667` gives major controls and inputs 44 px minimum height. Drink modal close control is 36 × 36 px (`4829–4844`). **PROPOSED:** enlarge the close target and fix other undersized critical controls only if confirmed in daily use. |
| Forms / keyboard | **VERIFIED:** decimal/numeric input modes for sleep/run/practice, native selects/time input and editable Meal name. `index.html:232,327–338,404–408`; `js/mealCompositionUI.js:1834–1852`. **NOT VERIFIED:** iOS zoom, keyboard scroll/occlusion, native time/date controls, Thai text entry and file-picker behavior. |
| Scroll and safe area | **VERIFIED:** welcome overlay uses `100svh` and safe-area padding (`style.css:7913–7925,8267–8270`); main viewport lacks `viewport-fit=cover`. Drink modal locks body and has `100vh` max-height with internal scrolling (`4794–4825`). **PROPOSED:** keep default safe insets unless edge-to-edge is enabled, account for safe areas and dynamic height for affected app/overlay surfaces, and test rotation/keyboard. |
| Daily Log / hydration | **VERIFIED:** water buttons `+250/+500/+750`, Reset, Add Drink and Clear Drinks are native buttons (`index.html:160–163,285–286`). `script.js:5578–5601` updates state and persists draft; explicit Daily Save is required for historical export. Ensure hydration increments once, acknowledgement returns to trigger and Daily Save remains accessible. |
| Meals | **VERIFIED:** `createMealComposerModel.saveDraft()` preserves stable ID on edit. `js/mealCompositionUI.js:1968–2021,2192–2215` handles Save and keeps Food Name change from rebuilding the form. Existing focused regression and R1/R2 passed. **NOT VERIFIED:** first physical tap with iOS keyboard open, app suspension during unsaved Meal entry and optional image capture. |
| Log / Excel | **VERIFIED:** controls are separate from table (`index.html:790–820`); `style.css:7797–7824` contains horizontal/vertical table scrolling and sticky headings. Actual table content was 2950 px wide in the synthetic run. **INFERRED:** suitable for occasional phone backup/count checks; detailed table review fits MacBook. No full redesign proposed. |

## 5. Offline Dependency Findings

| Runtime dependency | Function / evidence | **PROPOSED** treatment |
| --- | --- | --- |
| Local HTML/CSS/JS, schema, modules, header and field illustrations | Essential local startup or relevant view assets (`index.html`, `script.js`, `assets/brand/`, `assets/field-review/`) | Explicit versioned precache of all app runtime files and required assets, including lazy-loaded local paths. |
| SheetJS CE `xlsx-latest` CDN | `index.html:11`; global `XLSX` used only by Excel-specific paths, e.g. `exportMasterExcel`, `importMasterExcel`; app started with CDN blocked. Export explicitly checks absent XLSX. | Pin a reviewed full browser build and vendor it locally in P1 so `.xlsx` and advertised legacy `.xls` remain available offline. Verify version, checksum and upstream notices. Avoid mutable CDN URLs in the cache. |
| Google Fonts (Noto Sans Thai / Inter) | Both HTML entries link fonts; CSS uses system/sans-serif fallback. | System fallback for offline and preferably daily shell without network requests. Retain existing visual priorities; local licensed fonts only if Thai legibility requires them. |
| Local image conversion | `image-prep.html`, `js/mealVisionImageNormalizer.js` dynamic import, `js/vendor/heic-converter/index.mjs` plus WASM and MIT license. | Include shipped assets in cache for offline local preparation if exposed. No new converter. Verify image picker and WebAssembly separately if used. |
| Optional local Ollama vision/naming | `script.js:3714–3716`, `js/localVisionProvider.mjs`, `js/mealNameProposal.mjs`, default `http://127.0.0.1:11434` | Manual Meal name is the supported phone path. The phone's loopback has no Mac model service. Avoid dispatch and handle unavailability gracefully. No LAN bridge, CORS relaxation, public AI endpoint, or offline model requirement. |

**INFERRED:** Offline Excel is feasible because parsing and writing are client-side (`FileReader`, `XLSX.read`, `XLSX.writeFile`). Offline browser file picker/download behavior needs verification on iOS. SheetJS recommends local distribution of the full standalone script. Apache 2.0 CE distribution entails preserving notices, attribution and any applicable NOTICE, documenting modifications, and maintaining an explicit reviewed version. The upstream listed browser release at discovery is 0.20.3; select the version after compatibility review. No acquisition or vendoring in P0. [SheetJS standalone builds](https://docs.sheetjs.com/docs/getting-started/installation/standalone/), [SheetJS license](https://docs.sheetjs.com/docs/miscellany/license/).

## 6. Data Persistence and Excel Continuity

### Runtime contracts

| State | Store / contract |
| --- | --- |
| Daily history | `localStorage.mindfulHealthDailyLog`, JSON array with `Date` identity, full stored rows. `script.js:9984–10040`, `saveCurrentDailyLog()` at 10336 onward. Same-date authorized merge, new-date append. |
| Water/drinks/activity/sleep/mind/practice | Daily row `Water_ml`, `Drinks`, `Drink_Profile_JSON`, `Sweet_Drinks_Count`, other derived and structured fields. `buildDailyLogRow()` at `script.js:9536`, `js/config/workbookSchema.js:1–35`. No separate hydration event ledger. |
| Daily draft | `mindfulHealthBalance:<YYYY-MM-DD>` and `mindfulHealthCurrentFormCleared:<date>`; `script.js:3623–3634,9840–9862`. Autosave, current local-calendar restoration, explicit older-date transition with conflict protection. |
| Meals | `mhb_meal_records_v1`; `js/mealCompositionRuntime.js:717–895` implements targeted create/update/delete with `meal_id`, schema version, `created_at`/`updated_at`, optional date/time/classification, preserved legacy items, unknown raw fields. Unique generated IDs, edits retain IDs. `js/mealCompositionUI.js:779–970` uses in-memory Meal draft, lost on full reload unless saved. |
| Intention / preferences | `mhb_user_intention_profile_v1`, `mindfulHealthLanguage`, `mindfulHealthTheme`; `script.js:1–21,3831–4036,4298–4307,5147,5544`. |
| Other | `mhb_vision_observation_vocabulary_v1` local evidence; `visionObservationVocabulary.js:2,35–48`. Welcome state `sessionStorage.mindfulHealthWelcomeSeen:<date>`; `script.js:5829–5849`. Recovery raw key `mindfulHealthDailyLog_recovery_backup_<timestamp>` in `js/dailyLogStorageIntegrity.js:24`. Image handoff uses same-origin `postMessage` and transient Blob URLs. |

**VERIFIED:** No IndexedDB, database or synchronization layer is used. R1/R2 block malformed/unavailable Daily storage, require raw backup for recovery, confirm replacement, check expected raw value and verify Daily/draft write readback, reject invalid dates/numeric cells/empty replacement, bind consent to latest selection, preserve date transitions and distinguish failure feedback. Tests use synthetic storage, clock, workbook transport and DOM (`tests/helpers/syntheticApp.js`, `postS4DataIntegrity.test.js`, `postS4IntegrityR2.test.js`). Meal store blocks bulk replacement/ambiguous IDs, preserves untouched serialized tokens and handles thrown writes. Meal `persist()` verifies the expected old value and catches exceptions, but lacks the Daily store's explicit write readback. No atomic cross-tab or multi-key transaction exists. Preserve these protections and test quota/error paths in P2. Preferences and session storage do not share all R1 failure protections.

### Installed web app persistence

**INFERRED:** Browser localStorage should persist across ordinary reloads and application versions that retain the same origin and installed app identity. The Home Screen store is separate from Safari (WebKit confirms other local storage is not copied when installing); iPhone, iPad, Android and Mac profile stores are separate. Origin is scheme/host/port; changing from local Mac to HTTPS or to a different Pages host or port creates a distinct store. Project subpaths on the same host share origin storage, so review sibling sites/scripts on that origin. Keep published URL, manifest ID/start URL and scope stable. Service Worker update is independent of storage; normal updates must never clear it. Device/app removal, website-data deletion, storage pressure and operating-system/browser policies risk data loss. A daily-used Home Screen web app receives special WebKit treatment for tracking prevention, but storage is still finite and can be removed. Web Storage typically has about 5 MiB localStorage quota, regardless of larger Cache API/IndexedDB quota. [WebKit storage isolation](https://webkit.org/blog/14787/webkit-features-in-safari-17-2/), [WebKit storage policy](https://webkit.org/blog/14403/updates-to-storage-policy/), [MDN quota and eviction](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria).

**PROPOSED:** Keep current storage and data contracts for v0.1. Text-only single-user recording fits this architecture absent a demonstrated quota/persistence problem. Validate app close/reopen, offline start, date changes and update reload on the target iPhone. Periodic human-owned export remains important. Evaluate `navigator.storage.persist()` only if supported and a demonstrated reliability requirement warrants it. No migration justified at P0.

### Excel coverage and limits

**VERIFIED:** `exportMasterExcel()` (`script.js:10447–10543`) reads the complete current Daily history and full validated Meal projection, even if the Log UI is showing a limited interval. `Daily_Log` contains 33 columns; `Reflections` includes date/roots/text and Mind Note metadata; `User_Intention_Profile` is exported via `appendUserIntentionProfileSheetIfAvailable()`. `Summary`, `Field_Context`, `Field_Review`, `Column_Guide` and `AI_Context` are generated reading/context sheets. `Meal_Log` is a separate, 11-column projection of valid saved Meals. Export fails on malformed Daily storage, missing SheetJS or failed/duplicate Meal integrity. `js/mealExcelBridge.js:4–100` validates IDs and includes date, name, type, occasion, time, identifiers, timestamps, schema version and item count. Historical item contents and other canonical Meal fields are absent.

**VERIFIED:** `importMasterExcel()` (`script.js:13403–13526`) validates and replaces Daily history on explicit consent, uses `Reflections` keyed by date and handles intention profile separately with consent. It displays counts and filename. Meal_Log is explicitly informational and never written to Meal storage. Importing the same valid workbook twice replaces history, so repeated import does not append duplicates. Duplicate Date rows already in an input are preserved and same-date updates target the first identity. An older or incomplete workbook can replace newer Daily rows if the owner consents; the empty replacement guard prevents only the empty destructive case. A later profile failure can be reported as a partial import after Daily replacement. `tests/mealExcelBridge.test.js`, R1/R2 tests verify these synthetic boundaries, including no Meal mutations and export validation.

**NOT VERIFIED:** SheetJS browser Import E2E remains unverified (previous `MEAL_SAVE_FIRST_CLICK_BUG_RESOLUTION.md` section 8; P0 external requests deliberately blocked and `window.XLSX` absent). Actual file bytes, selection/download via iOS Files, and offline round-trip must be verified with a generated synthetic workbook after dependency handling. A mock workbook transport cannot verify real Excel formatting or download behavior.

**INFERRED:** The proposed initial Master import → phone Daily records → Mac export can retain Daily history if one device is the primary writer and export contains the expected dates and counts. It cannot yet preserve all Meal history: historical Meal IDs from the Master remain workbook-only, new phone Meals start in a separate canonical store, and a phone export's Meal_Log only includes phone-local saved Meals. Workbook replacement can erase old Meal projection rows from the Master, while Excel cannot reconstruct legacy meal items, unsaved/date drafts, clear markers, vocabulary, preferences or recovery keys. Excel is portable Daily data and Meal review exchange, and only a partial application backup. A Mac importer would also leave its old separate Meals unchanged.

**PROPOSED:** Before transition, choose one canonical experience (phone Home Screen). Keep the preceding Master independently archived and validate exported counts/dates and Meal coverage before replacing it. If the owner requires complete cross-device Meal continuity or canonical Meal recovery, separately approve a bounded Meal recovery/backup design that preserves IDs/legacy fields and existing Excel schema unless approved otherwise. Do not silently introduce a lossy Meal_Log importer, merge or overwrite policy. For Daily-only recording with Meal projections retained as separately dated backups, the existing bridge can be sufficient. No actual Master contents were examined.

## 7. Privacy and Deployment Boundaries

**VERIFIED (current checkout):** `git ls-files` lists 159 paths before report, including source, documentation, tests, reviewed asset trees, and tools. No tracked workbook/tabular export or backup archive was listed. `.gitignore` excludes case variants of workbook/tabular extensions, private-photo corpus, local export/output directories, credentials, and general photos except deliberately eligible `assets/` and `docs/` trees; `git check-ignore Mindful_Health_Balance_Master.xlsx dist/` confirmed both ignored. No owner workbook, photo corpus or personal browser profile was opened, copied, modified, or uploaded. Browser serving was confined to tracked app asset paths and synthetic data; no screenshots were saved.

**INFERRED:** GitHub Pages publishes from its configured source, not from personal localStorage. However, `.gitignore` only controls normal Git inclusion; it does not protect accidentally tracked files, prior history, or a local server root. The Mac launcher serves the repository directory on loopback (`tools/mhb_local_launcher.sh:77`), so do not bind it to LAN as a phone deployment mechanism. A branch-root Pages publication may expose source, docs and tools if they are tracked and included. Some historical design notes contain aggregate field-review context; this discovery did not conduct an exhaustive personal-content or Git-history forensic audit. Confirm reviewed public files and publish only intended static assets if existing publishing settings differ. External fonts fetch metadata; remote SheetJS executes in the app origin and may access localStorage, which supports reducing third-party scripts. Same-origin sibling Pages apps are also a boundary to review. No workbook transfer is initiated by the app; the explicit file picker/download and human copying are local file operations. **NOT VERIFIED:** live Pages publication content/config, actual origin neighbors and historical-public-file audit. Do not publish the real Master, backups, screenshots or corpus.

## 8. Minimal Proposed Architecture

```text
Git repository / existing static HTTPS Pages host (after confirmation)
    -> existing responsive HTML, CSS, JS + manifest/icons
    -> versioned Service Worker cache of public application assets only
    -> iPhone Home Screen app (localStorage, existing keys)
    -> human-selected Excel export -> Files -> MacBook archival/review
    <- human-selected initial or recovery Excel import
```

**PROPOSED:** Manifest beside `index.html`, with relative `id`, `start_url: "./"`, `scope: "./"`, display standalone, name, short name, theme/background and 192/512 PNG plus Apple touch icon (180 px). Reuse existing brand/icon artwork after review. Register `./sw.js` scoped to `./` on HTTPS or secure loopback for tests, avoid root-absolute resource requests. A Pages project-site path such as `/mindful-health-balance/` must work for both launch and deep entry (`image-prep.html`) and preserve origin continuity. `file:` mode remains a legacy local path with no Service Worker. Use feature detection and a normal browser fallback. [MDN Service Worker scope and install](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers).

### Update safety (design only)

1. Each release has one unique, coordinated worker/cache version, with explicit app-owned prefix and complete allowlist of release assets. Include entry HTML, local scripts/styles, required lazy modules/image assets and pinned SheetJS. Use release revisioned URLs or a generated per-release content hash inventory so a partially propagated deployment cannot install mixed versions. Validate required responses, hashes and expected same-origin paths in install; fail install as a unit, discard failed staging cache, retain previous complete release. First offline use requires completed online preparation; show simple ready/unavailable state.
2. Serve controlled in-scope navigation and all required assets from that worker's complete release, including start URL and index alias. Do not fetch arbitrary network HTML while serving older JS or CSS. New versions are checked on online launch/foreground and via `registration.update()` when appropriate. Worker script is fetched with update cache bypass, and the version must change whenever any required asset changes. Do not cache Excel files, uploads, personal responses, cross-origin URLs or arbitrary runtime requests.
3. A verified new worker waits for existing clients to finish. Indicate update availability; owner can finish/save drafts and explicitly reload/close old clients, with particular care for unsaved Meal drafts. Avoid unconditional `skipWaiting`/`clients.claim` and forced reload. If an explicit activation control is added, verify all open clients are safe before activating, and reload controlled pages to the new complete version without mixing assets. Normal waiting activation on last-client close is the simple default.
4. On activation, delete only obsolete MHB app-shell caches after old clients are no longer using them; keep release cache count bounded and reclaim failed installs safely. Existing localStorage/session data stays outside asset cache handling. Never clear storage or reimport data on a worker update. Test interrupted deployment, offline cold restart, two tabs, pending update/close, failed install, fresh online load, rollback as a distinct release, and exact synthetic data survival across revisions.

[MDN cache strategy](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Caching), [MDN worker lifecycle](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Tutorials/CycleTracker/Service_workers).

## 9. Recommended Patch Sequence

### P1 — Personal Mobile PWA Foundation (implementation pending)

- **Objective** — a stable HTTPS project-path app, installable Home Screen icon, manual recording and reliably cached runtime including Excel engine.
- **Likely files** — `index.html`, `image-prep.html` only if needed, `style.css` for verified mobile fixes, `manifest.webmanifest`, `sw.js`, registration code in `script.js` or a small local module, `assets/brand/` icons, `js/vendor/sheetjs/` pinned browser file + notices; focused tests. Confirm deployment source before any publish configuration change.
- **Scope** — relative manifest/start/scope, touch icon, standalone, essential mobile/safe-area polish, release-complete cache, offline fonts fallback, local SheetJS, ready/update feedback. No storage schema or health-feature change, no native shell, no new backend or sync.
- **Dependencies** — owner-approved stable Pages HTTPS URL and published source, icon reuse and SheetJS version/license approval. If Pages is unavailable, provision only approved equivalent static HTTPS hosting; avoid LAN server exposure.
- **Acceptance / regression** — R1/R2 and Meal tests green, no health data in cache, no startup dependency on external network, manifest paths correctly resolve beneath project path, install only complete release, cold offline launch and synthetic daily/hydration/Meal Save after online preparation; app starts in browser and legacy launcher. Test asset versions and cache controlled navigation. First physical iPhone Home Screen launch and keyboard/touch checks required before acceptance.
- **Estimate / Codex tier** — 1–1.5 engineering days; standard coding capability with higher reasoning for worker lifecycle/release integrity.

### P2 — Persistence, Offline and Excel Verification

- **Objective** — qualify personal-use data safety and workbook continuity, including real iPhone behavior.
- **Likely files** — existing synthetic tests, focused browser/worker regression tests, `script.js`, `js/mealCompositionUI.js`, `style.css` or `sw.js` only for verified defects; owner-facing concise usage/backup instructions as approved. No schema or storage migration assumed.
- **Scope** — verify exact records/IDs before/after offline recording, reload, update, date rollover and workbook selection. Run actual SheetJS E2E using synthetic workbook bytes. Assess copy to Files and Mac review. Preserve one-way Meal_Log boundary unless a separate accepted contract changes it.
- **Dependencies** — deployed P1 or controlled HTTPS candidate, target iPhone with OS version and owner assistance, synthetic workbook fixture. Decide historical Meal retention and archive workflow before real-data onboarding.
- **Acceptance / regression** — current 79 Node entries green, browser E2E for Daily and profile including cancel/repeated import, invalid/empty/older workbook preview and exact Meal isolation; saved rows and stable IDs survive online/offline, restarts and v1→v2 update; cache remains bounded and failed update leaves old app usable; offline Excel import and export reopened successfully; phone Safari/store separation verified; human checks section 11 completed. If historical Meal round-trip is mandatory, acceptance is conditional on a separately approved repair.
- **Estimate / Codex tier** — 1–2 engineering days plus owner-assisted 30–60 minute iPhone session, higher reasoning for persistence, integrity and update qualification; routine browser cases can use standard capability.

### P3 — Conditional Repair Only

- **Objective** — repair a reproduced real-device or data continuity blocker. Likely files, dependencies and acceptance criteria depend on the specific observed failure (e.g. targeted CSS for keyboard, worker lifecycle fix, independent Meal recovery contract). Re-run impacted regression and real-device case. No standing implementation authorization. Estimate 0.5–1 day for a localized defect; separately scope complete Meal backup/recovery if selected. Standard coding capability for isolated UI; higher reasoning for data recovery.

## 10. Estimated Effort and Complexity

| Scope | Estimated engineering time | Complexity |
| --- | --- | --- |
| Online-only Home Screen shortcut on iOS 26 | Potentially zero code, pending live host/device | Low |
| P1 foundation | 1–1.5 days | Low UI effort, moderate cache/deployment integrity |
| P2 qualification | 1–2 days + owner session | Moderate (file handling, data integrity and lifecycle) |
| Total recommended | 2–3.5 days plus owner session | Two patches and conditional follow-up only |

A full offline app is achievable with static hosting and the existing storage; a complete bidirectional backup of canonical Meal records is a separate product decision and is excluded from these estimates.

## 11. Risks, Blockers and Unverified Assumptions

| Priority | Gap | Required evidence |
| --- | --- | --- |
| High | Published URL and deployment source uncertain | Confirm exact stable HTTPS address and deployed revision/source. |
| High | Excel import omits Meal records; phone export may truncate historical Meal projection in Master | Owner decides whether partial backup is sufficient; archive and compare before replacing Master. |
| High | LocalStorage partition, removal/eviction and failed writes | Synthetic partition, close/reopen/update/quota/error tests on actual Home Screen app and periodic export. |
| High | Actual SheetJS browser import remains outstanding | Offline and online synthetic `.xlsx` file round-trip, including Thai text, Dates, profile and Meal_Log boundary; test `.xls` if supported. |
| Medium | Keyboard, safe areas, touch timing, the long Log table, file and modal behavior | Human phone verification. Tablet emulation is preliminary only. |
| Medium | Mid-deployment mixed assets or stale cached HTML | Complete and verified release cache; old release preserved through failed install; safe activation. |
| Medium | Third-party scripts, same-origin projects, Pages inclusion and ignored files | Confirm published artifact inventory and stable trusted host; local SheetJS and asset-only cache. |

**Real-device iPhone checklist (synthetic data first):**

- [ ] Record model/iOS version, verify HTTPS online page and Home Screen installation, name/icon/share mode, standalone window; compare Safari and installed-store isolation.
- [ ] Confirm portrait / landscape, notch/home indicator, Thai and English text, scrolling, 44 px critical controls, sleep/run numeric inputs and keyboard visibility. Add water once, Add Drink once, dismiss acknowledgement, explicitly save Daily Log and verify history.
- [ ] Type a synthetic Meal name with keyboard active and press Save once; verify one persisted record, edit it and confirm stable ID, no duplicate. Suspend/reopen app; understand unsaved Meal loss boundary. Verify overnight selected-date behavior.
- [ ] Prepare while online; force-close and reopen in airplane mode. Save Daily and Meal, refresh/restart, return online and inspect exact dates/counts/IDs. Exercise safe v1→v2 update with existing records and pending draft.
- [ ] Select a synthetic workbook from Files, confirm correct filename/counts, cancel and repeat, verify Daily/profile behavior and unchanged Meal storage. Export offline, reopen in Files, transfer to Mac and inspect complete synthetic history and Meal projection. Check download naming and repeated exports; no real Master replacement until confirmed.
- [ ] If accessible, smoke-check iPad and Android tablet landscape/portrait, keyboard, file flow and installation behavior; report hardware/OS separately. Secondary compatibility does not gate initial personal iPhone trial unless required by pnat.

## 12. Human Decision Points

1. Confirm the actual GitHub Pages HTTPS URL, source and deployment owner. Can the existing project URL remain canonical long-term?
2. Confirm whether the first use may be an online Home Screen trial with synthetic data, followed by two implementation patches for reliable offline use.
3. Choose the Meal continuity requirement. Is Daily history plus separately retained historical Meal projections sufficient for v0.1, or must complete canonical Meal history and identities move across devices and be recoverable? The latter needs an approved separate contract.
4. Confirm iPhone OS/version, intended use of manual Meal name without local Ollama, and acceptance of pinned SheetJS CE plus notices and system font fallback.
5. Approve P1 scope only after reviewing this assessment. P2 completion and Human device acceptance precede real-data cutover; P3 is conditional.

**P0 boundary:** report only. No implementation, dependency download, storage migration, health-data access, staging, commit or push. Final Git status at `main@e55076d`: only `?? docs/design_notes/MHB_PERSONAL_MOBILE_PWA_DISCOVERY_V0_1.md`, with no staged or tracked diffs. Preserve the Human Owner's authority over device testing, backup replacement and implementation.
