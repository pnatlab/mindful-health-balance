# MHB Reflection Integrity Foundation v0.1

**Phase R2-A · READY FOR HUMAN REVIEW**

pnat owns the decision. NuTuenSai reviews architecture, UX and alignment. Codex implemented the local candidate and verified it with synthetic data. The first priority is to preserve the connection between a reading, the evidence it used and the person's request.

## 1. Verified baseline

The initial working tree was clean. Local `main` at `cbcaa221ff04c81f8b683129d8d10947e4f398fb` was one commit ahead of the local `origin/main` reference at `fc75efabf797cf7e344c31e30826770fe6069598`. The difference was the committed [R1 architecture note](MHB_CONTEXTUAL_REFLECTION_INTELLIGENCE_ARCHITECTURE_V0_1.md) and two documentation updates. All expected values matched.

| Item | Baseline | Local candidate |
| --- | --- | --- |
| Product | v2.5 — Back to Balance | v2.5 — Back to Balance |
| PWA shell | v0.1.26 | v0.1.27 |
| Active announcement | `gentle-yesterday-context-introduction` | Same ID, TH/EN/ZH |
| Node regression | 254 passed | 273 passed |

The existing [read-only contract](MHB_READ_ONLY_REFLECTION_CONTRACT_V0_1.md) and [invalidation record](MHB_DAILY_REFLECTION_INVALIDATION_V0_1.md) govern the daily lifecycle. R1 §3 describes the defects and §7 proposes separating meaning from expression later. This slice keeps the existing deterministic composer and its local inputs.

## 2. Reproduction before implementation

The [synthetic application helper](../../tests/helpers/syntheticApp.js) ran the committed application script with synthetic storage, a controlled clock, DOM stubs and an in-memory worksheet adapter. The probes invoked the production picker, Orb, save and restore handlers. Five new regression cases failed against the starting revision, including each of the three reported defects.

| Probe | Observation at cbcaa22 |
| --- | --- |
| A · 500 ml, Hydration → generate → Sleep → Save | The full text still said “Water today was about 500 ml”. The saved key was `sleep_recovery`, label “Sleep / Recovery”, source `manual_picker` and declaration “This round, NuTuenSai will begin with sleep and rest.” Both worksheet projections carried the Sleep tuple. Reflections carried the water text. |
| B · Breath awareness, 8 → 18 minutes, Save Mind Note | The saved duration became 18. The generated preview and its draft still said “about 8 minutes”. Saving Reflection persisted that stale reading. |
| B · Reload between edit and source save | The same stale text survived. The picker started at Auto. The subsequent Reflection save assigned `auto` to the eight-minute practice reading. |
| B · Save 8, explicitly restore, change to 18 | The current form restored practice inputs with empty reflection text. The prior saved text survived in Daily Log. This path exposed a separate restore defect. |
| C · Empty form, Activity | “The saved load level is Light Load.” The default load score was zero. Empty Auto used the existing sparse response. |
| Rich Auto · 4.5 hours, badminton, water, coffee, mind and practice | The full output and compact reading differed. The full version could add an estimated hydration range unseen in the preview. |

## 3. Causes and corrections

