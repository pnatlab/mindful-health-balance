# MHB · Living Presence & Contextual Save Awareness v0.1

## LP-0 discovery and LP-1 experience design

**Human Design Review · January 2, 2027**

**Decision requested** · Approve a single contextual message beneath the Living Balance signals, with an optional route to the existing Save control. Begin with verified save awareness.

The Human Owner wants the Today surface to help people recognize what they entered, what Daily Log holds and what still needs their decision. During a table tennis session, one user saw updated observations and understood the visual response as a completed save. This is one qualitative observation. It establishes a design question about comprehension, without establishing prevalence or lost records.

Living Presence is ambient communication within Today. It can name a change, explain the next available action and occasionally acknowledge the time of day. The person chooses what to record and when to save.

## Verified baseline

Clean main, local origin/main and live remote main all resolved to `de4d75ba6111e726c12ff6e0da8b05ce03f7c6d5`. GitHub Pages run 37 succeeded at that commit, updated January 2 at 08:44:51 UTC. The public root, 44 named shell files and worker matched the committed bytes across 46 responses. Product v2.6.7 — In Tune with Life, shell v0.1.40, active notice `v2-6-4-care-and-clarity`. The Node suite passed 366/366 before discovery.

The evidence below comes from source inspection, temporary synthetic probes and isolated Chrome 159 with a fixed local clock, blocked external requests and disabled service workers. The probes used the app’s own routines with synthetic storage. Browser mockups used the actual Today layout and temporary DOM additions. No personal records or master workbook were used. Physical iPhone, VoiceOver, installed PWA, native Excel and fluent-language acceptance remain separate.

## LP-0 · What the person sees and what the app retains

