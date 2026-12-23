# MHB P1.6 — Responsible Sharing & Data Transparency

## Purpose and decision

P1.6 prepares MHB for responsible public sharing by describing actual data handling and user choices in ordinary language. The Human Owner’s direction is to keep Record, Reflect, and Understand independently useful; explain limitations without treating user ownership as an excuse for avoidable data loss; and share the experience without transferring MSxAI’s internal complexity to users.

The implementation adds a developer message and contact route, evidence-aligned Privacy & Data Ownership content, and a short Record → Save → Export → Import guide. It does not change the data model, reflection logic, Excel contract, or deployment configuration.

## Verified baseline

- **VERIFIED:** `main` at `9040eadb58bb1eb701526444e63f624108a163e9` (`fix(mhb): refine welcome settings and restore signal feedback`), clean and synchronized with `origin/main` before this work.
- **VERIFIED:** Product label is `v2.5 — Back to Balance`; pre-change PWA shell cache is `v0.1.7`; Meal and Meal Vision are disabled by default.
- **VERIFIED:** The complete Node suite passed 101/101 entries before the changes. Existing local launcher checks passed.
- **VERIFIED:** The owner’s Master workbook is ignored by Git. It was not opened or read; synthetic workbooks and records were used for validation.

## Evidence matrix

| Data or action | Source, storage, and write trigger | Reads, export, and restoration | User control and supported conclusion |
|---|---|---|---|
| Current form / draft | Form state is stored in browser `localStorage` at `mindfulHealthBalance:${date}` by `saveCurrentForm()` (`script.js:10339`). Recording edits autosave; the draft is separate from history. | Loaded by the current form on reopening; not exported or restored by Excel import. | `Reset Current Form` removes that date’s draft after its existing confirmation. Browser/site-data loss can remove it. |
| Daily Log, including hydration, drinks, activity, state, and saved note/reflection fields | JSON array at `mindfulHealthDailyLog`; `setDailyLog()` (`script.js:10503`) verifies writes. `saveCurrentDailyLog()` (`script.js:10835`) explicitly saves by date. | Read by Today, Reflection, Overview and export. Export includes `Daily_Log`; `Reflections` also carries reflection and Mind Note fields. Excel import requires `Daily_Log` and replaces the destination’s entire Daily Log after preview and confirmation. | A repeated same-date save asks for confirmation and uses `mergeDailyLogRow()` (`script.js:10179`) to update the selected source layer while retaining other saved layers. `Clear Daily Log` is a separate confirmed operation. Import is replacement, not merge or sync. |
| Reflection | Generated locally from recorded signals, deterministic rules, predefined language patterns, and supported personalization. The current Reflection can remain in the date draft; explicit save writes its layer to the Daily Log. | Saved reflection fields are exported in `Daily_Log` and `Reflections`; the latter is mapped back by date on import. No live LLM request was found in the active generation path. | Users control generation, editing, and saving. The app does not send Reflection text to an AI service in the default experience. |
| Profile and personalization | `mhb_user_intention_profile_v1`; profile save merges active fields with existing stored values (`script.js:4638`) so hidden extended values are not cleared by ordinary edits. | A saved `User_Intention_Profile` sheet may be exported and separately imported after confirmation. | Profile can be explicitly cleared/deleted from Profile. Import replacement has a separate confirmation. Workbook may contain personal profile fields. |
| Language and theme | `mindfulHealthLanguage` and `mindfulHealthTheme`, written by preference controls. Welcome-seen state uses date-based `sessionStorage`. | Not included in the workbook; not restored by Excel import. | Preference controls can change the values; browser storage clearing can remove them. Welcome-seen state is session scoped. |
| Historical Meal records | `mhb_meal_records_v1`; Meal is dormant in the default experience. | Exported to `Meal_Log` when available. The importer explicitly does not restore that sheet; this is a known P2 continuity limitation. | Existing historical-meal management exposes explicit deletion. P1.6 does not change meal data or its export/import behavior. |
| PWA application assets | Public shell files are stored in Cache API under the MHB-owned `mhb-app-shell-*` namespace. | Cache is not a personal-record backup and is not part of Excel. | The PWA update does not call a localStorage reset. Cache version changes are separate from user storage. |

