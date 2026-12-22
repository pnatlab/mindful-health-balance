# MHB — Personal Mobile PWA v0.1

## P1 — Personal Mobile PWA Foundation

**Implementation outcome — PASS WITH CONDITIONS.** The project-subpath PWA shell is implemented and passes automated tests and an isolated synthetic Chromium offline/update run. The published Pages settings and physical iPhone behavior remain unverified. P1 is not production approval for real health data migration.

Evidence terms in this note follow the P0 report. **VERIFIED** identifies direct source or test evidence, **IMPLEMENTED** describes this patch, **NOT VERIFIED** identifies missing evidence, and **DEFERRED** identifies P2 responsibilities.

## 1. Approved Intention and Scope

**IMPLEMENTED:** One shared, local-first MHB application now has relative PWA metadata and an offline public application shell. Existing browser storage, business logic, workbook schemas, Desktop entry points and optional Meal Vision remain in place. Manual Meal recording does not depend on the optional local model.

**DEFERRED:** P2 still owns offline Excel, Excel round-trip and complete Meal recovery. No live deployment, primary-device cutover or real-data migration was performed.

## 2. Verified Repository Baseline

**VERIFIED before implementation:** `main` at `e55076d9e7a8a733538e600141dfb61c528ac933`, the P0 baseline. The sole pre-existing worktree change was the untracked P0 discovery report. It remains preserved. The baseline Node suite passed 79/79 entries.

The expected GitHub Pages project URL is represented in relative-path tests. **NOT VERIFIED:** current Pages settings, published source and deployed commit. This patch does not change repository publishing configuration.

## 3. Architecture Decisions

- **IMPLEMENTED:** `manifest.webmanifest` uses stable relative `id`, `start_url` and `scope` values of `./`, standalone display and any orientation. Resolving the manifest from `/mindful-health-balance/` stays within that project path.
- **IMPLEMENTED:** Both application entry points load the same relative manifest, icons and `js/pwa.js`. Registration is limited to secure contexts and uses `./sw.js` with `./` scope. Existing `file://` use continues without requiring a worker.
- **IMPLEMENTED:** No build tool, server, account, background sync, analytics, telemetry or application-data migration was added.
- **IMPLEMENTED:** External fonts were removed from `index.html` and `image-prep.html`; the existing system font stack now supplies offline rendering. SheetJS remains at its existing CDN URL and loads asynchronously, so it cannot block local application scripts.

## 4. Files Introduced or Modified

| File | Change |
| --- | --- |
| `manifest.webmanifest` | App identity, relative launch/scope, standalone display, orientation, colors and icon metadata. |
| `sw.js` | Versioned public application-shell precache, scoped fetch handler and MHB cache cleanup. |
| `js/pwa.js` | Secure-context worker registration and waiting-update notice. |
| `assets/pwa/mhb-app-icon-{180,192,512}.png` | Local icons resized from the existing approved `assets/macos/mhb-app-icon-source.png`. |
| `index.html`, `image-prep.html` | Manifest, iOS metadata, local icon links, PWA registration. Main entry makes SheetJS asynchronous. |
| `script.js` | Thai, English and Chinese update notice; safe status feedback if Excel import starts while SheetJS is unavailable. |
| `style.css` | 44 × 44 px modal close target, dynamic-height modal cap, safe-area modal padding and update notice styling. |
| `tests/pwaFoundation.test.js` | Six focused tests for metadata, icons, asset inventory, import degradation, cache scope/lifecycle and update notification. |
| `README.md` | Compact Home Screen, initial cache and origin-specific storage guidance. |
| `docs/design_notes/README.md` | Index link for this P1 record. |

The P0 discovery report is unchanged. `.gitignore`, workbook/data contracts, localStorage keys, launcher, GitHub Pages configuration and Meal Vision source are unchanged.

## 5. Manifest and Icon Strategy

**IMPLEMENTED:** Name is Mindful Health Balance with short name MHB. Launch and scope stay at the app's project directory. Standard `any` PNG icons are 192 × 192 and 512 × 512. The iOS touch icon is 180 × 180. Each is local and resolves under the project path. The existing rounded MHB macOS launcher artwork is reused and resized without redesign. Maskable purpose is omitted because no mask-safe artwork variant was created.

