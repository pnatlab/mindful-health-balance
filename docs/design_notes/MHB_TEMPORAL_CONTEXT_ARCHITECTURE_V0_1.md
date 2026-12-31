# MHB Temporal Context Architecture & Living Orb Design v0.1

**R3-A · READY FOR HUMAN REVIEW — DESIGN ONLY**

pnat is the Human Decision Owner. NuTuenSai reviews architecture, UX, language and alignment. Codex performed discovery and synthetic checks. This note proposes decisions for R3-B. Sections 2–3 describe the verified baseline. Sections 12–13 distinguish measured results from authored candidates and future tests.

## 1. Executive summary

**The selected date owns the reading. The Orb press sets its point of view.** At 00:30 on January 2, a January 1 form can still be read as a January 1 entry. It gets a date, with no claim about when the person drank, slept, worked or practiced. A January 2 form can receive a quiet Night reading without borrowing January 1.

Trial four local periods and a date-only fallback. Keep the R2-B decision about what deserves attention. Give its existing plan one small framing decision about how far to look, which relationship to foreground and whether an optional question is appropriate. Freeze that decision into the one visible reading on explicit activation. A later clock change can update an available invitation. It cannot change a reading, its ownership or its eligibility to be saved.

Review the [Orb labels](#9-living-orb-experience-design), [28 examples](#28-authored-root-by-period-examples) and [owner decisions](#16-human-owner-approval-gates) together.

The most important implementation work is at the date boundary. A newly accurate label beside an old cached date could still produce a misleading reading. Resolve the date and the invitation together, then have the request verify its own scope. No persisted timestamp, new setting, time-derived score or background generation is needed.

## 2. Verified repository baseline

| Check | Observed before changes |
| --- | --- |
| Checkout | `apps/mindful-health-balance`, clean `main`, one ahead and zero behind the local tracking ref |
| HEAD | `08d7e42116f02e2f96df776d129a47f413a0c23d` · R2-B |
| Local `origin/main` | `8351dec9b11be2de40bccf6534cd754958333141` · R2-A, preceded by `cbcaa22` · R1 |
| Identity | v2.5 — Back to Balance, [shell v0.1.28](../../sw.js#L2), [active notice](../../script.js#L57) `gentle-yesterday-context-introduction` in TH/EN/ZH |
| Node v24.14.1 | `node --test tests/*.test.js tests/*.test.mjs` passed 289/289, zero failed, skipped, cancelled or todo |

No discrepancies. The remote comparison uses the local tracking ref. No synchronization, staging or publication. No personal records, browser profile or workbook were needed.

## 3. Existing temporal and generation architecture

The [R1 proposal](MHB_CONTEXTUAL_REFLECTION_INTELLIGENCE_ARCHITECTURE_V0_1.md#6-four-periods-as-a-reading-context) anticipated a clock snapshot. The [R2-A integrity record](MHB_REFLECTION_INTEGRITY_FOUNDATION_V0_1.md), [R2-B engine](MHB_SEMANTIC_REFLECTION_ENGINE_V0_1.md), [invalidation contract](MHB_DAILY_REFLECTION_INVALIDATION_V0_1.md) and [read-only contract](MHB_READ_ONLY_REFLECTION_CONTRACT_V0_1.md) now establish the working boundary. R2-A supersedes the earlier two-rendering description. References below use the R2-B checkout.

| Verified path | What matters for the design |
| --- | --- |
| [Local date](../../script.js#L3817), [header](../../index.html#L85), [calendar formatting](../../script.js#L5630) | Local calendar components initialize mutable `todayIso`. The form's `appState.date` owns the selected date. The header shows it and can offer Use Today. There is no arbitrary Daily date input. [Validation](../../script.js#L9854) accepts valid ISO labels, including future dates. [formatPeriodDate](../../script.js#L6496) formats an existing label at UTC noon with UTC display, avoiding a travel shift. |
| [Startup and lifecycle](../../script.js#L4033), [minute refresh](../../script.js#L5489), [rollover](../../script.js#L5867) | Visible resume, pageshow, focus, focusin, pointerdown and keydown can refresh the date. The minute callback checks local date on Reflection and Overview independently. Automatic theme uses 07:00/19:00. Today's decorative sun/moon uses 05:00/19:00. Neither sets the Daily reading period. |
| [Date switch](../../script.js#L5799), [Save preparation](../../script.js#L5907) | A clean following form may load the new date. A dirty or generating form can leave the old date selected and defer a decision until Save. Explicitly retained forms stay pinned. A differing destination draft requires review and interrupts Save. An unreadable destination blocks transition. Selecting a date alone does not persist a destination draft. |
| [Signals](../../script.js#L8444), [plan](../../script.js#L5131), [expression](../../script.js#L5334) | Admission assigns `recordDate` and `current` by comparing against cached `todayIso`. The plan already separates requested root, focus, reason, status, primary, support, relation, boundaries and earlier cue. Non-current dates get a dated [opening](../../script.js#L4668), a Thai closing adjustment and no sparse prior cue. They are not split into past and future. |
| [Orb press](../../script.js#L9092), [composition](../../script.js#L9155) | Request root metadata, grouped source and one signed reading are computed synchronously. The 850 ms pulse, or 120 ms under reduced motion, delays publication. The callback checks the pending object, selected root, date and source. It publishes the captured words and persists the dated draft. No clock snapshot is bound today. |
| [Source](../../script.js#L5674), [peer updates](../../script.js#L5740), [Save](../../script.js#L10003) | Four normalized signal groups, Mind fields and conditional practice signature govern invalidation. Save first resolves rollover, then checks the layer actually saved. A peer log change can retire an affected pending or completed result without merging another form. Clock, theme and navigation are absent from the signature. |
| [Draft restoration](../../script.js#L5498), [explicit restore](../../script.js#L9616) | Startup seeks the local day's draft, then the day's saved inputs unless intentionally cleared. A same-date explicit restore can bring back exact saved words as history. Confirmed latest-row fallback copies inputs into the selected date and can set the picker. It does not transfer another date's reading. An older draft remaining in storage does not imply a general way to reopen it through the current UI. |
| [Localization](../../script.js#L4098), [root metadata](../../script.js#L5372), [v1 validation](../../script.js#L5563) | Static translation and [status rendering](../../script.js#L7335) both assign the button label. Root declarations come from existing opening keys or the Auto preview. Reload validates their exact string values by generation language. Changing those strings for time-aware copy can make a valid older reading lose its recognized provenance. Use separate display keys. |
| [GYC bridge](../../script.js#L5648), [exact predecessor](../../js/yesterdayContext.js#L80), [evaluation](../../js/yesterdayContext.js#L182) | The [consented strip](MHB_GYC_REFLECTION_SURFACE_V0_1.md) uses the selected date, actual local day, pending state and predecessor calendar label. Pending, future or invalid dates suppress it. No replacement date or 24-hour subtraction. Sparse Daily Auto has a separate earlier-topic policy over up to three earlier rows. Keep both boundaries. |
| [Overview refresh](../../script.js#L6537), [eligibility](../../js/livingOverviewEvidence.js), [timeframe contract](MHB_LIVING_OVERVIEW_EVIDENCE_TIMEFRAME_CONTRACT_V0_1.md) | Overview uses local reference date and latest 7/14/30/all eligible saved records. It can discard its transient reading when date, data, focus, locale or personalization changes. Daily keeps the generated artifact. Never reuse Overview's invalidation identity for Daily. |

### Observed edge cases

Synthetic probes used the [actual application helper](../../tests/helpers/syntheticApp.js), controlled dates, fake storage, DOM and callback scheduling. They establish code paths, not frequency on a real device.

* With a December 31 form and the clock advanced to January 1, calling the Orb handler directly before any refresh produced a “today” opening for December 31. Calling the date refresh first produced a pending December 31 form and a dated opening. Normal pointer or keyboard paths often refresh first. A simulated direct handler call demonstrates the missing check at the request boundary. It does not demonstrate a specific VoiceOver failure.
* Moving forward a date with a dirty draft and then back to its original day left `recordingDateDecisionPending` true. Save preparation offered “This draft belongs to 2026-12-31. Today is 2026-12-31.” Test reconciliation before a new press and before Save. Avoid prompting twice for one date.
* With a 23:59 press delayed until 00:30, refresh marked rollover pending. The unchanged request completed under the original date. Choosing keep on Save wrote the exact Auto text under December 31. Choosing Use Today instead left the original dated draft, cleared the reading on the January 1 form and wrote no Daily Log row in that Reflection Save. A fresh reading was required.

## 4. Proposed Temporal Context model

| Concept | Authority and lifetime |
| --- | --- |
| Selected Date | Validated calendar key of the current form, already captured as `source.date`. Authoritative for draft, log, saved reading and workbook. |
| Observation Time | Device-local instant sampled once inside the explicit activation handler, after the busy guard. Derive local date and wall minute from that same sample. Discard the instant once scope and period are known. |
| Generation Time | Composition and reveal are distinct technical moments. Neither chooses semantic time. No completion timestamp required. |
| Event Time | Only an explicit time attached to that observation could establish chronology. [Daily fields](../../js/config/workbookSchema.js#L1) provide amounts, categories and durations without event times for these claims. A run duration, list position, practice length, file timestamp or separate Meal time supplies no such evidence. |
| Save Time | Governs existing Save and rollover safeguards only. A later Save preserves the request's wording or stops if ownership changed. |

**Minimal transient value.** Inputs are the selected date, a valid local sample and the existing rollover state. Reduce them to a small immutable object. Illustrative values for a December 31 evening press are shown below.

```json
{
  "selectedDate": "2026-12-31",
  "localDate": "2026-12-31",
  "scope": "current",
  "period": "evening"
}
```

Require the two dates for normal operation. Scope is one of current, historical, pending, future or unavailable. Only current has a period. An unavailable sample can have a null local date. Invalid ownership blocks generation. A known current date with unavailable wall time can fall back to R2-B date-only framing. Offset, IANA zone, precise minute, elapsed delay, event time and Save time are unnecessary in the plan. The input clock is injectable for testing. Compare valid canonical dates as calendar labels. Never derive local today by slicing a UTC string.

**Integration seam.** Sample once → reconcile the date against that sample → bind the selected form and root → admit evidence using the same date comparison → run the unchanged R2-B choice and contract → attach a frame → localize once → freeze the existing reading. Let `refreshRecordingDate` accept a supplied local day for this path rather than sampling again. Do not pass the clock into `chooseDailyAttention` or `dailyReflectionSource`. During label preview, compute the same scope from read-only inputs without running evidence admission, composition, storage or date mutation.

A frame needs a scope, perspective and optional invitation kind. Period can supply the default perspective. Use existing `plan.current` and `plan.date` as projections of this decision, never a second clock check. Preserve the approved [Thai address and tone scope](MHB_REFLECTION_TONE_POLICY_DISCOVERY_V0_1.md). Date-scope language must cover the opening, question, sparse cue and closing together. No series of seven alternate composers.

## 5. Four-period policy and alternatives

| Local interval | Internal period | Permitted difference on a fresh request |
| --- | --- | --- |
| 05:00 ≤ time < 12:00 | Morning | Establish the scope of the entry so far. Prefer a recorded fact and its limits. Avoid implying the person just woke or has plans. |
| 12:00 ≤ time < 17:00 | Daytime | Bring an admitted pair into view. If useful, invite attention to a specific detail now without assuming the event is happening now. |
| 17:00 ≤ time < 21:00 | Evening | Look back over the selected entry. Offer a retrospective question only where a personal perspective is still open. Avoid a final total or end-of-work assumption. |
| 21:00 ≤ time or time < 05:00 | Night | Anchor the entry to its date and leave it open. Suppress additional tasks, targets and prospective prompts. Never suggest bedtime, catching up or closing the person's day. |

Retain these provisional cuts for a trial. They provide four distinct communication choices with no personal schedule. Use “Afternoon” in English UI for the noon window. A 19:00 cut would agree with the icon but reduce Evening to two hours and turn the 19:19 example into Night. A 22:00 cut delays the quieter treatment with no evidence about actual schedules. Three periods lose the distinction between reviewing an entry and leaving it without a further question. Five periods would duplicate Night. From midnight until 05:00, emphasize the calendar label using the same Night rule. No biological or “previous lived day” offset.

All hours permit partial records. The device clock says nothing about how much of a person's day has passed. If labels read poorly for shift workers, retain a stable Reflect action and use a subordinate local clock cue. No location, schedule questionnaire or new Profile setting.

## 6. Calendar-date and historical ownership

| Situation | Proposed behavior |
| --- | --- |
| Selected date equals a verified local day | Use local wall period even for a date intentionally pinned to that same day. No presumption about the event date beyond its recorded ownership. |
| Jan 2, 00:30, retained Jan 1 | Show Jan 1 beside the action. Generate a date-only review of the Jan 1 entry. No Night wording for Jan 1, no assumed incompleteness and no transfer. |
| Jan 2, 00:30, Jan 2 selected | Night, Jan 2. Use just the Jan 2 form. Never carry yesterday's observations into today's fact set. Independently eligible earlier context stays explicitly earlier. |
| Earlier date by days or months | Same rule as Jan 1. Distinguish a new dated review from opening previously saved words. No clock period, “today”, assumed sequence, remaining-day suggestion or reconstructed original time. |
| Dirty rollover waiting for Save | A visible, valid retained earlier date can be the subject of a **date-only** press, without resolving the Save choice. Bind only to that date and show it explicitly. Keep GYC suppressed. If the owner cannot be established or shown, pause. This is a proposed refinement to R1's blanket deferral, subject to approval. |
| Clean form following Today | Keep existing automatic change of the selected clean form. If the target date or restored picker changes during activation, show the resolved state and require a fresh press. A tap on the old invitation must not silently read the new form. |
| Explicit date change or Use Today | Existing draft safeguards win. A new date cancels pending work and never inherits an earlier reading. Review a conflicting destination before any further save. Do not add a date picker. |
| Selected day ahead of local today | Possible via travel, clock correction or internal setter. No arbitrary future-date picker was found. Existing R2-B treats it as non-current. Prefer a visible date and neutral explanation, pausing new generation until ownership is resolved. Keep saved text accessible and leave existing Save policy intact. |
| Invalid date, failed transition or unreadable destination | Preserve draft and prior words. No period or new generation. Use existing recovery and date controls. Never choose the latest saved row as a substitute. |
| Timezone or device correction | Read fresh local components on resume and activation. A date difference uses the rollover safeguards. A same-date hour change can affect the next invitation only. When a following pending form again matches today, retire just the obsolete pending choice after verifying identity. Preserve pinned intent. |
| DST skip or repeat | Match the displayed local time once. No replay of skipped hours, duplicate entry, constructed event order or assumption that a day lasts 24 elapsed hours. A detectably invalid sample gets a neutral fallback. A plausible but incorrect device clock may be undetectable. |

A resolved date and a pending Save choice are different. Requiring Save to settle every date before reflection can create a loop because Reflection Save itself requires text. The dated pending option avoids another mandatory confirmation. If pnat prefers deferral, a non-writing date resolution action must be designed and approved first. In all cases, if the date changes after activation, the new form cannot receive the old result.

## 7. Seven root-specific temporal contracts

**Invariants.** Keep R2-B's ordered primary observations, admitted companions, sufficiency, conflicts, attributed choices, uncertainty and boundaries. Temporal emphasis can group a relationship or suppress an unnecessary invitation. It cannot promote a companion into the lead, add a signal or silently drop a qualification. Never infer physiological readiness, circadian alignment, nervous-system recovery, required sleep, water deficiency, productivity, emotional urgency or spiritual progress. A requested root survives a sparse entry.

| Requested root | Stable evidence and permitted temporal move | Sparse or disputed evidence | Historical treatment and exclusions |
| --- | --- | --- | --- |
| Hydration | Positive finite water counter. Scope the running amount, then emphasize its distinction from an admitted drink or the limits of a compatible sweat rating. | Zero counter remains ambiguous. A beverage or sweat alone supplies no water total. | “On Jan 1, the counter showed 2,000 ml.” No completeness, calculated deficit, pace, compensation or time of drinking. |
| Sleep / Recovery | Valid duration including explicit zero, otherwise a recorded category. Energy is a separate rating. Retain “Not sure” only when selected. Compare perspectives without reconciling them. | A cause or energy alone cannot establish sleep. A disputed category and duration withhold that claim. | “The Jan 1 entry pairs 4.5 hours with good energy.” Keep any uncertainty. No “last night”, wake time, sleep prediction or readiness. |
| Load / Activity | Recognized choices including explicit rest. Duration, distance and sweat require a compatible run. App load remains an app grouping. Distinguish kinds of effort or leave a personal question open. | No activity means no rest or Light Load. Omit incompatible run detail. | “Both work and rest appear in the Jan 1 entry.” Never infer that activity has ended, was planned or will occur later. |
| Drinks | Identified item, with its own explicit categories. Highlight a particular entry, then how the recorded categories differ. Retain the separate counter when selected. | A type alone permits naming only. No default caffeine absence. Unknown item cannot support doses or categories. | “The Jan 1 coffee entry lists medium caffeine.” No implied drinking time, effect, late-caffeine advice or conversion to mg or grams. |
| Mind | Overall choice, note presence, feeling or expressed need. Keep the person's own terms. Highlight a choice or the distinction between perspectives. | A blank gives no emotional observation. A support choice alone is still a choice. Preserve complete short manual quotes or acknowledge presence. | “In the Jan 1 note you chose ‘Learning’.” Never infer mood now, improvement, resolution, hidden needs or fulfillment. |
| Practice Context | Concrete type, duration, explicit none or note. Preserve the session, its limits and any admitted separate companion. Shift emphasis from duration to personal meaning only within that contract. | Group or zero alone cannot establish a session. Keep explicit none distinct. Withhold a none/positive-duration conflict. | “Jan 1 includes eight minutes of noticing the breath.” No preparation for work, closure, attainment, effect on mood or quality judgment. |
| Auto | Use the unchanged first eligible opportunity. Let its evidence determine the framing options, including an internal energy-only focus. Keep `auto` requested. | No current lead permits the existing bounded earlier topic for eligible current forms, otherwise a neutral limit. Practice alone remains outside Auto. | Review the selected entry by date. No earlier-topic substitution for a historical form, quotation in Auto, clock-based clinical ranking or inferred preference. |

### A small rule for meaningful variation

Use the admitted relationship, not the word count, to decide whether a temporal difference is useful.

1. **First apply limits.** A missing or conflicting manual lead ends with its topic and limitation. A single fact can remain identical in all periods. Date-only, pending and Night readings carry no new invitation. Preserve an applicable earlier-topic fact in current sparse Auto while dropping future-facing pressure from its invitation.
2. **Scope the evidence.** Morning emphasizes what the entry contains so far. Daytime asks which of two admitted details is salient now. Evening can ask how a recorded experience felt looking back. Night keeps the same facts available without requesting a decision. The phrases apply to the act of reading. They supply no event time.
3. **Offer at most one optional question.** Trial only for a supported manual relationship in Daytime or Evening, where the question concerns a perspective the plan leaves open. When the plan contains a need or “Not sure”, avoid another question about it. Do not read extra fields just to decide whether to ask. Do not mine private prose for an answer. Skip questions for quote-only or sensitive cases, explicit none, conflicts and Auto. An optional question never requests more logging. If there is no useful question, stop.
4. **Keep scope consistent.** Qualifiers come with their facts in all languages. Avoid another invitation in the opening or closing. The existing Thai tone controls the closing style and cannot add an observation. Resolve overlap with existing copy through review, never translated-text matching.

## 8. Auto attention interaction

[Current order](../../script.js#L5104) starts with sleep plus energy and explicit uncertainty, then expressed need, sleep plus energy, two Mind perspectives, mixed rest/activity, water with sweat, attributed energy, run detail and drink attributes. Contextual activity and water precede standalone Mind, sleep, activity, water, drink and energy. Practice is excluded. See the [Root Matrix](../../js/config/reflectionRootMatrix.js) for vocabulary and R2-B for operative eligibility.

| Option | Benefit | Cost and judgment |
| --- | --- | --- |
| A · Framing only | Easiest invariant. A single time cue can apply to any reading. | Risks a cosmetic greeting or a prompt inappropriate for the topic. Safe fallback. |
| B · Time as secondary selector | Might surface another equally relevant opportunity. | The current ordered list defines no ties. New equivalence classes and clock weights would create a new priority policy. There is no evidence that a drink entry is more relevant at 21:00. Defer. |
| C · Stable primary with root-specific temporal permissions | Keeps the lead and evidence fixed while adapting scope, questions and stopping points to the selected relationship. | Requires cross-root checks and accepts repetition on repeated records. **Recommended.** |

A clock change alone should never change Auto focus, reason or supporting facts. In the rich fixture in §12 the unknown cause wins even over “Thank myself” at all four times. Removing only “Not sure” makes that expressed need eligible first. Removing the need too returns to the sleep pair. With only a supported run, water and sweat, hydration can win. These are evidence changes on a new explicit request. Do not rotate focus, remember the last pick, mine saved roots or infer dissatisfaction. The person can choose a different root.

## 9. Living Orb experience design

### Verified controls and proposed labels

[Daily](../../index.html#L743) uses a native select, focus disclosure and `#generateReflection`. Idle text is “สรุปวันนี้” / “Reflect” / “今日回顾”. The [generation moment](REFLECTION_GENERATION_MOMENT.md) centers the invitation and the short listening state. The current [Daily style](../../style.css#L8882) uses a 155–210 px circular control with a shared [gradient](../../style.css#L5918). The selected root is placed on the disclosure. No Daily per-root button tint or compact post-generation button was found. [Overview](../../style.css#L8647) has its own focus colors and an [expanded-state compact button](../../style.css#L8698) that toggles the same reading. The Today SVG, decorative sun/moon and Practice ornament have separate roles.

**Proposed copy for review.** Each cell is the action on the existing button. An optional smaller second line or adjacent caption identifies the local period of the request, never the event. Use a nearby localized date for Night and all non-current forms. Keep the actual date outside the constrained circle. No copy below is activated.

| Context | TH | EN | ZH |
| --- | --- | --- | --- |
| Morning | มองบันทึกตอนนี้ | Reflect so far | 看看目前的记录 |
| Daytime | มองจังหวะวันนี้ | Check in today | 看看今天的节奏 |
| Evening | ทบทวนวันนี้ | Look back on today | 回顾今天 |
| Night | ค่อย ๆ ทบทวน | Reflect gently | 轻轻回顾 |
| Historical or visibly retained earlier date | ทบทวนวันที่เลือก | Reflect on this date | 回顾所选日期 |
| Neutral, valid date with no period | ทบทวน | Reflect | 回顾 |

Clock cues in the same order are เช้า / Morning / 早晨, บ่าย / Afternoon / 午后, เย็น / Evening / 傍晚 and กลางคืน / Night / 夜间. Prefer one short action plus a visible date where ownership matters. Test whether “Check in today” suggests data entry. If so use “Reflect now”. The Thai candidates เริ่มต้นวันนี้ and ค่อย ๆ ปิดวัน imply a beginning or ending that may be false for shift workers. Keep the proposed middle two. A historical “Yesterday” only works briefly and becomes wrong on another rollover. A full localized date inside the Orb is precise but can wrap poorly. Prefer a stable dated action with the exact adjacent date and an accessible description.

### State and accessibility

| State | Future invitation behavior |
| --- | --- |
| Initial available or cleared | Show the applicable invitation. An empty form still allows the R2-B sparse reading. No clock-triggered activation. |
| Generating | Disabled and busy. Hold the press-time invitation and a scope-safe listening message. No ticking text or restart during a boundary. Preserve the original completed reading through a failed replacement. |
| Completed and matching | Keep the existing hidden Daily button, read-only text, bound status and Clear. No new “previous” label on a period change. Repeating the same request currently requires Clear then Orb, which discards the current preview. |
| Previous reading | After a different picker request or detectable draft mismatch, keep the old label and text. Show the current invitation for the requested root. A direct save still follows bound metadata and source checks. |
| Successfully invalidated | Return the available Orb with the current scope. Do not regenerate. Failed or cancelled writes retain the protected preview. |
| Historical or unknown text | Keep literal words and uncertainty about provenance. The adjacent date describes ownership. Never display a guessed original period. |
| Unresolved or future | If a valid retained earlier owner is visible, use the dated exception in §6. Otherwise explain the date issue at the control. Do not offer an apparently actionable current-period label. |

A compact “Reflect again” that keeps the previous preview until success could reduce the burden of same-root rereading. It would change the approved Daily reset path and could replace unsaved words. Defer it to a specific decision. Do not copy Overview's close/reopen behavior into generation.

* Keep a native button whose accessible name begins with its visible action. Describe the requested root, selected date and “creates a new reading” separately. Example order for an available Orb is focus selector → help → applicable previous status and words → invitation with date → Clear when present → existing Save. Follow document order and retain the independent GYC strip. A root change never steals focus.
* The button is currently inside a polite live preview. Scope announcements to actual generation and status changes. Isolate the passive label from the live region, update only when different and defer cosmetic changes while focused. No periodic announcement of time, no replay of reading paragraphs, and no duplicate accessible names. On completed activation, avoid losing focus when the button hides. Verify focus on the reading status with one announcement before adopting that behavior.
* Preserve [reduced motion](../../style.css#L8959), 120 ms reduced delay, 850 ms normal delay and no ambient animation. Test 320/390 px and desktop, larger text, all locales and both themes. Allow two short lines, avoid clipping Thai marks, keep at least a 44 px action target and a clear focus ring. Prefer a shorter action plus separate caption over smaller type.
* Audit the loading message, empty-save prompt, Save Today wording, Auto help, gap greeting, sparse invitations and Thai endings together. Use neutral historical display copy. Keep generation metadata keys unchanged. A translated control must not relabel a saved root.

### Visual choice

**A · Labels with existing colors** preserves the [Living Balance vocabulary](MHB_LIVING_BALANCE_VISUAL_EXPERIENCE_V0_1.md), Daily gradient and Overview focus mapping. Recommend A. **B · Subtle accents** could aid recognition but introduce contrast, motion and theme tests without improving ownership. Defer. **C · Temporal color replacement** risks confusing time with topic, load or urgency. Reject. No new root palette, badge, progress meter or P1.5 redesign.

## 10. Generation lifecycle and invalidation

The invitation previews a possible new request. The signed reading records an earlier decision. Keep the two lifecycles separate.

| Trigger | Proposed contract |
| --- | --- |
| Open Reflection, language change, root selection, clear or invalidation | Recompute the available invitation after the existing state and translation updates. Give one small renderer responsibility for dynamic action text. Leave static `reflectToday` as a fallback. |
| Existing minute tick while visible | Reuse the existing callback. Compare scope, local date, period and language in memory. For a label change touch only the available control and its description. No new timer, `syncUI`, evidence query, draft write or activation. Background timers may be late. |
| Focus, visible resume, pageshow, back/forward restoration | Run existing date safeguards first. Recompute from the device clock without replaying missed periods. A surviving pending object may finish only under its bound date, root and sources. A discarded page cannot resume a nonexistent request. |
| Orb activation including assistive technology | Guard busy, capture one local sample, validate the actually offered date and root against the reconciled form. If ownership changed since the invitation, repaint and stop. A same-owner period boundary uses activation time. Never silently accept a new date because a pointerdown, keydown or focus handler just changed the form. |
| 16:59:59 press, 17:00 reveal | Publish the Daytime request after existing identity checks. Never sample a second semantic clock on completion. |
| Midnight during pulse | If selected date stays fixed, publish the original words for that date, even if the pending Save decision is now visible. Cancel if root, source or selected owner changes. Never attach old words to a new form. |
| Later period, locale, theme or Profile edit | Keep signed words, language and generation tuple. Localize controls independently. A subsequent explicit request uses the then-active preferences. Never infer a new period for the completed reading. |
| Relevant edit, peer save, failed write | Retain R2-A grouping and practice rules. A meaningful successful save can retire an affected generated preview. A changed pending source rejects reveal. Preserve legacy protections, cancellation, failure and rollback. Peer updates do not transfer time or silently synchronize forms. |
| Save later, including across midnight | Apply existing rollover and destination checks before committing. Same-date Save preserves the original signed text and four root fields. Choosing another owner requires appropriate review and a new explicit generation for the destination. |
| Reload or offline reopen | Respect the normal dated draft loader and saved-row fallback. A lost pulse cannot publish. A restored signed reading remains unchanged. Refresh only an available invitation. No network time or service-worker task. |

**Boundary race to test.** Compare the last rendered owner with the activation owner. If a date changes during a pointer or keyboard gesture, hold that gesture's original date/root until activation or cancellation. An assistive click without those events must still sample and validate inside the handler. Avoid consuming a gesture twice. Use the new period if only the clock cue is stale. A different owner requires another activation.

## 11. Persistence and privacy boundaries

**Recommend runtime-only for R3-B.** The existing frozen text already carries its chosen framing. Keep the temporal object outside the reading that is serialized to v1. No period in grouped source signatures, root declaration, label, draft key, Excel sheet, storage listener payload or inference history. A period change must cause zero storage writes. A legitimate dated draft save remains part of explicit generation.

The v1 envelope already binds source date, root tuple, language, signed text and display. It cannot answer a structured question about original observation time. Preserve all older text, including human-edited, ambiguous, previously dated and earlier compact/full records. Never derive a period by reading prose, update timestamps, current location, file metadata or Save time.

Only if a future approved feature needs structured provenance, consider an optional framing policy version, scope at request and period for current requests. The existing selected date supplies ownership. Unknown legacy fields remain absent. This would expose routine information even without a timestamp. It requires separate approval, validation of old clients and an explicit retention decision. Draft-only metadata could be additive without backfill, but would be lost on log-only restoration. Durable log or Excel round-trip would require separately reviewed schema and import behavior. No exact instant, location, zone history or event timestamp is justified here.

## 12. Synthetic semantic examples

### Verified R2-B behavior at 08d7e42

**Fixture E** represents the December 31, 2026 observation. The form has 2,000 ml, 4.5 sleep hours, Good energy, `unknown` Energy Cause, one synthetic black coffee with medium caffeine and sweetness “None”, light coding / AI-assisted work and explicit rest. No Mind or practice inputs, no earlier rows or event times. Beverage details are synthetic choices for testing.

A Node probe in `TZ=Asia/Bangkok` called `planDailyReflection` and `buildReflection` using the synthetic app at 09:30, 14:30, 19:19, 19:30 and 23:30. Across **105 root, locale and time combinations**, each root's body, focus, reason and status were identical across those five times within each locale. The builder probes made no storage writes. The following are observed English excerpts before signing.

* Auto chose `sleep_recovery` for `unexplainedEnergy`. “You logged 4.5 hours of sleep.” “You rated your energy ‘Good’. You marked the reason as ‘Not sure yet’.” “Both can be true without needing an explanation.” It also named light coding and Rest day.
* Hydration said “You logged 2,000 ml of water.” It named black coffee separately and ended “The water amount and drink entry are recorded separately.”
* Mind and Practice lacked primary evidence. Their selected topics did not turn into water or sleep readings.

The Human Owner's earlier concern about water “becoming the foundation” is useful design feedback. **That phrase was absent from this R2-B replay.** At 19:19 the improvement is a retrospective view of the entry, with no judgment about whether 2,000 ml was sufficient. Auto need not mention water simply because it appears in the fixture.

### Proposed same-evidence review across time

These are authored examples for R3-B. Each row keeps the same sleep, energy, uncertainty and work/rest pair for Auto, and the same separate counter and coffee for Hydration. The examples focus on what changes around those facts.

| Observation in Bangkok | Selected form | Auto perspective | Hydration perspective |
| --- | --- | --- | --- |
| Dec 31, 09:30 | Dec 31 | Start with the two reports available so far. Leave the reason open. | “So far the counter shows 2,000 ml.” No inference about morning drinking. |
| Dec 31, 14:30 | Dec 31 | Read sleep and energy together as independent observations. | Put the drink entry next to the counter without adding them. |
| Dec 31, 19:19 and 19:30 | Dec 31 | Look back at both pairs, preserving “Not sure”. | “Looking back at the entry, 2,000 ml is the water you logged. Black coffee appears separately.” |
| Dec 31, 23:30 | Dec 31 | Date the reading and leave the explanation open. | Name Dec 31 and the two entries. No task before bed. |
| Jan 1, 00:30 | Dec 31 retained | New dated review of Dec 31 only. A previously generated reading still has its original words. | “For Dec 31, the water counter shows 2,000 ml. Black coffee was logged separately.” |
| Jan 1, 00:30 | Jan 1 | A new blank form has no current lead. With a separately seeded copy of E, Night is scoped to Jan 1. | A blank counter cannot inherit 2,000 ml. A separately seeded counter belongs to Jan 1. |
| Mar 15, 14:30 | Dec 31 retained in a synthetic historical form | “Looking at the Dec 31 entry…” Keep both reports and uncertainty. No afternoon framing. | Same dated Dec 31 scope regardless of the March clock. |

### 28 authored root-by-period examples

**Fixture R** adds Learning, Thank myself and eight minutes of breath awareness to E. Each row uses the same facts in all four columns. Each cell is a short review excerpt, not a whole alternate template. The first column lists the invariant payload that must survive even where an excerpt abbreviates it. Night includes a visible Dec 31 date. The seven plans were inspected with R2-B. The temporal differences are proposals.

| Requested root and invariant payload | Morning · 09:30 | Daytime · 14:30 | Evening · 19:30 | Night · 23:30 |
| --- | --- | --- | --- | --- |
| **Hydration** · 2,000 ml counter, separate black coffee | “So far, 2,000 ml is in the water record. Coffee has its own entry.” | “The counter shows 2,000 ml. The coffee is separate. Which entry catches your attention?” | “Looking back, you logged 2,000 ml of water and listed coffee separately. What stands out about those entries?” | “Dec 31 records 2,000 ml of water. Coffee stays separate.” |
| **Sleep** · 4.5 hours, Good energy, reason Not sure | “The entry so far includes 4.5 hours of sleep and good energy. You left the reason open.” | “Beside 4.5 hours of sleep, you marked energy ‘Good’ and its reason ‘Not sure yet’. Both reports can coexist.” | “Looking back at both reports, 4.5 hours and good energy each have a place. The reason remains open in the entry.” | “Dec 31 lists 4.5 hours and good energy. You marked ‘Not sure yet’. No explanation is needed here.” |
| **Load** · light coding and explicit rest | “Your entry already includes both light coding and a rest day.” | “You chose rest alongside light coding. What does rest mean to you in this entry?” | “Looking back at the light coding you recorded, how did it fit with calling this a rest day?” | “Dec 31 holds both choices, light coding and rest. Both can stand.” |
| **Drinks** · black coffee, medium caffeine, no sweetness, separate 2,000 ml | “The coffee entry so far says medium caffeine and no sweetness. Water is separate at 2,000 ml.” | “The coffee entry lists medium caffeine and no sweetness. Water is separate at 2,000 ml. Which coffee detail interests you?” | “Looking over the coffee entry, medium caffeine and no sweetness were your choices. Water was logged separately at 2,000 ml.” | “Dec 31 lists coffee with medium caffeine and no sweetness, plus 2,000 ml of water separately.” |
| **Mind** · Learning, Thank myself, personal ownership | “In Mind Note you have selected ‘Learning’ and ‘Thank myself’ so far. Their meaning is yours.” | “You chose ‘Learning’ for the feeling and ‘Thank myself’ for what you need. Only you can say how they fit.” | “Looking back at your choices, ‘Learning’ and ‘Thank myself’ can stay in your own words.” | “Dec 31 keeps ‘Learning’ and the wish to thank yourself. Their meaning is yours to leave open.” |
| **Practice** · eight minutes of breath awareness, separate Learning, no target, personal meaning | “You recorded eight minutes of breath awareness. ‘Learning’ appears separately. A short practice can stand on its own.” | “Eight minutes describes the time with the breath. ‘Learning’ is a separate note feeling. You decide what the practice meant.” | “You recorded eight minutes with the breath and chose ‘Learning’ in Mind Note. Looking back on the practice, what, if anything, stood out?” | “Dec 31 records eight minutes of breath awareness and, separately, ‘Learning’. The practice can stand as it is.” |
| **Auto** · 4.5 hours, Good, Not sure, light coding and rest | “So far, 4.5 hours of sleep and good energy stand together. You marked the reason uncertain. Light coding and rest are both recorded.” | “You recorded 4.5 hours and good energy without a settled explanation. Work and rest also appear side by side.” | “Looking back at the entry, 4.5 hours and good energy can coexist. ‘Not sure’ remains your answer. You also listed light coding and rest.” | “Dec 31 holds 4.5 hours, good energy and an open question about why. Light coding and rest can stay side by side.” |

For a **sparse counterexample**, remove the cause alone and omit “Not sure” rather than implying certainty. Remove sleep too and manual Sleep must stop at the limitation, even with good energy. A lone duration of zero remains zero at 09:30 and 23:30. A blank activity list says nothing about rest. Explicit rest can stand alone. A type-only drink remains type-only, a support-only Mind entry remains a stated choice, and explicit no practice remains a declaration. With only practice, Auto stays sparse at all four times. The same words across periods can be correct.

### Localized equivalence checks for human review

| Design case | TH | EN | ZH |
| --- | --- | --- | --- |
| Evening, recorded amount only | เมื่อมองย้อนดูบันทึกวันนี้ มีน้ำที่บันทึกไว้ 2,000 มล. ค่ะ | Looking back at today's entry, you logged 2,000 ml of water. | 回看今天的记录，饮水量记了 2,000 毫升。 |
| Daytime, no event time | บันทึกว่านอน 4.5 ชั่วโมง พลังงานที่เลือกคือ “ดี” ส่วนสาเหตุเลือก “ยังไม่แน่ใจ” ค่ะ | You logged 4.5 hours of sleep, rated energy “Good” and marked the reason “Not sure yet”. | 睡眠记录为 4.5 小时，精力选了“好”，原因选了“还不确定”。 |
| Jan 2 at 00:30, Jan 1 retained | ในบันทึกวันที่ 1 มกราคม มีทั้งงานเขียนโค้ดเบา ๆ และวันพักค่ะ | The January 1 entry includes both light coding and a rest day. | 1 月 1 日的记录里既有轻量编程，也选了休息日。 |
| Night, missing activity | บันทึกนี้ยังมีข้อมูลกิจกรรมไม่พอที่จะทบทวนค่ะ | This entry has too little activity detail for a reading. | 这条记录中的活动信息还不足以回顾。 |

Review these with the native option labels, preferred Thai address and closing, a long note whose last sentence changes the meaning, and both empty and non-empty history. Do not translate the person's own words. Any local calendar year must refer to the same underlying ISO date.

## 13. Verification matrix

**Executed during discovery.** The baseline suite is unchanged. The synthetic replay above also exercised a pending midnight press, both Save choices and the clock-correction case in §3. Direct helper selection of past and future dates produced a dated opening in both cases. This establishes an internal path only. No live UI date picker is implied.

**Isolated policy checks.** A disposable in-memory minute classifier assigned all 1,440 ordinary wall-minute labels once, giving 420 Morning, 300 Daytime, 240 Evening and 480 Night. These counts describe labels, not elapsed minutes on DST days. Using the existing local date helper and Node timezone overrides, New York jumped from 01:59 to 03:00 on March 8, 2026 and repeated 01:30 on November 1 at two offsets. All four samples mapped to Night. At 2026-12-31 17:30 UTC the same instant mapped to Jan 1 00:30 Night in Bangkok and Dec 31 09:30 Morning in Los Angeles. These checks exercise a proposed mapping only. No production period feature or physical-device acceptance is claimed.

**Acceptance cases for R3-B, still to run.** Use injected clocks and synthetic storage. Compare plan fields, rendered claims and actual writes separately. Fail on any clock-only difference in requested root, internal focus, evidence IDs/values, relationship, record ownership, uncertainty or source signatures for a fixed date scope.

| Case | Synthetic stimulus | Required result |
| --- | --- | --- |
| T01 | 04:59:59 → 05:00, 11:59:59 → 12:00, 16:59:59 → 17:00, 20:59:59 → 21:00 | Exactly one applicable period. New idle copy only. No extra reads of health evidence or storage writes. |
| T02 | R × 7 requests × 4 periods × 3 locales, same-day | 84 comparisons. Hold the root constant across columns and the time constant across rows. Semantic payloads match across locales. Invitations respect scope. |
| T03 | Same matrix with blank and single-field variants from §12 | No negative observation from missing evidence, inferred self-rating or silent root substitution. Require no forced variation. |
| T04 | Explicit sleep zero, conflicting duration/category, none plus practice minutes, partial drink, orphan run | Preserve zero or withhold the specific conflict. No daypart repairs bad evidence. |
| T05 | Press before a cut, reveal after it, save later, change language and Profile | One composition. Verify exact display, stored text, four generation fields, draft source and Excel projections. The next explicit request can use new preferences. |
| T06 | Switch root or date during delay, replace request, change practice 8 → 18, failed save, peer edit | No obsolete callback publishes. Unchanged prior saved text and failed-write rollback. A fresh press uses corrected evidence. |
| T07 | Clean, dirty, explicitly pinned and unreadable destination at midnight. Activate by pointer, keyboard and assistive click | Resolve ownership before accepting input. Never compose for a different form under the old gesture. Keep pending GYC hidden. |
| T08 | 00:30 prior date vs current, month/year boundary, leap day, months-old restore and latest-row fallback | Dated review vs Night. No automatic carry, reassigned words or invented event time. Exact saved words remain literal. |
| T09 | Same instant across timezones, skipped and repeated hours, forward and reverse clock correction | Reclassify the next press only. No duplicate row, same-date confirmation or shifted saved calendar label. |
| T10 | Suspend during pulse, kill page, reload offline, resume after several periods, peer save in another tab | Recover only completed dated artifacts. No replay or delayed automatic reading. Preserve old v1, unknown and edited content. |
| T11 | GYC off/on, pending/future, sparse Auto, Overview before/after midnight | No consent leak or added history. Keep prior-topic rules and Overview reference-date eligibility independent. |
| T12 | TH/EN/ZH, supported Thai addresses and five tones plus default, 320/390 px and desktop, light/dark, reduced motion and VoiceOver | Date and action stay legible. No time-only announcements, misleading “today”, clipping, duplicate focus or loss of signed text. |
| T13 | Upgrade from v0.1.28 with pending worker, old client and synthetic v1 drafts | Natural activation only. Check retained legacy declaration validation, existing notice acknowledgment and two offline reloads. No timing-based rewrite. |

## 14. Risks and unresolved decisions

* **A convincing clock can conceal wrong ownership.** Date accuracy has priority over an invitation. The stale-handler and duplicate-prompt findings are baseline gaps for a bounded future patch.
* **A reading can be misunderstood after a later Save.** Phrase periods as the viewpoint of the reading. A visible date and past-tense reference to the record travel better than “you just…” or “tonight you should…”. A saved morning reading remains a morning reading.
* **A convenient reread can replace something valuable.** Keeping the existing hidden action avoids changing replacement semantics but makes repeated same-root readings less convenient. Evaluate a compact repeat action separately.
* **Historical language and metadata share strings.** The existing Auto declaration can say “today” even on a non-current request. Render date-safe contextual help separately and preserve the established tuple. If the export declaration itself must change, stop for a versioned compatibility decision before editing its source copy.
* **Static priorities can repeat.** A repeated uncertainty may dominate all periods. Let the user choose a lens. A clock alone supplies no reason to rotate it.
* **The device can be wrong.** No reliable chronology can be recovered from its clock, a duty schedule, imported rows or a previous reading. Avoid collecting location or asking for routine schedule confirmation.
* **Evidence limits.** This phase performed repository, synthetic Node and isolated clock checks. No implementation, browser layout trial, device travel experiment, native-language acceptance, physical Safari, installed PWA or VoiceOver test of the proposal.

## 15. Proposed bounded R3-B implementation plan

| Order | Future work and dependency | Exit condition |
| --- | --- | --- |
| B1 | After ownership approval, characterize stale direct activation and same-date reversal. Add a pure local scope classifier beside the existing date helpers. Reconcile existing rollover using the captured local day. | T01, T07–T09 pass with no new write path. Preserve clean, dirty and collision behavior. |
| B2 | Pass that scope through the existing Orb request, signals and plan. Attach only the frame and allowed invitation. Preserve choice, evidence and v1 validation. | T02–T06 and T11 pass. One composition and one signed result. |
| B3 | Apply approved TH/EN/ZH labels, historical scope copy and accessible description to Daily only. Give a single renderer the final say after translations and status updates. Reuse minute and resume hooks. | T10 and T12 pass, including keyboard and synthetic browser scenarios. No timer-driven draft updates. |
| B4 | Run complete Node regression, compare all 84 cases plus sparse variants, review native-language samples and verify R2-B draft compatibility. Advance the shell only for that later runtime candidate under the existing protocol. | T13, desktop and mobile verification, followed by separate physical Safari, installed PWA and VoiceOver review. |

Exclude broad R4 copy work, R5 history, new Excel or Profile contracts, biological personalization, reminders, visual redesign, consent expansion, Overview changes, inference services and behavioral data. No production work is authorized by this note.

## 16. Human Owner approval gates

| Decision for pnat with NuTuenSai review | Recommended starting position |
| --- | --- |
| Four cuts, overnight and shift-worker language | Trial 05:00 / 12:00 / 17:00 / 21:00. Use one Night rule and actual calendar dates. Review labels in §9. |
| Permission to change semantic framing | Option C. Stable R2-B focus and companions. Optional narrow manual questions only under §7. Practice remains outside Auto. |
| Pending, unreliable and future dates | Allow a visible retained earlier date to be read without settling the Save choice. Otherwise pause if ambiguous. Reconcile reversed-clock pending state and guard changed-owner gestures. |
| Orb behavior and accessibility | Visual A. Retain current Daily reset and Overview compact behavior. Review any compact repeat control separately. |
| Historical copy and privacy | Date-safe display keys, unchanged generation metadata, no new temporal persistence. Review the legacy “today” declaration limitation explicitly. |
| Implementation authorization | Approve B1–B4 and review criteria separately. Keep v2.5 until a later product decision. |

**Release communication.** Under the [release protocol](../MHB_RELEASE_COMMUNICATION_PROTOCOL.md), R3-A is an Internal Patch for documentation. No user-facing behavior, data, privacy or required action changes. No announcement or localization work is recommended for this phase. Existing TH/EN/ZH notice `gentle-yesterday-context-introduction` and [acknowledgment behavior](MHB_GENTLE_UPDATE_NOTICE_V0_1.md) remain intact. R3-B needs its own assessment. Human review is pending.