* The original generator recorded date, grouped signatures and two renderings. The row builder asked the **live picker** for the root tuple. The original picker setter only repainted the selection. A subsequent save could also use a different language. The [generation handler](../../script.js#L10288) now captures the tuple before composition. [Row construction](../../script.js#L10693) reads the bound result.
* Practice was part of form dirtiness and Mind Note persistence. It was absent from the source signature. The [source comparison](../../script.js#L6151) now identifies practice dependencies independently of the current picker.
* The activity builder tested a derived label for truthiness. The default level always supplied a label. The [root admission check](../../script.js#L5635) now precedes supporting context, and [activity anchors](../../script.js#L5528) use recognized selections.
* The normal form projection used `DAILY_LOG_COLUMNS`, which excludes `Reflection_Text`. [Explicit restore](../../script.js#L11105) retrieves the exact saved text from the same-date row. A clean startup after invalidation still opens the form without reviving a cleared reading.
* Both composers previously ran at each press, even for a manual root that replaced the base. The [single composition path](../../script.js#L10367) now uses the existing compact path for Auto and the selected builder for manual requests.

## 4. Generation-bound provenance

The existing dated draft carries the v1 `reflectionProvenance` object. New generated results extend it with `root` containing `root`, `label`, `source` and `declaration`, plus `language` and a conditional `source.practice`. The date stays in `source.date`. The reading, root, source and signature array are frozen in memory and frozen again after a valid reload. There is one identity per Orb request. The implementation uses object identity for the pending callback and the existing dated draft for persistence.

| Event | Result |
| --- | --- |
| Press Orb | Capture the request, normalized sources, language and one signed text. Keep the pending object in memory until the pulse completes. The previous completed reading remains recoverable during replacement. |
| Switch focus during pulse | Cancel the pending request. An obsolete callback cannot publish over a later request. Save Reflection rejects an in-progress reading. |
| Switch focus after reveal | Show the previous reading with its own focus and make the Orb available. A direct save uses the previous reading's tuple. A new reading requires an explicit press. |
| Change inputs before saving | On return to Reflection, show the earlier text as a previous reading and offer the Orb. Preserve the original for cancellation and failed writes. |
| Reveal | Require the same pending object, date, requested root and source. Persist the completed reading through the existing draft path. |
| Reload or change language | Restore a validated generation and use its recorded focus. The status localizes the focus for the current UI. Save retains the generation-time label and declaration. |
| Move to another date | Cancel pending work. Keep the original dated draft under its own date. Follow existing rollover and destination-conflict decisions. |

The [status control](../../script.js#L7804) uses the existing read-only preview and Orb. The picker remains a request for the next reading. The four fields keep their existing meanings. Auto remains `auto` with `manual_picker`, including when the default was untouched. This source value cannot prove a user clicked the picker. No resolved subject exists.

## 5. Source dependency audit

The established four signal groups cover selected energy, mind, sleep and hours, water, drinks and profiles, activities, run detail and energy causes. Mind Note covers text, feeling and support. Their existing save boundaries apply across all seven roots. This remains deliberately conservative even when a particular sentence uses fewer inputs.

| Root | Primary inputs and dependencies | Practice sensitivity |
| --- | --- | --- |
| Auto | Ranked current anchors, derived signals, earlier-log context and gap opening | None |
| Hydration | Positive water, optional recorded activity and drink evidence | None |
| Sleep and recovery | Hours or category, optional drink and activity context | None |
| Activity and load | Recognized selections, optional sleep and water | None |
| Drinks | Identified drinks and recorded attributes, optional water, sleep and activity | None |
| Mind state | Overall choice, feeling, note and support, optional load, sleep and practice context | When a supporting context slot can use practice |
| Practice context | Practice group, type, minutes and note, with optional mind, sleep or activity context | Always, including a missing practice lead |

The practice signature uses the normalized group, type, minutes and cleaned note from the existing practice object. The JSON context is a projection of these fields. A change from 8 to 18, clearing the duration, a different type, group or note can change the reading. Numeric equivalents such as 8 and “8.0” and whitespace-only practice notes compare equally. The source also canonicalizes activity aliases, derived drink labels, water numbers and selected state. Theme, navigation, profile and picker changes leave the completed words intact.

[Save](../../script.js#L11491) compares the source against the layer actually being written. Today on an existing row skips the Mind Note layer. Mind Note includes practice and only populated signal groups. A first save writes the whole form. A successful relevant change clears the generated preview and returns the Orb. A stale Reflection save retains the previous saved reflection layer. Cancellation and failed writes retain the preview. The draft-first write, log readback and guarded rollback remain in place.

The [storage handler](../../script.js#L6209) compares old and new same-date source groups when another tab saves the log. It retires an affected in-memory preview or pending request without writing to the other tab's draft. It does not merge another tab's inputs into a live form. Reopening the saved draft or explicitly restoring the log remains the way to review those inputs. Earlier dates stay frozen as context at generation. GYC and Overview keep their independent readers.

## 6. Evidence admission

The [reflection-specific signal checks](../../script.js#L8937) run before Daily composition. The separate reminder and tomorrow fields use the same admitted evidence. Existing scoring functions, activity thresholds and Excel summary formulas remain in place.

| Evidence | Rule |
| --- | --- |
| Water | Require a finite positive amount for an observation. A zero counter has ambiguous origin. Suppress low-water cues and adaptive shortfall when the amount is unavailable. |
| Sleep | Preserve valid hours including explicit zero, or a recognized category. Withhold invalid or contradictory inputs where visible. A sleep-related Energy Cause alone cannot supply a sleep record. Clearing entered hours clears the derived category. |
| Activities | Require recognized, distinct selections. An empty, unknown or duplicated selection cannot justify a level. Explicit rest is a recorded choice. The existing score still classifies office work as Light Load. The reading names the activity. |
| Running | Only use run detail with a compatible selected run. Orphaned or conflicting details cannot supply distance or duration for the chosen activity. |
| Drinks | Use identified entries. For partial profiles keep the recorded item and withhold unsupported attributes. [Form normalization](../../script.js#L8507) preserves missing caffeine and sweetness as blanks in the existing profile fields. The scoring path still applies its established defaults. The old full composer’s no-extra-drinks claim is gone. |
| Mind | Use recognized choices or recorded note text. A feeling alone can anchor the reading. An unavailable state supplies no emotional assessment. |
| Practice | A group alone or zero minutes alone supplies insufficient evidence. Explicit “No practice” is a selection. A note alone can be shown without implying a session. Contradictory positive minutes with none withhold the session. |
| Earlier records | Keep the existing three-row window. Repeated dates within that window are withheld from Daily continuity. A prior sleep cause or unattached run detail cannot supply a prior sleep or sport observation. |

Manual roots stop at their own limitation when primary evidence is missing. Supporting facts cannot substitute for it. Auto retains its existing sparse and grounded branches. These changes apply the R1 evidence discipline to Daily Reflection. They introduce no clinical interpretation or personal scoring.

## 7. Compact and full consistency

A new generation has one signed string. The preview uses paragraph spans with literal text. The draft stores the identical string in `text` and `display` for compatibility. The row and Reflections sheet receive that same string. A second composer cannot add an unseen range, prescription, observation or qualification. The old expanded Auto-only blocks and private helpers were removed. `buildReflectionDisplay()` delegates to the single composer for existing callers.

This choice reduces the detail in newly saved rich Auto results. The user can see the entire reading before choosing to save. Historical full text keeps its original length and wording. The [profile tests](../../tests/profileCapabilityAlignment.test.js) and [Daily tests](../../tests/dailyReflectionInvalidation.test.js) cover Thai addressing and closing preferences, read-only display and explicit generation.

## 8. Compatibility and historical uncertainty

The [draft reader](../../script.js#L6009) still recognizes complete older v1 generations with their original display and source. Their root remains unknown. Human-edited and ambiguous text stays literal. A malformed bound record loses generation authority and keeps the words. A save of unclassified words can retain the original metadata only when the same date already has the exact same saved text. Otherwise the four fields are empty. A change to the current picker cannot supply missing metadata.

The [save handler](../../script.js#L11491) and [log writer](../../script.js#L11139) preserve the previous reflection fields across source-only saves. The explicit same-date restore identifies the words as a previous reading. Restoring older inputs into another date leaves the original reflection with its own date. The local draft extension requires no new key, bulk conversion or additional worksheet.

[Export](../../script.js#L11631) writes `Reflection_Root`, `Reflection_Root_Label`, `Reflection_Root_Source` and `Reflection_Root_Declaration` to Daily_Log and Reflections. Only Reflections includes `Reflection_Text` among these outputs. [Import](../../script.js#L14722) continues to join by date and normalize legacy fields. Duplicate or contradictory imported rows can still have ambiguous associations because the last Reflections row for a date wins and missing fields can fall back individually. This task preserves the workbook contract. Older metadata cannot establish the historical generation focus. There is no automatic repair or root history.

## 9. Before and after

Direct synthetic observations from the current handlers.

| Case | Before | After |
| --- | --- | --- |
| Hydration → Sleep, save | Water text with Sleep tuple | Water text with `hydration`, “Hydration”, `manual_picker` and “This round, NuTuenSai will begin with water.” Both worksheet projections agree. |
| Practice 8 → 18, save source | “Today included Notice the breath for about 8 minutes.” remained current | Preview clears. The saved eight-minute reading remains historical. The next explicit press gives “Today included Notice the breath for about 18 minutes.” |
| Empty activity | “The saved load level is Light Load.” | “This round, NuTuenSai will begin with activity. I don’t have enough recorded detail on this topic to reflect on it yet.” |
| Office work | App score 1, Light Load | App score 1, Light Load. The reading says “You recorded ‘Office work / meetings & documents’.” |
| Partial coffee profile | “Today’s caffeine came from ‘Black coffee’.” | “Today’s drinks included ‘Black coffee’.” |
| Empty Activity in Thai | Default load label | “หนูยังไม่มีข้อมูลเรื่องนี้พอที่จะสะท้อนค่ะ” |
| Empty Activity in Chinese | Default load label | “这方面的记录还不足以作出回顾。” |

## 10. Regression and browser verification

Node v24.14.1. The [focused cases](../../tests/dailyReflectionInvalidation.test.js#L561) use the real app functions, synthetic storage and controlled timers. The initial five tests failed on the original implementation for the expected root tuple, stale practice, empty load, Auto display and restore defects. The final set covers all seven roots, three languages, save and reload, malformed provenance, source-layer dependencies, equivalent values, failures, pending callbacks, changed dates and cross-tab saves.

| Run | Passed | Failed | Skipped | Cancelled |
| --- | ---: | ---: | ---: | ---: |
| Baseline `node --test tests/*.test.js tests/*.test.mjs` | 254 | 0 | 0 | 0 |
| `node --test --test-name-pattern='R2-A' tests/dailyReflectionInvalidation.test.js` | 19 | 0 | 0 | 0 |
| Candidate full suite | 273 | 0 | 0 | 0 |

The in-memory workbook adapter exercised 21 root and locale combinations through both sheet projections and a synthetic import. The full suite also covered GYC consent, Living Overview, profile behavior, Daily Log integrity and release notice behavior. The [shell tests](../../tests/pwaFoundation.test.js) and two existing version checks now expect v0.1.27.

Headless Google Chrome 159.0.8154.113 used fresh Playwright contexts on a temporary loopback origin. The server allowed only application assets. External requests were blocked. All 12 combinations passed at 390 × 844 with mobile touch emulation and 1280 × 900 desktop, each in TH/EN/ZH and light/dark. Checks included horizontal overflow, visible Orb, status and paragraph text, root switching, save, 8 → 18 practice changes, explicit regeneration, reload and historical restoration. Two live tabs verified practice invalidation and reload. A language switch before save retained the English generation tuple. Browser checks exercised DOM behavior and geometry. Visual quality and translation acceptance remain human review items.

## 11. PWA lifecycle

The [service worker](../../sw.js) advances the cache to `mhb-app-shell-v0.1.27`. The browser first installed the committed v0.1.26 shell and generated and saved a synthetic Hydration reading. The server then supplied the candidate files on the same origin. A registration update installed the new worker. Both caches existed while the old page remained controlled, and the waiting notice appeared. Closing the last old page allowed activation. The new page used v0.1.27 alone.

Two offline reloads preserved the exact synthetic localStorage snapshot, dated draft, saved log, reading and older provenance. Switching the picker to Sleep and saving retained the existing Hydration association. An explicit offline Activity generation returned the missing-detail message. The exercise used the normal waiting and activation mechanism, without forced activation or clearing storage.

## 12. Remaining limits and review

* Physical iPhone Safari, installed iPhone PWA, VoiceOver and human visual review remain pending. Chrome emulation verifies browser behavior only. There was no personal record access, external template access or live workbook file exchange.
* An older v1 generation lacks the new root and practice signature. Existing v1 invalidation remains available for its original sources. A historical practice change cannot be reconstructed reliably from that draft. Regeneration is the explicit way to obtain a newly bound result.
* The change checks observed same-date log writes and preserves the peer draft in the tested two-tab flow. A still-open form can hold older inputs. Simultaneous edits remain subject to the existing local storage and confirmation contract. The test does not establish transactional synchronization across tabs.
* Legacy normalization can erase a conflict or turn an absent attribute into an apparently complete value before the current code sees it. Duplicate dates outside the three-row continuity window and ambiguous workbook joins need separate review. There is no claim of retroactive repair.
* The compact Auto path still uses existing fixed priorities and language. The underlying default counter and calculated level remain available to the Today interface and existing Excel calculations. Their interpretation as evidence is constrained in Daily Reflection.

## 13. R2-B and release decision

R2-B can consume one normalized request and the admitted signal set. It can introduce a semantic plan behind the existing Orb boundary, with explicit claim and dependency tests before any change to language. The same frozen reading and save path can accept future projections once both demonstrate matching claims. Review the loss of extra Auto detail with pnat and NuTuenSai before considering a longer projection. Keep root history, period framing and system-selected subjects for separate decisions.

**Release assessment.** Correctness and Integrity Patch, classified as an Experience Patch under the [release communication protocol](../MHB_RELEASE_COMMUNICATION_PROTOCOL.md). The visible changes are the previous-reading label, the available Orb after a changed request and more accurate sparse messages. Affected readings now retire after a relevant save. Existing local ownership and optional Save remain. No extra user action or privacy change is required. No new announcement is recommended. Retain `gentle-yesterday-context-introduction` in TH/EN/ZH. Human review is pending.