`index.html` also declares the Apple Home Screen title, standalone metadata, status bar style and theme color. The existing viewport stays in place. P1 does not enable edge-to-edge viewport layout, which avoids introducing notch overlap without physical-device evidence.

## 6. Service Worker Lifecycle and Cache Strategy

**IMPLEMENTED:** `sw.js` precaches the entry pages, CSS, manifest, existing local scripts and optional modules, the HEIC converter/WASM, brand art, icons and Field Review images. The SheetJS CDN, Google Fonts, local Ollama requests, user-selected files, workbooks and storage APIs are excluded. The complete list is explicit in `SHELL_ASSETS`.

Installation uses a uniquely named `mhb-app-shell-v0.1.0` cache and `Cache.addAll` with cache-reload requests. A failed or incomplete install removes only that release cache, leaving a previously active MHB cache intact. Activation removes older caches starting with the MHB-specific `mhb-app-shell-` prefix. Requests outside the same origin, the registration path, or the explicit asset list are not intercepted. If a listed asset is unexpectedly missing from a completed cache, the worker returns a plain 503 response instead of mixing in assets from an unverified network version.

**IMPLEMENTED:** The worker has no `skipWaiting()`, `clients.claim()`, forced reload or personal-data access. Browser default waiting behavior keeps the old complete worker active while existing clients remain open. The localized notice asks the owner to close MHB windows to start the waiting release. Release authors must bump `CACHE_NAME` whenever any app-shell asset changes. Cache content is separate from all personal persistence.

## 7. Mobile UX Changes and Supporting Evidence

**IMPLEMENTED from P0 evidence:** the drink acknowledgement close control is now 44 × 44 px. The modal uses safe-area-aware padding and a `100dvh` height limit, retaining its `100vh` fallback. Existing navigation, layout, forms, explicit saves and Meal Save handling remain in place. No new mobile dashboard or camera integration was added.

External Google Fonts no longer delay rendering or request a third-party stylesheet while offline. This uses the existing CSS system fallback and may change font appearance compared with a successfully loaded Noto Sans Thai or Inter font.

**NOT VERIFIED:** physical touch timing, iOS keyboard behavior, safe-area appearance, date/time controls, iOS file picker and the first physical Meal disclosure tap.

## 8. Data Persistence Boundaries

**VERIFIED by source and tests:** existing keys and models remain in `script.js` and `js/mealCompositionRuntime.js`, including `mindfulHealthDailyLog`, date-scoped Daily drafts and `mhb_meal_records_v1`. The Service Worker and registration module do not read or write localStorage, sessionStorage, IndexedDB or Cache Storage entries outside the named application asset cache.

**VERIFIED in synthetic Chromium:** with network disabled after the first successful shell install, hydration, drink, explicit Daily Save and manual Meal Save each worked. Reload restored 250 ml, one drink record, one Daily row and one Meal record. Reconnection preserved the same row and Meal counts. The worker update simulation also preserved both records.

**DEFERRED:** Safari versus Home Screen storage isolation and longer-term device persistence require the owner's actual iPhone. Excel remains a portable human-selected exchange path, not automatic sync.

## 9. Privacy and Deployment Protections

**VERIFIED:** `.gitignore` protections remain intact. New icons were produced solely from the tracked approved app icon source. No personal workbook, photo corpus or browser profile was opened. No health data, screenshots or personal fixtures were introduced. The static worker asset list excludes spreadsheet and backup extensions and contains no personal data.

**NOT VERIFIED:** actual public Pages file inventory, site origin neighbors, deployment source or live HTTPS URL. No site was published.

## 10. Automated Test Results

| Run | Result |
| --- | --- |
| Pre-change Node baseline | 79/79 entries passed. |
| New `tests/pwaFoundation.test.js` | 6/6 passed. |
| Final complete Node test command | 85/85 entries passed, including all existing integrity and first-click Meal Save coverage. |