Source evidence includes storage constants at `script.js:2-24`, form and Daily Log writes at `script.js:10339-10348` and `script.js:10503-10530`, same-day merge/save at `script.js:10179-10213` and `script.js:10835-10878`, profile handling at `script.js:4638-4671`, export at `script.js:10946-11036`, import at `script.js:13902-14040`, and the PWA cache list/lifecycle in `sw.js`.

### Save, reopening, and deletion boundaries

- **VERIFIED:** A form draft can survive reload because it is written as the user records. A draft is not a saved Daily Log row. On startup, the app can also restore the saved row for the selected/current day where no intentional clear marker applies.
- **VERIFIED:** Saving Today’s Signals, Mind Note, or Reflection is explicit. Existing same-date Daily Log rows are not silently appended as a duplicate; the app asks before a source-aware update. Other saved layers are preserved by the merge logic.
- **VERIFIED:** Reset Current Form affects the current date’s draft; confirmed Clear Daily Log removes the Daily Log key. Profile deletion is separately explicit. Browser “clear site data” can remove local app data outside these in-app controls.
- **VERIFIED:** Local date rollover is device-local and does not require a server. The existing date-rollover regression coverage remains in the suite.
- **LIMITATION:** Draft and Daily Log writes are protected and verified separately, but the full sequence is not a database transaction. The app reports failures and preserves source-aware integrity checks; P1.6 does not redesign persistence.

## Network and external dependency evidence

- **VERIFIED by source inspection:** `index.html` loads SheetJS from `https://cdn.sheetjs.com/xlsx-latest/package/dist/xlsx.full.min.js` using an asynchronous script tag. Excel import/export requires this library to have loaded. The script runs in the application page context, so it is not an isolated trust boundary.
- **VERIFIED by synthetic browser network observation:** Requests included same-origin application assets and the SheetJS CDN script request. A unique synthetic record marker did not appear in observed request URLs or bodies. The Excel code reads/writes workbook content in the browser and the app code did not attach workbook contents to the CDN script request. This observation is bounded to the tested flow, not a proof about all hosting/CDN processing or future code.
- **VERIFIED by source inspection:** No active analytics, telemetry, record-upload endpoint, `fetch`, `XMLHttpRequest`, WebSocket, EventSource, or `sendBeacon` path was found in the application runtime. The only ordinary third-party runtime dependency found is SheetJS. A user-activated `mailto:` link opens their configured mail application without prefilled body, subject, or attachments.
- **DORMANT:** Meal Vision’s local provider can address loopback Ollama at `127.0.0.1:11434`; it is behind the disabled Meal Vision capability and was not active in the tested default experience.
- **VERIFIED:** After the application shell caches successfully, core manual recording and local Reflection work offline. Excel is not promised offline because SheetJS is externally loaded and is not part of the shell cache.
- **VERIFIED:** GitHub states that GitHub Pages visitor IP addresses are logged and stored for service security. See [GitHub Pages documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) and the linked [GitHub General Privacy Statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement). These are hosting-provider technical practices, distinct from MHB’s local application records.

## Browser storage and origin boundary

The deployed address is `https://pnatlab.github.io/mindful-health-balance/`, but browser `localStorage` is scoped to the origin `https://pnatlab.github.io`, not to that repository path. MHB’s prefixed keys organize application data; they are not browser-enforced isolation. Other pages served from the same origin may access that origin’s storage. No origin-isolation redesign is part of P1.6.

MHB does not encrypt browser storage. Storage can be cleared, evicted, lost with a device, or unavailable in a different browser/device. It is not a guaranteed permanent backup. This disclosure does not make a security certification or guarantee that all device access is prevented.

## Excel continuity evidence

The browser-generated workbook contains `Daily_Log`, `Summary`, `Reflections`, `Field_Context`, `Field_Review`, `Column_Guide`, `AI_Context`, and `Meal_Log`, with `User_Intention_Profile` when a valid saved profile exists. Daily Log and Reflection sheets can contain notes and other sensitive content; profile and historical Meal sheets may also contain personal information.

