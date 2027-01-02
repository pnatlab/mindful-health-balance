# Unsaved Data Awareness & Action Hierarchy v0.1

Design review · 1 January 2027 · pnat decides, NuTuenSai reviews UX and alignment. No runtime or release change.

**Recommendation.** Prioritize the Save contract in Slice A. A saved row can lose fields after a confirmation promising to keep them. A separate visual pass can follow. Preserve [Hydration Foundation](MHB_HYDRATION_FOUNDATION_AND_AUTO_REFLECTION_REBALANCING_V0_1.md), all root policies, the Orb and the [Living Balance direction](MHB_LIVING_BALANCE_VISUAL_EXPERIENCE_V0_1.md).

## Evidence

Clean main and origin/main tracking ref at `04a3197239e671856eb83ae7deaecfbca599c123`, v2.6.2 — In Tune with Life, shell v0.1.35. [Pages run #32](https://github.com/pnatlab/mindful-health-balance/actions/runs/53155478723) succeeded for this SHA. Node suite 338/338, zero failures, skips, cancellations or todos. The owner's iPhone observation around 22:04 ICT confirmed water and beverage count alongside Mind in one session. It raised the visibility question. Findings below use the committed runtime in the [synthetic harness](../../tests/helpers/syntheticApp.js) with simulated DOM, storage and confirmations. No device measurements or personal records.

### Urgent integrity findings

**P0 impact — confirmed loss of saved fields under misleading confirmation.** Seed one selected-date row with 1,200 ml, 7 hours, a synthetic note and earlier reading. Confirm Clear Current Form. The row survives. Enter only 250 ml, generate Hydration and accept Save Reflection. The prompt says “The app will update this section and keep other saved sections.” The row now has 250 ml and the new reading, with sleep and note both blank. No independent copy is guaranteed. Repeating from the same seed with Today Save erases sleep but retains the note. Mind Note Save retains sleep but writes 250 ml and erases the note. These are confirmed replacement paths, not losses from tapping Clear alone.

**Import variant.** Keep a 250 ml form, import a synthetic one-row Daily_Log for the same date with 1,200 ml and a note. The import succeeded and the form remained at 250. Add 250, generate and confirm Reflection Save. The imported row becomes 500 ml with a blank note. The workbook association guard worked. The later write caused the loss. Prioritize this independently of cosmetic changes. Until corrected, review the selected row and restore it before editing after an import or clear, preserving any wanted draft separately first.

**P1 — Save can succeed without saving the requested reading.** Start empty, use two +250 taps, generate Auto and save. Add 250 and enter Reflection. The draft shows 750, the log shows 500, the 500 ml text stays visible under “Previous reading · Auto”. Reload reproduces it. Confirm Save Reflection without regenerating. The log becomes 750 with the earlier 500 ml text and Auto tuple, the preview disappears and the generic Daily Log success appears. With no previous row the same stale request saves 750 and empty reflection text. A subsequent same-date Restore brought back 750 alongside 500 ml words with no generation snapshot. Changing to 1,000 and saving again kept those words. Preserving earlier words is intentional. The failure is allowing an unexpected source write and leaving the reading outcome unclear. No evidence here of a newly generated 750 ml reading being silently substituted or of cross-date attribution.

**P2 — visibility.** A previous-reading label exists. It conflates root switches, changed sources and unavailable provenance. Today's saved-section summary can remain positive after edits. Neither identifies the unsaved water difference. Relative prominence is a design observation, with no frequency study.

The visible date action is Use Today. Arbitrary date changes in synthetic tests exercise the underlying function without implying a general date picker.

## Current lifecycle

```mermaid
flowchart LR
  F[Selected-date form] -->|edit and verified local write| D[Date draft]
  D -->|meaningful draft on reload| F
  F -->|explicit Orb| R[Frozen reading and source]
  H[Eligible earlier logs] -->|sparse current Auto cue only| R
  R -->|pulse completes| D
  F -->|Today or Mind Note Save| L[Daily Log row]
  F -->|full source projection on Reflection Save| L
  R -->|eligible explicit Save| L
  L -->|Restore or inputs fallback| F
  L -->|export| X[Workbook]
  X -->|validated confirmed replacement| L
```

- [Input and storage](../../script.js#L6289). Valid edits update appState. Many handlers immediately write and verify the dated draft. A draft write can fail. Incomplete numeric input can exist outside appState and blocks Save. Navigation retains the form. On reload a meaningful valid draft wins, including eligible v1 provenance. Empty or malformed drafts can fall back to saved inputs unless intentionally cleared. Ordinary fallback omits the reading. Clear Reflection removes only the preview and persists the draft. Reset Water sets zero immediately. Clear Form confirms, removes the draft and marks the clear.
- [Generation](../../script.js#L9242) captures date, time, requested root, locale, signed words and normalized source at the Orb press. [Signals](../../script.js#L8656) use the current form including unsaved observations. No same-date row merge occurs at generation. Earlier saved context may supply a sparse current Auto topic within the existing three-row window. Its history is outside the source signature. GYC remains separate. Pulse completion checks date, picker, source and retained draft before display and draft persistence.
- [Source comparison](../../script.js#L5817) covers four ordered groups across roots — sleep/hours, energy and overall mind together; water; drinks and profiles; activities, run and energy causes. Mind Note text, feeling and need are separate. Practice applies to Practice and eligible manual Mind. These are conservative dependencies. A changed group need not appear in the words. [Previous reading](../../script.js#L7511) reopens the Orb on divergence. Reversion restores the matching state. [D-R1 and D-R1.1](MHB_DAILY_REFLECTION_INVALIDATION_V0_1.md) clear a known affected preview only on successful applicable Save. A changed pending request is discarded. Peer log changes can invalidate in memory without overwriting the other draft. Missing/deleted rows and unbound text require rechecking.
- [Save](../../script.js#L10154) checks date, numeric validity and storage, builds a row and asks before replacing the first matching date. It stages the draft, checks the raw log against the earlier read, writes and verifies the log. These are separate writes. Log failure attempts conditional preview rollback. A prior draft write can survive. Only verified log success counts.
- [Restore](../../script.js#L9673) asks before replacing occupied input. Same-date Restore copies literal words and selects a supported root without reconstructing a source signature. Confirmed latest-other-date fallback brings inputs only. [Date selection](../../script.js#L5942) can carry inputs forward while dropping the preview. A conflicting destination draft requires confirmation and opening it pauses Save. Clean midnight follows today. Dirty rollover holds the earlier owner until Save offers switch or keep. Re-evaluate after that choice. No date inference from the clock.
- [Excel](../../script.js#L10306) exports saved rows, text and root fields, without the draft signature. [Import](../../script.js#L13432) validates associations, confirms replacement, then handles optional Profile. It does not refresh the form from the new row. Recompare immediately. Never infer provenance from imported words.

### What each Save writes

| Action | Existing row via [mergeDailyLogRow](../../script.js#L9463) | Invalidation scope |
|---|---|---|
| Today 1 | All four signal groups including blanks. Retains practice, note and reading | Changed signals |
| Mind Note 2 | Note and practice including blanks plus any signal group passing hasSignal. One populated field can copy blank siblings | Note, relevant practice and included signals |
| Reflection | All signals, note and practice. Matching generated words and bound root replace the earlier reading. Stale generated words are withheld. Unknown text may pass through | All tracked groups for the reading |
| First row | Both source saves insert the full source form, with no reading. Reflection includes eligible text. No existing-row replacement prompt | Full tracked scope |

Earlier guidance remains protected on replacement. A fresh reading from unsaved inputs can be saved consistently because the action also writes those inputs. A source-only correction can leave earlier text beside new values by design. The signed text is a retained artifact and cannot certify today's row.

## Slice A — Data State Awareness & Reflection Integrity

### Derive three independent answers

1. **What differs from the log?** Read storage health and count normalized selected-date matches first. For one row, compare canonical source values from the form and restored row with its date explicitly pinned to the selected date. Compare practice separately even when Auto ignores it. For no row distinguish meaningful new input from an untouched form. Ignore derived labels, tone, theme and navigation. Treat incomplete edits separately. Use “differs” when import, clear or another tab could explain the difference. Name only a provable group. The combined state group alone cannot identify sleep. Reuse merge group definitions and normalization, including zero handling.
2. **What does the reading cover?** Compare validated generation source against the form using its bound root and full scope. Keep picker difference separate. Missing provenance, unavailable storage, duplicate owners, unresolved rollover or non-round-trippable values preclude an all-clear. A false return from reflectionSourceChanged without a preview is insufficient proof. Sparse history dependencies are unverified.
3. **What is retained?** Compare exact signed words and four bound root fields with the unique dated row. A match proves content presence only. Identical regenerations are indistinguishable after reload. Say “same reading in log” where needed. Only a verified write proves this attempt succeeded. Never relabel protected legacy text. hasUnsavedDailyDraft includes generated words and pending work and serves rollover. getDailySaveStatusState tests presence. Neither proves alignment.

```mermaid
flowchart TD
  A[Aligned and retained] -->|edit source| B[Form differs and reading earlier]
  B -->|revert before save| A
  B -->|save affected source| C[Updated row and no current preview]
  B -->|Orb| BD[Reading matches draft and sources unsaved]
  BD -->|save sources only| D[Reading differs from retained choice]
  C -->|Orb| D
  D -->|successful Reflection Save| A
  BD -->|explicitly confirm combined write| A
  U[Unknown alignment] -->|review owner and explicitly generate| D
```

Illustrative successful paths assume unique ownership and different new words. Recompute after edits, view entry, generation, save, cancel, failure, date decision, restore, import, resume and peer updates. A failed write never advances the state. No persisted flags or new timer.

### Save decision

| Option | Assessment |
|---|---|
| Status alone | Sufficient for ordinary exploration. Cannot prevent the reproduced destructive write. |
| Contextual confirmation | Recommended for a fresh reading with unsaved sources. Replace the generic prompt with selected date, exact groups changing or clearing, and explicit combined consent. |
| Require source Save first | Adds a second write and can itself overwrite groups. Reserve a pause for stale, conflicting or unverifiable writes. Source Save alone cannot repair an old reading. |

**Smallest safe correction for approval.** Before staging either write, compute the actual proposed row with the existing merge rules after date resolution. Compare with the unique current row and the bound reading. Reject a known stale Reflection Save with zero writes. Keep the reading and offer Review or the existing Orb. When sources match the reading but differ from the log, require explicit “Save changes and reflection” with the selected date and any clears named, including on a new unsaved form. For partial saves disclose actual scope, including skipped groups. On destructive replacement default to Cancel and offer review/Restore. Do not silently fill blanks or change merge semantics. Prevent writes to ambiguous dates. Revalidate raw storage before writing.

Protected unknown text stays readable. If saving would newly attach it to changed observations without proof, pause that combined write for owner review. Allow separate source saves with explicit disclosure that earlier text stays. Preserve existing same-date unchanged legacy round trips. Keep draft failure, cancellation and replacement conflict visible. A successful source update should say what was saved and whether an earlier reading remains. Never report a Reflection Save when no reading was written. Retain existing confirmations for clear, restore, rollover and earlier guidance.

### One compact status

Use the existing focusable reflectionPreviewStatus for the root and previous-reading identity. Directly below it, before the reading, add one conditional line and a review action. Avoid another card. Keep the signed text, independent note and GYC separate. Reuse existing Today and Mind Note shortcuts as contextual actions, showing one instance of each. Review opens the correct step and signal without saving, restoring or opening the Orb. For multiple groups show the first and remaining count, with both step routes if needed. Prioritize write failure or unresolved ownership, then earlier reading, then draft-based reading, then unsaved reading. Keep a pending reading's saved state distinguishable when sources also differ. Suppress redundant global success. No extra status when aligned.

| Situation | TH | EN | ZH |
|---|---|---|---|
| Known water edit, older preview | ยังไม่ได้บันทึกน้ำที่แก้ไข ข้อความนี้อ้างอิงข้อมูลก่อนแก้ไข | Water changes are unsaved. This reading uses the earlier entry. | 饮水量的修改尚未保存。这份回顾使用修改前的记录。 |
| Fresh preview on edits | ข้อความนี้ใช้ข้อมูลที่แก้ไข ยังไม่ได้บันทึกข้อมูลและข้อความ | This reading uses your edits. Both are unsaved. | 这份回顾使用了修改后的内容。修改和回顾均未保存。 |
| Reading only | ยังไม่ได้บันทึกข้อความนี้ | This reading is unsaved. | 这份回顾尚未保存。 |
| Unverified | ยังยืนยันไม่ได้ว่าข้อความนี้ตรงกับข้อมูลในฟอร์มหรือไม่ | We can’t verify that this reading matches the form. | 无法确认这份回顾是否与当前表单一致。 |
| Action | ตรวจสอบข้อมูลน้ำ | Review water | 查看饮水记录 |
| Combined action | บันทึกข้อมูลที่แก้ไขและข้อความสะท้อน | Save changes and reflection | 保存修改和回顾 |

Draft copy for review. For known unsaved water only, add “Reading already in log” only with verified content equality. Use “Values differ from Daily Log” for uncertain change direction. Keep dates explicit on historical actions. Today should keep its saved inventory and show a short difference line near the relevant Save only while needed. Avoid repeating the inventory. Clear resolved groups individually.

Use quiet blue or lavender with text contrast ≥4.5:1 in both themes. Include status in the Save description alongside existing instructions. Use one polite atomic announcement per changed state, avoiding repeated ml taps, hidden panels, duplicate focus speech and clock-only refresh. Preserve generation focus transfer. Review moves focus to the appropriate heading/control. Keep native keyboard activation, visible focus and ≥44 × 44 CSS px targets with wrapping at enlarged text.

## Slice B — Action Hierarchy & Visual Refinement

Frequency is a design assumption. Current [markup](../../index.html#L575) already distinguishes a gradient Save and soft navigation. [Mobile flex rules](../../style.css#L8999) give Today controls similar space. Hydration's shared wrapping row allows Reset to expand when alone. The observed full row is width-dependent.

| Action and expected use | Current effect and risk | Proposed emphasis |
|---|---|---|
| +250, +500, +750 · frequent | Immediate draft increment, repeatable, no direct subtract | Keep large adjacent controls, stable positions and rapid taps |
| Reset water · occasional | Immediate zero without confirmation, prior amount requires re-entry or Restore | Compact text “Reset water” on its own trailing edge, no flex growth |
| Save Daily Log · primary each step | Commits groups described above, can replace prior values | First full-width filled mobile action with conditional status above |
| Continue, Back, Go to Reflection · common | Navigation only, reversible | Soft secondary row after Save |
| Clear Form and Restore · occasional | Confirmed clear or replacement can discard draft work | Quiet separate text controls below navigation, retain guidance and confirmations |
| Root picker and Orb · exploratory | Picker reversible, Orb replaces draft preview | Preserve native picker and current Orb identity, labels and position |
| Save Reflection · primary commitment | Retains a reading and may write sources | Strong full-width action, keep one-per-date help immediately above |
| Clear Reflection and source shortcuts · occasional | Clear drops preview without deleting the log. Shortcuts navigate | Keep Clear beside preview as utility, shortcuts secondary. Check 38 px compact rule against 44 px target |

**Mobile proposal** — increments → compact Reset → source fields → conditional status → Save → Continue → utilities. At 320 px allow wrapping without shrinking touch targets. An equal two-column Save/Continue layout saves height but repeats the observed competition. **Desktop** — group utilities separately, put navigation and prominent intrinsic-width Save in a shared row with status above. Prefer normal flow over sticky controls that obscure notes. Keep DOM and tab order consistent with each layout. No toolbar or new emphasis on computed signals.

## Scenario and coverage matrix

P = fresh synthetic probe using setup from [D](../../tests/dailyReflectionInvalidation.test.js) and captured click handlers or equivalent appState edits. D = relevant existing regression, I = [import/restore](../../tests/postS4IntegrityR2.test.js), S = [storage](../../tests/dailyLogPersistenceIntegrity.test.js), C = code inspection. Last column specifies proposed acceptance, still unimplemented.

| # | Current behavior and evidence | Required check |
|---|---|---|
| 1 | P/D · 500 → 750 without Save keeps earlier words and returns Orb | Name water, identify earlier reading, route to Hydration |
| 2 | P · Return to 500 restores matching label | Remove only resolved difference, preserve any pending reading |
| 3 | P/D · Today Save commits 750, clears affected preview, preserves saved text | Confirm source success separately, Orb available |
| 4 | P · Generate after edit reads 750 while row stays 500 | Explain draft basis and pending reading |
| 5 | P/D · Stale Save writes sources only, fresh Save commits both | Zero writes on stale request, explicit scope on fresh combined Save |
| 6 | P/D · Mind Save may include water. Empty water can be skipped. Today skips note changes on existing row | Verify per-group outcomes including cleared siblings and first insert |
| 7 | D/C · Sleep, energy and overall mind share a group. Activity and drinks use separate signatures | Exercise each group, practice dependency, normalized equivalents and incomplete numbers |
| 8 | P/D · Navigation rechecks previous status without committing | No duplicate messages or focus drift |
| 9 | P/D · 750 draft and 500 reading survive reload | Recompute against committed row, cover failed draft and empty fallback |
| 10 | P/I · Clear removes draft only. Explicit Restore can reintroduce older words | Warn before subsequent clears, classify restored alignment unknown |
| 11 | D/C · Use Today or a programmatic date switch can carry inputs, clear reading or open conflicting draft | Recompute with selected date and pause on conflict |
| 12 | D · Dirty midnight keeps owner until Save decision | Test both choices, frozen pulse and clean rollover |
| 13 | D/S · Cancel or failed writes preserve protected reading under tested conditions | Inject quota, read failure and peer race. No false success |
| 14 | P/D · Restored, edited or unknown words can lack generation proof | No inferred alignment, new attribution or picker-derived identity |
| 15 | P/I · Import leaves current form independent. Generation uses edited form | Show divergence before Save, test explicit Restore, duplicate owners and round-trip |

### Delivery and gates

1. **A first.** Add failing tests for destructive clears, stale Save with and without earlier text, import divergence and simultaneous unsaved states. Implement the shared comparison and reviewed save guard before visual polish. Expected files — `script.js`, `index.html`, `style.css`, `tests/dailyReflectionInvalidation.test.js`, `tests/dailyLogPersistenceIntegrity.test.js`, `tests/postS4IntegrityR2.test.js`.
2. **B independently reviewable.** Reuse A's status slot. Expected files — `index.html`, `style.css`, `tests/firstInteractionNavigation.test.js`, `tests/welcomeSignalFeedback.test.js` if applicable. Keep event IDs and existing save handlers. Verify translations in `script.js` if utility labels change. The two slices can ship together after separate acceptance. B alone cannot protect saved fields.
3. **Before shipping.** Confirm exact public guide changes in README.md and USER_GUIDE_TH.md, USER_GUIDE_EN.md, USER_GUIDE_ZH.md. Review shell update in sw.js and version assertions in tests/pwaFoundation.test.js, tests/responsibleSharing.test.js and tests/sleepFirstCheckin.test.js. Run focused and full suites, syntax and whitespace checks, synthetic upgrade and offline recovery, two tabs, workbook projection and actual XLSX replay. Check 320/390 px and desktop, TH/EN/ZH, light/dark, enlarged text, keyboard, reduced motion, iPhone Safari, installed PWA and VoiceOver. Native Excel and fluent review remain separate.
4. **Owner gate.** Approve stale Save pause, explicit combined scope versus mandatory separate source Save, protected text handling, destructive field disclosure and narrow layout. Design-only Internal Patch today. Reassess Slice A as a user-facing Product Update if Save behavior changes. B is an Experience Patch. Keep the existing TH/EN/ZH notice `v2-6-in-tune-with-life` and acknowledgments. No new version or notice in discovery.

## Slice A implementation addendum · v2.6.3 candidate

The preceding design and line references describe v2.6.2 at 04a3197. Human Owner subsequently authorized Slice A only. The working candidate advances the shell from v0.1.35 to v0.1.36 for changed application assets. Publication requires separate approval.

### Reproduced outcomes

Same synthetic inputs in the Node application harness with the committed script and the candidate. Each attempt starts after ordinary draft persistence. Empty means an empty cell. The signed Auto text was “Looking back, you logged 500 ml of water. 🩵”.

| Save Reflection attempt | Committed v2.6.2 result | Slice A result |
|---|---|---|
| Clear a saved form, enter 250 ml only, generate Hydration | 250 ml, empty sleep and note, Hydration 250 ml text | 1,200 ml, 7 h, “Synthetic saved note”, empty root and text |
| Import the same saved data over a 250 ml draft, generate Hydration | Same loss of sleep and note | Same original row retained |
| Save Auto at 500 ml, edit to 750, try saving earlier words | 750 ml, Auto, signed 500 ml text | 500 ml, Auto, identical signed text |
| Same edit without prior Save | 750 ml, empty root and text | No row |

All four cases produced generic success before the patch. Each now pauses with **zero storage mutations** from the attempted Save. The old full-row Reflection merge treated missing input as replacement. The stale branch previously proceeded with a source write while omitting the requested words. The import association guard did not cause the loss. No recovery of earlier losses is assumed.

### Save boundaries and decisions

- Resolve the date first. A change of owner during a Reflection request stops that Save. A retained midnight date decision and approval of combined changes are separate choices. Existing rollover draft protection continues.
- Reject unreadable logs, incomplete numbers and multiple rows for a selected date. Duplicate-date imports remain supported under the existing importer rules. Daily Save no longer chooses the first matching row. Keep a backup and review duplicates before further editing.
- Compare the normalized incoming row with the unique saved row by group. Sleep, energy and mind state travel together, followed by water, drinks, activity with energy causes, Mind Note and practice. Keep unchanged group columns together, including derived fields. Do not combine individual missing values with an unrelated draft. Water reset to zero can mean removal. Sleep zero remains a value. Check emptied fields, shorter lists and dropped run details.
- First insert can include both steps. On an existing row Today replaces signals only. Mind Note replaces note and practice and can update populated signal groups. Both retain saved words, root fields and historical guidance. Confirm replacements and cross-layer saves with date and changed groups. Removal requires the source screen and an explicit removal warning naming affected groups. Cancel leaves the log untouched. A person who wants to keep missing information should preserve wanted draft edits before Restore.
- Check the bound source against the form and against a restored projection of the proposed row pinned to the selected date. A stale reading, destructive Reflection merge or failed projection stops before staging. For matching generated text, explicitly confirm combined changes and any replacement. Save the exact text with generation-bound root metadata. A different picker choice cannot relabel it. For unverified earlier text, pause combined changes. An explicit unchanged-source text save discloses uncertainty and preserves an existing identical reading’s root. No new provenance is inferred.
- Recheck the raw log after confirmation and at commit. Keep the existing draft-first sequence, guarded preview restoration after failed source saves and serialized log readback. Report successful Reflection retention separately from source saves and earlier-text saves. The browser cannot transact across keys or tabs. A failed write can leave a local draft, and failed readback means the result is unconfirmed. Avoid simultaneous edits. No additional storage keys, migration, history repair or automatic generation.

### Awareness

One conditional polite status below reading identity describes group differences, earlier or unverified source information and unretained text independently. The same text and bound metadata in the log prove content presence only. They cannot identify identical generation attempts. A saved row has no independent generation snapshot. Equality cannot establish historical origin or all prior-day dependencies. The review button focuses a relevant control. The existing Orb remains the explicit regeneration action. Recompute on entry, preview changes, resume, relevant storage changes, import and save. Avoid an extra Today badge. Preserve D-R1/D-R1.1 invalidation on successful relevant source saves.

Examples from Chrome after changing saved 500 ml to 750 ml:

- TH — ข้อมูลในฟอร์มต่างจาก Daily Log · น้ำ / ข้อความนี้อ้างอิงข้อมูลก่อนแก้ไข / ตรวจสอบน้ำ
- EN — Form differs from Daily Log · Water / This reading uses earlier information. / Review Water
- ZH — 表单与日记不同 · 饮水 / 这份回顾使用了修改前的记录。 / 查看饮水

### Qualification and remaining gates

- Baseline 338/338. Ten added cases include the four red-to-green reproductions, three-language navigation/reload/reversion, deliberate removal and cancellation, combined failure and retry, duplicate owners and unknown text, a peer edit during confirmation and zero sleep with explicit regeneration. Adjusted historical assertions for stale Save, unverified drafts, midnight consent and the unique-row guard. Focused integrity, lifecycle, Excel and PWA suites 148/148. Full Node suite 348/348, zero failures, skips, cancellations or todos. Changed JavaScript syntax and git diff whitespace checks passed.
- Actual SheetJS XLSX serialization, parse, import and re-export in an isolated harness. Nine sheets including synthetic meal and profile, 33 Daily_Log and nine Reflections columns. Signed text, root fields and earlier guidance round-tripped. Counts remained one each for Auto, Hydration and Mind plus one unknown. A 250 ml draft over the imported 1,200 ml, 7 h and note row could not overwrite it. This is separate from native Excel acceptance.
- Isolated Chrome 159 on loopback with synthetic data. TH 320 px dark, ZH 390 px light, EN 1280 px dark, enlarged root font at 125% for status, reduced motion on dark profiles. Checked both failure paths, successful Save, no horizontal page overflow at status, Enter on Review and focus on water. No page errors. These representative combinations do not establish native accessibility acceptance.
- Served committed v0.1.35 then working v0.1.36. Worker waited across two clients, activated naturally after closure and left only v0.1.36. Nine synthetic storage keys matched exactly, including notice, awareness, draft provenance and saved log. Two offline reloads, offline generation and explicit Hydration replacement passed with earlier history preserved.
- Urgent Data Integrity & Save Safety Patch. Under the release protocol treat this workflow change as a Product Update for communication. Recommend a short TH/EN/ZH notice explaining pause, review, regenerate and confirm, subject to separate owner approval. Existing localized notice ID v2-6-in-tune-with-life and acknowledgment stay unchanged.
- Before release, review the grouped confirmations and duplicate-date pause. Check both reproductions, cancel, Restore, deliberate removal, retained midnight and offline retry on isolated iPhone Safari and installed PWA. Check VoiceOver reading order, focus and announcements, native Excel round trip and fluent-language review separately. Slice B action weight, Reset placement and navigation styling remain deferred. No reflection reasoning, Overview, GYC, Signal Engine, workbook schema or seasonal changes.

## Slice B follow-up

[Visual Hierarchy & Semantic Grouping](MHB_VISUAL_HIERARCHY_AND_SEMANTIC_GROUPING_V0_1.md) implements the separately authorized visual pass, preserving the Slice A save contract. Earlier deferrals above describe the original review.