The new tests check subpath-relative manifest/icon resolution, PNG dimensions, startup with SheetJS absent, no import writes without SheetJS, complete local cache assets, other-app cache isolation, staging cleanup on failed install, a cache miss without network mixing, waiting-update notification and the absence of forced activation or reload. The existing local launcher static and behavior zsh tests also passed. The generated macOS app bundle test was not run because it rebuilds the existing ignored `dist/Mindful Health Balance.app` artifact.

## 11. Browser Verification Results

**VERIFIED in a disposable headless Chrome profile:** a local static server represented `http://127.0.0.1:<port>/mindful-health-balance/`. Requests to external CDNs were blocked; no Excel library was present. The first online load installed and populated the shell cache. After a reload, the worker controlled the page. Offline navigation reloaded MHB from the scoped cache, then synthetic water, drink, Meal and Daily Save interactions persisted through a second offline reload. Reconnection did not duplicate the saved rows.

A simulated v0.1.1 worker installed while the v0.1.0 client remained open. Both release caches existed while the new one waited, the update notice appeared, and one Daily row plus one Meal remained intact. After navigating the old client out of scope and returning, v0.1.1 controlled the page and only its MHB cache remained. Other-origin caches were separately protected in the focused worker test.

CSS viewport emulation measured these document and horizontally scrollable Log table widths:

| Viewport | Document width | Log table viewport / content width |
| --- | ---: | ---: |
| 375 × 667 | 375 | 315 / 2,950 |
| 390 × 844 | 390 | 330 / 2,950 |
| 768 × 1,024 | 768 | 680 / 2,950 |
| 800 × 1,280 | 800 | 680 / 2,950 |
| 844 × 390 | 844 | 764 / 2,950 |
| 1,280 × 900 | 1,280 | 1,112 / 2,950 |

No document-width overflow appeared. The modal close target computed to 44 px in each viewport. This is desktop Chrome emulation and not iOS Safari or Android device verification.

**Interaction limitation:** the headless harness's first mouse-emulated click on the Meal Composer disclosure did not leave the workspace visibly open. The browser test then used a synthetic DOM click to expose the form and verified one Meal Save. P0 also recorded inconclusive emulated touch behavior. The Meal Save regression passes, but real tap behavior remains unverified and should be checked first on the iPhone.

SheetJS was intentionally unavailable during this run. Startup and manual recording worked; actual workbook parsing, download, offline Excel and iOS Files round-trip were not tested.

## 12. Unverified Assumptions and Limitations

- **NOT VERIFIED:** live GitHub Pages source, published URL and served revision.
- **NOT VERIFIED:** physical iPhone install, icon appearance, Safari/Home Screen storage partition, touch, keyboard, standalone layout or real offline behavior.
- **NOT VERIFIED:** iPad and Android hardware behavior.
- **NOT VERIFIED:** real SheetJS import/export in browser. P1 gives an explicit SheetJS-unavailable status for import and leaves export's existing missing-library message in place.
- **NOT VERIFIED:** storage eviction and actual low-storage write failures on mobile. No P1 application data migration or quota handling was introduced.
- **DEFERRED:** existing `Meal_Log` export cannot restore historical canonical Meal records. Do not treat Excel as a complete application backup.

## 13. Physical iPhone Verification Checklist

Use synthetic data before onboarding any real records.

- [ ] Confirm the stable deployed HTTPS URL and add it from Safari to the Home Screen.
- [ ] Inspect MHB icon, app name and standalone launch.
- [ ] Test portrait and landscape, display insets, scrolling and Thai/English text.
- [ ] Test sleep/run keyboard entry and modal close/dismiss behavior.
- [ ] Add water once, add one drink and explicitly save a Daily Log row.
- [ ] Open the Meal Composer with one physical tap, type a synthetic name, press Save once, and confirm exactly one saved Meal.
- [ ] After preparing online, enable Airplane Mode, force-close and reopen MHB, then record and reload synthetic Daily and Meal entries.
- [ ] Reconnect and check the records and update notice. Close all MHB windows and reopen to verify an update preserves local data.
- [ ] Confirm Safari and Home Screen app data are separate before selecting a long-term canonical origin.
- [ ] Do not replace the Master Excel until P2 round-trip and Meal continuity decisions are completed.

