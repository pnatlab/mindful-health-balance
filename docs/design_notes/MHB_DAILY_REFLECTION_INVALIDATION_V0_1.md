# MHB Daily Reflection — Invalidation and Explicit Intent v0.1

**D-R1 · Human Owner direction** A saved change can end a reading. Only the person using the Orb starts another one.

**D-R1.1 follow-up** The original session-only limitation below is superseded by the dated draft contract at the end of this record.

## Baseline and cause

The clean baseline was `main` and `origin/main` at `f937259` with 168/168 Node tests passing. The owner observed changing Daily Reflection text after adding information on iPhone.

The baseline had two distinct generation paths. `generateReflectionWithPulse` put the full signed text into `appState.generatedReflection` and persisted the draft. The compact preview used a separate call to `buildReflectionDisplay()` inside `updateReflectionPreview`. Every `syncUI` could therefore compose a fresh display from the current inputs, even when the underlying saved or edited text stayed fixed. This explains the apparent automatic update. The edit handler also triggered that renderer. The Reflection save path and the row builder could call `buildReflection()` when the text was empty. Today and Mind Note saves passed a false generation flag, but their final UI sync could still refresh the displayed words.

## Implemented lifecycle

| Event | Result |
| --- | --- |
| Press the Orb | [Generation](../../script.js#L10076) invokes the full and compact composers once each, captures the normalized source and retains the original draft text format. The existing 850 ms pulse and 120 ms reduced-motion delay remain. |
| Render, navigate, focus or resume | [Preview](../../script.js#L7554) renders the captured display, or the actual draft text for an edited or unclassified reading. No composer call occurs. Theme changes and selecting another root leave the existing words intact. The next explicit generation uses the current root, language and supported profile. |
| Enter more information | Ordinary draft retention continues. A completed reading remains fixed until a relevant save. During the pulse, the completion callback checks the source again and rejects an outdated result. A changed save cancels the timer immediately. |
| Save Today or Mind Note | [Source comparison](../../script.js#L6022) uses the date and normalized input groups captured at generation. Identical saves preserve the reading. After a successful changed save the old generated text is cleared from the draft and preview. The existing button returns with its localized label. |
| Save Reflection | [Save handler](../../script.js#L11483) prompts for the Orb if there is no text. With valid text it saves the current signed reflection. If the source changed, it saves the inputs and retains prior saved reflection fields. A source-only first save leaves the reflection layer empty. |
| Edit | Text input relinquishes the generated preview. The actual edited words become the display and remain in the current-form draft. Explicit Reflection save retains the existing signature convention. |
| Clear or change day | The existing clear action resets only the current preview and draft text. [Date transitions](../../script.js#L6059) stop pending generation. Moving inputs to another day leaves the prior reflection with its source date. A conflicting or unavailable source draft blocks the move. |

The [merge groups](../../script.js#L10773) determine which inputs count. Today covers energy, mind state, sleep, water, drinks, activities, run details and energy causes. Mind Note covers text, feeling and support. Its conditional merge skips empty signal groups. Practice-only changes do not affect the daily reading. Derived labels, generated prose, reminders and historical rows are outside the comparison. The original Daily Composer, attention policy, personalization and Living Overview remain separate.

## Ownership and persistence

The [draft writer](../../script.js#L10990) uses the existing date key. A changed save prepares a draft with empty generated text before the guarded [log write](../../script.js#L11151). The live preview is cleared only after confirmation of the log write. On a failed log write the app attempts to restore the text against the exact staged draft value. A concurrent change blocks that rollback. The two storage writes are separate. A storage failure during rollback or interruption between writes can leave a blank draft preview. Previously saved log text stays protected by the source-aware merge.

[Startup](../../script.js#L5929) prefers a meaningful same-date draft. [Restore Today](../../script.js#L11077) projects the existing Daily Log column list. That list excludes `Reflection_Text`, which has its own workbook sheet. A restored row therefore does not recreate the invalidated preview. No new storage field, key, workbook column or migration was introduced.

**Remaining provenance limit.** The existing draft holds both generated and manually edited text in one string. Only the session that observed the Orb press can identify generated text with confidence. After reopening with a nonempty draft, the app presents the stored wording and protects it from automatic clearing, even on a later source save. This also protects legacy drafts. An already invalidated draft remains empty across reload. To refresh a protected draft the user can explicitly clear it and then press the Orb. Automatic invalidation across a reload that occurs *before* the change would require a separate decision on durable provenance.

## Verification and release

The [focused tests](../../tests/dailyReflectionInvalidation.test.js) passed 10/10. The full suite passed 178/178, including the existing storage, Excel and Living Overview cases. The synthetic tests cover saved and unchanged inputs, conditional merge, preserved history, failed writes, edits, reload, rollover and pending animation.

Isolated Chromium runs at 390 px Thai, 1280 px English and 320 px Chinese exercised the real controls. Water changed from 250 to 750 ml. The old text stayed fixed during draft entry. The changed save returned to the Orb, kept the selected root and left the previously saved wording intact. Reload preserved the empty preview. The next press produced updated wording. The runs also checked manual edits across save and reload, an empty Reflection save, and a changed save during the pulse.

The [shell](../../sw.js#L2) advanced to `v0.1.17`. Product identity stays v2.5 — Back to Balance and the active notice stays `same-day-restore-guide`. This is an Experience Patch. Recommend explaining the additional explicit press in a future reviewed announcement. No new notice is active.

**Physical review pending.** On an installed iPhone, test a changed save after reading, a same-value save, a manual edit, returning from the background, reload after invalidation and rollover. Check the short pulse with Reduce Motion and verify that the user can identify the Orb and the retained historical text.

## D-R1.1 · Provenance and reload continuity

The owner authorized provenance in the existing draft after reviewing D-R1. The starting tree contained the uncommitted D-R1 patch on `f937259` and passed 178/178 tests. A new recording or user edit can now establish its origin without a migration. The existing `mindfulHealthBalance:<date>` key and `generatedReflection` string remain the storage boundary.

### Draft contract

| State | Optional `reflectionProvenance` in the same draft | Effect |
| --- | --- | --- |
| Generated | Version 1, `kind: "generated"`, exact original text, compact display and source captured at Orb activation. | Reload restores the original compact reading. A relevant changed save invalidates it. |
| Human edited | Version 1, `kind: "human_edited"` only. The user's words remain in `generatedReflection`. | A changed text input removes the generated source and display. Typing the original words again keeps human ownership. Opening the editor or receiving an identical input event leaves origin unchanged. |
| Unknown | No trusted provenance. This covers legacy text, incomplete or unsupported metadata, mismatched dates and text changed outside the recorded generation. | Preserve the existing writing. A later save cannot automatically clear it. |
| Empty | Empty text with the optional field removed. | Clear, successful invalidation and a new recording date leave the Orb ready. |

[Generation](../../script.js#L10168) records the compact display because the existing composers produce different full and preview wording. The exact original string binds the metadata to the text, including changes made outside the current session. Text matching alone never establishes origin. The source contains the recording date and the existing serialized signal groups and Mind Note values. These copies remain local to the draft and can contain personal information. Replacing or clearing the reading removes the prior metadata.

[Draft restoration](../../script.js#L6006) validates the version, date, exact text, nonempty display and group structure before accepting generated provenance. The same path serves startup and opening a dated draft. Invalid metadata is discarded in memory without rewriting storage during startup. The original words remain available. The checks establish consistency within the application's draft format. They do not authenticate edits by an external writer who replaces the entire draft.

[Source comparison](../../script.js#L6111) uses the original source, even if an input changed and autosaved before reload. An identical save retains the original snapshot. The current save layer and its existing merge rules still determine relevance. The preview renderer uses the stored display without invoking either composer. [Draft serialization](../../script.js#L11041) stages empty text and removes provenance together during invalidation. If the guarded log write fails, the existing rollback restores both against the staged value. The previous day's metadata stays with that day during rollover.

No extra key, background migration, Daily Log column or workbook change is required. The Daily Reflection root selection and language preferences retain their existing behavior. The original generated display stays fixed until a new explicit request.

### Verification and handoff

- **186/186 Node tests passed**, including all 178 prior entries and eight added cases. The [focused suite](../../tests/dailyReflectionInvalidation.test.js) passed 18/18. It checks both reload positions, identical saves, edits, legacy text, invalid metadata, clear and regenerate, interruption, rollback, rollover and historical retention.
- An isolated 390 px Thai Chromium session generated a hydration reading, reloaded, saved identical inputs, then saved a change from 250 to 500 ml. The reading survived the identical save. The changed save restored the Orb and left the historical reflection intact. A further reload kept the Orb ready. Explicit generation read the updated amount. Edited text survived another reload and changed save.
- The proposed shell remains `v0.1.17` within the unreleased D-R1 patch. The active notice and product identity remain `same-day-restore-guide` and v2.5 — Back to Balance. The release communication recommendation covers the combined Experience Patch.
- Physical verification remains open. On an installed iPhone, test reopening before and after a source change, identical saves, a manual edit, an older unmarked draft, interruption during the pulse and the previous day's draft after rollover. Confirm the existing saved text remains available in history.