Import validates `Daily_Log`, previews the incoming row count, and requires confirmation before replacing the entire destination Daily Log. It is not a merge or automatic synchronization. The optional profile has a separate confirmation and replacement path. Import does not restore Meal_Log, current-form drafts, language, or theme. A later profile import can fail or be cancelled after Daily Log import has succeeded, so this is not an atomic full-app restore. Export the destination’s existing records before replacing them.

**VERIFIED synthetic round-trip:** A generated workbook was inspected and transferred between two isolated browser profiles. Daily Log and profile values were restored after their respective confirmations; destination draft and preferences remained unchanged; the existing destination Meal records remained unchanged because Meal_Log is export-only. This does not establish full backup or historical Meal restoration.

## Public-facing changes

About now presents the existing IPO introduction first, followed by:

1. A personal developer message in Thai, English, and Chinese, with the Human Owner’s contact email and a reminder not to send unnecessary sensitive details.
2. Privacy & Data Ownership with visible limits on browser storage, plus a progressive disclosure section for origin scope, the SheetJS runtime, and hosting-provider information.
3. A compact Record → Save → Export → Import guide, localized in all three languages. Log & Excel includes a link that opens About and focuses the guide.

The email action is a plain user-initiated `mailto:` link; it does not attach records or automatically submit feedback. Copy distinguishes app records from hosting/network requests and says that the workbook is not a complete app backup. No claim of absolute privacy, encryption, security, anonymity, or legal compliance was added.

## Verification evidence

- **VERIFIED:** Complete Node suite after the changes: 106/106 passing (101 baseline plus 5 focused tests in `tests/responsibleSharing.test.js`). Existing local launcher checks pass.
- **VERIFIED:** Browser test on an isolated, project-subpath-served app simulated a PWA update from `v0.1.7` to `v0.1.8`; synthetic records and preferences survived. Core offline recording, reload persistence, and no browser exceptions passed.
- **VERIFIED:** Synthetic browser matrix covered Thai, English and Chinese; light/dark themes; mobile, tablet and desktop widths; no horizontal overflow. The guide link navigated and focused the guide heading.
- **VERIFIED:** Synthetic browser network observation found no synthetic record marker in request URLs or bodies. A synthetic workbook was actually exported and imported across isolated profiles as described above.
- **NOT VERIFIED:** Physical iPhone/Safari behavior, real device storage retention, actual iOS Add to Home Screen behavior, real user hosting/CDN policies beyond linked public statements, and real-world support response. No real health record or owner workbook was used.

Synthetic browser captures are stored outside the repository: [Record & Keep Your Data](</Users/peeranatmuangsamrit/.codex/visualizations/2026/12/22/01a29c2d-a81c-7f90-8f90-56b033547171/responsible-sharing/after-12-data-guide.png>), [developer message and privacy section](</Users/peeranatmuangsamrit/.codex/visualizations/2026/12/22/01a29c2d-a81c-7f90-8f90-56b033547171/responsible-sharing/after-14-about-responsibility.png>), and [system transparency disclosure](</Users/peeranatmuangsamrit/.codex/visualizations/2026/12/22/01a29c2d-a81c-7f90-8f90-56b033547171/responsible-sharing/after-15-about-disclosure.png>). They show browser emulation with synthetic data and are not physical iPhone evidence.

## Risks and remaining limitations

- Same-origin pages share browser storage scope; app key prefixes are not an isolation boundary.
- SheetJS is an external page-context dependency. Excel operations need successful loading; no offline Excel guarantee is made.
- Browser storage is not encrypted by the application and is not permanent backup.
- Excel omits drafts and preferences and does not restore historical Meal records. Profile import is separate and can fail after Daily Log replacement. P2 Excel continuity remains deferred.
- GitHub Pages and the CDN make technical requests when used; this audit does not establish their full logging or retention practices.
- PWA and layout evidence came from browser automation, not physical iPhone acceptance.

## Files and next decision

P1.6 changes About/Log guidance and its translations, current README/user guides/context bundle, the design-notes index, five focused tests, and the PWA cache version (`v0.1.8`). The product remains `v2.5 — Back to Balance`; PWA cache version is an engineering delivery detail.