## 14. Deferred P2 Responsibilities

- Full Excel Import/Export browser and iOS Files round-trip using synthetic workbooks.
- Full offline SheetJS support, including reviewed version selection, local distribution and notices. No library was vendored or upgraded in P1.
- Historical Meal import/restoration and stable identity/duplicate reconciliation, if approved separately.
- Storage and failure regression testing across app updates, offline use and constrained mobile storage.
- Human-assisted real-device iPhone verification and any device-specific repair.
- Published Pages configuration and actual deployment artifact verification.
- Any optional local-model or Meal Vision phone compatibility. Existing Desktop capability remains unchanged.

## 15. Recommended Next Action

Review the diff and confirm the actual Pages URL. Then use the synthetic iPhone checklist to qualify Home Screen installation and especially first-tap Meal Composer behavior. Complete P2 Excel and data continuity verification before importing or recording real health records on a new device.

**Later release context (P1.1/P1.2):** The owner confirmed Pages publishing and reported initial physical iPhone use. The [Lightweight Shared Experience decision](MHB_LIGHTWEIGHT_SHARED_EXPERIENCE_V0_1.md) records manual-only meal entry across devices with dormant Meal Vision preserved. The [Capability & UX Alignment decision](MHB_CAPABILITY_AND_UX_ALIGNMENT_V0_1.md) further simplifies profile and meal inputs and advances the shell cache to `v0.1.2`. P1.3 subsequently clarifies the reflection mechanism without a live LLM. [P1.4 Back to the Core](MHB_BACK_TO_THE_CORE_V0_1.md) suspends the default Meal experience, keeps historical data and export, and advances the shell cache to `v0.1.4`. The P1 evidence in this report describes the earlier release.

## 16. Final Acceptance Audit

**Audit verdict — PASS WITH CONDITIONS.** No P1 scope or data-integrity blocker was found. The changes are suitable for Human Owner staging/commit and, after Pages configuration is confirmed, a push for synthetic-data iPhone testing. This is not approval to migrate real records.

### Verified repository baseline and scope

**VERIFIED:** The checkout remains `main` at `e55076d9e7a8a733538e600141dfb61c528ac933`. The P0 discovery report remains present and unmodified. `git diff --check` passes. Changes are limited to PWA metadata, shell registration/cache, icons, narrowly scoped modal/mobile styling, asynchronous optional SheetJS feedback, tests and related guidance. No localStorage key, schema, Excel contract, R1/R2 protection, Meal Vision source, business logic or launcher file changed. `image-prep.html` receives the same MHB manifest, iOS metadata and registration as the second public app entry point; external font requests were removed there for the same offline/system-font behavior. Existing Desktop/local-launcher paths remain intact.

**VERIFIED privacy boundary:** The `.gitignore` workbook rules remain intact; no personal workbook or health record was opened. New icons derive from the tracked MHB application icon source. The 37 worker assets are local application resources; no workbook, backup, user-selected file or personal record is included. No site was published.

### Service Worker, dependencies and deployment

**VERIFIED by source and PWA tests:** `manifest.webmanifest` and `js/pwa.js` resolve from the project subpath. `sw.js` precaches all 37 declared assets, handles only same-origin, in-scope listed GET paths and uses the `mhb-app-shell-` cache namespace. A failed release install deletes its own staging cache; activation deletes only obsolete MHB-prefixed caches. New workers wait for existing clients to close; there is no forced activation or page reload. Registration failure is caught so normal online page loading can continue. A listed-asset cache miss returns 503 rather than combining an incomplete cache with network assets; recovery after a later cache eviction was not verified.

**VERIFIED SheetJS boundary:** The CDN script is asynchronous and remains optional for startup and manual recording. Import and Export check for `window.XLSX`; unavailable import reports status without reading or writing records, and unavailable Export reports an explicit message. Existing synthetic workbook builder/import/export tests passed. **NOT VERIFIED:** a real browser SheetJS load, browser file import/download or iOS Files round-trip.

