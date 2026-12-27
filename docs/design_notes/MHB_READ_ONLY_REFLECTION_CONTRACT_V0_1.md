# MHB Read-only Reflection & Data Ownership Contract v0.1

## D-R2 · Human Owner decision

pnat places responsibility for observations with the person recording them and responsibility for the interpretation with MHB. Daily Reflection is a read-only result. The person chooses the source observations, the focus, when to request a reading and whether to save it.

The clean starting point was `a1e0ead` on `main` and `origin/main`, product v2.5 — Back to Balance, shell v0.1.17 and 186 passing tests. [D-R1 and D-R1.1](MHB_DAILY_REFLECTION_INVALIDATION_V0_1.md) record the previous editing path and provenance decision. D-R2 supersedes the editing path and retains the draft contract.

## Interaction and ownership

| Action | Contract |
| --- | --- |
| Record or revise | Today and Mind Note retain their existing controls. The [return shortcuts](../../script.js#L6566) reach the two input steps. |
| Reflect | The [Orb](../../index.html#L691) is the explicit generation action. [Generation](../../script.js#L10133) captures the full signed result, the compact display and the source context. |
| Read | The [preview](../../script.js#L7619) renders the compact display for a known generation. The full signed result remains in the dated draft. Earlier edited and unknown text is displayed literally using `textContent`, preserving line breaks and spacing. |
| Change saved inputs | [Source comparison](../../script.js#L6101) retains a matching reading and invalidates a generated reading after a relevant changed save. The Orb returns without composing. The next press uses the updated inputs. |
| Save | [Save Today’s Reflection](../../script.js#L11511) records the full result only on request. An empty preview prompts for generation. A stale result cannot replace the prior saved reflection. The existing same-date confirmation remains. |
| Clear | [Clear Reflection](../../script.js#L10174) removes the current reading and its provenance. The previous Daily Log record remains available. |

The previous edit button toggled a textarea. Its input handler replaced `appState.generatedReflection`, assigned `human_edited` and persisted the draft. The renderer also wrote the stored text into the textarea. D-R2 removes the button, textarea, listeners, editing flag, three-language editing prompts and editor-specific CSS. The existing preview, focus picker, pulse, clear action and save controls remain. The supported interface has no writable reflection field.

## Backward compatibility

The [dated draft reader](../../script.js#L5996) retains D-R1.1 provenance checks. A valid `generated` record restores its original display and source. Earlier `human_edited` drafts preserve their original wording and marker. Unmarked or ambiguous text stays protected with unknown origin. The application does not infer origin from wording alone. Explicit clearing remains available for all three states.

The [row builder](../../script.js#L10738) now copies the stored text directly. The generator already applies the signature once. Saving a previous draft therefore adds no signature and preserves the original string. The [Daily Log writer](../../script.js#L11172) retains untouched rows and the exact reflection string on the changed row during a daily save. This avoids trimming earlier writing when a different observation is saved. The existing normalization and guarded replacement for workbook imports remain in place.

The [Excel export](../../script.js#L11637) still uses `Reflections.Reflection_Text`. Its explanatory metadata covers generated and previously edited content. Current-form provenance stays in the dated draft. No migration, new key, workbook column or new ownership category is required.

## Verification

- **189/189 Node tests passed**, including [21 focused cases](../../tests/dailyReflectionInvalidation.test.js). Two former editor tests now load synthetic drafts from the earlier format. Three cases cover the missing editor, source shortcuts in all languages, exact save, historical preservation and unknown text. Existing invalidation, reload, rollback and rollover coverage passed.
- Isolated Chromium sessions at 390 px Thai, 1280 px English and 320 px Chinese verified the read-only surface, source editing, explicit regeneration, optional save, clear, reload and literal display of earlier drafts. The saved text matched the full generated result. No personal records or real workbook were used.
- Identical synthetic inputs produced matching in-memory payloads for all eight workbook sheets at `a1e0ead` and D-R2. This compared sheet data and headers through a synthetic SheetJS adapter.
- The [shell](../../sw.js#L2) advanced to v0.1.18. A browser update from v0.1.17 waited while the old client was open. After closure, an offline reopen displayed the prior edited draft verbatim, with identical storage and no editor. Clear and new generation worked offline.

## Review and release

Physical iPhone acceptance remains open. Check the source shortcuts, read-only reading, prior draft after an installed update, explicit save, clear, background return and date rollover. Verify that the user can distinguish the compact preview from the full text saved for export.

Experience Patch. Recommend communicating the move from editing the output to revising observations in a future owner-reviewed notice. Product v2.5 — Back to Balance and the active notice `same-day-restore-guide` remain current. No new release notice accompanies this patch.