**Assessment:** Implementation verification passes. **Public-sharing readiness: READY WITH CONDITIONS** for a bounded public/synthetic-data trial after Human Owner review of the shared-origin and third-party SheetJS disclosures. The current evidence does not support calling browser storage isolated, encrypted, permanent, or a complete backup. No application or deployment redesign is required to communicate those boundaries in this milestone; the Human Owner should decide whether these disclosed conditions are acceptable before encouraging users to store sensitive records.

## P1.6.1 follow-up — Human-readable Data Guidance (23 December 2026)

The Human Owner’s physical iPhone review found that the primary privacy paragraph and four-step guide were too technical, and that the default privacy message surfaced dormant historical Meal functionality. This follow-up keeps the technical evidence from P1.6 but places it behind expanded details. It describes the current experience first and leaves historical Meal restoration information in the expanded guide for people who may have older records.

The Thai privacy copy now explains no account or central personal-record database, on-device browser storage without automatic device sync, local rule-based Reflection without a live LLM, storage loss limits, and periodic Excel export in the Human Owner’s personal voice. English and Chinese carry the same boundaries. The primary privacy copy no longer mentions profile or Meal deletion controls.

The four-step guide now uses everyday language: record when convenient; save once or multiple times; confirm same-day updates; preserve other saved sections and previous dates; and use Excel for manual transfer. It says the app uses the new local date when the user returns on a new day. This is deliberately qualified: a clean form follows the device’s local date on reopening or refresh, while a dirty overnight draft keeps its date until the user chooses at save time. The guide warns that import replaces the destination Daily Log and recommends exporting destination records first.

Expanded guide details retain the browser-draft versus saved-history distinction, separate profile-import confirmation, non-restored drafts/preferences, and the historical Meal import limitation. The visible Excel note retains the external dependency, personal-data caution, and incomplete-backup warning. The privacy details for shared origin, SheetJS, hosting, storage limits and hosting-provider information remain available. Existing data deletion controls were not changed.

**Verified behavior:** same-day updates require confirmation and use source-aware merging; other saved sections remain, previous dates are unaffected, incomplete data can be saved, and date rollover behavior is covered by existing tests. Import replacement and confirmation are unchanged. PWA cache advances from `v0.1.8` to `v0.1.9`; product version remains `v2.5 — Back to Balance`.

**Not verified:** Physical iPhone acceptance and live deployment. No persistence, data-contract, Excel, or Reflection logic changed.

## P1.8-lite follow-up — Cross-device same-day Restore guidance

The Human Owner observed that after exporting on iPhone and importing on Mac, today’s Daily Log row was present but the Today Current Form did not load it automatically. The existing `Restore Today’s Log` action made the imported row available for continuing the day. The improvement therefore belongs in user guidance, not in import or synchronization logic.

**Verified implementation:** `importMasterExcel()` replaces the destination Daily Log after its existing preview and confirmation; it does not automatically restore Current Form. `restoreCurrentFormFromDailyLog()` reads the selected date’s saved row (normally today), and asks before loading the latest row if that date has none. If Current Form already has information, it asks before replacing it. Restore loads the saved row into application state and attempts to save a draft; it does not write a Daily Log row or generate Reflection. Existing confirmation and integrity protections remain in place.

**Communication changes:** About step 4 now directs users to Today → `Restore Today’s Log` after importing when they want to continue the same day. Log & Excel repeats a compact, visible prompt below the import/export controls. Today places a nearby note explaining that Restore can load a row just imported from Excel and asks before replacing a non-empty form. Thai, English and Chinese use each locale’s actual Today and Restore button labels. Accent styling uses existing theme tokens and retains readable text in light and dark themes.

**Verification:** Full Node suite passed **112/112** (110 baseline plus two focused P1.8-lite tests); both local launcher checks passed. Synthetic tests confirm that an imported same-day row is not auto-restored, the existing Restore action loads it, and Daily Log remains unchanged. Localization, actual button-label matches and visible placements are checked for all three languages. PWA cache advances from `v0.1.10` to `v0.1.11`; Service Worker lifecycle tests pass, and no storage clearing or forced activation was added.

**Not verified:** Browser-emulated mobile/tablet layout, visual contrast in an actual browser, physical-device behavior, and live deployment. No real records or Master Excel file were accessed. No persistence, import/export, schema, or synchronization logic changed.