[Today markup](../../index.html#L119) puts the decorative SVG and seven readable values above the Daily Log status and Mind Note. The Orb’s colored layers follow input presence. The [projection](../../script.js#L7333) reads water, drinks, rest, activity, energy, mind and practice from the selected form. A recorded zero sleep duration can appear. A zero water amount has no positive water layer. The Thai blank label “ยังไม่ได้บันทึก” can sound like a persistence claim. English “Not entered” and Chinese “未填写” describe entry. Consider “ยังไม่ได้กรอก” for empty Thai signal slots, subject to separate copy approval.

[Coverage](../../script.js#L9716) describes which saved sections exist for the selected date. It uses the first matching normalized row and section-presence predicates. It can say “Today’s Signals” when just one signal was saved. Its empty, partial and saved styles describe coverage. The dot is decorative. The Mind Note label compares the text alone, so it cannot certify saved feelings, needs or practice. Reflection has separate source alignment and retention messages.

### Reproduction

1. Start with a new synthetic January 2 record. Tap +500 ml. The hero shows 500 ml, the dated draft holds 500 ml and Daily Log has no row.
2. Tap **บันทึกเข้า Daily Log**. The row now holds 500 ml. The coverage line reads “ใน Daily Log: สัญญาณวันนี้ · ยังไม่มี: ภาวะใจ / Mind Note · Reflection”.
3. Tap +250 ml. The hero and dated draft show 750 ml. The saved row still holds 500 ml. The same coverage sentence remains visible. The edit cleared the global Save result.
4. Reload on the same date. The hero returns to 750 ml and Daily Log still holds 500 ml. Select the existing heavy table tennis option in the synthetic fixture. Activity appears immediately. The saved row still has no activity. The two changed groups are hydration and load.
5. In a second tab, save 1,000 ml with that activity. The first tab still displays 750 ml. The shared dated draft and Daily Log now hold 1,000 ml. The first tab’s coverage sentence remains unchanged. A fresh comparison identifies water alone as different.

This reproduces the visual ambiguity. The app’s response to an edit and the persistence of the same-date draft can both look like confirmation. The test establishes what the interface displays, while the original observation supplies the human interpretation.

### Existing data flow

```text
Today input → appState for the selected date → syncUI → Orb, legend and note
          ↘ saveCurrentForm → dated draft with readback
Explicit Save → validate and resolve date → inspect saved rows → plan groups
              → confirm where required → recheck storage → stage draft
              → write and verify Daily Log → update status and affected preview
Daily Log → saved-section coverage, explicit Restore, Overview and Excel
```

- [Edits](../../script.js#L6395) refresh the UI before [draft persistence](../../script.js#L7073). The dated key is `mindfulHealthBalance:<date>`. The draft writer checks readback, clears the intentional-clear marker on success and reports a failed draft separately. [Startup](../../script.js#L5748) prefers a meaningful dated draft, then the saved row unless intentionally cleared. A malformed draft can fall through. A storage read failure can yield the default form. Presence of a draft never proves Daily Log retention.
- [Save](../../script.js#L10479) checks incomplete numbers, date ownership, readable storage and a unique date. It plans changes and removals by group, validates a Reflection against the planned record and rechecks the raw log after confirmation. The draft write precedes [Daily Log write and exact readback](../../script.js#L9970). These are separate operations. A failed log write can leave a draft. Failed readback means the result is unconfirmed. A competing writer may change the record afterward.
- [Layer rules](../../script.js#L9636) matter. A first row uses the incoming record. With an existing row, Today step one replaces the signal layer. Step two saves Mind Note and practice and can carry populated current signal groups. Reflection Save can combine authorized source changes and text. A stale reading or unsafe removal pauses that route. Never promise a button affects only the visible field.
- [Source comparison](../../script.js#L10324) uses normalized state, hydration, drinks, activity with energy causes, note and practice groups. Water presence requires a positive value. Numeric zero is meaningful in other supported fields. The comparison also identifies removals. The [Reflection state](../../script.js#L10373) adds reading retention, verification and staleness. A saved historical reading can remain verbatim after a source correction while the incompatible current generated preview is retired.
- [Rollover](../../script.js#L6024) uses a broader draft signature including generated text and pending generation. A generated reading alone can make the draft dirty while all observation groups match. A duplicate date can make that signature look clean against the first row even though Save rejects the ambiguity. Reuse the signature for its existing date purpose.

## Persistence discovery and LP-2A acceptance matrix

**Observed** describes synthetic runs or existing assertions. **Proposed** describes future presentation. The proposal compares the displayed form with the unique saved row for its selected date. Each state also has a separate date, operation outcome and reading context.

| Case | Existing behavior and evidence | Proposed output or acceptance condition |
| --- | --- | --- |
| Empty, no saved row | Empty defaults, zero changed groups. An explicit Save can create a blank row. | Quiet invitation or silence. A blank saved row still needs no reminder. |
| Meaningful form, no row | 500 ml in draft only. Zero sleep hours is a meaningful state input. | Name the entered group and the Daily Log action. |
| Matching row | 500 ml equals the saved entry. The coverage line can still say partial. | Confirm only the matched scope. |
| Changed observation | 750 ml versus 500 ml. Hydration differs. | Keep the difference visible until resolved. |
| Reverted values | Returning to 500 ml removes the difference without a second Save. | Say the values match. Avoid implying a new write. |
| Cleared form | Clear removes the draft and sets a marker. Saved 1,000 ml and note survive. Restore can repopulate the form. | Explain that saved information remains. Offer review or Restore. Never prompt a blind replacement. |
| Incomplete number | Raw sleep input 6. blocked Save even with zero canonical differences. | Prioritize the actual field error and correction. |
| Confirmed Save | Both writes and log readback succeeded. | Use the existing global result once. Keep a quiet scoped match near the Orb. |
| Failed Save | A blocked log write left the old row and current draft. A blocked draft write stopped the log operation. | Keep the precise error. Distinguish unconfirmed readback from known rejection. |
| Rejection or cancellation | Stale 500 ml reading after a 750 ml edit wrote nothing. Duplicate owners block Save. Slice A covers cancelled replacement and peer changes. | Keep the reason and review action. Never replace it with a greeting. |
| Same-day reload | Meaningful draft 750 ml reopened over saved 500 ml. | Recompare on entry. A restored draft carries no success claim. |
| Historical selection | Explicit January 1 selection retained its date on January 2. | Use the selected date and neutral language. |
| Clean midnight | Reconciliation moved a matching form to January 3. The previous dated row survived. | Refresh the date and scope together. Suppress earlier success as a current-day claim. |
| Dirty midnight | A 750 ml draft stayed on January 2 with a pending decision. | Show the original date and explain the choice on Save. |
| Excel import | Import changed the saved amount to 1,200 ml while the form stayed at 750 ml. Explicit Restore aligned them. | Say values differ. Recheck both import and Restore. |
| Mind Note and practice | Existing-row step one left a note outstanding. Step two saved it and could also retain changed populated signals. | Report only the groups verified after the actual operation. |
| Reflection | Generation alone changed the draft signature with no source delta. Save uses independent retention and provenance checks. | Leave reading status with Reflection. |
| Source saved after stale reading | The 750 ml source save cleared the incompatible generated preview. Existing tests retain earlier saved words. | Source match conveys no reading freshness. |
| Another tab | A peer saved 1,000 ml while the first tab still displayed 750 ml. | Refresh from authoritative storage. Never overwrite the open form or announce a local Save. |
| Unreadable or ambiguous data | Unavailable storage can yield an empty projection. A duplicate date can still appear partial. | Show uncertainty or recovery. Withhold success and ordinary Save guidance. |

Existing coverage includes [Living Balance](../../tests/livingBalance.test.js), [Daily invalidation, midnight and Slice A](../../tests/dailyReflectionInvalidation.test.js), [Daily Log integrity](../../tests/dailyLogPersistenceIntegrity.test.js), [Excel](../../tests/excelReflectionIntegrity.test.js) and [sleep-first input](../../tests/sleepFirstCheckin.test.js). Missing coverage concerns the combined Today message, meaningful transition announcements, visible Save routing and the relationship between a peer change and the displayed values.

### Date ownership

The [local date resolver](../../script.js#L3961) returned Night at 04:59, Morning at 05:00, Daytime at 12:00, Evening at 17:00 and Night at 21:00 through 23:59. At midnight the previous selected date became historical. Future and invalid contexts have separate safeguards. A pending retained draft takes precedence over ordinary historical copy.

The app reconciles on existing gestures, focus, visible resume, sync and Save. A clean live form can follow the new date. A dirty live form remains on its original date pending the existing choice. In the synthetic Today Save, OK wrote January 3 and Cancel kept January 2 **for that save**. Cancel in this prompt does not cancel the whole operation. A conflicting destination draft can pause Save for review. Reflection Save separately checks the requested date and can require a new action after a date change.

A fresh launch on January 3 opened January 3. The January 2 draft key remained in the synthetic store. This observation establishes neither guaranteed recovery nor automatic deletion at midnight. The earlier draft may be out of view. The proposal makes no promise about browser retention.

## LP-1 · A single presentation adapter

```text
Selected form + local date + read-only log snapshot + current operation result
  → existing temporal context and admitted observations
  → unique-row check and current source-group comparison
  → deterministic message choice and localized expression
  → one Today surface, optional focus route, selective announcement
```

Reuse [Living Balance](MHB_LIVING_BALANCE_VISUAL_EXPERIENCE_V0_1.md), [Save Integrity](MHB_UNSAVED_DATA_AWARENESS_AND_ACTION_HIERARCHY_V0_1.md), [Temporal Context](MHB_TEMPORAL_CONTEXT_ARCHITECTURE_V0_1.md), [Temporal and Seasonal UX](MHB_TEMPORAL_AND_SEASONAL_UX_ALIGNMENT_V0_1.md), [Contextual Communication](MHB_CONTEXTUAL_COMMUNICATION_INTELLIGENCE_V0_1.md), [Reflection Integrity](MHB_REFLECTION_INTEGRITY_FOUNDATION_V0_1.md) and [Language Alignment](MHB_HUMAN_LANGUAGE_AND_MEANING_ALIGNMENT_V0_1.md). The [visual hierarchy record](MHB_VISUAL_HIERARCHY_AND_SEMANTIC_GROUPING_V0_1.md) keeps Save prominent. Gentle Yesterday Context remains a separate, consent-bound Reflection surface.

1. **One snapshot.** Use the selected date, log read status and matching rows. Check incomplete inputs, date decision and current operation first. Treat mixed, unsupported or incomplete evidence conservatively. A raw row or a changed color establishes no successful save.
2. **Compare source groups.** Reuse the read-only projection in `reflectionSaveState` through a small shared selector over `selectedLogRows`, `buildDailyLogRow` and `dailySourceDiff`. Keep the same normalization and group boundaries. Verify that this projection is side-effect free. Exclude reading text from the ambient comparison. Scope the result to active signal, practice and note groups. Only a unique readable row plus a meaningful matching group justifies a match.
3. **Separate operation evidence.** A completed Save can supply a transient, date-bound result after readback. A rejected or failed attempt has its existing specific outcome. Use a short-lived in-memory outcome tied to the operation, date and relevant form version. Never interpret translated status text as program state. Re-evaluate after source edits, date changes, peer writes and explicit retry. Preserve an unresolved integrity message through clock and locale changes.
4. **Admit facts sparingly.** Use the existing validated values and localized labels. Reuse Daily evidence admission only through a read-only helper where needed. A display fallback or derived load alone cannot justify an interpretation. Never quote personal notes in the cloud. An exact group label is preferable to guessing which control changed. Use a broad label for a mixed group.
5. **Compose once.** Select one concise localized sentence and, when useful, one short next action. Keep the message independent of generation, saved readings and workbook projections. No additional semantic plan, timer, persistent flags or interaction log.

### Attention and transitions

| Priority | Decision |
| --- | --- |
| 1 · Integrity | Keep a failed or unconfirmed write, invalid input, duplicate owner, unresolved date or rejected operation visible. Show the most specific safe action. A draft failure takes precedence over ordinary guidance. |
| 2 · Unsaved | Name one known changed group, two short labels where useful, or a concise plural. Distinguish a new entry from a disagreement after import or peer replacement. Keep the next action available while the difference remains. |
| 3 · Confirmed | After actual success, let the existing status announce the result. A verified match can remain visible as a short scoped phrase. Reversion and Restore use match language. |
| 4 · Context | When aligned, a single recorded observation or local period can share a sentence with the match. Prefer the group that changed in the current transition, then a deterministic supported observation. No rotating messages. |
| 5 · Quiet | Empty or uninformative contexts can stay quiet. No prompt for optional blank fields. |

```text
empty → meaningful entry → unsaved → approved Save + readback → matched
matched → source edit → differs → revert or Restore → matched
any state → invalid / rejected / uncertain / unresolved date → review → recompare
matched + new period → optional contextual wording with the match still visible
```

### Temporal and contextual expression

The Today hero’s SVG represents input presence. The separate Today state-control Orb switches sun and moon at 19:00 and 05:00. Daily Reflection has its own four-period invitation and frozen generation context. Reuse `reflectionTemporalContext` for ambient time only. Preserve all three existing visual responsibilities.

| Context | Proposed Thai | English | Simplified Chinese |
| --- | --- | --- | --- |
| Morning · 05:00–11:59 | เช้านี้มีบันทึกการนอน 7 ชั่วโมงค่ะ | This morning, you’ve logged 7 hours of sleep. | 今早记录了 7 小时睡眠。 |
| Daytime · 12:00–16:59 | ระหว่างวันนี้มีบันทึกเครื่องดื่ม 2 รายการค่ะ | So far today, you’ve logged 2 drinks. | 今天到目前为止记录了 2 项饮品。 |
| Evening · 17:00–20:59 | ช่วงเย็นนี้ ลองมองบันทึกของวันนี้ได้ตามสบายนะคะ | Take a moment with today’s entries if you wish. | 傍晚了，想回看今天的记录时可以慢慢看。 |
| Night · 21:00–04:59 | คืนนี้บันทึกเท่าที่อยากบันทึกก็พอค่ะ | Tonight, record only what you wish. | 今晚，记录你想记下的内容就好。 |
| Earlier date | กำลังดูบันทึกวันที่ 2 มกราคมค่ะ | You’re viewing January 2. | 正在查看 1 月 2 日的记录。 |

Examples are alternatives for appropriate contexts. A morning observation can appear with a verified scope. An unresolved date takes priority even at night. If an observation lacks adequate support, omit it. Current water, sleep, drinks, activity or rest, energy, mind and practice may be named as recorded. No conclusions about hydration, fatigue, causes, emotional needs, health or progress follow from these inputs.

Use neutral phrasing by default. When an address is useful, reuse the B.1 raw Profile formatter and its supported Thai conventions. Keep internal name spacing, avoid repeated calls and use neutral fallback for unresolved choices. Keep English and Chinese natural in their own grammar. Preserve existing preference capabilities and do not expand tone support.

### Save awareness copy for review

The actual button labels are **บันทึกเข้า Daily Log**, **Save to Daily Log** and **保存到 Daily Log**. The route uses those labels verbatim. Copy is illustrative and subject to approval.

| Situation | Thai | English | Simplified Chinese |
| --- | --- | --- | --- |
| Empty | ค่อย ๆ เริ่มบันทึกในจังหวะของตัวเองนะคะ | Start at your own pace. | 按自己的节奏开始记录就好。 |
| First entries | ข้อมูลที่กรอกยังไม่ได้บันทึกค่ะ เมื่อพร้อมแล้วกด “บันทึกเข้า Daily Log” ได้เลย | Your entries aren’t saved yet. Choose “Save to Daily Log” when ready. | 当前内容尚未保存。准备好时，点击“保存到 Daily Log”。 |
| Water changed | ปริมาณน้ำที่แก้ไขยังไม่ได้บันทึกค่ะ | Your water changes aren’t saved yet. | 饮水量的改动尚未保存。 |
| Multiple edits | ปริมาณน้ำและกิจกรรมที่แก้ไขยังไม่ได้บันทึกค่ะ | Your water and activity changes aren’t saved yet. | 饮水量和活动的改动尚未保存。 |
| Difference of unknown origin | ปริมาณน้ำที่แสดงต่างจากใน Daily Log ค่ะ | The water amount shown differs from Daily Log. | 当前显示的饮水量与 Daily Log 中的记录不同。 |
| Matching signals | สัญญาณที่แสดงตรงกับ Daily Log ค่ะ | The signals shown match Daily Log. | 当前显示的信号与 Daily Log 一致。 |
| Confirmed signal save | บันทึกสัญญาณลง Daily Log แล้วค่ะ | Your signals are saved in Daily Log. | 信号已保存到 Daily Log。 |
| Cleared | ฟอร์มว่างอยู่ ข้อมูลเดิมยังอยู่ใน Daily Log ค่ะ | The form is empty. Your saved entries are still in Daily Log. | 表单已清空，原记录仍在 Daily Log 中。 |
| Unconfirmed write | ยังยืนยันการบันทึกไม่ได้ค่ะ โปรดตรวจสอบ Daily Log | Save couldn’t be confirmed. Check Daily Log. | 暂时无法确认是否已保存，请查看 Daily Log。 |
| Retained date | ร่างวันที่ 2 มกราคมยังไม่ได้บันทึกค่ะ เลือกวันที่เมื่อกดบันทึกนะคะ | The January 2 draft is unsaved. Choose its date when saving. | 1 月 2 日的草稿尚未保存。保存时请选择日期。 |
| Inline route | ไปที่ “บันทึกเข้า Daily Log” | Go to “Save to Daily Log” | 前往“保存到 Daily Log” |

For a verified morning match, “เช้านี้บันทึกการนอนไว้ 7 ชั่วโมง สัญญาณที่แสดงตรงกับ Daily Log ค่ะ” is one possible pairing. When changes are pending, prefer the shorter instruction. The actual stored date must replace illustrative dates. For a draft write failure, retain the existing instruction to keep the page open and avoid reloading.

## Visual alternatives and Save discoverability

The local review gallery `lp-review.html` contains the actual saved/edited sequence, production layout and three mockups at each width. The images and browser harness are outside the repository. The same synthetic fixture held 500 ml in Daily Log and displayed 750 ml plus activity. The mockups used a short coverage line for the saved section and a separate message about outstanding changes.

| Layout | Current hero | A above | B below | C integrated | Orb |
| --- | ---: | ---: | ---: | ---: | ---: |
| Thai 390 light | 478 px | 537 px | 559 px | 553 px | 151 px |
| Thai 320 dark, 125% text | 608 px | 749 px | 741 px | 733 px | 120 px |
| Chinese 390 dark, 125% text | 585 px | 651 px | 667 px | 661 px | 151 px |
| English 1280 light | 506 px | 585 px | 607 px | 623 px | 260 px |

- **A · Above the Orb.** The soft cloud and short pointer make the message immediately visible. Text names the Save button. This option shifts the entire projection as copy wraps. On narrow Thai it added 141 px and put the signals farther down the page. Useful if immediate visibility wins the owner review.
- **B · Below the projection.** The full-width cloud points gently toward the Orb. The legend stays in place as text changes. The link is discoverable before Mind Note. It added 81 px at 390 and 133 px at 320. The Mind Note action moved by the same amount. This is the recommended placement.
- **C · Integrated.** A borderless gradient beneath the Orb shares the projection grid on desktop. The message drops to full width below both columns on narrow screens. This saves a few mobile pixels but changes the geometry and costs 117 px on desktop. Long Thai copy needs the full-width fallback.

The existing Save control sat 1,940 px below the hero’s top in the 390 px Thai activity example and 2,719 px below it at 320 px with enlarged text. These are measured offsets for this fixture, not fixed layout constants. Text-only directions identify the action but leave a long search. The B and C mock routes moved keyboard focus to the existing step-one Save and scrolled it into view. Storage stayed byte-identical. A compact single-line alternative could reuse the current status location for “น้ำยังไม่ได้บันทึก · ไปที่ ‘บันทึกเข้า Daily Log’”. That reduces height but risks confusing saved coverage with changed values.

**Recommendation** · Use B with a quiet text link only when an appropriate Save action is available. For a hidden step, route through the existing step selector and focus the correct visible control after layout. Preserve the current step if its action covers the affected groups. Test step two, mixed changes and date decisions before accepting that routing. For a clear or potential removal, prioritize review or Restore. No direct Save shortcut is proposed.

Keep the existing coverage line as a short secondary description of stored sections. Preserve its full information for accessibility, including optional sections. Avoid repeating matching text when the coverage already conveys it. Keep `#saveStatus` as the operation result, `#dailySaveStatus` as coverage, `#livingNoteStatus` as note-text comparison and Reflection’s two status surfaces as reading alignment and retention. The cloud is the only new ambient surface. It must never compete with recovery instructions.

### Accessibility, stability and events

The 24 captures showed no horizontal overflow across four configurations. Mock links met 44 × 44 CSS pixels and visible keyboard focus reached the existing Save. The proposed text and link color pairs measured at least 6.51:1 against the sampled solid backgrounds and gradient endpoints. These are prototype checks. Physical-device legibility, screen-reader announcements, dynamic resizing and actual user comprehension remain open.

- Read heading, signal values, message, route, saved coverage and Mind Note in order. Use a native button with an action-specific accessible name. Provide visible focus and an unobscured target. Keep semantics readable without color. Avoid a fixed height or clipped text. Use natural wrapping and modest reserved space only while the message is present.
- Keep a single polite owner for meaningful persistence transitions. Reuse the existing status announcement path where possible. Let the existing global result announce errors and completed saves. Avoid announcing the same success twice. Period-only text and rapidly changing numeric values should stay outside live announcements. Do not hide the route or integrity information from assistive technology.
- Integrate with `syncUI`, form edits, input validation, Save outcome branches, explicit Restore, import completion, date selection, view entry, language and Profile changes. In particular, draft persistence follows UI refresh. Recheck after the write so an error wins. A failed or cancelled operation can bypass normal success refresh.
- Reuse the existing visible resume, pageshow, focus and storage listeners. Current peer handling reconciles Reflection, Overview and Yesterday Context but does not refresh the Today coverage line directly. Add a read-only comparison on relevant saved-log changes, including removal and storage-clear events. Never replace the local editor from a peer event.
- For LP-2B, use the existing visible minute callback only to detect changed temporal context. The Today branch currently has no four-period refresh. Derive a new message only when the selected date, period, relevant evidence, alignment, language or operation changes. Keep rollover with the existing reconciler. No periodic storage reads.
- Update meaningful unsaved and error states immediately. Coalesce rapid numeric announcements by semantic state, not by value. Consider a cancellable 200 ms settling interval for optional contextual details only if testing shows a need. No flashing, looping animations or focus movement on passive refresh. Use immediate navigation under reduced motion.

## Privacy, agency and qualification

Ambient content stays in memory. The user owns every save decision. No analytics, message history, tracking, network inference, health classification, prompts for missing days, rewards or new storage keys. Keep ambient text out of drafts, Daily Log, Mind Note, Reflection, Overview and Excel. No quiet-mode preference is needed for this proposal. If a later preference is considered, essential integrity and Save information must remain available.

### Implementation sequence after approval

1. **LP-2A · Contextual Save Awareness Foundation.** Implement the read-only comparison, scoped copy, error priority and existing-status integration. Test the approved placement and focus route in isolation. Expected files are `script.js`, `index.html`, `style.css` and `tests/livingBalance.test.js`. Extend `tests/dailyReflectionInvalidation.test.js` only for uncovered save or rollover interactions. Keep the current integrity contract.
2. **LP-2B · Temporal and contextual communication.** Add the approved restrained period and observation language using the same adapter and minute hook. No second resolver. Verify sparse and rich evidence, Thai preferences, language switches and quiet Night and historical behavior.
3. **LP-3 · Integrated experience and release qualification.** Recheck protected semantics, physical accessibility, synthetic storage continuity and natural upgrade from the actual public shell. Update release metadata and cache expectations only at the approved release gate.

LP-2A and LP-2B can share one renderer and one integration review. Use separate acceptance checkpoints. The real-world risk is unclear save state, so verify the source comparison before introducing time-based variations. This keeps the first intervention small and lets the owner judge whether ambient additions improve comprehension.

### Qualification plan

- Run every matrix row with empty, sparse and rich records. Include 500 → 750 → 500 ml, explicit zero sleep, zero water, incomplete decimals, multiple drinks, activity and recovery, changed energy causes, mind, practice and note. Cover first-save, partial saves, removal, reversion, cancellation, blocked draft, failed log write and unconfirmed readback. Test mixed and duplicate dates, invalid storage, import, Restore and peer replacement.
- Use controlled clocks at each period boundary, midnight, forward and backward corrections, pinned history and future dates. Test clean and dirty transitions, both Save choices, existing destination conflict, fresh launch, navigation and resume. Ensure passive events cannot save or regenerate.
- Compare raw storage before and after composition, display, keyboard routing and passive events. Verify no additional writes beyond existing explicit workflows. Test deterministic output and unchanged-state suppression. Count live announcements for repeated typing, successful Save, error, retry, reversion and background return.
- Re-run the 387 Daily and 1,080 Overview reference cases, 255 comparison reconciliations, Slice A P0/P1, provenance and invalidation, workbook contracts, consent, notice, seasonal behavior and the entire suite. Check actual stored rows and historical text.
- Use 320 and 390 px mobile, desktop, light/dark, enlarged Thai and Chinese, long labels, both Today steps and reduced motion. Test navigation to each visible Save target, keyboard return and VoiceOver. On physical iPhone ask users what they believe is saved before and after an edit, then observe whether they can find Save and correctly explain the midnight choice.

### Review decisions

- Approve B, choose A or C, or request the compact status variant.
- Approve a focus-only route and the conditions for showing it. Decide whether a cleared form should offer Restore directly or only review guidance.
- Approve the Thai blank-slot wording, scoped coverage copy, and whether aligned states should show a short observation or stay quiet.
- Confirm the two acceptance checkpoints and whether to include temporal presence in the same eventual release.

This round is an **Internal Patch** under the [release protocol](../MHB_RELEASE_COMMUNICATION_PROTOCOL.md). It changes documentation only. No announcement is recommended. The existing TH/EN/ZH notice and acknowledgment continue. The proposed future behavior fits an **Experience Patch** if it remains explanatory and focus-only. Reassess communication if the approved scope changes Save behavior. Reserve version selection for LP-3.

**Design-round verification** · The full regression suite passed 366/366 before and after discovery. Runtime files matched the starting commit. The three documentation changes passed the whitespace check. Human Design Approval is required before implementation.


## LP-2A + LP-2B · Approved implementation

**Ready for Human Implementation Review.** The Human Owner approved Option B, a focus-only route, soft blue, soft amber and neutral lavender, contextual observations on verified matches and the single blue heart. The LP-0 and LP-1 findings above remain the discovery record.

### Baseline and scope

Main, origin/main and the actual remote main matched de4d75ba6111e726c12ff6e0da8b05ce03f7c6d5. Pages #37 succeeded at that commit. The public worker matched the local v0.1.40 bytes. The starting product was v2.6.7 — In Tune with Life, notice v2-6-4-care-and-clarity. The 366-test baseline passed. The only existing working-tree changes were this untracked design note, the modified design index and context bundle. They were preserved. No release metadata or cache version was changed.

### Implemented presentation and evidence

The [Today markup](../../index.html#L160) places a rounded speech cloud below the seven signals and above the existing coverage line and Mind Note. [The theme rules](../../style.css#L8821) use a small pointer and a 240 ms color transition. Reduced motion removes the transition. The SVG, signal layers and Daily Reflection reveal retain their behavior. Empty signal slots use “ยังไม่ได้กรอก”, “Not entered yet” and “尚未填写” only in the current-form legend.

The [comparison](../../script.js#L10723) uses the same selected-date lookup, normalized row builder and dailySourceDiff as Reflection. Changed groups carry the affected field names for precise wording. The coverage line, note comparison and presence refresh share the same read-only storage snapshot. Ambiguous dates and unreadable data withhold alignment. The separate reading retention, source freshness and generation-bound provenance contracts remain independent.

The [presence adapter](../../script.js#L7585) checks the draft write, numeric completeness, unique ownership, operation outcome, date decision, admission limits and removals before ordinary context. The in-memory outcome identifies the last relevant action for the selected date. It is neither a saved flag nor a second source of truth. A successful source write must survive the existing log readback and a new comparison before confirmation appears. A reading-only Save leaves matched observations in the matched state. A passive return to Today, visible resume or changed period retires the completion wording and rechecks alignment.

The existing save function exposes outcomes to the presentation adapter after the original validation, confirmation, staging and commit path. Intermediate redraws during the operation cannot announce a provisional match. A rejection or failed write retains priority over context. User edits, Restore, Clear, import and peer changes re-evaluate the displayed groups. A new comparison after import or peer replacement describes a difference without assuming who changed it.

### Persistence treatments

| State | Visible meaning | Inline action | Signature |
| --- | --- | --- | --- |
| Quiet | No meaningful observations | Hidden | One 🩵 |
| Unsaved | First entry, edited groups or difference of uncertain origin | Existing Save destination | One 🩵 |
| Cleared | Empty form with saved information, or a partial removal requiring review | Hidden | One 🩵 |
| Saved | Confirmed source write and current equivalence | Hidden | One 🩵 |
| Matched | Verified equivalence after reload, Restore, reversion or passive return | Hidden | One 🩵 |
| Integrity | Invalid input, ambiguous or unreadable record, failed draft, rejected or unconfirmed Save | Hidden | Omitted |
| Unresolved | Retained date awaiting the existing Save choice | Available for meaningful input without removals | Omitted |

| Treatment | Light background / border / text | Dark background / border / text | Measured text contrast, light / dark |
| --- | --- | --- | --- |
| Blue · saved or matched | #E5F3FD / #B8D9EF / #284F70 | #1B354E / #396281 / #D7EEFF | 7.60:1 / 10.54:1 |
| Amber · unsaved or cleared | #FFF0DF / #E9C69F / #79512E | #3C3026 / #74553C / #FFDFBC | 6.20:1 / 10.06:1 |
| Neutral · quiet or review | #F0F1F8 / #D7D9E8 / #555E78 | #292E43 / #474F69 / #E0E4FA | 5.72:1 / 10.63:1 |

The heart is a single static, decorative, aria-hidden span. It is independent of the color, absent from action labels and excluded from announcements. Text carries persistence meaning. The route uses the localized Save label and a native button. It selects the existing Today step, moves focus and scrolls to the real control. Step two is used for note or practice changes, including mixed changes. It neither clicks Save nor writes data. Its gesture and focus avoid changing date ownership.

### Context and live updates

[Current observation signals](../../script.js#L9168) are shared with the existing Daily pipeline. The adapter uses existing admission and factual projection without invoking generation or the planning engine. It selects up to two observations. Water and a recognized activity take priority. Sleep, recognized drinks, recorded energy, mind or practice can supply context when appropriate. The message excludes private note text, causal claims, targets and inferred needs. Thai uses existing Profile normalization and addressing, with concise and data-first variations. Other languages retain their established capability.

The existing minute callback compares the local period only while visible. It refreshes the existing date reconciler at rollover. The callback makes no extra storage reads for an unchanged period. Form edits, note input, draft writes, Save, Restore, Clear, view entry, locale and Profile changes, foreground events, import and relevant storage events refresh the comparison. A peer update leaves the visible editor alone. The cloud only changes visible content when it differs. The existing global result announces completion and failures. A separate polite region announces meaningful unsaved, unresolved or reverted transitions, without repeating numeric changes or the heart.

### Actual browser examples

The browser exercised 500 ml saved, an increase to 750 ml, navigation to the real Save button, explicit Save, then a clock transition from evening to night. The original draft and log remained unchanged during navigation. The selected source and saved record still held 750 ml at night.

| Context | Thai | English | Simplified Chinese |
| --- | --- | --- | --- |
| Changed | ปริมาณน้ำที่แก้ไขยังไม่ได้บันทึกค่ะ 🩵 | Changes to water entries haven’t been saved yet. 🩵 | 饮水量的改动尚未保存。 🩵 |
| Save route | ไปที่ “บันทึกเข้า Daily Log” | Go to “Save to Daily Log” | 前往“保存到 Daily Log” |
| Confirmed | ช่วงเย็นนี้ มีบันทึกน้ำ 750 มล. บันทึกสัญญาณลง Daily Log แล้วค่ะ 🩵 | This evening, your log includes 750 ml of water. Your signals were saved to Daily Log. 🩵 | 傍晚回看，今天记录了饮水 750 毫升。信号已保存到 Daily Log。 🩵 |
| Matched at night | คืนนี้มีบันทึกน้ำ 750 มล. สัญญาณที่แสดงตรงกับ Daily Log ค่ะ 🩵 | Tonight, your log includes 750 ml of water. The signals shown match Daily Log. 🩵 | 今晚的记录包括饮水 750 毫升。当前显示的信号与 Daily Log 一致。 🩵 |

An earlier run showed the Save confirmation lingering when returning from Profile. The corrected path reports a verified match on return. The final browser exercise also tested a peer replacement, incomplete sleep input, failed log write, cancelled replacement, same-date reload, Clear, Restore, historical Save and an unresolved date. The five-step interactive walkthrough and 48 private PNG captures are outside the repository.

### Qualification and remaining acceptance

- LP-2A passed 100/100 focused tests before contextual composition. The final combined selection passed 212/212. The complete suite passed 381/381, with 15 new tests and no failures, skips or cancellations. No existing assertions were weakened. Earlier integration runs exposed missing event arguments in a synthetic focus handler, a non-rendering import fixture, an overly generic duplicate-date message and stale confirmation after Profile navigation. The final runs passed after corrections.
- The 387 Daily and 1,080 Overview comparison cases, including the 255 selected comparisons and disclosure results, matched the v2.6.7 reference outputs byte for byte. Slice A P0/P1, historical preservation, mid-reveal Save, source invalidation, profile, workbook, notice and seasonal tests passed. JavaScript syntax and whitespace checks passed.
- Isolated Chrome 159 covered Thai light 390 px, Thai dark 320 px at 125%, Chinese dark 390 px at 125% and English light 1280 px. All 44 state captures passed the heart count, visibility, color, horizontal overflow and actionable target checks. Four additional captures show keyboard focus at Save. The controls met 44 px minimum height. In the session, the two unsaved transitions announced once each and the time change generated no new announcement. Reduced-motion contexts suppressed the cloud transition. The existing pulse remained 520 ms normally and 0 ms with reduced motion.
- Automated tests and Chrome emulation do not establish physical iPhone, VoiceOver or fluent-language acceptance. Check particularly the conditional focus route, mixed-step changes, long labels, night wording, selected-date ownership and users’ understanding of the saved value. The earlier R3-B unexplained process failure remains historical.
- This is an **Experience Patch**. Recommend no separate announcement because the user still chooses the same existing Save action. Retain TH/EN/ZH v2-6-4-care-and-clarity and its acknowledgment. For LP-3, consider v2.6.8 — In Tune with Life and shell v0.1.41, subject to owner approval and a fresh public-baseline check. Before publication, qualify a natural upgrade from public v0.1.40, waiting clients, cache cleanup, preservation of synthetic storage and provenance, offline reopening and offline Save. The present loopback previews blocked service workers. No version has been assigned to this implementation.

## LP-3 · Living Language Refinement & Integrated Release Qualification

**Ready for Human Release Review — Mindful Health Balance v2.6.8 · In Tune with Life · Experience Patch · PWA shell v0.1.41**

### Starting point

The Human Owner accepted LP-2A and LP-2B and authorized a bounded language and qualification round. Main, origin/main and actual remote main matched de4d75ba6111e726c12ff6e0da8b05ce03f7c6d5. Pages #37 succeeded at that commit, updated January 2, 2027 at 08:44:51 UTC. All 46 responses for the public root, 44 named shell files and worker matched Git bytes. The published baseline remains v2.6.7 with shell v0.1.40 and 366 tests.

LP-2 entered this round with seven tracked modifications and this untracked design record. All eight files matched the expected work. The starting candidate passed 381/381. The LP-2A 100/100 and LP-2B 212/212 focused results above are inherited evidence. The release audit includes the complete candidate and this new design record.

### Language decisions

The cloud speaks about the entries shown and the selected date. The established coverage labels retain their separate meaning. Thai uses the human-facing wording “ข้อมูลที่กรอกไว้” for the confirmed save and “ข้อมูลที่แสดง” for the verified match. English uses entries and Chinese uses 填写的内容. The original three localized action labels remain. A local time phrase describes the moment of review, without assigning an event time to a daily total. The morning water and sleep example retains water first, following the approved observation priority. The night wording keeps the observation and match without assuming the day is over.

The existing Thai address and compact-tone choices remain in use. Unsaved guidance, removals, failed or rejected writes, ambiguities and unresolved dates retain their prior wording. The quiet invitation is optional in spirit and carries no pressure to complete fields. Each ordinary message retains its one static decorative heart. The action and error paths omit it.

### Actual before-and-after examples

The following pairs use the same synthetic data. The blue heart is appended by the existing presentation span. The saved pair follows an explicit Save. The matched pair follows a return to Today.

| Case | LP-2 | LP-3 |
| --- | --- | --- |
| TH · morning | เช้านี้มีบันทึกน้ำ 500 มล. และการนอน 7 ชั่วโมง บันทึกสัญญาณลง Daily Log แล้วค่ะ 🩵 | เช้านี้มีบันทึกน้ำ 500 มล. และการนอน 7 ชั่วโมง ข้อมูลที่กรอกไว้บันทึกเรียบร้อยแล้วค่ะ 🩵 |
| TH · daytime | ตอนนี้มีบันทึกน้ำ 750 มล. สัญญาณที่แสดงตรงกับ Daily Log ค่ะ 🩵 | ระหว่างวันนี้มีบันทึกน้ำ 750 มล. ข้อมูลที่แสดงตรงกับ Daily Log แล้วนะคะ 🩵 |
| TH · evening | ช่วงเย็นนี้ มีบันทึกน้ำ 750 มล. และกิจกรรมปิงปองหนัก บันทึกสัญญาณลง Daily Log แล้วค่ะ 🩵 | ช่วงเย็นนี้มีบันทึกน้ำ 750 มล. และกิจกรรมปิงปองหนัก ข้อมูลที่กรอกไว้บันทึกเรียบร้อยแล้วค่ะ 🩵 |
| TH · night | คืนนี้มีบันทึกน้ำ 750 มล. สัญญาณที่แสดงตรงกับ Daily Log ค่ะ 🩵 | คืนนี้มีบันทึกน้ำ 750 มล. ข้อมูลที่แสดงตรงกับ Daily Log แล้วนะคะ 🩵 |
| TH · quiet | ค่อย ๆ เริ่มบันทึกในจังหวะของตัวเองนะคะ 🩵 | วันนี้ค่อย ๆ เริ่มต้นในจังหวะของตัวเองนะคะ 🩵 |
| EN · saved | This evening, your log includes 750 ml of water. Your signals were saved to Daily Log. 🩵 | Looking back this evening, today’s log shows 750 ml of water. Your entries were saved to Daily Log. 🩵 |
| EN · matched | Tonight, your log includes 750 ml of water. The signals shown match Daily Log. 🩵 | Tonight, your daily log shows 750 ml of water. Your current entries match Daily Log. 🩵 |
| ZH · saved | 傍晚回看，今天记录了饮水 750 毫升。信号已保存到 Daily Log。 🩵 | 傍晚回看，今天的记录里有饮水 750 毫升。填写的内容已保存到 Daily Log。 🩵 |
| ZH · matched | 今晚的记录包括饮水 750 毫升。当前显示的信号与 Daily Log 一致。 🩵 | 今晚回看，今天的记录里有饮水 750 毫升。当前填写的内容与 Daily Log 一致。 🩵 |

### Semantic preservation and regression

- The LP-2 and LP-3 snapshots compared 502 paired cases across TH/EN/ZH, four local periods, sparse and rich inputs, Thai Profile variants, state transitions and earlier dates. All non-text fields matched, including admitted facts, observation order, date and temporal context, comparison groups, operation outcome, root metadata, source signatures, visible action and step, heart visibility and serialized storage. Only 310 message texts changed. Unsaved, integrity, cleared and unresolved messages remained identical. Every composition produced zero writes.
- All 387 Daily reference cases and 1,080 Overview cases matched the verified v2.6.7 outputs byte for byte. These include all 255 selected comparison cases. The existing Daily and Overview wording, generation, evidence, source signatures and provenance remain intact.
- The final integrated selection passed 216/216 and the complete suite passed 383/383, with zero failures, skips or cancellations. Two additional tests cover localized Save versus match and historical framing. The existing product and shell expectations now identify v2.6.8 and v0.1.41. No existing checks were weakened. All LP-3 test runs passed. JavaScript syntax, working-tree and full-release whitespace checks passed. The earlier unexplained R3-B failure remains in the historical record.
- The protected tests covered Slice A P0/P1, stale and rejected Save, partial updates, explicit generation, historical retention, mid-reveal Save, draft restoration, date rollover, Profile, Gentle Yesterday Context, workbook integrity, responsible sharing, sleep-first input, notice and greeting.

### Browser qualification

Chrome 159 on a private loopback origin used synthetic records, controlled local time and separate browser contexts. The browser gallery includes an interactive five-step walkthrough, 47 state captures and four keyboard-focus captures. The visual runs covered Thai 390 px light, Thai 320 px dark with 125% text, Chinese 390 px dark with 125% text, and English desktop 1280 px light.

The initial Daily Log held 500 ml. Adding 250 ml changed the displayed observation and the cloud became amber. The existing Save button received focus with unchanged form, selected date and serialized storage. Explicit Save retained 750 ml and the cloud turned blue. Advancing the clock into Night changed the wording to verified match with zero storage changes and no additional announcement. Another edit returned amber. Reversion, Clear, Restore, failure, rejected replacement, incomplete numeric input, duplicate dates, earlier dates, midnight ownership, Profile and language changes, visible resume, independent note and reading state, and a peer replacement were checked.

All four runs retained the Orb size, position and hydration color through message changes. The pointer remained visible. The minimum observed action height was 44 px. No horizontal overflow was measured. Text and link contrast ranged from 5.72:1 to 10.63:1 across the six approved palette pairs. The existing 240 ms transition remained active in normal mode and was suppressed with reduced motion. The 520 ms Daily pulse and 0 ms reduced-motion delay remained intact. All ordinary captures displayed one static heart. Errors and unresolved dates omitted it. The two initial unsaved transitions each produced one polite message. These are browser and DOM checks, with physical VoiceOver acceptance still pending.

### Natural upgrade and offline qualification

An isolated origin served the published Git files verified against the live Pages hashes, then the final candidate. Both old clients continued running v2.6.7 while v0.1.41 waited. Each old client retained the old runtime and the old cache. Both sets of 45 cached entries matched their respective files byte for byte. Closing one client left the new worker waiting. Closing the last client allowed natural activation. The new runtime used v0.1.41, the obsolete v0.1.40 cache was removed and a separate cache and sentinel survived. No forced activation, storage clearing or client reload was used.

The observed inventory contained nine localStorage entries. These were mindfulHealthDailyLog, dated mindfulHealthBalance drafts for January 12, 13 and 15, mhb_user_intention_profile_v1, mhb_awareness_preferences_v1, mindfulHealthLanguage, mindfulHealthTheme and mindfulHealthReleaseNotice. All nine values matched byte for byte after activation and both offline reloads. The saved Sleep & Recovery and Auto readings, root metadata, current draft provenance, Profile choices, Gentle Yesterday Context consent and notice acknowledgment survived. No new storage key or migration was introduced.

Offline historical Restore returned the original signed text. Explicit generation and Save retained the new reading. An offline edit changed 2,100 ml to 2,350 ml, showing amber while Daily Log still held 2,100 ml. Focus navigation wrote nothing. The explicit offline Save retained 2,350 ml and turned the cloud blue. The retained reading text survived the source correction and the incompatible current preview cleared as expected. Overview and evidence expansion and collapse worked offline. The external SheetJS dependency was unavailable offline in this environment.

### Excel and release audit

SheetJS 0.20.3 serialized and parsed synthetic XLSX bytes. All cells, sheet order and column order matched v2.6.7 on identical inputs across Daily_Log, Summary, Reflections, Field_Context, Field_Review, Column_Guide, AI_Context, User_Intention_Profile and Meal_Log. Round-trip import preserved numeric values, multilingual historical text, signed readings, root metadata and Profile choices. The saved count was three known dates, one Auto and two Sleep & Recovery, plus one unknown. The conflicting duplicate-date rejection and cancelled import each produced zero writes. Ambient messages were absent from the workbook and did not add rows. Native Excel acceptance remains separate.

The runtime changes since LP-2 were confined to the localized presence strings, version labels and worker cache identifier. The existing active notice v2-6-4-care-and-clarity and the seasonal code matched the public commit. The greeting remains visible January 1–21, 2027 and hidden starting January 22 by local date. The work includes no personal records, master workbook changes, private artifacts, storage snapshots, credentials or dependency changes. Browser evidence remains outside the repository.

### Human release gate

The user-facing benefit is clearer save awareness in Today, including a route to the existing Save control. The release classification is **Experience Patch**. Retain the current TH/EN/ZH update notice and acknowledgment. No separate announcement is recommended.

Before publication, review the Thai, English and Simplified Chinese language with fluent readers. On an isolated physical iPhone, check narrow layouts, enlarged text, VoiceOver, focus and the distinction between 750 ml displayed and 500 ml retained. Verify the date-choice prompt and both Save steps. Native Excel review should open a synthetic export, resave a separate copy and confirm import and historical Restore. Installed iPhone PWA and offline acceptance require an isolated secure origin. The Chrome qualification does not establish those results.

The candidate is ready for Human Owner release review. Publication remains a separate decision.
