# MHB Living Overview & Period Reflection — discovery v0.1

26 December 2026 · **Feasible, pending Human Owner and NuTuenSai review**

The current Overview already produces useful period evidence and six individual readings. A short reflection across domains needs a small new composition step. I recommend **C, a lightweight period composer with optional evidence and deeper exploration**. Keep the existing row selection and analytical rules. Let people read one coherent response before choosing how much detail to inspect.

## 1. Baseline and evidence

Inspected clean `main` at `a86e6b6`, aligned with local `origin/main`. Product **v2.5 — Back to Balance**, shell `v0.1.13`, announcement `same-day-restore-guide`. The existing Node command `node --test tests/*.test.js tests/*.test.mjs` passed **120/120**. This record describes the checkout, not a deployed build.

**Verified** below means source inspection, supplemented by the synthetic checks in §4 and §6. **Proposed** means a design to review. The [timeframe roadmap](FIELD_REVIEW_TIMEFRAME_LAYER_V2.md) distinguishes logs from elapsed dates and suggests adaptive modes. The [guided reading decision](GUIDED_FIELD_ROOMS_READING_UX.md) explains the current sequence. The [Field Review baseline](FIELD_REVIEW_SLICE_A_RULE_BASED.md), [correlation reference](SIGNAL_ENGINE_CORRELATION_REFERENCE.md), [voice matrix](SIGNAL_ENGINE_MEANING_VOICE_MATRIX.md), [daily composer](INPUT_GROUNDED_REFLECTION_COMPOSER_V1_9_8.md), [root weighting](ROOT_BASED_REFLECTION_WEIGHTING.md) and [Living Balance](MHB_LIVING_BALANCE_VISUAL_EXPERIENCE_V0_1.md) give design intent. Where wording differs, the running functions below govern.

## 2. Verified data flow

All references are relative to the repository root. Most functions live in [script.js](../../script.js). The numbers locate the inspected baseline.

```text
Current form (appState, date draft) ── explicit save ──► browser Daily Log
Confirmed Excel import ── validation and replacement ──► browser Daily Log
                                     │
Overview → Local Field Review        │           Overview → Log & Excel
getAllFieldReviewRows → latest N / all           table and workbook export
  ├─ getFieldReviewStats → summary strip          ├─ Summary (all rows)
  ├─ six room cards → one guided reading          └─ Field_Review (all rows)
  └─ Signal Engine on selection → paired rows → ranked details

Daily Reflection → current form + up to 3 earlier rows + date gap
  → Auto or selected daily root → stored draft text / compact preview
  → explicit save can add Reflection to Daily Log
```

The Overview reads saved rows in this browser, including confirmed imports. The open draft, a workbook on disk and the selected Today recording date do not define its window. A period reflection can reuse saved evidence without generating a Daily Reflection or writing a draft.

### Function inventory and reuse

Coverage codes refer to existing tests in `tests/`. **L** = `livingBalance.test.js` (routes and root picker). **P** = `profileCapabilityAlignment.test.js` and `pwaFoundation.test.js` (personalized output, disclosure and shell). **D** = `postS4DataIntegrity.test.js`, `postS4IntegrityR2.test.js`, `dailyLogPersistenceIntegrity.test.js` (storage, dates, import and save). **W** = `mealExcelBridge.test.js` (synthetic workbook output, including Summary and Field_Review), `responsibleSharing.test.js` (contract references). **Gap** = no dedicated regression found for that behavior. Adjacent coverage does not establish the analytical result.

