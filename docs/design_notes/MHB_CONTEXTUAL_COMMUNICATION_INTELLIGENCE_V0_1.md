# Contextual Communication Intelligence v0.1

**R4 · Local implementation ready for human review.** Release Qualification remains open, especially the legacy guidance described in [section 11](#11-legacy-excel-communication-audit).

## 1. Verified baseline

Clean local main at `a7428280902071fbd4d4970c29b07d736d510a8c` (R3-B), three commits above tracking ref `origin/main` at `8351dec`. R3-A is `8d535fd` and R2-B is `08d7e42`. Node v24.14.1 passed 304/304 before edits. Product v2.5 — Back to Balance, shell v0.1.29, active TH/EN/ZH notice `gentle-yesterday-context-introduction`.

## 2. R4-A discovery before implementation

I exercised the original composer using synthetic rich and blank entries at 09:30, 14:30, 19:19 and 23:30 across seven requests and three languages (168 readings), plus the six Thai tone states. The facts were usually correct. The order and amount of explanation made them harder to hear.

- At 19:19 a manual reading started with “We can begin gently”, announced what NuTuenSai would “begin with”, then looked back. A blank manual entry spent two paragraphs introducing one limitation. The Thai greeting joined the honorific to the greeting and repeated วันนี้.
- A water amount and one separate coffee took three statements and often a generic question. Practice could get a duration limit, an ownership statement, a question and a tone sign-off together. Some questions assumed the person wanted to explain rest or find significance.
- English “Both can be true” could suggest a contradiction. Thai and Chinese allowed coexistence more directly. Energy Cause belongs beside perceived energy. English and Thai note choices were enumerated with repeated “you chose”. A name-only body relied on editing finished Thai prose to remove พี่.
- Concise added a paragraph. Gentle could follow a personal note with a generic self-care instruction. A historical Thai closing depended on replacing วันนี้ after composition. Rephrasing after quotation creates needless risk even when common quoted forms are protected.
- The separate Reminder and Tomorrow Focus paths can make stronger claims than the signed reading. They require a release decision outside this communication change.

## 3. Communication policy recorded before runtime edits

Use the framed plan as the sole authority for meaning. Leave admission, first-eligible attention, qualifiers, root declarations, dates, signatures, quotation limits and persisted artifacts untouched. Start with the subject or its evidence limit. Group a related pair, keep the person's words and uncertainty intact, and attach the necessary boundary once. One time perspective per passage is enough. Use one date anchor for historical or Night requests. Earlier topics may stay as context in sparse current Auto without a request to log more.

Apply Thai address once, before authored content. Use the existing Thai preference to shape Daily phrasing and concision. Show a fixed synthetic Daily voice sample alongside the unchanged Overview ending in Profile. English and Chinese retain their own natural expression independent of Thai preference. Treat a permitted invitation as optional. Omit it when the relationship already speaks for itself or another boundary needs the last word. Never inspect the person's prose for emotional cues. Preserve human interpretation.

## 4. Implemented architecture

[buildReflection](../../script.js#L9314) keeps the [R2-B engine](MHB_SEMANTIC_REFLECTION_ENGINE_V0_1.md) and [R3-B temporal permissions](MHB_TEMPORAL_REFLECTION_INTELLIGENCE_V0_1.md) in sequence. The only inputs to [expressDailyPlan](../../script.js#L5410) are that framed plan and a small voice value. Translation keys, option labels and number formatting remain local. A regression disables the form, signal builder and planner during rendering and compares the resulting text against normal generation.

The renderer groups compatible primary observations, attaches the first companion where the relationship warrants it, then expresses any remaining companion and limit. Sleep with energy consumes the energy item once. The user's attribution and explicit uncertainty stay in the same paragraph. Each drink retains its own descriptors. Water and a companion beverage can be distinguished in two short statements. An optional question must pass both R3-B permission and the narrower communication rule.

The previous greeting, root announcement and closing are no longer wrapped around each reading. The generic return-after-gap introduction is omitted from new Daily prose. Existing signal calculations, earlier-topic eligibility and prior artifacts remain intact. Original root opening and Auto declaration strings remain available for exact v1 metadata validation. No rewriting or deduplication pass runs over a completed quotation.

Scope follows [R1](MHB_CONTEXTUAL_REFLECTION_INTELLIGENCE_ARCHITECTURE_V0_1.md), [R2-A](MHB_REFLECTION_INTEGRITY_FOUNDATION_V0_1.md), the [read-only contract](MHB_READ_ONLY_REFLECTION_CONTRACT_V0_1.md) and [invalidation policy](MHB_DAILY_REFLECTION_INVALIDATION_V0_1.md). The signed text has one owner and one rendering across display, local Daily Log and the Reflections worksheet. The same single water fact can yield identical Auto and Hydration prose. The two request identities still differ. Switching the picker alone retains Auto. Completing a manual press binds the new declaration even when the text is identical.

## 5. Root-specific communication

| Intention | Composition rule | Restraint |
| --- | --- | --- |
| Hydration | Lead with the recorded amount. Distinguish another drink or contextual activity. | Sweat alone supplies no water target. A separate beverage may invite attention only in Daytime. |
| Sleep / Recovery | Pair duration or category with the person's energy rating. Keep possible causes and “Not sure yet” distinct and adjacent. | No forced mismatch, recovery judgment, readiness, event time or inferred explanation. |
| Load / Activity | Acknowledge recorded activity together with explicit rest, preserving run details and app-owned classifications when admitted. | An Evening question about the meaning of rest is optional. Missing activity carries no rest or Light Load claim. |
| Drinks | Attributes stay attached to their beverage. Express water separately when supported. | No inferred quantities, consumption times or forced question about attributes. |
| Mind | Pair feeling and need. Retain overall mood as a separate perspective when present. Leave meaning with the author. | Quote only an admitted complete short manual note. Acknowledge presence otherwise. No inferred intent or demand for closure. |
| Practice | Duration, type and any separate companion precede the applicable duration and ownership limits. | No extra question after those limits. Explicit none, note-only and insufficient entries keep their own meanings. |
| Auto | Voice the selected internal focus and its admitted companions. No additional question. | Keep requested Auto and exclude Practice. An earlier topic cannot supply a current observation. |

A sparse manual entry identifies its topic and states the evidence limit. A conflict also identifies disagreement. One dated heading is permitted for historical or Night readings. The renderer does not fill empty roles. Concise and Data-first omit optional questions. The other voices can use the two eligible relationship questions. An uncertain cause, need, private note, conflicting lead, historical date or quiet Night retains R3-B suppression.

## 6. Temporal refinement

Keep the [R3-A ownership model](MHB_TEMPORAL_CONTEXT_ARCHITECTURE_V0_1.md), all R3-B Orb labels, colors, presentation timing and request safeguards. The device clock at activation supplies the perspective. The form date owns the observations. Keep the adjacent ISO label in TH, EN and ZH because it is exactly the date a user can compare against the workbook during rollover or travel. A localized date inside the Orb would compete with the invitation. The finished reading uses at most one system date anchor.

Actual English Sleep passages from the same entry follow. Subsequent uncertainty and coexistence language remains unchanged. In the final row a later explicit request reviews the earlier entry.

| Local request | Passage |
| --- | --- |
| Morning 05:00–11:59, sampled 09:30 | So far, you’ve logged 4.5 hours of sleep and rated your energy “Good”. |
| Daytime 12:00–16:59, sampled 14:30 | Alongside 4.5 hours of sleep, you rated your energy “Good”. |
| Evening 17:00–20:59, sampled 19:19 | Looking back, you recorded 4.5 hours of sleep and rated your energy “Good”. |
| Night 21:00–04:59, sampled 23:30 | A quiet look at 2026-12-31 |
| Jan 1 00:30 with Dec 31 retained | Your entry for 2026-12-31 |

The same Night classification spans midnight without extending the date. A period transition cannot invalidate a signed reading or rotate Auto. The [consented GYC strip](MHB_GYC_REFLECTION_SURFACE_V0_1.md) and [Living Overview](MHB_LIVING_OVERVIEW_PERIOD_REFLECTION_COMPOSER_V0_1.md) keep their independent sources, lookbacks and refresh behavior.

## 7. Addressing and tone

The repository implements address normalization in `normalizeUserIntentionAddressStyle`, `normalizeUserIntentionProfile` and `formatUserAddress`. See the [alignment bridge](USER_INTENTION_ALIGNMENT_BRIDGE.md) and [Profile workbook contract](USER_INTENTION_PROFILE_EXCEL_BRIDGE_CONTRACT.md). [dailyVoice](../../script.js#L4639) reuses that formatter. Senior, polite and name-only yield พี่ เมฆ, คุณ เมฆ and เมฆ for the synthetic name. An absent name retains พี่. The address is placed once outside quotations. The body needs no hard-coded senior pronoun. No new Profile value, storage key or schema.

The [previous tone policy](MHB_REFLECTION_TONE_POLICY_DISCOVERY_V0_1.md) and [preview contract](MHB_REFLECTION_TONE_PREVIEW_SCOPE_CLARITY_V0_1.md) promised Thai endings. R4 changes the scope within **new Thai Daily readings**. [Profile preview](../../script.js#L4893) uses the real renderer with a fixed, explicitly synthetic 500 ml example and no form access. The second sample still comes from Overview’s own Thai closing helper. The separately labeled greeting still previews address. English and Chinese explain the Thai scope and ignore the preference in their readings. An extension to either language would require a new product decision.

| Thai choice | Actual start of the same synthetic evening Auto passage | Effect |
| --- | --- | --- |
| Default | คุณ เมฆ เมื่อมองย้อนกลับไป นอน 4.5 ชั่วโมง | Direct observation |
| Gentle | คุณ เมฆคะ เมื่อมองย้อนกลับไป นอน 4.5 ชั่วโมง | Softer address and sentence particles |
| Concise | คุณ เมฆ ย้อนดูวันนี้ นอน 4.5 ชั่วโมง · พลังงาน “ดี” · สาเหตุ “ยังไม่แน่ใจ” | Short clauses preserve the reason and the recorded choices |
| Data-first | คุณ เมฆ สรุปจากบันทึก นอน 4.5 ชั่วโมง · พลังงาน “ดี” | Put values together and retain the qualifier in prose |
| Friendly | คุณ เมฆ เมื่อมองย้อนกลับไป เราเห็นว่า | Shared reading without invented reassurance |
| Mindful | คุณ เมฆ เมื่อมองย้อนกลับไป สิ่งที่สังเกตได้คือ | Observation without a spiritual assessment |

Short, sparse or protected passages can legitimately coincide across choices. This is deliberate. The goal is appropriate expression, without six mandatory variants for every fact.

## 8. Multilingual decisions

The examples use the same 19:19 Sleep plan. These are whole signed runtime readings. Thai uses the synthetic polite name. Chinese uses native punctuation without inserted English sentence spaces. English keeps a single grammatical pair. No native-speaker acceptance is claimed.

**TH**

> คุณ เมฆ เมื่อมองย้อนกลับไป นอน 4.5 ชั่วโมง และเลือกระดับพลังงานว่า “ดี” ส่วนสาเหตุ เลือกไว้ว่า “ยังไม่แน่ใจ” ทั้งสองอย่างอยู่ด้วยกันได้ โดยไม่ต้องรีบหาคำอธิบายค่ะ 🩵

**EN**

> Looking back, you recorded 4.5 hours of sleep and rated your energy “Good”. You marked the reason for that energy as “Not sure yet”. The two can go together without needing an explanation. 🩵

**ZH**

> 回看记录，睡眠时长为 4.5 小时，精力评价是“好”。至于原因，你选了“还不确定”。两项记录可以并存，不必急着解释。 🩵

## 9. Actual before and after

The synthetic entry adds a 2,000 ml counter, one black coffee with medium caffeine and no sweetness, light coding, explicit rest, Learning, Thank myself and eight minutes of breath awareness to the sleep fixture. These are captured English readings from `a742828` and this candidate. Paragraph breaks are collapsed for comparison. No personal record or private quotation was used.

### Auto

**Before**

Hello. We can begin gently with what you recorded today. Looking back at the entry, you logged 4.5 hours of sleep. You rated your energy “Good”. You marked the reason as “Not sure yet”. Both can be true without needing an explanation. Your activity choices include “Light coding / AI-assisted work” and “Rest day”. 🩵

**After**

Looking back, you recorded 4.5 hours of sleep and rated your energy “Good”. You marked the reason for that energy as “Not sure yet”. The two can go together without needing an explanation. You also recorded “Light coding / AI-assisted work” and “Rest day”. 🩵

### Hydration

**Before**

Hello. We can begin gently with what you recorded today. This round, NuTuenSai will begin with water. Looking back at the water record, the counter shows 2,000 ml. You logged “Black coffee” as a drink. The water amount and drink entry are recorded separately. What stands out about those two entries? 🩵

**After**

Looking back, you logged 2,000 ml of water. “Black coffee” has its own entry. 🩵

### Sleep / Recovery

**Before**

Hello. We can begin gently with what you recorded today. This round, NuTuenSai will begin with sleep and rest. Looking back at the entry, you logged 4.5 hours of sleep. You rated your energy “Good”. You marked the reason as “Not sure yet”. Both can be true without needing an explanation. 🩵

**After**

Looking back, you recorded 4.5 hours of sleep and rated your energy “Good”. You marked the reason for that energy as “Not sure yet”. The two can go together without needing an explanation. 🩵

### Load / Activity

**Before**

Hello. We can begin gently with what you recorded today. This round, NuTuenSai will begin with activity. Looking back at your activity record, you chose “Light coding / AI-assisted work” and “Rest day”. A rest day can still include the activities you recorded. How did those activities fit into a rest day? 🩵

**After**

Looking back, you recorded “Light coding / AI-assisted work” and “Rest day” together. A rest day can include activity. If you’d like to reflect on it, what did a rest day mean to you? 🩵

### Drinks

**Before**

Hello. We can begin gently with what you recorded today. This round, NuTuenSai will begin with drinks, caffeine, and sweetness. Looking back at the “Black coffee” entry, you marked caffeine “Medium” and sweetness “None”. You logged 2,000 ml of water. The water amount and drink entry are recorded separately. 🩵

**After**

Looking back at the “Black coffee” entry, you marked caffeine “Medium” and sweetness “None”. Water was logged separately at 2,000 ml. 🩵

### Mind

**Before**

Hello. We can begin gently with what you recorded today. This round, NuTuenSai will begin with what you recorded about your inner state. For the feeling in your Mind Note, you chose “Learning”. For what you need, you chose “Thank myself”. Looking back on this entry, only you can say what it meant to you. 🩵

**After**

Looking back at your Mind Note, you chose “Learning” for the feeling and “Thank myself” for what you need. What this means is yours to say. 🩵

### Practice Context

**Before**

Hello. We can begin gently with what you recorded today. This round, NuTuenSai will begin with practice and self-care. You recorded “Notice the breath” for 8 minutes. For the feeling in your Mind Note, you chose “Learning”. A short practice can stand on its own. The meaning of this practice remains yours. Looking back on the practice, what, if anything, stood out? 🩵

**After**

Looking back, you recorded 8 minutes of “Notice the breath”. You marked the feeling in your Mind Note as “Learning”. A short practice needs no comparison with a target. Only you can say what the practice meant to you. 🩵

## 10. Auto priority review

The [first-eligible order](../../script.js#L5012) is unchanged. The reason in the example is `unexplainedEnergy`. Acknowledging Good and Not sure together with 4.5 hours avoids guessing why the person's report differs from an expectation. It also means an explicit Mind need can remain outside the Auto paragraph across every period. Changing water from 2,000 to 500 ml, adding a note and increasing practice to 18 minutes left that Auto text identical at the same time. Removing the explicit unknown from the synthetic fixture let `expressedNeed` lead. This comparison tests sensitivity to recorded facts. It is not a recommendation to change an answer.

Keep the manual picker as the current way to redirect attention. Review any different tie policy separately with pnat, using repeated synthetic entries and preserving uncertainty. No rotation, tracking, inference, Practice consent or persisted internal focus.

## 11. Legacy Excel communication audit

**Release Qualification decision required.** The two legacy fields can give guidance inconsistent with the signed reading. The mismatch also matters inside the app. The independent NuTuenSai note uses `getMindfulReminder()` when the UI refreshes. R4 leaves its wording, eligibility, storage and export behavior unchanged.

| Path | Actual source and timing |
| --- | --- |
| [Row construction](../../script.js#L9364) | `buildDailyLogRow` runs `buildSignals({forReflection:true})` on the current form. This has evidence filtering but no framed plan, request tone or frozen generation language. It reads the existing generated text and bound root separately for Reflection Save. |
| [Reminder](../../script.js#L9188) | `getMindfulReminder` uses the empty-message branch when `hasReflectionInput` is false. Prioritized rules use sleep, load, perceived energy and causes, drinks, hydration flags, mind choices and activity summaries. Practice alone does not set that flag. |
| [Tomorrow Focus](../../script.js#L9346) | A blank when the same flag is false. Otherwise priority includes sleep plus load, energy context, rest preference, hydration ranges, activity/load focus, caffeine, recovery, sweetness and a generic steady fallback. The label “tomorrow” has no selected-date review guard. |
| [Merge](../../script.js#L9475) and [Save](../../script.js#L10162) | A new row can contain both fields before any signed reflection. A later signals-only or Mind Note merge preserves the prior reflection layer, including these fields. A valid Reflection Save can recompute them with newer form data or a different active locale while the signed text remains frozen. Invalidation safeguards can preserve the previous layer. |
| [Workbook projection](../../script.js#L10302) | Daily_Log includes `Tomorrow_Focus`, `NuTuenSai_Reminder` and root metadata. Reflections contains the signed `Reflection_Text` and root metadata. Known-text localization has separate mappings for legacy values. No change to headers, prior text, import, stored keys or workbook shape. |

### Reproduction evidence

- For the rich work-and-rest fixture, the signed Auto reading used sleep and energy. The independent reminder said “Today's activity load may ask for steadier hydration than a rest day. Sip gradually rather than rushing the number.” Tomorrow Focus said “Let hydration follow the day's load gently, without rushing it all at once.” These statements apply a derived water expectation and a rest-day comparison despite explicit rest. They go beyond the signed reading's evidence boundary.
- With 4.5 hours alone, Tomorrow Focus said “Recovery first, then see how ready the body feels.” A duration alone cannot support a readiness recommendation. In a separate regression, saving a change from 4.5 to 8 hours cleared the affected preview while preserving both earlier legacy strings on the row and in Daily_Log.
- An eight-minute practice-only entry could produce a meaningful manual Practice reflection, a blank Tomorrow Focus and the reminder “Welcome back. There is not much recorded for today yet. Add only what feels true enough, then return when ready.” That prompt can be inappropriate on a historical entry or at Night.

The saved words have historical ownership. A release fix must distinguish preserving older artifacts from generating new guidance. Evaluate retaining both columns while limiting newly generated content to admitted, date-safe observations, or leaving new values empty when the intended meaning cannot be supported. Either changes downstream expectations. Decide UI scope, partial-save behavior, workbook compatibility and localization before implementing. Do not backfill prior rows.

## 12. Regression and browser verification

Synthetic fixtures only. No personal data, external template or native workbook was opened.

| Verification | Result |
| --- | --- |
| New R4 tests | 9/9 across [communication](../../tests/contextualCommunication.test.js) and [generation / workbook](../../tests/dailyReflectionInvalidation.test.js) tests |
| Focused set | 87/87 in each of Asia/Bangkok, America/New_York and America/Los_Angeles. Includes semantic, temporal, contextual communication, invalidation and Profile capability suites. |
| Serial | `node --test --test-concurrency=1 tests/*.test.js tests/*.test.mjs` passed 313/313 |
| Parallel | Six successive `node --test --test-reporter=tap tests/*.test.js tests/*.test.mjs` runs each passed 313/313. Zero failed, skipped, cancelled or todo in these final runs. |
| Isolated | Five candidate and five original checkpoint runs of the semantic suite passed 14/14 each. |
| Static | `node --check script.js` and `git diff --check` passed. |

The R4 rich Thai matrix covers 3 addressing choices × 6 tone states × 7 roots × 5 contexts = 630 comparisons with the same semantic reference. Each checks replay, date ownership, selected facts, uncertainty and address use. R3-B's matrix continues to cover 84 rich and 84 sparse current readings plus 42 dated readings. Additional fixtures cover explicit zero, conflict, private/long/multiline notes, legacy fallbacks, channel isolation, failed writes, practice changes, peer saves and temporal boundaries. Manual quotes still require at most 90 JavaScript string units, a single line without curly double quotes and the owning manual topic. Long notes are acknowledged whole without excerpts.

The first communication pass exposed ten old expectations, including literal greeting/closing text, question wording, sparse wording and the assumption that every new root must have different words. Updated checks verify the new phrasing, preserve actual topic and uncertainty checks, compare the frozen prior reading with the next requested voice, and distinguish equal-text provenance from genuinely different leads. The temporal comparison strips only a date heading, since the first paragraph now contains evidence.

**Earlier process failure remains unexplained.** A temporary copy of the committed R3-B semantic, temporal and lifecycle tests initially lacked `index.html`. Five parallel attempts reported that missing fixture in the read-only test. Adding the committed HTML corrected the harness. Eight subsequent runs at concurrency three passed 74/74 each. That setup error is distinct from the previously unexplained semantic process exit. The repeated isolated, serial and parallel runs did not reproduce the latter. No assertion was disabled or failing process counted as passing.

### Communication review criteria

Check that each statement can be located in the framed plan, the selected topic leads, the relationship reads as a whole, and unknowns remain explicit. Review for one time perspective, a natural address, minimal repetition, equivalent limits across languages and room to leave meaning open. Concision is useful only when it preserves evidence. A shorter output alone cannot pass these checks. Naturalness and perceived pressure require human judgment.

### Automated browser evidence

Headless Chrome 159.0.8154.113 passed 18/18 combinations of 320, 390 and 1280 CSS px, TH/EN/ZH and light/dark in isolated browser contexts. The harness used a loopback allowlist of shell assets and synthetic localStorage. Narrow cases used touch emulation. Desktop used keyboard Enter and checked status focus. All five invitations had the expected accessible button name, a target at least 44 px wide and at most two lines at standard sizing. Dark cases used reduced motion. Clock-only invitation checks observed zero localStorage writes.

The runs covered manual generation, switching to a previous-reading state, practice 8 → 18 minutes, explicit regeneration, saving, reload, restoration, Auto and in-memory eight-sheet Excel projection. Separate tabs exercised peer invalidation and a language change before Save. Changing Profile from polite Gentle to name-only Concise left the existing text intact. Explicit regeneration changed Thai wording and preserved English/Chinese text. At 125% root text size the reading and page had no horizontal overflow. The enlarged historical button contained its label, and a new post-midnight press reviewed Dec 31 while Save remained pending. This is CSS text enlargement, independent of iOS Dynamic Type.

## 13. PWA verification

Shell v0.1.29 → v0.1.30. A controlled original client held a saved synthetic reading, dated draft, v1 provenance and active notice acknowledgment. The candidate waited while both caches existed, with the original code still running. Closing the old client allowed natural activation. Reopening left only v0.1.30. Two offline reloads preserved the complete localStorage snapshot and prior provenance. New offline Hydration began “So far, you’ve logged 500 ml of water.” A direct offline activation after midnight returned “Your entry for 2026-12-31” and preserved the old saved row. No forced activation, reset or personal browser profile.

## 14. Known limitations

No native-speaker validation, physical Safari, installed iPhone PWA, VoiceOver or native Excel acceptance. Existing Auto priority may repeat. Legacy guidance remains outside the signed plan. The historical test-process failure remains open. Date labels use ISO for identification and can feel technical. The current Profile example demonstrates the style on one simple fact. It cannot show every relationship, sparse case or protective omission.

## 15. Physical iPhone UAT checklist

- [ ] Test Safari and the installed PWA separately, in both appearances and with enlarged text. Inspect Thai marks, punctuation, line breaks, quotes and the adjacent historical date.
- [ ] Listen with VoiceOver through picker, previous reading, dated action, generation, result, Clear and Save. Check reduced motion and passive period changes for repeated announcements.
- [ ] Try the three addresses, five explicit tones and Default, including a blank name. Compare Profile examples with new Daily readings and the unchanged Overview closing.
- [ ] Switch language and root before saving. Verify the previous signed reading stays intact. Change practice duration, save the source and explicitly regenerate.
- [ ] Suspend across midnight, keep the previous date, then repeat separately with Use Today. Check the consented strip, corrected clock and earlier artifact.
- [ ] Let the worker activate normally and reopen offline twice. Verify the saved reading, preferences, draft, notice acknowledgment and new offline generation.

## 16. Release Qualification recommendations

1. pnat decides how to handle new Reminder and Tomorrow Focus guidance. Qualify both partial and full saves, mixed-language export, historical dates and native Excel round trips in a synthetic workbook.
2. NuTuenSai and fluent TH/EN/ZH reviewers assess the comparisons, optional questions, sparse responses, explicit uncertainty, Thai register and date presentation. Recheck accessibility and physical PWA behavior with the owner.
3. Repeat the release suite with process diagnostics if the earlier failure recurs. Keep the original exit evidence. Do not trade these gates for a target date.

Under the [release protocol](../MHB_RELEASE_COMMUNICATION_PROTOCOL.md), this is a **Product Update candidate**. New Daily communication and the Thai Profile preview are user-facing. No new setup, data migration, permissions or external inference. Retain v2.5 — Back to Balance and [existing acknowledgment behavior](MHB_GENTLE_UPDATE_NOTICE_V0_1.md) for `gentle-yesterday-context-introduction` in TH/EN/ZH. Recommend one combined localized announcement during Public Release Preparation following qualification. The proposed v2.6 — In Tune with Life and the separate New Year 2027 card remain unimplemented and subject to Human Owner approval.

**READY FOR HUMAN REVIEW — R4 IMPLEMENTATION.** pnat is Human Decision Owner. NuTuenSai reviews architecture, UX and alignment. Codex implemented and verified the local candidate. Public release approval remains pending.
