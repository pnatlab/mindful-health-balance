# MHB — Lightweight Shared Experience v0.1

**Subsequent releases:** [P1.2 Capability & UX Alignment](MHB_CAPABILITY_AND_UX_ALIGNMENT_V0_1.md) further simplifies meal details and profile presentation, preserving existing records and dormant implementations. [P1.4 Back to the Core](MHB_BACK_TO_THE_CORE_V0_1.md) suspends the whole default Meal workflow while preserving historic data, export and explicit management. The evidence below describes P1.1.

## 1. Product decision (P1.1, 22 December 2026)

After the initial PWA deployment, pnat reported from physical iPhone use that the Meal Vision interface added avoidable friction. Photo selection, preview, model availability feedback, recognition, retry and dismissal made the meal recorder appear incomplete when the local AI runtime was unavailable. Entering a food name manually was faster for ordinary use. This is owner-reported physical-device evidence from P1; the P1.1 interface still needs its own device acceptance.

MHB shares a small, practical part of the experiences and principles developed in MindfulSystem × AI. Its focus is everyday awareness, human-controlled recording and reflection, and local-first personal data ownership. The core experience works without an AI runtime, account or central health-data backend. The broader ecosystem can retain its research and engineering capabilities while MHB offers a deliberately simple public experience. User-selected exported workbooks remain a separate optional avenue for AI-assisted review. MHB supports mindful awareness and reflection and is not a medical tool.

The owner approved manual-only meal entry as the default across all device classes, with the existing optional details, explicit Save, history and reflection. Meal Vision research remains available internally for potential future development.

## 2. Assessment and implementation boundary

Baseline verified locally as `main` at `c6ebdb4` (`feat(mhb): add personal mobile PWA foundation`), clean working tree. Owner reports Pages enabled from `main / root` at `https://pnatlab.github.io/mindful-health-balance/`. This patch uses the existing deployment architecture.

| Entry point | Assessment and P1.1 decision |
| --- | --- |
| `js/mealCompositionUI.js` | The existing name-first draft and explicit Save already function independently. Vision rendering, image preparation, retry/dismissal, name proposals, availability checks and delegated handlers are conditional on explicit `visionEnabled: true`. Disabled mode omits the photo and proposal containers, bypasses Vision store/guard initialization, and leaves the existing manual form and saved history intact. |
| `index.html` and `script.js` | New `js/config/appCapabilities.js` declares the frozen internal release default `mealVision: false`. `initializeMealComposerUI()` passes that value explicitly. The Log vocabulary audit starts hidden and its initializer returns before opening the evidence store when disabled. |
| `image-prep.html` | The page is dedicated to the Meal Vision handoff. A direct visit in disabled mode returns to the main entry at `./index.html` before creating the image preparation UI. The original page and its scripts remain available under the same capability flag. |
| Provider and localization | Existing normalization, review, vocabulary, bridge, naming and local-provider modules, their localized text and tests remain preserved. The ordinary app still loads locally shipped module definitions, but disabled UI does not initialize the Vision components, dynamically import the provider/naming modules or send model requests. |
| Local launcher | Removed its unconditional loopback Ollama `/api/tags` probe. It still uses the canonical static server address and existing readiness/collision protections. A future explicitly enabled photo workflow performs its own availability checks. |

`mealVision` is a source-level release setting only. It is identical for Desktop, Pages, Home Screen and other browser viewports, and is fail-closed if the setting is missing. There is no user-facing setting. A future engineer can set the flag to `true` and version the shell to exercise the retained workflow; existing Vision unit and controller tests opt in explicitly and continue to exercise it using synthetic providers. Research tools and historical notes are preserved. No new model or dependency has been added.

## 3. Data and PWA continuity

Storage keys, Meal and Daily Log schemas, workbook contracts, hydration/drink logic, R1/R2 protections, recording-date authority and the first-click Meal Save path retain their existing implementation. Existing Meal entries and their legacy metadata remain readable, including previously recorded meal details. The patch does not migrate or clear data, nor initiate an import.

`sw.js` changes the application-shell cache from `mhb-app-shell-v0.1.0` to `mhb-app-shell-v0.1.1` and adds the shared capability configuration to the existing asset allowlist (38 entries). Previously cached local Vision assets remain included so future opt-in continues to have the same shell resources. The install, scoped fetch, waiting activation, failed-install cleanup and obsolete-cache isolation logic are unchanged. An installed app receives the new shell through the existing waiting-update notice and client-close lifecycle. Personal storage is independent of shell cache version. Any later change to release assets or capability configuration must bump the worker cache version.

## 4. Verification

- Baseline complete Node suite: **85/85** entries passed.
- P1.1 complete Node suite: **86/86** entries passed. The additional PWA test checks the release flag, both entry points, image preparation opt-in/redirect and versioned asset list. Extended manual Meal tests check the three languages, absence of Vision containers, no Vision initialization/requests even with injected providers and synthetic Vision events, one Save, and original record preservation. The existing opt-in naming and other Vision tests still execute. The prior rollover, hydration, Daily Log, Excel and integrity tests pass.
- Both non-mutating local launcher tests passed, including the absence of an Ollama probe. The existing ignored macOS app bundle was not rebuilt.
- Synthetic isolated Chrome project-subpath check: P1 started with a recorded 250 ml Daily row and one Meal. P1.1 installed and waited while the P1 client stayed open; the update notice appeared, the old UI remained visible, and the synthetic records were unchanged. After leaving the old client, the new worker activated and preserved records. At 390 × 844, 768 × 1024 and 1280 × 900 CSS px the main document fit its viewport and showed manual entry with no photo/proposal controls, Vision audit or AI unavailable messages.
- The same browser then disabled network access, reloaded the controlled application, added 250 ml and entered and saved a second synthetic Meal using emulated touch. The existing same-day Daily Log confirmation was accepted. The offline reload restored exactly one Daily row (500 ml) and two distinct saved Meals, with the old cache removed and `mhb-app-shell-v0.1.1` active. After reconnecting, direct navigation to the old photo-preparation URL returned to the main entry, retaining the records. The monitored page emitted no local model endpoint requests or dynamic provider/naming-module requests, and no JavaScript exceptions. SheetJS was blocked during this test. An earlier harness attempt waited on the native confirmation; handling that dialog explicitly completed the verification.

## 5. Remaining acceptance and limitations

- After owner-approved commit and publication, test on the physical iPhone using synthetic records: close all MHB app windows once the update is ready, reopen, confirm the shared manual form, save one named Meal plus hydration/Daily Log, inspect saved history, then repeat offline and after reopening. Confirm the old synthetic records remain and test local midnight rollover. Desktop Chrome emulation provides no physical iOS acceptance.
- Confirm the intended deployed revision and real-device behavior. No deployment was performed in this execution round.
- Existing cache-eviction recovery, offline SheetJS, actual Excel round-trip and historical Meal restoration remain outstanding under the PWA/P2 work. Do not migrate real health data before P2 continuity acceptance.

Reconsider Meal Vision only if a later owner-approved use case demonstrates practical benefit over manual entry and a reliable, understandable experience on the shared supported devices. Evaluate availability, latency, model output, localization, human confirmation and data boundaries before reactivation. The present scope does not require feature parity with internal MSxAI research.