| Component and source | Inputs → rules → output and consumer | State, coverage and reuse |
| --- | --- | --- |
| [Navigation](../../script.js#L6415), `setActiveView`, `updateViewPanels`, `bindEvents` and [index.html](../../index.html#L90) | Overview resolves to `overviewView`, initially `field-review`. The two subviews are Local Field Review and Log & Excel. The last subview is remembered in memory. Only Field Review opens the workspace. | **L**. Retain both destinations and the independent table, import and export controls. |
| [Storage and window](../../script.js#L12419), `getDailyLogStorageState`, `getDailyLog`, `normalizeLogRow`, `getAllFieldReviewRows`, `getFieldReviewRows` | [dailyLogStorageIntegrity.js](../../js/dailyLogStorageIntegrity.js) inspects `mindfulHealthDailyLog`. Normalize, filter dates, sort, take a tail. `renderFieldReview` reads the hidden select mirrored by visible segments and updates status and pressed states. | **D**, window **Gap**. Reuse selection, take a single snapshot for a generated result. Current render reads the rows twice. |
| [Overview strip](../../script.js#L13916), `renderFieldReviewOverview`, `getFieldReviewStats` | Selected rows → row count, mean positive water, high load, low sleep/recovery, drink context and Mind Note counts. Six chips in `#fieldReviewOverviewStrip`. | **Gap**. Reuse the numeric evidence. Keep labels and denominators with each observation. |
| [Workbook summaries](../../script.js#L12221), `buildFieldReview`, `buildMasterSummary`, `exportMasterExcel` | All export rows → `Field_Review` date endpoints, counts, water extrema/mean, common mind/support, note/reflection, activity and drink counts, observations. `Summary` adds total logs, unique dates, low sleep, high load, sweet drinks and most common mind. | **W**. Keep these exporters separate. Reuse individual predicates where their definitions match. |
| [Room builders](../../script.js#L12735), `buildFieldReviewCards`, `createFieldReviewCard` | Six builders independently call `getFieldReviewStats` on the same rows. `buildNuTuenSaiCardReading` and `buildNuTuenSaiNextAttention` choose text by domain and flags. Cards carry `title, evidence, reading, nextAttention, motif, roomType, roomImage`, plus hydration's `allReading`. | **Gap**. Keep the predicates and optional cards. Derive shared stats once for the new path. Avoid parsing localized prose. |
| [Guided reading](../../script.js#L13734), `renderFieldRoomWorkspace`, `renderGuidedReadingRoom`, `getGuidedReadingCardByChoice` | Room selector → intro and question → overview, evidence, next or all. One answer with progress, navigation and related rooms. Signal Engine opens separately. | **Gap**. Session state only. Useful as an optional reader. No need for room state in composition. |
| [Signal Engine](../../script.js#L13356), `buildSignalRelationshipCards`, `getRankedSignalRelationships`, `renderSignalRelationshipEngine` | Selected rows → numeric pairs → Pearson coefficient, sample count, labels, strength, direction, phase and pair metadata. Shows up to five rows and one detail. | **Gap**. Reuse the calculator and ranking for optional exploration. Preserve pair counts and reasons for unavailable results. |
| [Meaning and observation](../../script.js#L13236), `buildSignalRelationshipVoice`, `buildRelationshipMeaning`, `buildSignalRelationshipNextObservation`, `renderSignalRelationshipDetail` | Pair key, direction, strength and sample band → localized framing, pair-specific meaning and optional next observation. Detail shows raw columns, chips, coefficient help, boundary and signature. | **Gap**. Reuse the paired language with its evidence and caveats. Keep the suggestion separate from the measurement. |
| [Daily composition](../../script.js#L9640), `buildSignals`, `buildReflection`, `buildReflectionDisplay`, `generateReflectionWithPulse` | Current inputs, gap and recent context → daily text plus a separately composed preview. Generate signs and persists the draft. Explicit saving uses `saveCurrentDailyLog`. | **P, D** and `mealCapabilitySuspension.test.js` for core output parity. Reuse interaction and writing techniques. A period result needs its own read-only path. |
| [Roots](../../script.js#L5326), `renderReflectionRootPicker`, `setSelectedReflectionRoot`, `composeRootAwareReflection`, `buildRootSpecificDetailAnchors` | Auto retains the daily base. Each manual root selects a dedicated builder, a declaration and up to two current details. Root metadata can accompany a saved Reflection. | **L, P**. Reuse the choice pattern and domain vocabulary. Keep a separate period focus. |
| [Personalization](../../script.js#L4670), `getUserIntentionProfileForReflection`, `personalizeReflectionOutput`, `t`, `applyTranslations` | Profile name, address form and closing preference shape Thai daily wording. EN and ZH skip that Thai formatter. Locale tables and pair templates supply text. | **P, L**. Reuse supported address formatting selectively. Keep dates, conditions and meaning aligned across all three locales. |

### Guided room state and output

`FIELD_REVIEW_ROOM_ORDER` starts at hydration. `FIELD_REVIEW_FOCUS_ORDER` supplies the four **reading angles**, distinct from Daily Reflection roots. `getGuidedReadingCardByChoice` maps overview to `reading`, evidence to `evidence`, next to `nextAttention`, and all to their concatenation. Hydration has its own combined text to avoid repeating the range count. No branch calculates a new finding.

The delegated handler in [bindEvents](../../script.js#L6223) keeps `guidedReadingStateByRoom` with `choice, history, readChoices, ended, beforeEnd`. Choosing moves a key to the end of history and marks it read. Back pops, choose again clears the current choice, next advances through the four choices and wraps, exit shows the closing card, resume restores the preceding choice and restart resets that room. Switching rooms retains per-room state. Changing the timeframe resets all reading progress. Next and related room links use fixed mappings. `renderFieldRoomFocusChips` has no active caller in this path. The current reading UI uses `renderGuidedReadingChoices`, not the separate `activeFieldReviewFocus` variable.

### Daily language and attention

`buildSignals` reads current hydration, drinks, sleep, run, load, energy, mind and gap. `getPreviousLogContext` selects up to three earlier rows relative to the recording date. `collectReflectionInputAnchors` and `rankReflectionAnchors` prioritize and deduplicate by type, or by key for mind, retaining up to three or four. `deriveReflectionIntent` uses daily conditions. Low-data fallback, theme merging, block deduplication, cadence and a gap opening shape the result. `buildReflectionFromSignals` and `buildReflectionDisplayFromSignals` have separate full and compact outputs.

The [root matrix](../../js/config/reflectionRootMatrix.js) defines labels, declarations, boundary tags and signal groups. `REFLECTION_ROOT_ATTENTION_POLICY` separately lists emphasize/context/reduce fields. Source search found no call from the live composer to `getRootReflectionAttentionPolicy` or the imported signal-weight helpers. Actual emphasis comes from the root-specific builders and their anchors. Reuse the *principle* of a primary observation and a supporting detail. Daily priorities, “today/tomorrow” phrasing, gap openings, recovery cues and user-note quoting require new period-specific decisions.

## 3. Timeframe and evidence audit

**The unit is a saved row.** The UI defaults to 30 (`FIELD_REVIEW_DEFAULT_TIMEFRAME` and the selected option). The helper defaults to 7, also its fallback for an invalid or nonpositive limit. `getFieldReviewRows` slices the last 7, 14 or 30 rows of the ascending normalized date list. All returns the entire list. A shorter history returns all available rows. There is no cutoff relative to now, calendar window, deduplication or gap filling. Partial rows take a slot. Repeated dates take multiple slots.

The labels say “days”. Status counts rows and the voice follows the selected option even when coverage is sparse. With one row and the 30 option the English reading said “Across 30 days, the data starts to show a month-level rhythm.” The proposed selector should say **latest 7 / 14 / 30 records** and **all records**, with actual dates and distinct-day count visible. Retain the four selections. Changing to calendar windows requires a separate decision.

**Data quality.** Storage inspection requires an array of records with nonblank dates. Excel import also validates dates and numbers, normalizes the rows and replaces the destination log on confirmation. It can join saved Reflection text by date. A malformed or inaccessible log stops the workspace with a recovery message. An empty log has no cards. One or two rows show a thin-data message but still build cards. `normalizeLogRow` projects onto `DAILY_LOG_COLUMNS`, adapts legacy support and Reflection names, normalizes mind and structured run details, derives Sleep from valid hours and can fill practice fields from JSON. A legacy row can lack newer columns. A blank or absent numeric value can become zero before the overview sees it. A normalized zero cannot always recover the original intent.

| Domain | Available from current code | Limits and additional evidence needed |
| --- | --- | --- |
| Water | `buildHydrationReviewCard` uses only positive `Water_ml`. Rounded mean, min, max, count and below/within/above per-row reference. `getHydrationAdequacyReadingKey` compares the mean with the mean bounds, with a near-lower margin of max(250 ml, rounded 10% of mean lower bound). | Zero and missing are excluded and counted together as missing water. Workbook averages use all rows, including zero defaults. Keep the positive denominator and explain reference context. |
| Sleep, recovery and energy | `buildSleepRecoveryReviewCard` counts `hasLowSleepRecoverySignal` and low Energy. Valid hours are 0–16, including zero. Recovery flags include hours below 6, low Sleep labels, low-sleep energy causes and legacy `lowSleep` activities. | `Summary` uses `rowHasLowSleepSignal` with a narrower hours threshold below 5 plus legacy flags. Missing hours and a missing category can coexist with another recovery cue. Mean hours, recorded-hour coverage and separate cue sources need derivation. |
| Activity and load | `buildLoadRecoveryReviewCard` counts high load and its overlap with low sleep/recovery and low energy. High means saved score ≥6 or a recognized high label. `getFieldReviewStats` also has high load with below-range water. `buildFieldReview` counts sports and deep work. | Existing daily load bands split at 3 and 6. Rest and light recovery have explicit activity keys. A zero score alone cannot establish rest. Counts by activity, recovery context and valid overlap denominators need explicit derivation. |
| Drinks | `buildDrinksReviewCard` counts caffeine score >0, sweet rows and high-sugar rows. Sweet means count >0, score ≥2 or normal/high profile sweetness. High means score ≥5 or high profile sweetness. The strip uses caffeine OR sweet. `rowHasSodaDrink` supports JSON and legacy labels for export. | Scores are context, not caffeine mass or sugar grams. A blank profile or zero score cannot prove abstention. Derive coverage from actual drink entries and distinguish recorded zero from defaults where possible. |
| Mind and practice | `buildMindNoteReviewCard` counts nonblank note, support and practice note separately. Export adds common mind states/support and saved Reflection counts. Signal Engine can pair practice minutes with sleep. | No period sentiment or theme analysis. Counts may overlap. A practice-only row can trigger the Mind reading. Separate source counts and use the person's own words only by explicit choice. |
| Missing information | `buildMissingDataReviewCard` counts blank sleep category plus absent hours, nonpositive water, blank activities and blank Mind Note. | These are field gaps within rows. Missing dates, duplicate dates, valid coverage by domain and elapsed span need separate derivation. Missingness carries no judgment. |

`getHydrationReferenceForLogRow` uses that row's activity keys, saved load, energy, mind and recovery context via `getHydrationTierFromActivity`. In priority order the ranges in ml are long run 3,200–4,000, short quality run/badminton/heavy pingpong 2,800–3,300, light sport or physical/standing load 2,600–3,000, outdoor 2,600–3,200, cognitive or score ≥3 2,400–2,800, base 2,000–2,400. Combined outdoor and sport adds 300/500 to the bounds, capped at 3,600/4,000. Recovery changes the context, not the numeric bounds. Treat these as MHB reference ranges for comparing recorded rows, never a prescription. Missing context can fall back to base.

### Signal Engine eligibility

`SIGNAL_RELATIONSHIP_PAIRS` lists water–load, sleep hours–load, sleep hours–caffeine, sugar–sleep hours, caffeine–load and practice minutes–sleep hours. `getPairedNumericRows` keeps finite values on the same row. Water must be positive. Sleep and practice accept valid zero and reject blank, with practice minutes bounded at 0–1,440. Normalized load, sugar and caffeine can contribute default zeros. Pair objects retain x and y only. A future evidence view needs source dates or snapshot row positions alongside the existing pairs.

- `calculatePearsonCorrelation` returns null for zero variance. `buildSignalRelationshipCards` requires at least 10 pairs before calculating. The 7 option can never display a coefficient. At 10–29 the reading is tentative. At 30+ the voice recognizes more repeated evidence. Counts are paired rows, potentially including repeated dates.
- `getCorrelationStrength` and the voice bands use absolute r below 0.20 for unclear, 0.20–<0.40 weak, 0.40–<0.70 moderate, and ≥0.70 strong. Direction is neutral below 0.20, otherwise sign-based. Ranking uses unrounded absolute r and shows up to five valid coefficients, including near-zero results. Display rounds to two decimals. A valid sixth pair can fall outside the list.
- `SIGNAL_RELATIONSHIP_MEANING_TEMPLATES`, `SIGNAL_RELATIONSHIP_VOICE_FRAMES` and `SIGNAL_RELATIONSHIP_NEXT_OBSERVATIONS` provide localized direction and sample framing. Preserve neutral language for unclear results. A relationship describes co-variation in the selected records. It cannot establish a cause or a personal outcome.

## 4. Synthetic checks

Ran the real functions via `tests/helpers/syntheticApp.js` with in-memory storage. No new test files or dependencies. A 32-date fixture spaced five days apart plus a duplicate final date produced:

| Selector | Rows / distinct dates | First → last | Water–load pairs | Ranked relationships |
| --- | ---: | --- | ---: | ---: |
| 7 | 7 / 6 | 11 May → 5 Jun | 6 | 0 |
| 14 | 14 / 13 | 6 Apr → 5 Jun | 13 | 2 |
| 30 | 30 / 29 | 16 Jan → 5 Jun | 29 | 2 |
| All | 33 / 32 | 1 Jan → 5 Jun | 32 | 2 |

In a separate fixture, 7 and 9 pairs withheld r. Perfectly increasing water and load gave r = 1 at 10 and 29 pairs (tentative) and at 30 (observed). A constant sleep column returned null. An omitted load and an explicit zero both became numeric zero. A 2,100 ml draft left the saved review mean at 1,100 ml. Empty input returned no cards. All six room readings and pair voice/next text ran in TH, EN and ZH. These checks wrote no storage.

## 5. Proposed read-only composer

Use one in-memory result for the reflection and its evidence. The following sequence is a design proposal.

1. **Select the window.** Capture a single validated snapshot of saved rows on Generate. Use the existing sort and tail semantics. Retain snapshot row position alongside date to distinguish duplicate dates.
2. **Collect evidence.** Call `getFieldReviewStats` once. Reuse the existing predicates for each row. Add actual start/end, distinct dates, domain coverage and supporting row membership. Compute Signal Engine cards on demand against the same snapshot.
3. **Select a focus.** Use a period-specific selection in memory. Map Hydration, Sleep & recovery, Activity & load, Drinks and Mind Note to their existing rooms. Auto is a general reading. Offer Missing information in evidence by default. Energy supports sleep and load. Practice belongs in optional context unless the owner chooses an explicit practice focus with adequate evidence.
4. **Check eligibility.** Separate no records, unavailable storage, one observation, sparse coverage and repeated observations. Use one observation as a fact only. Require distinct supporting dates for “repeated” language. If the chosen topic is blank, say what is available and offer a different focus. Never silently switch it.
5. **Prioritize.** For Auto, prefer a repeated, well-supported observation with clear coverage. Consider a second observation only if it adds context, such as high load and a sleep cue on the same rows. Use a stable domain order to resolve ties. Deduplicate a shared fact by its evidence key and supporting rows. Do not rank the person, penalize blanks, or select a correlation solely for a large r.
6. **Compose.** Use a short opening, one or two concrete observations, a qualified reading and at most one optional question. Reuse the gentle cadence and supported address style, with period-specific templates across TH/EN/ZH. Avoid the daily “tomorrow” blocks, automatic conclusions about emotions and quotations of personal notes. Keep correlation in the optional detail initially.
7. **Show the evidence.** For each sentence retain a fact key, date/row references, numerator and denominator where applicable, rule and limitations. Render from those structured values. Label the user's next observation as an invitation. Show the selected range, count of records and distinct dates, relevant omissions and assumptions. A changed window, focus or saved log must invalidate the old result or clearly mark it for regeneration.

**Already reusable:** normalized rows, domain facts, references, counts, pair engine, localized relationship voice and gentle next observations. **New work:** coverage and provenance, eligibility, selection and deduplication, a compact period narrative and localized evidence labels. Current room strings lose row provenance and can interpret absence as light load. A new path should consume evidence before formatting. Keep the current card and workbook outputs available as comparison fixtures.

### Illustrative text and evidence

These are proposed examples, not current app output. The first two use four synthetic rows selected by the 7 option. On 3 Jan, water was 1,800 ml, rest was selected and sleep hours were 0. On 6 Jan, water and practice minutes were 0. On 2 Feb, water was 3,200 ml, activity was long run, load was 6 and sleep was 5.5 hours. On 9 Feb there was only a Mind Note.

| Focus | Example reflection | Evidence to show |
| --- | --- | --- |
| Auto | “จาก 4 บันทึกที่เลือก หนูเห็นว่ามี 2 วันที่มีข้อมูลเรื่องการนอนค่ะ วันที่ 2 ก.พ. มีทั้งกิจกรรมที่ได้ค่า Load สูงและการนอน 5 ชั่วโมงครึ่ง วันนั้นพี่รู้สึกอย่างไรบ้างคะ” | 4 records, 4 dates, 3 Jan–9 Feb. Two recorded sleep values, including zero. One high-load row coincides with a recovery cue. The question invites the user's account. |
| Hydration | “ใน 2 บันทึกที่มีปริมาณน้ำให้ดู ตัวเลขต่างกันค่ะ วันที่บันทึกว่าพักอยู่ที่ 1,800 มล. ส่วนวันที่บันทึกว่าวิ่งยาวอยู่ที่ 3,200 มล. พี่อยากสังเกตอะไรจากสองวันนี้บ้างคะ” | 2/4 positive rows. Mean 2,500 ml. One below its 2,000–2,400 reference and one within 3,200–4,000. Two excluded rows. Excel mean 1,250 ml across all four. No trend claim. |
| Sparse drinks | “ช่วงที่เลือกยังไม่มีข้อมูลเครื่องดื่มให้หนูอ่านได้ชัดค่ะ ถ้ามีเรื่องอื่นที่อยากกลับมาดู เลือกได้ตามสะดวกนะคะ” | Same four rows, no drink entry or profile. Default zeros do not establish consumption. |
| Optional relationship | “ใน 10 บันทึกที่มีทั้งสองค่า ปริมาณน้ำกับค่า Load ขยับไปทางเดียวกันค่ะ ลองสังเกตบริบทของแต่ละวันได้ โดยยังไม่สรุปว่าอย่างหนึ่งทำให้อีกอย่างเกิดขึ้น” | Separate synthetic example with one row per day, water 1,000–1,900 ml in steps of 100 and load 1–10. n = 10, r = +1.00, tentative. No causal inference. |

## 6. Mobile experience

**Measured current UI.** Isolated Chrome on a local project path used 32 synthetic dated rows. Measured document offsets after selecting the overview reading with a focused button. The first answer starts well below the initial viewport. Across TH/EN/ZH, document width fit the viewport and the room strip scrolled internally. The selected button was replaced and focus returned to `BODY` after the click. Storage was unchanged. This was a layout and DOM interaction check, not a physical iPhone, screen reader or contrast audit.

| Viewport | First answer top, CSS px | Room strip viewport / content | Signal detail top, CSS px |
| --- | ---: | ---: | ---: |
| 320 × 568 | 2,008–2,189 | 262 / 1,578 | 2,626–2,880 |
| 390 × 844 | 1,873–1,947 | 332 / 1,578 | 2,411–2,602 |
| 768 × 1,024 | 1,522–1,546 | 706 / 1,578 | 1,906–1,921 |
| 1,280 × 900 | 1,050–1,060 | 212 / 212 | 1,047–1,111 |

[style.css](../../style.css#L8154) stacks the workspace and relationship detail at ≤820 px and lays out more controls vertically at ≤520 px. The room list contains a separate English “Signal Engine / Co-movement reader” entry even in Thai and Chinese. The active reading workspace had 17 buttons in this fixture. Timeframe and angle buttons measured 38–40 px high, compared with the 44 px minimum for the [Daily Reflection selector](../../style.css#L8695). `renderFieldReview` replaces the workspace with `innerHTML` on each choice. There is no dedicated focus restoration in that handler.

**Proposed flow** — timeframe → focus → one Generate action → reading → optional evidence → optional relationships or rooms.

- Retain Overview and Log & Excel, a compact source/date line, empty and integrity states, the four windows and a clear focus choice. Use two labeled native selects, following [Daily Reflection](../../index.html#L671). Place the result near the action. Let the reading take visual priority once generated.
- Move the six chips, source details, raw fields, pair legend and method explanations into a labeled expandable section. Keep qualifications beside the claims they limit. Preserve access to the complete relationship detail and its non-causal boundary.
- Make the room strip, repeated angle menu, progress marks, back/next, exit and related-room controls optional. Avoid making the user select “overview” a second time. Keep the existing room analysis available while the owner evaluates the simpler path.
- Keep focus on a stable control or move it deliberately to the result heading on explicit Generate. Announce the result once. Keep keyboard order, 44 px targets, readable wrapping, safe-area spacing and reduced motion. Test translated labels and long evidence at 320 px, tablet and desktop in light, dark and automatic themes. Check contrast over room images. Reuse the gentle orb identity if it helps users locate the action. Final styling remains open.

## 7. Architecture options

| Option | Experience and reuse | New work and interpretation risk | Traceability, testing and cost |
| --- | --- | --- | --- |
| A. Presentation only | Show one existing room reading directly with its evidence and next observation. Reuse card text. Auto has no existing cross-domain result. | Small UI change. Low duplication, but inherits duration wording and sparse-data assumptions. Concatenating cards would repeat the window voice and produce a long list. | Card-level trace only. Easy parity tests. Lowest complexity and maintenance. |
| B. Deterministic Period Reflection Composer | A single general or focused reading from shared stats, with new explanatory evidence. | New eligibility, prioritization, narrative and provenance. Risk of divergent interpretations if rules are copied. | Strong sentence-level trace with pure fixture tests. Medium complexity and ongoing translation work. Replacing the deeper reader would require proving equivalent access. |
| C. Hybrid | Use B for the main reading and retain the existing rooms and Signal Engine as optional exploration. | Share one snapshot and predicates. Keep one owner for each rule. Two surfaces need consistency checks, especially with sparse rows. | Strong trace and direct comparison with existing details. Medium implementation cost and somewhat higher UI maintenance. Avoid rebuilding the deep reader. |

**Recommendation:** start with C. It provides meaningful Auto selection, preserves access to the analytical detail and lets the owner judge the new reading against the current results. A remains a useful smaller fallback if a focused reading alone is sufficient.

## 8. Proposed implementation slices and acceptance

1. **Evidence contract.** Characterize current selection, normalized zeros, legacy inputs, duplicates, recovery cues, references and pair eligibility. Add a read-only snapshot adapter. Accept when 7/14/30/all match existing row selection, dates and denominators are traceable, and storage faults remain distinct from empty history. Compare against current outputs with synthetic fixtures, including 9/10 and 29/30 pairs and constant columns.
2. **Composer in isolation.** Build Auto and the agreed focused readings from the same evidence. Accept when identical inputs, locale and supported preferences yield identical text. Every factual clause resolves to its supporting rows. Sparse or missing fields yield qualified text. No daily draft, root, saved Reflection, profile or workbook changes occur.
3. **Overview presentation.** Introduce the two selectors, explicit action and collapsible evidence in Local Field Review. Retain optional rooms and relationship detail. Accept when changing focus or window cannot leave stale evidence, the main reading is reachable without room navigation, and Log & Excel, Daily Reflection and existing analytical results retain parity.
4. **Release validation.** Check keyboard, touch, screen reader, locale, theme and offline use. Test mobile and desktop layouts and validate the installed iPhone flow with synthetic records. Exercise the existing safe PWA update lifecycle and full regression suite. Review communication with the Human Owner before publication.

## 9. Decisions for Human Owner and NuTuenSai

- Approve “latest records” wording for the existing windows, or commission a separate calendar-window design. What should the UI say when dates repeat?
- Which topics belong in the selector? My starting proposal is Auto plus the five substantive rooms. Should practice have an explicit focus, and should missing information remain in evidence?
- Should Auto include a relationship when eligible, or should it always remain optional? How should ambiguous default zeros be disclosed alongside the current results?
- Should the period voice use the saved Thai address and closing style? Should personal notes appear only on explicit request?
- Should full Guided Field Rooms remain available after the first evaluation? Should the reading remain transient when leaving Overview? My recommendation is a transient result with no automatic save.

The choices above are proposals. This discovery changes documentation only. Under the [release protocol](../MHB_RELEASE_COMMUNICATION_PROTOCOL.md) it is an **Internal Patch** with no new announcement. A future approved workflow redesign merits a separate Product Update assessment.
