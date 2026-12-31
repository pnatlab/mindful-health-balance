# Temporal Reflection Intelligence & Living Orb v0.1

**R3-B · READY FOR HUMAN REVIEW — local implementation**

pnat owns the decision. NuTuenSai reviews architecture, UX and alignment. Codex implemented and checked this candidate using synthetic data. The entry owns the date. A press supplies a perspective for one new reading. A later clock change can refresh an invitation without changing a word of that reading.

## 1. Verified baseline

The initial working tree was clean on `main` at `8d535fd876cb41cbf1e35839f2bc99479b24d134` ([R3-A](MHB_TEMPORAL_CONTEXT_ARCHITECTURE_V0_1.md)). The two local commits above tracking ref `origin/main` at `8351dec` were `08d7e42` (R2-B) and `8d535fd`. No remote synchronization. Node v24.14.1 passed 289/289 before edits. Local shell v0.1.28 advances to v0.1.29. Product v2.5 — Back to Balance, existing notice and data contracts stay in place.

## 2. Approved choices

- Use the four trial periods, runtime-only observation context, date-only earlier reviews, and a pause for future or uncertain ownership. A clearly retained earlier form may be read before the existing Save choice.
- Apply R3-A semantic option C after [R2-B selection](MHB_SEMANTIC_REFLECTION_ENGINE_V0_1.md). A greeting alone would miss supported relationships. Letting the clock break Auto ties would change the subject without new evidence.
- Use visual option A and the revised Thai Morning label **สำรวจวันนี้**. Keep the native Daily button, existing colors and pulse. Daily has no compact reopen action. Living Overview retains its independent saved-record window and toggle.
- Maintain [R2-A](MHB_REFLECTION_INTEGRITY_FOUNDATION_V0_1.md), [read-only](MHB_READ_ONLY_REFLECTION_CONTRACT_V0_1.md) and [invalidation](MHB_DAILY_REFLECTION_INVALIDATION_V0_1.md) guarantees. Apply the [R1](MHB_CONTEXTUAL_REFLECTION_INTELLIGENCE_ARCHITECTURE_V0_1.md) local CCA-inspired discipline of evidence, proportionate interpretation and human ownership. No claim of clinical validation.

## 3. Reproduced date defects

Two tests were run against the original application before editing runtime files. **0/2 passed.** The [synthetic harness](../../tests/helpers/syntheticApp.js) controls local time, DOM, storage and delayed reveal while running the application functions.

| Exercise | At 8d535fd | Candidate |
| --- | --- | --- |
| Nov 1 form, 500 ml, direct Hydration activation at Nov 2 00:30 without a preliminary refresh | “Hello. We can begin gently with what you recorded today.” The cached day still matched the form. | “Let’s look at your entry for 2026-11-01.” The 500 ml stays on Nov 1. The pending Save still asks once. |
| Unsaved Nov 1 form, advance to Nov 2, refresh, return to Nov 1, prepare Save | “This draft belongs to 2026-11-01. Today is 2026-11-01.” A stale pending flag survived. | No prompt. Water, selected date and following mode survive. No writes from reconciliation. |

Both now pass in [Daily lifecycle tests](../../tests/dailyReflectionInvalidation.test.js). The first reproduction establishes a direct activation path. It cannot establish which assistive technologies triggered it in the field.

## 4. Date integrity