**NOT VERIFIED deployment:** No tracked Pages workflow or other local setting confirms the publishing source or deployed revision. The expected HTTPS URL and GitHub Pages API/repository page could not be inspected with the available web access. Confirm Settings → Pages and the served project URL before relying on deployment.

### Date, Meal and regression evidence

**VERIFIED date behavior:** `localCalendarDate()` uses local year/month/day fields. The existing suite covers local-day changes, preservation of overnight drafts, and Bangkok, Los Angeles, UTC and DST boundaries. Additional synthetic rollover at Asia/Bangkok midnight verified that a prior 1,200 ml row remained unchanged, the new day started at 0 ml, and a 250 ml entry saved under the new local date. The production visibility-resume callback produced the same result. No UTC/local rollover defect was found.

**VERIFIED synthetic touch clarification:** Desktop Chrome 159 at a 390 × 844 touch-emulated viewport showed the Meal Composer already expanded on startup (`aria-expanded="true"`). The earlier “first click did not open” observation was consistent with the harness toggling that already-open composer closed. From the closed state, one emulated touch opened it. One emulated touch on Save after entering a synthetic name saved exactly one Meal. This clarifies the prior browser result and does not identify a P1 regression. **NOT VERIFIED:** physical iPhone touch, keyboard, standalone layout or Safari behavior.

**VERIFIED tests:** `node --test tests/*.test.js tests/*.test.mjs` passed **85/85** entries, including **6/6** PWA tests and existing R1/R2, Excel mock and Meal Save coverage. `zsh tests/localLauncher.test.zsh` and `zsh tests/localLauncherBehavior.test.zsh` passed. The macOS app bundle test was not run because it rebuilds the existing ignored application artifact; bundle-level verification remains pending.

**Harness notes:** Headless Chrome emitted host-level `CVDisplayLinkCreateWithCGDisplay` messages; the local server also logged an undeclared `/favicon.ico` request as 404. Neither is a declared PWA icon or an application asset failure. The exercised app controls reported no runtime exception, though this audit did not capture a complete browser console log.

### Findings and release readiness

- **BLOCKER — None found.**
- **CONDITIONAL —** Pages URL/source/revision, physical iPhone behavior and cache-eviction recovery remain unverified. Real browser SheetJS/file flows and the macOS app bundle test remain pending. These do not block a synthetic-data test push after Pages configuration is confirmed.
- **DEFERRED —** Historical Meal import/restoration, complete Excel round-trip and backup continuity, full offline Excel support, cross-device synchronization and mobile Meal Vision work remain P2 or out of scope. Do not use Excel as a complete application backup or migrate real health records before P2 continuity work.
- **PASS —** Project-relative PWA implementation, cache version/isolation checks, storage-schema preservation, synthetic local-date rollover, touch-emulated Meal disclosure/Save and current automated regression results.

**Deployment readiness:** The code is ready for owner-reviewed staging and commit. A push is suitable for synthetic-data iPhone testing after the owner confirms the Pages source and expected HTTPS URL. Actual deployment and physical-device acceptance are still pending.

### Human-assisted iPhone checklist

Use only synthetic entries:

- [ ] Confirm the HTTPS Pages URL and open it in Safari while online; use Share → Add to Home Screen.
- [ ] Check the MHB name/icon and standalone launch in portrait and landscape.
- [ ] Add 250 ml water and one drink, then save a Daily Log row; confirm the total belongs to the current local date.
- [ ] The Meal Composer may already be expanded. If closed, open it with one physical tap; enter a synthetic name and save with one tap. Confirm exactly one Meal.
- [ ] Prepare the shell online, enable Airplane Mode, close/reopen MHB, record synthetic hydration/Meal entries, then close/reopen and confirm persistence.
- [ ] Test foreground and background return across local midnight; the new day should start at 0 ml while prior-day rows remain.
- [ ] When an update notice appears, close all MHB windows and reopen; confirm existing synthetic records remain.
- [ ] Do not import the real Master workbook or record real health data until P2 Excel/Meal continuity requirements are satisfied.