[Activation](../../script.js#L9295) samples the clock after the busy guard, reconciles the actual local day and checks the selected form before composing. A pointer or Enter/Space gesture captures date and requested root before the existing capture-phase refresh. A clean following form can load the next date as before. If that changes the owner during the gesture or direct activation, the request stops. A fresh press reads the new form.

[Reconciliation](../../script.js#L6022) clears a stale decision when a following draft again matches today. Explicitly pinned dates stay pinned. A dirty earlier form remains on its date. Pending generation requires a valid earlier subject, consistent follow/pending state, selected source date and readable dated draft slot. An absent slot can represent an unsaved in-memory form. Unreadable, malformed or differently dated drafts fail closed. A changed retained slot during the pulse cancels publication. A failed clean transition followed by editing cannot turn into implicit historical authorization. The existing Save decision still applies.

At 00:30 on Jan 1 a retained Dec 31 entry receives a Dec 31 review. The Jan 1 form, if selected, receives Night and only its own observations. Choosing keep on Save writes the original words to Dec 31. Choosing Use Today follows the existing draft safeguards, clears the old reading on the destination and stops Reflection Save until a new request. No automatic transfer, merge, confirmation, Daily Log write or GYC grant.

## 5. Runtime context

[reflectionTemporalContext](../../script.js#L3856) reduces a selected calendar label and one injectable local Date sample to a frozen value. For example, a Dec 31 19:19 press gives

```json
{"selectedDate":"2026-12-31","localDate":"2026-12-31","scope":"current","period":"evening"}
```

Only `current` carries a period. `historical`, `future` and `unavailable` carry null. A separate readiness check uses existing ownership flags and the retained draft guard. The same historical label can be valid for a pinned form and blocked for an unresolved transition. Neither the sample nor the framing object enters serialized provenance.

## 6. Clock and calendar policy

The [classifier](../../script.js#L3849) uses local hour × 60 plus minute. Start inclusive, end exclusive. Night spans two calendar dates without extending either one. Local calendar components determine ownership. Existing ISO validation checks the label separately. No elapsed 24-hour arithmetic, event chronology, location lookup or personal schedule.

Travel, manual corrections, repeated hours and skipped hours use the wall time observed at activation. Returning from suspension recomputes the available invitation without replaying missed periods. Invalid samples pause. A plausible but wrong device clock cannot be detected. The calendar labels in a prior reading remain literal even after travel.

## 7. Integration with the semantic engine

1. Build the existing admitted signals and canonical facts. The supplied scope controls current-date eligibility for earlier-topic context. The consented [Gentle Yesterday Context strip](MHB_GYC_REFLECTION_SURFACE_V0_1.md) stays separate and suppressed during pending rollover.
2. [planDailyReflection](../../script.js#L5201) keeps its requested root, focus, reason, primary and supporting facts, relation, limits and status. [frameDailyReflection](../../script.js#L5311) receives that plan and the temporal context. It adds perspective, whether sleep is paired with energy, and at most one invitation identifier. It never reads unadmitted fields.
3. [Expression](../../script.js#L5454) scopes the leading observation, keeps qualifiers beside the appropriate fact, and preserves literal short quotations. Morning scopes the record so far, Daytime places companions alongside it, Evening permits retrospective review, Night dates the entry and leaves the meaning open. Historical reviews use the existing dated opening and omit current sparse continuity.
4. Existing Thai addressing and tone apply after expression. The engine signs one rendering. Changing a display label never changes the localized declaration used to validate prior v1 provenance.

Implementation discretion includes a narrow question policy. Only supported manual Daytime or Evening plans can ask a question. An admitted uncertain reason, explicit need, private note, insufficient lead or conflict precludes it. Night sparse Auto keeps eligible earlier topics without an invitation to log more. The policy uses semantic fields throughout. Unrelated facts are never searched for reasons to ask or withhold a question.

## 8. Root contracts

The first admitted observation carries the primary perspective. Supporting water, energy, notes and activities retain their own labels and units. The framing layer uses the plan’s relationship to decide whether to join sleep with energy, distinguish the water counter from another drink, explore explicit rest alongside activity or leave a personal observation open. A single fact may read identically across periods. A manual root with no lead still states its own evidence limit.

## 9. Runtime comparisons

Actual English **excerpts** from the original and candidate composers at 19:19, with paragraph breaks collapsed. The synthetic December fixture in §10 is extended with Learning, Thank myself and eight minutes of Notice the breath. The excerpts isolate changed passages. Both runs used identical inputs. The table is evidence for review, not a template library.

| Request | Before | After | Permission and limit |
| --- | --- | --- | --- |
| Hydration | You logged 2,000 ml of water. | Looking back at the water record, the counter shows 2,000 ml. | Morning scopes the counter. Daytime can ask about two separate entries. The counter never proves intake completeness, deficiency or a catch-up obligation. |
| Sleep / Recovery | You logged 4.5 hours of sleep. You rated your energy “Good”. | Looking back at the entry, you logged 4.5 hours of sleep. You rated your energy “Good”. | Pair the reports during Daytime. Keep “Not sure yet” through Night. No inferred event time, readiness or recovery. |
| Load / Activity | A rest day can still include the activities you recorded. | A rest day can still include the activities you recorded. How did those activities fit into a rest day? | Both choices are explicit. No rest claim from a blank, productivity judgment or assumption that activity ended. |
| Drinks | The “Black coffee” entry lists caffeine “Medium” and sweetness “None”. | Looking back at the “Black coffee” entry, you marked caffeine “Medium” and sweetness “None”. | A described entry can invite attention to its attributes during Daytime. Categories remain attached to the beverage without quantities, consumption times or restrictions. |
| Mind | What this means is yours to say. | Looking back on this entry, only you can say what it meant to you. | Feeling and expressed need stay distinct. At Night “Its meaning is yours to leave open.” No emotional trajectory or inferred resolution. |
| Practice Context | The meaning of this practice remains yours. | The meaning of this practice remains yours. Looking back on the practice, what, if anything, stood out? | Timed practice permits a question here. Preserve the separate note feeling, short-practice limit and ownership. No attainment, quality or preparation claim. |
| Auto | You logged 4.5 hours of sleep. | Looking back at the entry, you logged 4.5 hours of sleep. | Follow Sleep while retaining uncertainty, light work and rest. No question or root rotation. |

## 10. Same evidence across periods and Auto compatibility

Synthetic Dec 31, 2026 input includes 2,000 ml water, 4.5 hours sleep, Good energy, Not sure, one black coffee, Light coding / AI-assisted work and Rest day. No mind or practice fields are needed. Each comparison is a separate explicit request in a synthetic fixture, including a separately seeded Jan 1 form. The Orb never copies Dec 31 observations into Jan 1.

| Local request | Selected date | Actual passage |
| --- | --- | --- |
| Dec 31 09:30 | Dec 31 | Your entry so far includes 4.5 hours of sleep. |
| Dec 31 14:30 | Dec 31 | You logged 4.5 hours of sleep. Alongside that sleep entry, you rated your energy “Good”. |
| Dec 31 19:19 | Dec 31 | Looking back at the entry, you logged 4.5 hours of sleep. |
| Dec 31 23:30 | Dec 31 | Here’s a quiet look at your entry for 2026-12-31. |
| Jan 1 00:30 | Dec 31 retained | Let’s look at your entry for 2026-12-31. |
| Jan 1 00:30 | Jan 1 | Here’s a quiet look at your entry for 2027-01-01. |
| May 10 19:19 | Dec 31 pinned | Let’s look at your entry for 2026-12-31. |

All seven keep “You marked the reason as ‘Not sure yet’” and both activity choices. [First eligible attention](../../script.js#L5174) still chooses `sleep_recovery` via `unexplainedEnergy`. Water and coffee stay outside this Auto selection. The earlier human “foundation” wording was already absent at R2-B. Manual Hydration provides the counter perspective. Auto remains `Reflection_Root=auto` with the existing picker source. Practice is excluded. Repeated sleep–energy uncertainty can dominate other observations. This bias remains a qualitative review item.

## 11. Living Orb

| Available request | TH | EN | ZH |
| --- | --- | --- | --- |
| Morning 05:00–12:00 | สำรวจวันนี้ | Reflect so far | 看看目前的记录 |
| Daytime 12:00–17:00 | มองจังหวะวันนี้ | Check in today | 看看今天的节奏 |
| Evening 17:00–21:00 | ทบทวนวันนี้ | Look back on today | 回顾今天 |
| Night 21:00–05:00 | ค่อย ๆ ทบทวน | Reflect gently | 轻轻回顾 |
| Earlier selected date | ทบทวนวันที่เลือก | Reflect on this date | 回顾所选日期 |

[Presentation](../../script.js#L7526) uses separate `dailyOrb` keys. The localized accessible description names the action, requested root and ISO date. The date stays visible beside Night and historical actions. Future and unresolved cases show a disabled action and explanation. Dated help avoids current-day wording. Loading, empty Save guidance and dated Save wording use scope-safe copy. The generation message has status semantics. The passive invitation sits outside a live region. When disabling the focused Orb drops keyboard focus to the body, reveal focuses the reading status if the reader is still on Reflection.

The approved labels all fit the tested native button. “Check in today” is broader than the Thai and Chinese focus on the day's rhythm. Check whether users expect data entry in English before considering “Reflect now”. No trial label was changed. Balanced wrapping retains the original size, gradient and pulse.

## 12. Generation and persistence

- On entry, date selection, picker change, clearing, invalidation, visible resume, pageshow, window focus and the existing minute callback, refresh the available action as appropriate. Hidden pages can miss a tick. The activation sample still wins. A clock-only refresh never composes, changes the signed source or writes a draft.
- The original 850 ms presentation delay, or 120 ms with reduced motion, holds already-composed text and the request invitation. A changed date, root, affected source, retained draft replacement or cancelled request cannot publish over a different owner. A period boundary alone leaves the pending words intact.
- A matching reading hides the button. A picker change shows the earlier root with its original words and offers the applicable new invitation. Language, Profile, theme, later Save and reload leave signed text intact. Existing post-generation dated draft persistence remains part of the explicit request. Save to Daily Log stays separate.
- Existing [grouped source signatures](../../script.js#L5819), practice coverage, failed-write protections and peer invalidation remain. Unknown, human-edited and restored historical words retain their previous protections. No guessed observation period, migration, new key or structured time field. A reload follows the normal local-date loader. An interrupted timer cannot resume on a discarded page.
- The v1 envelope still contains version, kind, root, language, source, text and display. The same signed reading supplies the preview, stored Daily Log and Reflections worksheet. The Daily_Log and Reflections projections keep `Reflection_Root`, `Reflection_Root_Label`, `Reflection_Root_Source` and `Reflection_Root_Declaration`. No new Excel columns or change to the eight-sheet projection.

## 13. Verification

| Check | Observed result |
| --- | --- |
| `node --test --test-name-pattern=R3-B tests/dailyReflectionInvalidation.test.js tests/temporalReflection.test.js` | 15/15 new tests passed. The two original failure cases are included. |
| `node --test tests/dailyReflectionInvalidation.test.js tests/semanticReflection.test.js tests/temporalReflection.test.js` | 74/74 passed locally and independently under Asia/Bangkok, America/New_York and America/Los_Angeles. |
| `node --test tests/*.test.js tests/*.test.mjs` | 304/304 passed. Also passed 304/304 with `--test-concurrency=1`. All these final runs had zero failures, cancellations, skips and todo. |
| [Temporal tests](../../tests/temporalReflection.test.js) | 1,440 wall minutes split 420 / 300 / 240 / 480. Calendar boundaries, invalid samples, leap day, DST skip/repeat and one instant in two zones. 84 rich and 84 sparse current cases plus 42 historical cases compare semantic facts and rendered output. |
| [Lifecycle tests](../../tests/dailyReflectionInvalidation.test.js) | Direct, pointer and key paths, stale label, pulse across periods and midnight, both Save decisions, interrupted and ambiguous owners, clock reversal, sparse Night, pending GYC suppression, failed writes, profile/locale change, replay, provenance and in-memory worksheet projections. |
| Headless Chrome 159.0.8154.113 | 18/18 combinations at 320, 390 and 1280 CSS px × TH/EN/ZH × light/dark. Touch emulation on narrow viewports, keyboard Enter on desktop. Dark cases used reduced motion. Checked all five action names, text bounds within the button, at most two lines, target ≥44 px, no horizontal page overflow, keyboard focus on reveal and no clock-only localStorage writes. |
| Chrome workflows | Auto and manual generation, previous root labeling, save and restore, 8 → 18 minute practice change with explicit regeneration, peer-tab invalidation, language change before Save and in-memory workbook projection. Browser harness used disposable contexts, synthetic fixtures and a loopback shell allowlist. |

One intermediate parallel suite run reported only a failed `semanticReflection.test.js` process with no assertion diagnostic. Its isolated 14 tests, subsequent full runs, focused timezone runs and serial suite passed. The cause was not established. The two date regressions, the synthetic event harness failure and the unreadable-draft button-state failure each had a concrete reproduction and correction.

## 14. Natural PWA upgrade

The isolated server first served the original shell from the committed checkpoint. A controlled client generated a synthetic water reading and saved it. With the current notice ID acknowledged, the v0.1.29 candidate installed alongside v0.1.28. The old client continued serving the old runtime while the candidate waited and the update notice appeared. Closing the old client allowed normal activation. Reopening showed v0.1.29 alone. No forced activation, storage clearing or user browser profile.

Two offline reloads preserved the entire synthetic localStorage snapshot including language, theme, notice acknowledgment, saved log, dated draft and v1 provenance. Offline generation produced “So far, you’ve logged 500 ml of water.” A direct offline activation after midnight gave “Let’s look at your entry for 2026-12-31.” The earlier saved row remained intact and the Save decision remained pending.

## 15. Limitations and release assessment

- Automated Chrome and synthetic clocks cannot establish physical Safari, standalone PWA or VoiceOver behavior. Desktop and mobile checks used standard text sizing. Device font scaling, actual overnight suspension, native speech and human judgments of tone remain open.
- In-memory worksheet transport verifies projected rows and metadata. Native Excel interoperability was not exercised. No personal records, personal workbooks or external master template were accessed. Legacy Reminder and Tomorrow Focus alignment remain release-qualification concerns.
- The [release protocol](../MHB_RELEASE_COMMUNICATION_PROTOCOL.md) classifies this as a **Product Update candidate**. People see a changing invitation, date-aware wording and pauses for uncertain dates. No new user setup, permissions or data collection. Recommend one reviewed announcement with the eventual milestone. No new announcement now. Keep [existing notice and acknowledgment](MHB_GENTLE_UPDATE_NOTICE_V0_1.md) `gentle-yesterday-context-introduction` in TH/EN/ZH. No new release copy or product version. v2.6 — In Tune with Life remains conditional on R4, qualification, Human UAT and pnat approval.

## 16. Physical iPhone UAT still required

- [ ] In Safari and separately in the installed PWA, check small screens, larger text, both appearances, Thai marks, Chinese wrapping and each localized action. Test default and reduced motion.
- [ ] With VoiceOver, follow picker → help → previous words if present → invitation, root and date → generation → reading → Clear / Save. Check focus without repeated announcements on a period change.
- [ ] Suspend across a boundary and midnight with a synthetic draft. Verify dated review, GYC suppression, keep and Use Today on separate runs, interrupted generation and return from a clock correction.
- [ ] Switch root and language, save later, change practice, explicitly regenerate and restore. Confirm the previous words and metadata remain bound.
- [ ] Let the installed worker update naturally, reopen offline twice and generate offline. Check synthetic log, draft, preferences and notice acknowledgment.

## 17. R4 handoff

Review the seven same-evidence comparisons with pnat and NuTuenSai. Prioritize overlap between the rhythm greeting, root opening, optional question and Thai tone ending. Check quiet Night and historical copy with irregular schedules, uncertainty and private quotations. Keep the pressure-free fallback, signed text and locale-independent facts as acceptance constraints. Any Auto reprioritization, Practice consent, structured observation history, compact Daily repeat action or distinct saved rendering needs a separate decision. No change to Overview, scheduling, notifications, telemetry or model integration.
