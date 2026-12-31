# MHB Contextual Reflection Intelligence vNext

**Phase R1 · Architecture discovery and design v0.1 · READY FOR HUMAN REVIEW**

pnat owns decisions. NuTuenSai reviews architecture, UX and alignment. Codex traced the repository and prepared this proposal. No change to running behavior is authorized by this note.

**Recommendation.** Bind a reading to the request that produced it. At the Orb press, take one dated snapshot, decide which observations can be said together, then express the same plan in compact and full form. Keep the person's focus even if the best answer is a specific acknowledgment of missing information. Start with provenance and evidence tests before changing the wording. Two reproduced mismatches would otherwise undermine both a better reading and future history.

## 1. Verified baseline and sources

The initial tree was clean on `main`, aligned with the local `origin/main` reference at `fc75efabf797cf7e344c31e30826770fe6069598`. No baseline discrepancies. No remote or deployment check.

| Verified at that revision | Evidence |
| --- | --- |
| v2.5 — Back to Balance | [About](../../index.html#L980) and the three locale dictionaries in [script.js](../../script.js#L127) |
| Shell v0.1.26 | [sw.js](../../sw.js#L2) |
| `gentle-yesterday-context-introduction` in TH, EN and Simplified Chinese | [Active notice](../../script.js#L56). The [earlier notice record](MHB_GENTLE_UPDATE_NOTICE_V0_1.md) describes older IDs. The [context bundle](../MINDFUL_HEALTH_BALANCE_CONTEXT_BUNDLE.md) and [GYC release record](MHB_GYC_RELEASE_COMMUNICATION_V0_1.md) supply later context. |
| Node v24.14.1, 254 passed, 0 failed, skipped or cancelled | `node --test tests/*.test.js tests/*.test.mjs`. The same command as the [Sleep-first checkpoint](MHB_SLEEP_FIRST_CHECKIN_UX_PATCH_V0_1.md). |

**Reading guide.** Sections 2–3 describe observed behavior. Section 4 distinguishes documentary evidence from adaptation. Sections 5–13 are proposals except where marked as current observations or measured results. Function links refer to the revision above.

| Investigation | Starting points and cross-checks |
| --- | --- |
| Daily selection, composition and voice | [Root matrix](../../js/config/reflectionRootMatrix.js), [picker and policy](../../script.js#L4190), [D-lite through D.2](ROOT_BASED_REFLECTION_WEIGHTING.md#L733), [input-grounded composer](INPUT_GROUNDED_REFLECTION_COMPOSER_V1_9_8.md), [smoothing](REFLECTION_SENTENCE_SMOOTHING_V1_9_8C.md), [practice context](MINDFUL_PRACTICE_CONTEXT_V1_9_9.md), [Thai preview contract](MHB_REFLECTION_TONE_PREVIEW_SCOPE_CLARITY_V0_1.md), [profile tests](../../tests/profileCapabilityAlignment.test.js) |
| Ownership, date and persistence | [D-R1 and D-R1.1](MHB_DAILY_REFLECTION_INVALIDATION_V0_1.md), [superseding read-only decision D-R2](MHB_READ_ONLY_REFLECTION_CONTRACT_V0_1.md), [invalidation tests](../../tests/dailyReflectionInvalidation.test.js), [integrity tests](../../tests/dailyLogPersistenceIntegrity.test.js), [import tests](../../tests/postS4IntegrityR2.test.js), [worksheet columns](../../js/config/workbookSchema.js) |
| Prior records and independent experiences | [Earlier-log design](LLI_CONTINUITY_REFLECTION_LAYER_V1_9_5.md), [GYC-D](MHB_GYC_REFLECTION_SURFACE_V0_1.md), [GYC refinements](MHB_GYC_FINAL_EXPERIENCE_REFINEMENT_V0_1.md), [engine tests](../../tests/yesterdayContext.test.js), [surface tests](../../tests/gycYesterdaySurface.test.js), [Overview timeframe amendment](MHB_LIVING_OVERVIEW_EVIDENCE_TIMEFRAME_CONTRACT_V0_1.md), [period composer](MHB_LIVING_OVERVIEW_PERIOD_REFLECTION_COMPOSER_V0_1.md), [Overview tests](../../tests/livingOverviewReflection.test.js) |

Only synthetic inputs were used. No personal log, workbook file, external template, live model, device or browser session was used. The worksheet probes used JavaScript objects in memory. The external conceptual article reference is discussed in §4.

## 2. Current reflection architecture

### From request to reading

1. The [select and Orb](../../index.html#L742) are separate controls. The picker starts at `auto`. Selection changes the preview of the focus and its limits. Only the [Orb handler](../../script.js#L6593) calls [generateReflectionWithPulse](../../script.js#L10269). Auto is a composition mode on request. There is no scheduled reading.
2. [buildReflection and buildReflectionDisplay](../../script.js#L10349) each call [buildSignals](../../script.js#L8843). They read the current form, which can contain unsaved inputs, derive sleep, run, hydration, drink, activity, energy and mind signals, and read gap and earlier-log context relative to `appState.date`. The full and compact base composers run separately even for manual roots.
3. **Auto** returns the base. [Low-data handling](../../script.js#L9420) first checks [meaningful input](../../script.js#L10214). Without it, Auto uses the empty or earlier-log branch. With at most one non-continuity anchor it uses generic thin copy. A valid energy choice or overall Mind alone can supply input without supplying an anchor. Practice alone does neither. With richer evidence, [collect, rank and derive intent](../../script.js#L9194) weight anchor types, keep up to three or four, separate mind keys and choose among six communication intentions. A run can displace a generic activity. This produces an overview without resolving a picker key.
4. The [compact Auto builder](../../script.js#L10375) assembles overview, grounded reading, continuity, adjustment, tomorrow and Mind Note. The [full builder](../../script.js#L10662) also assembles positives, recovery, hydration, reminders and other details. [Theme merging and deduplication](../../script.js#L10481), voice and markers reduce overlap. The two paths can make different substantive claims.
5. **Manual roots** use [detail anchors](../../script.js#L5501) and [six segment builders](../../script.js#L5673). [composeRootAwareReflection](../../script.js#L5889) **replaces** the base when root segments exist. A root opening, up to two detail anchors and root-specific sentences survive normalized line deduplication. A common [gap opening and personalization](../../script.js#L4930), sanitization and signature follow. The Auto sparse branch can therefore run and have no effect on the manual reading.
6. The [matrix](../../js/config/reflectionRootMatrix.js#L122) includes active manual entries and Auto marked `future_policy_only`. Labels and validation are live. The matrix vocabulary includes conceptual keys such as `Mind_State` and `Drink_Type`. Current inputs use `Mind` and drink profiles. The [attention arrays](../../script.js#L4230) and [policy getter](../../script.js#L5359) are descriptive. No composer call to the getter or signal-weight helpers was found. Branches in the builders determine the actual weighting. The saved declaration comes from opening/preview copy, independently of the matrix declaration.

**Voice.** Thai uses the gap opening with พี่ when unnamed, or `senior_name`, `polite_name` and `name_only` with the saved display name. The last uses neutral body references. [Address substitution](../../script.js#L4839) protects source wording. Default adds no ending. Gentle, concise, data_first, friendly and mindful change the Thai closing only. English and Chinese use their own copy with no corresponding personalized closing. An additional ending can repeat a semantic closing already in the body. The [profile preview](../../script.js#L5272) must stay accurate.

### Three different uses of history

| Reader | Scope and effect today |
| --- | --- |
| Daily | [Earlier logs](../../script.js#L8862) take the latest **three rows** strictly before the recording date, potentially across gaps or repeated dates. Gap state shapes greetings. [Continuity](../../script.js#L8934) checks sleep, activity, cognitive work, mind and water shifts in a fixed order. With no meaningful input, [cue selection](../../script.js#L9449) checks load/sport, water, sleep, structured mind, drinks, generic in priority order across those rows. An older load can outrank a more recent water entry. This path exists independently of GYC. |
| Gentle Yesterday Context | [Refresh](../../script.js#L6141), [preference consent](../../js/awarenessPreferences.js), [policy 0.1](../../js/config/awarenessPolicy.js), [evaluator](../../js/yesterdayContext.js#L177) and [surface](../../js/yesterdaySurface.js) supply an optional read-only strip for the exact calendar predecessor. Off, unconfirmed settings, pending rollover and ineligible evidence have no active strip. Explicitly saved Auto or Custom consent covers water and load only. Auto uses positive saved water ≤1,500 ml and consistent load ≥6 app points. A Custom target uses strictly below. Historical messages omit today's invitation. No generated claim, draft source, Excel preference or Overview input comes from this strip. |
| Living Overview | [Saved-record selection](../../js/livingOverviewEvidence.js#L10) takes the latest 7, 14, 30 or all eligible saved rows through the local reference date. Gaps, duplicates and a split boundary matter. [Period composition](../../js/livingOverviewReflection.js#L267) uses eligible distinct dates, focus locking, qualified pairs and traceable claims. Five manual focuses plus Auto, with energy and practice as context. Optional exploration stays independent. Its coverage ranking and relationship statistics have no single-day equivalent. |

### Draft, display and save

[Generation](../../script.js#L10269) captures the signed full text, compact display and v1 source in the dated draft before the pulse completes. The callback checks for source changes. [Rendering](../../script.js#L7714) uses the captured display for a known generation and literal text otherwise. [Restore](../../script.js#L6058) checks date, kind, matching text, display and source shape. Human-edited and uncertain legacy text remain protected. Clearing removes the current reading, leaving saved history intact.

[Source groups](../../script.js#L4109) cover state and sleep hours, water, drinks, activities/run/energy causes, plus Mind Note text, feeling and support. [Comparison](../../script.js#L6167) respects the actual merge path. Today skips Mind Note on an existing row. Mind Note can merge populated signal groups. [Save](../../script.js#L11661) checks the date and storage, rejects empty reflection saves, confirms replacement and writes through draft and verified log persistence. A successful relevant changed save clears a known generated draft. An outdated Reflection save preserves the previous saved reflection layer. Cancellation or failure must preserve the reading. No navigation, tone change, picker change or save regenerates it. See §10 for the separate saved tuple.

## 3. What differentiates a reading today

**Observed before design.** These are current English excerpts from the synthetic app, using the fixtures in §9. Quoted words are literal. The whole W Auto display is shown first.

> Hello. We can begin gently with what you recorded today.
>
> There are a few details recorded today. That is enough for a light beginning, with no need to conclude more than they can hold. 🩵

| Same engine, different request | Observed excerpt | What the branch actually distinguishes |
| --- | --- | --- |
| W · Hydration | “Water today was about 500 ml, still gently returning to base.” | Recovers the one value lost in sparse Auto, then implies a direction without a trajectory. |
| W · Drinks | “Water is about 500 ml, so it can remain the base around these drinks.” | Water alone can stand in for absent drinks and be repeated in the context sentence. |
| E · Activity | “The saved load level is Light Load.” | A default level becomes an apparent observation on an empty form. |
| R · Sleep | “The saved sleep detail says sleep was about 4.5 hours.” | Names hours. Coffee appears next, then caffeine appears again. The form need not have been saved. |
| R · Mind | “The selected mind state is Relaxed.” and “The selected support cue is Rest first.” | Specific source types, but the simultaneous Worried feeling disappears. |
| P · Practice | “Today included Notice the breath for about 8 minutes.” | Selects a practice-specific meaning branch. The UI action label does not work as an English noun. |
| P · Auto | “There is not much recorded for today yet.” | Practice is outside the default eligibility check. |
| Empty form, only 27 Oct water 1,250 ml, viewed 1 Nov | “Earlier water entries offer context.” | The topic survives a five-day gap. Even a single earlier row receives plural wording. |

**Why practice feels different.** [buildTodayPracticeContext](../../script.js#L8224) decides what counts before [choosing meaning](../../script.js#L5808). A non-none type, positive minutes or note can qualify. It distinguishes absent, short (positive through 10), longer (15 and up) and other present evidence. It chooses at most one nearby context in mind, sleep, load order and leaves meaning to the person. A root chip alone cannot establish a session. Its valuable pattern is the explicit stop when evidence is absent and the carefully limited interpretation when present. The duration bands belong to practice alone. A note alone can still elicit language implying a session, and explicit “No practice” without a note gets the missing-data response. Overall mind can be described as a Mind Note. The mind builder can also reference practice notes outside the practice root. The historical `reflectDaily: false` flag in [practice serialization](../../script.js#L8206) is not a general runtime gate.

Hydration, sleep and drinks often pair a real anchor with another context list, then end with a similar return-to-care prompt. Activity can name a sport, yet frequently asks the same recovery question. Mind protects ownership but a feeling alone can get only a generic hint. Detail selection already matters. Recurring interpretation and unguarded fallback are the larger limitations.

**Two reproduced provenance gaps** using the real handlers and synthetic storage, without editing any app file.

* Generate W through Hydration, select Sleep, save Reflection. The exact water text survives with `sleep_recovery`, `Sleep / Recovery` and a sleep declaration. The picker is read at save. Reloading a generated practice draft also restored its words while the picker initialized to Auto.
* Generate P at 8 minutes, change to 18, save Mind Note and then Reflection. The saved practice duration is 18 and the saved reading still says 8. Practice is in draft dirtiness and Mind Note persistence, outside v1 source comparison. This matches the earlier invalidation scope and conflicts with later practical use as a source.

These are risks for attribution and subsequent interpretation. They establish no incidence in real data. R1 leaves the behavior intact.

**What normalization can hide.** Additional synthetic probes used deliberately incomplete or inconsistent objects to isolate assumptions. The probes bypassed normal UI entry.

| Input | Current result | Architectural implication |
| --- | --- | --- |
| Only `{type: "black_coffee"}` | [Drink normalization](../../script.js#L8428) supplies medium caffeine and no sweetness. Drinks says “Today’s caffeine came from “Black coffee”.” | A filled attribute can be an app default. Naming the item is safer when origin is unknown. |
| Sleep 7 hours with raw category น้อย, and a separate zero-hour case | [Draft normalization](../../script.js#L6119) derives ดี for 7. [Sleep validation](../../script.js#L7923) retains 0 as a number. | Never treat a derived label as independent agreement. A zero-hour entry differs from a blank. |
| Good energy and cause `sleep_low` with no duration or Sleep selection | “The saved sleep detail says sleep/recovery looked thin.” [Energy integration](../../script.js#L10095) includes attributed causes. | Distinguish an attribution from a sleep observation. |
| `none` with 22 practice minutes | The practice object forces 0 and the builder returns the missing-data branch. | Detect contradictions upstream where visible. After normalization the original minutes cannot be recovered. |
| Empty 1 Nov form with two 30 Oct water totals, 1,000 and 2,500 ml | Auto still offers “Earlier water entries offer context.” | A row matching a historical cue does not establish a unique daily total. |

## 4. CCA-inspired policy, bounded to reflection

The [supplied Medium page](https://medium.com/@peeranat.earth/contextual-clinical-alignment-cca-a989110581d0) was inaccessible through the web reader. An alternate Medium article URL and search did not supply the publication. **The published version remains unverified.** I reviewed the Thai and English conceptual sections of the local reference `apps/Mind_Home_agency_lab_reference/references/260106_Contextual Clinical Alignment (CCA).docx` in the surrounding workspace. The document labels itself a Medium conceptual article. Its equivalence to the published text is unknown. The source column below refers only to that document, especially “Core Principles of Contextual Clinical Alignment” and “How CCA Works”.

The reference describes longitudinal real-world use, gives clinical care priority, favors accuracy over reassurance and asks for honesty in both directions. Treat this as conceptual material without clinical validation. MHB has no authority to diagnose, triage, provide treatment, infer a motive or require disclosure. Sparse logging is legitimate.

| Concept in local reference | Proposed MHB engineering rule | Failure to reject |
| --- | --- | --- |
| Accumulate context along a timeline | Separate selected form, earlier dated observations and clock at reading. Keep only relevant evidence within the existing scope. | Turning a prior low entry into today's need |
| Hold multiple explanations open | Stop at coexistence or an evidence limit. Preserve distinct user perspectives. Never generate explanations of symptoms. | “Coffee explains the short sleep” |
| Check consistency across contexts | Check units, dates, field origin and conflicts before pairing. Exclude disputed facts locally. | Resolving two incompatible totals by averaging |
| Check intention and response | Honor a requested lens. For Auto explain what was selected using the observation itself. Never infer why the person chose it. | Treating repeated Mind choices as distress |
| Calibrate action | Offer at most one optional observation when it follows directly from a fact. Silence is valid. | Turning a partial counter into a quota |
| Favor stability over immediate resolution | Freeze the reading until a relevant lifecycle action. Let unresolved meaning stand. | Rewriting a reading at dusk or demanding a complete log |

The admission states, pairing rules, time windows, prompt limits and draft proposals below are **MHB design choices**. No clinical reasoning layer, surveillance, longitudinal personal model or new data collection follows from CCA.

## 5. Seven-root reasoning matrix

A root defines a question, an evidence boundary and a stopping condition. A supporting fact alone never answers a manual question. Preserve the lens even in a one-sentence response. Use the input's true type, distinguishing a reported category, app calculation, exact value, and presence of a private note. Treat a missing field, an explicit negative, a supported zero and conflicting evidence separately.

### What qualifies and what can be paired

| Requested root and intention | Minimum primary evidence | Supporting evidence in order and permitted relationship | Missing or contradictory evidence |
| --- | --- | --- | --- |
| `auto` · Help me find a place to start | One admissible current fact from the default Daily scope. Use the selection rule below. | Use only the chosen domain's allowed companion. One direct energy observation can stand alone. | No current fact means a scope statement. A prior cue can be explicitly earlier under §7. A disputed candidate drops out. Never resolve to a diagnosis or a guessed preference. |
| `hydration` · What water have I recorded? | Positive `waterMl` in ml. A default zero supplies no amount. | One named activity or run, otherwise a separate drink entry. Keep the water counter distinct from other beverages. | Missing counter means “I don’t see a water amount here.” Conflicting totals mean the amount is uncertain. Never sum assumed duplicates or convert drinks into water. |
| `sleep_recovery` · How does my rest entry sit with how I felt? | Valid `sleepHours` including explicit zero per existing validation, else a genuine sleep category. | Prefer self-rated energy, then a named activity, then a recorded drink attribute. Pair as entries on one date only. | A derived Sleep label is one fact with its hours. Preserve seemingly different energy. A `sleep_low` cause alone is an attribution, never measured sleep. With contradictory independent sleep sources withhold the disputed reading. |
| `load_activity` · What kinds of effort or rest did I record? | Recognized activity, including rest, or coherent run details attached to the relevant activity. | Prefer distinguishing types within the entry, then energy, then sleep. A consistent app load can qualify the activity if useful. | No activity means no claim of lightness. If points disagree, keep valid names and drop the level. Rest alongside activity can coexist. Do not attach orphan distance to a sport. |
| `drinks_caffeine_sweetness` · What does this drink entry tell me? | An identifiable drink entry. Attributes require an admissible recorded profile for that item. | Compare caffeine and sweetness on that item first. Across items keep attributes attached. A separate water entry is optional only if it clarifies scope. | Type alone permits naming only. Unknown or normalized defaults cannot prove absence. Conflicting item vs aggregate suppresses the disputed attribute. |
| `mind_state` · What did I choose to express or ask for? | Overall Mind, Mind Note feeling, support choice or nonblank note presence. | Pair overall state and momentary feeling first. Otherwise a selected support can accompany the observation. Practice presence only after separate scope review. | Feeling alone counts. Support alone describes a choice. Two different perspectives need no reconciliation. If the same field is disputed, keep only independent facts. A blank is no statement about mood. |
| `practice_context` · What space did I record for practice or care? | Valid concrete type, positive minutes, explicit none or practice note presence. Each licenses a different assertion. A group alone is insufficient. | Type and minutes can describe one entry. If useful, acknowledge one separately recorded mind observation, else sleep or activity, without attributing an effect. | None stands alone as a selection. Note alone means a note exists. None with positive minutes in raw data blocks a session claim. Zero minutes alone proves neither failure nor absence. |

### What to say and when to stop

Each example is a proposed body. The last column is a menu of possible observations, never a compulsory ending. Omit it for absence, unresolved conflict, historical readings, or when it would repeat a supported preference.

| Lens | Structure and permissible meaning | Prohibited leap | Example and optional observation |
| --- | --- | --- | --- |
| Auto | Name the selected fact, then a directly relevant companion if present. Give the reason through the pairing. | Urgency, ranking the person, summarizing every field | “You recorded 4½ hours of sleep and rated your energy as good. Both are part of this entry.” Optional “Does one of those stand out to you?” |
| Hydration | Counter → scope of amount → one relevant context | Dehydration, adequacy, compensation, required intake | “So far, 500 ml of water is logged. Badminton is in the same entry.” Optional “Does anything about drinking water on a badminton day stand out to you?” |
| Sleep | Duration or selected category → felt energy as a separate perspective | Sleep debt, recovery quality, biological mechanism or bedtime advice | “You logged 4½ hours of sleep. You also marked your energy as good.” Optional “How did that amount of sleep feel to you?” |
| Activity | Named activity or mix → self-report if useful | Actual exertion, productivity, fitness, performance or a recovery prescription | “You logged badminton and a rest period on the same date.” Optional “Which part of that mix stood out?” |
| Drinks | One item → its own attributes → stop | Dose in mg or grams, effect on sleep, diet or moral judgment | “Your coffee entry lists medium caffeine and regular sweetness.” Optional “Which detail were you curious about?” |
| Mind | Attribute each choice to its source → leave the difference open | Diagnosis, personality, therapy, assuming a requested support happened | “You chose ‘Relaxed’ overall and ‘Worried’ in Mind Note. There’s room for both.” Optional “Does either word feel closer to this moment?” Prefer simply ending when no question helps. |
| Practice | Name the entry or acknowledge none → optional context → ownership | Merit, spiritual level, improvement, streak, assumed calm | “You recorded eight minutes of noticing your breath. What that time meant is yours to say.” Optional “Did anything stand out in that time?” |

**Auto resolution proposal.** Build one candidate per eligible domain. Prefer a direct primary with an independent allowed companion, then a standalone direct primary. Count neither a derived label nor extra copies of a field as support. For ties try sleep, activity, hydration, drinks, mind, then standalone energy, a fixed reviewable order favoring a reported sleep–energy pair on R. This is a tie rule, with a risk of hiding other domains on repetitive rich days. Evaluate that bias against a neutral two-fact overview before approval. Do not rank by severity, profile, repeated selections, time, language, text length or random rotation. In Auto, no private text quotation. Keep practice outside Auto by default pending an explicit decision on the historical scope. P alone can say “There’s little here for an automatic reading” without implying nothing was recorded. A suggested observation must never convert an Auto choice into user intent. Energy is a possible subject within Auto, never an eighth picker root.

## 6. Four periods as a reading context

Today’s [decorative state Orb](../../script.js#L6002) switches between sun and moon at 05:00 and 19:00. The [Reflection action](../../script.js#L7747) currently says “สรุปวันนี้”, “Reflect”, “今日回顾”. Neither the decoration nor the refresh timer is evidence of when an event occurred. R1 proposes **one clock sample at explicit generation**. The label may preview the current period while idle. It must retain an action verb and an accessible name. These are review candidates, with local half-open intervals.

| Local clock | TH | EN | ZH | Framing permission |
| --- | --- | --- | --- | --- |
| [05:00, 12:00) | ทบทวน · ช่วงเช้า | Reflect · Morning | 回顾 · 早晨 | Lead with what is recorded so far. No pace extrapolation. |
| [12:00, 17:00) | ทบทวน · ช่วงบ่าย | Reflect · Daytime | 回顾 · 午后 | A running observation may sit beside another entry. No remaining-day target. |
| [17:00, 21:00) | ทบทวน · ช่วงเย็น | Reflect · Evening | 回顾 · 傍晚 | A brief look back at the entry is possible. Do not conclude the day is finished. |
| [21:00, 24:00) or [00:00, 05:00) | ทบทวน · ช่วงกลางคืน | Reflect · Night | 回顾 · 夜间 | Use the recording date for clarity, particularly after midnight. Drop next-step pressure. No assumption of bedtime or waking. |
| Earlier selected date | ทบทวน · {วันที่} | Reflect · {date} | 回顾 · {日期} | Retrospective, no present-day invitation, no invented time period. |

**Recommendation for review.** Trial “Afternoon” alongside Daytime because noon–17:00 is narrower than everyday “daytime” and matches บ่าย and 午后. Consider ช่วงกลางวัน / 白天 if the wider English sense is preferred. Test ช่วงค่ำ / 晚间 for the later part of Evening. A 19:00 Night boundary aligns with the icon but shortens Evening and suggests an early end to the day. Retain the four proposed windows for evaluation and decouple the icon. A safer fallback is a stable localized “Reflect” button with a separate optional time hint. No schedule question, location lookup or new preference. These are language boundaries, with no change to evidence thresholds.

| Scenario | Required behavior on a future explicit request |
| --- | --- |
| Date authority | Read the local calendar date and time from the same instant, with the current local offset. Compare against the active recording date. UTC day, latest saved row and cached startup date can each point to the wrong day. Use the existing [rollover decision](../../script.js#L6286) and [draft conflict protection](../../script.js#L6220). Never silently move an entry for a label. |
| Same date | Treat cumulative inputs as potentially partial at every hour. A stated duration stays a duration. “At this morning’s reading” describes observation. “You drank it this morning” needs an event time the counter does not supply. Entry order supplies no chronology. |
| Earlier date | Use the date as the scope. Neutralize today's wording in the greeting, root declaration, body, invitation and Thai closing together. Never infer completeness or the original time. A saved row viewed as history retains its own text. Restoring inputs into a different active date is a separate explicit workflow. It provides no original event time. |
| Future, invalid or unresolved date | Do not invent a current period, pull future history or infer a shift schedule. Keep the original draft and existing date safeguards. Use a neutral date cue if valid but pending. Defer a new dated reading until the existing ambiguity is resolved. |
| Midnight, travel, daylight saving | A night spans two calendar dates. 00:15 on 2 Nov is 2 Nov locally. A retained 1 Nov form is historical once confirmed. Recompute the local comparison on resume and the next request. Offset changes and repeated or skipped wall hours do not shift saved dates or invent additional records. No 24-hour subtraction for yesterday. |
| During pulse or later | Capture once before the delay. A period boundary alone cannot cancel, relabel or regenerate. Retain original text and scope across navigation, preference changes, reload and time travel. A genuine recording-date change keeps the old reading with its date. Clear and press again for a fresh reading. Only an explicit confirmed save replaces a saved reading. |

Candidate historic Thai data-first ending “จากบันทึกของวันนั้น หนูอ่านได้เท่านี้ค่ะ” illustrates a necessary exception to current today-specific copy. Keep tone choice and addressing behavior. Review all five historical variants and their preview implications before wiring them. If scope cannot be conveyed safely, use an approved date-neutral ending. Existing saved words remain literal.

**Counterfactual for review.** Hold a badminton entry and a good energy rating fixed. At 08:00 a compact reading could say “So far, you’ve logged badminton and rated your energy as good.” At 18:00 the same pair can support a retrospective invitation, “You logged badminton and rated your energy as good. How did the game feel to you?” At 23:00 prefer the date and the pair alone. For 4½ hours of sleep in isolation, the fact should be identical across all four periods. This distinction keeps the clock from acting as evidence of activity, fatigue or rest.

## 7. One semantic plan, two projections

Use the explicit inputs and claim trace of Living Overview as a precedent. Daily needs its own admission rules for form values, unsaved inputs and one date. Keep the trace in memory for tests and explanation. No analytics or new write path.

| Boundary | Responsibility | Output and invariant |
| --- | --- | --- |
| Capture | Orb handler resolves date ownership, freezes normalized current inputs with origin where known, requested key, clock scope, locale, supported profile and the existing bounded earlier-row context. | One immutable request. No subsequent storage or clock reads by the planner. Missing provenance stays unknown. |
| Admit | Validate per field before applying display defaults. Mark direct, derived, explicitly absent, unavailable, ambiguous, or conflicting. Preserve field, date, units and source kind. | Evidence IDs plus exclusion reasons. No inference from a default, blank, or repeated derivative. If normalization has already erased the distinction, omit the stronger claim. |
| Choose | Apply the root's relevance contract. Resolve Auto separately. Apply partial-day and historical restrictions before composing. | Requested key, subject, selection reason, eligible lead and at most one useful companion. A missing manual lead produces only a root-specific limit. |
| Plan | Represent each proposition as fact, co-recording, limitation or optional invitation. Attach evidence IDs, temporal scope, permitted relation and required qualifiers. | One claim per distinct meaning. A limitation cannot be removed while its dependent claim remains. No prose, model, storage or random source. |
| Realize | Use localized sentence patterns for whole relations with typed values, plural and unit handling, then the supported opening, address and closing. | Same domain facts, source distinctions, uncertainty and agency in TH/EN/ZH. The full form may expand context already disclosed in compact form. Neither introduces a new observation, interpretation or advice. |
| Validate and freeze | Check claim coverage, required qualifiers, safe literal text, supported locale and final signature. | If a relation cannot be expressed, remove it in both versions and retain an admissible primary. If that fails, use a localized scope statement. Capture both outputs once. |

**Example plan for R, Auto, 08:00.** This review notation is for discussion only.

```json
{
  "requested": "auto",
  "subject": "sleep_recovery",
  "reason": "direct_pair_then_stable_order",
  "scope": {"date": "2026-11-01", "relation": "current", "period": "morning"},
  "facts": [
    {"id": "s", "source": "form.sleepHours", "value": 4.5, "unit": "h"},
    {"id": "e", "source": "form.selectedState.energy", "value": "ดี"}
  ],
  "claims": [
    {"kind": "reported_duration", "refs": ["s"]},
    {"kind": "self_rating", "refs": ["e"]},
    {"kind": "same_entry", "refs": ["s", "e"], "limit": "no_order_or_cause"}
  ],
  "invitation": null
}
```

Manual Sleep can share these facts. Auto can briefly indicate the chosen starting point while manual Sleep goes straight to the user's question. No need to force a difference when both legitimately answer the same question. The requested key remains different.

**Rules for connecting evidence**

* A companion must clarify the lead, preserve an important difference, or delimit a quantity. Require one compatible date and source scope. Reject a relation built only on a related word. Do not turn an Energy Cause choice into independent proof. For example, the same sleep hours and derived category cannot corroborate each other.
* Keep same-field conflict separate from two valid perspectives. Two incompatible water totals block that amount. Short sleep and good energy may coexist. If the companion is excluded, remove the connector too. An important disagreement must never be resolved by the renderer.
* Prior rows remain a separate, explicitly dated channel. Prefer a current fact. For an empty Auto reading, consider at most one earlier admissible topic from the existing three rows, naming its date and avoiding trend language. Prefer the nearest unambiguous qualifying date, then the existing cue order. Withhold disputed dates and sensitive free text. With a manual root and no primary, stop at the current gap. Avoid earlier-day comparisons to partial totals. Changing prior-topic priority or removing rich continuity is a review decision.
* GYC settings and outputs never enter this plan, even to suppress duplicates. Keep the strip's consent, thresholds and lifecycle independent. If proximity creates repetition, evaluate removing the optional **Daily** prior cue consistently, including when the strip is off. Do not pass GYC facts through another route. Never call Overview, Pearson or Field Review for a Daily claim.
* Use an explicit vocabulary mapping in one place, for example matrix `Mind_State` → form `selectedState.mind` → saved `Mind`. Test that every referenced field has an owner. An unknown key fails closed. Preserve the matrix as picker metadata and reconcile the descriptive attention arrays with the executable contracts. Do not add a third divergent weighting table.

**Language design.** Compose relations such as duration with self-rating, two perspectives, one drink with two attributes, or practice recorded without duration. Let each locale supply idiomatic syntax and grammatical forms for the values. An imperative chip can become “noticing your breath” in English prose. Avoid literal “root”, “loop”, score labels, repeated subject introductions and a qualifier on every sentence. An explicit “recorded” can carry attribution for a whole pair. Do not manufacture warmth through reassurance. Bind user text as literal data outside address substitution, sentence smoothing and translation. Prefer note presence over free-text quotation until quotation scope is approved. Keep the signature separate from factual clauses.

**Invitation rule to trial.** Default to no invitation. A manual lens may add one when a direct pair leaves a specific experiential question open, the selected date is current, the period is Daytime or Evening, and the person has not already supplied that perspective or requested support. A general energy rating does not describe how a particular game felt. Exclude conflict, note-only cases and questions that ask for more logging. Auto starts without a question. The examples in §5 describe possible language for later review, including alternatives outside this conservative trial.

Variation follows evidence state, relation, clock relevance and optional closing. No table of seven complete scripts times four periods times three languages times six tone states. Test one family of semantic relations per locale, a small set of temporal scopes and a closing layer. Repetition checks use claim IDs and evidence IDs before realization, followed by human read-aloud checks. Identical inputs may produce identical readings indefinitely.

**Provenance proposal, subject to approval.** Keep v1 readable with its exact validation and protection rules. For future new generations investigate a versioned draft envelope binding source, requested root and localized metadata at generation, whether an explicit selection is actually known, reading scope, language, rule version and both frozen texts. A period and local date usually suffice. Avoid retaining a precise timestamp, location, profile copy, earlier rows or full trace solely for this purpose. Preserve current signal invalidation. Add normalized practice fields for any plan consulting practice, including a previously missing practice lead. Check the fields the save actually writes. An unrelated practice change should leave a water reading alone. Keep historical context frozen as of the reading. Define any future history invalidation separately. Never infer a legacy generation root from prose or picker state. Validate v1/vNext reload, older clients, failed saves and mixed-version rollback before authorizing persistence. No envelope is introduced here.

## 8. Representative before and after

Current excerpts were captured before drafting these examples. **After** is authored review copy. Proposed bodies omit the common greeting, optional Thai ending and signature. All R examples share the exact form in §9 and are read at 18:00. The fixture supplies explicit drink attributes. If their origin is unavailable in a restored form, name the coffee alone.

| Case | Before, current excerpt | After, candidate |
| --- | --- | --- |
| R · Auto | “Today included real energy use, while the overall mind state seems supportive.” | “Two details stand out together in this entry. You logged 4½ hours of sleep and marked your energy as good.” |
| R · Hydration | “Placed beside a steady-load day and caffeine and sweetness, this reads more like returning to a basic care rhythm than rushing to compensate.” | “So far, you’ve logged 500 ml of water. Badminton is in the same entry.” |
| R · Sleep | “If the body still feels underfilled, recovery can lead the next rhythm before adding more.” | “You logged 4½ hours of sleep and marked your energy as good. That leaves open how rested you felt.” |
| R · Activity | “Placed beside sleep was about 4.5 hours, this load asks to be read with recovery nearby.” | “Badminton is in your activity log. You also marked your energy as good.” |
| R · Drinks | “Today’s caffeine came from “Black coffee”.” | “The black coffee entry lists medium caffeine and regular sweetness.” |
| R · Mind | “The selected support cue is Rest first.” | “You chose ‘Relaxed’ for your overall state and ‘Worried’ in Mind Note. Both can fit in one entry.” |
| R · Practice | “Today included Notice the breath for about 8 minutes.” | “You recorded eight minutes of noticing your breath. What that time meant is yours to say.” |
| E · Activity | “The saved load level is Light Load.” | “I don’t see any activities in this entry, so I’ll leave the question of effort open.” |
| W · Drinks | “Water is about 500 ml, so it can remain the base around these drinks.” | “You chose drinks. I don’t see a drink entry to reflect on yet.” |
| Explicit none · Practice | “I do not see practice data recorded for today, so I will not define the day for you.” | “You marked ‘No practice’. That can stand on its own.” |

**Time and locale contrast.** W Hydration returned “วันนี้น้ำประมาณ 500 ml และยังค่อย ๆ กลับฐานอยู่”, “Water today was about 500 ml, still gently returning to base.” and “今天饮水约 500 ml，还在慢慢回到基础。” at all tested times, including the earlier date. The proposed set below keeps one amount and no claim about total intake. The time describes the reading.

| W viewed at | TH | EN | ZH |
| --- | --- | --- | --- |
| 08:00 | ตอนที่ดูบันทึกเช้านี้ มีรายการน้ำ 500 มล. ค่ะ | As of this morning, you’ve logged 500 ml of water. | 今早查看时，饮水记录是 500 毫升。 |
| 14:00 | ถึงตอนนี้บันทึกน้ำไว้ 500 มล. ค่ะ | So far, you’ve logged 500 ml of water. | 到目前为止，已记录饮水 500 毫升。 |
| 18:00 | พอเปิดดูช่วงเย็น ยอดน้ำที่บันทึกไว้คือ 500 มล. ค่ะ | Looking at the entry this evening, I see 500 ml of water logged. | 傍晚查看时，饮水记录是 500 毫升。 |
| 23:00 or 00:15 on 1 Nov | ในบันทึกวันที่ 1 พ.ย. มีน้ำ 500 มล. ค่ะ | The 1 November entry shows 500 ml of water. | 11 月 1 日的饮水记录是 500 毫升。 |
| 21 Oct viewed on 1 Nov | วันที่ 21 ต.ค. บันทึกน้ำไว้ 500 มล. ค่ะ | The 21 October entry shows 500 ml of water. | 10 月 21 日的饮水记录是 500 毫升。 |

**A second semantic check.** R Mind currently says “วันนี้ state ใจที่เลือกไว้คือ ผ่อนคลาย” and “今天选择的心的状态是 放松。” For the paired plan, compare “ภาพรวมใจที่เลือกไว้คือ ‘ผ่อนคลาย’ ส่วนในบันทึกใจมีคำว่า ‘กังวล’ สองอย่างนี้อยู่ด้วยกันได้ค่ะ” with “You chose ‘Relaxed’ overall and ‘Worried’ in Mind Note. There’s room for both.” and “你为整体心情选了‘放松’，在心情记录里选了‘担心’。两种感受可以同时存在。” Review source distinctions in each language. None says which came first or which is more true.

**Display versus save.** R Auto’s current full result contains “Estimated hydration range today: 2,800-3,300 ml” absent from the compact reading. For the proposed §7 plan, compact could say “You logged 4½ hours of sleep and rated your energy as good.” Full could say “Your sleep entry shows 4½ hours. In the same check-in you described your energy as good. Those are two separate observations.” Both carry the same facts and qualification. Independent Today guidance, `Tomorrow_Focus` and `NuTuenSai_Reminder` require their own compatibility audit. This proposal changes no calculation.

## 9. Synthetic evaluation corpus and acceptance

### Measured baseline and replay

Using [syntheticApp](../../tests/helpers/syntheticApp.js), exercise four forms (E empty, W water only, P practice only, R rich with differing perspectives), seven roots, three locales and five clock/date conditions. Local time is UTC for repeatability, with empty history. The earlier date is injected into form state solely to isolate composition. This does not establish date-picker availability or simulate a user's navigation.

* **420 display/full pairs** across 84 form × root × locale groups. For each group, three other times and the earlier date produced zero differences from 08:00. All exact replays were stable. Only R Auto differed between full and compact, in all three locales at each of five conditions (15 pairs). This demonstrates current invariance for these fixtures, without judging it as a quality score.
* **72 additional profile combinations** used W Hydration, four address states and six tone states per locale. Thai produced 24 distinct displays. English and Chinese each produced one. Distinct strings alone do not prove semantic equivalence.
* The separate handler and in-memory worksheet checks in §§3 and 10 used synthetic storage, controlled pulse completion and the test suite's DOM and XLSX stubs. No real worksheet round trip or running UI is implied.

<details>
<summary>Replay the baseline comparison from the repository root with TZ=UTC node on standard input</summary>

```js
const { syntheticApp } = require("./tests/helpers/syntheticApp")
const W = { waterMl: 500 }
const P = { practiceRoot: "body", practiceType: "breath_awareness", practiceMinutes: 8 }
const R = {
  ...W, ...P, sleepHours: 4.5, activities: ["แบดมินตัน"],
  selectedState: { energy: "ดี", mind: "ผ่อนคลาย", sleep: "น้อย" },
  drinkProfiles: [{ type: "black_coffee", caffeine: "medium", sweetness: "normal",
    milk: "no", amount: "1 glass" }],
  mindNoteFeeling: "worried", mindNoteSupport: "rest_first"
}
const cases = { E: {}, W, P, R }
function fixture(input, language, hour, date, profile = {}) {
  const { run } = syntheticApp({ language, now: "2026-11-01T" + hour + ":00:00Z",
    values: { mhb_user_intention_profile_v1: JSON.stringify(profile) } })
  run("Object.assign(appState," + JSON.stringify({ ...input, date }) + ")")
  run("appState.loadScore=calculateLoadScore();appState.loadLevel=getLoadLevel(appState.loadScore)")
  return root => {
    run("setSelectedReflectionRoot(" + JSON.stringify(root) + ")")
    return run("[ensureReflectionSignature(buildReflectionDisplay()),ensureReflectionSignature(buildReflection())]")
  }
}
const roots = syntheticApp().run("REFLECTION_ROOT_OPTIONS")
const today = "2026-11-01"
let pairs = 0, differences = 0, changed = 0, unstable = 0
for (const language of ["th", "en", "zh"]) {
  for (const [id, state] of Object.entries(cases)) {
    const base = new Map()
    for (const slot of ["08", "14", "18", "23", "past"]) {
      const read = slot === "past" ? fixture(state, language, "08", "2026-10-21")
        : fixture(state, language, slot, today)
      for (const root of roots) {
        const [display, full] = read(root)
        const key = JSON.stringify([display, full])
        pairs++
        if (display !== full) differences++
        if (slot === "08") base.set(root, key)
        if (base.get(root) !== key) changed++
        if (JSON.stringify(read(root)) !== key) unstable++
        if (slot === "08" && language === "en") console.log(id, root, display, full)
      }
    }
  }
  const variants = new Set()
  for (const style of ["", "senior_name", "polite_name", "name_only"]) {
    for (const preferredTone of ["", "gentle", "concise", "data_first", "friendly", "mindful"]) {
      const read = fixture(W, language, "08", today, {
        displayName: style ? "นที" : "", addressStyle: style || "senior_name", preferredTone
      })
      variants.add(read("hydration")[0])
    }
  }
  console.log(language, variants.size)
}
console.log({ pairs, differences, changed, unstable })
```

</details>

### Proposed review set

Use `fixture / root / selected date / observation instant + zone / locale / profile` as a case ID. For each, record expected fact IDs, withheld IDs with reason, relation, invitation permission, and any required qualifier. Review the plan first, then both renderings. All expected outputs below are design targets. No vNext evaluator was run.

| Group | Inputs or mutation | Required result |
| --- | --- | --- |
| E, all roots | Empty current form in each period, plus older date | Auto states scope. Each manual branch names only its own gap. No default load, water status, abstention, unrecorded practice or action. |
| W, all roots | 500 ml only, then add a drink profile, then remove water | Auto can name 500 ml. Water alone cannot support a Drinks claim. After removal Hydration stays selected. Each added value changes only the relations it licenses. |
| P, all roots | Practice alone. Vary minutes through blank, 0, 1, 10, 11, 14, 15, 18. Try group alone, explicit none, note alone, none plus positive minutes before normalization. | Preserve specific evidence without escalation, merit or inferred calm. No manufactured session, silence about practice in Auto under the recommended default. |
| R, all roots | Fixed form in replay. Change only root, then clock, then language and tone. | §8 topics survive without a repeated universal closing. Auto retains requested key. Sleep and energy, overall mind and feeling stay distinct. Verify rich compact/full parity. |
| S, Sleep | Hours 0, 4.5, 7, blank with category only, blank with only `energyCauses=["sleep_low"]`, mismatching raw label plus hours | Distinguish a valid duration from a label and an attributed cause. No invented hours. Do not count derivation twice. Test raw conflicts before lossy normalization. |
| L, Activity | Empty, recovery only, generic work, sport plus rest, run with and without matched details, mismatching app points | Name only supported types. No inferred occupation, effort, causal sequence or unbound distance. |
| D, Drinks | Legacy coffee label alone, explicit profile with none, two different profiles, disputed score, partial profile normalized to defaults | No mg, grams or abstention claim. Do not assign sweetness from one item to another. Suppress uncertain attributes. |
| M, Mind | Feeling alone, support alone, R, note-only with line breaks, literal “พี่” and markup-like text | Preserve the specific perspective. No instructions from the text, substitution inside a quote, HTML execution, private note leakage or diagnosis. |
| C, earlier context | 1 Nov empty, 27 Oct water 1,250 ml. Add older high-load row, then three newer rows, same-date conflicts, future row and malformed store | Distinguish “earlier” from “yesterday”. No trend, disputed fact, future evidence, fourth-row leakage or statement that storage failure means no entries. |
| G, GYC × Daily | Exact predecessor vs gap, off, unconfirmed, confirmed Auto/Custom, withdrawal, thresholds and inconsistent duplicate water/load | Holding Daily inputs fixed, toggle only consent. Only the strip changes. No statement about yesterday derived from the preference itself. No effect on saved text or Overview. |
| T, time | 04:59/05:00, 11:59/12:00, 16:59/17:00, 20:59/21:00, 23:59/00:00, late-night retained form, earlier and future labels | Correct half-open period and calendar relation. An earlier entry never inherits the current period. No event time, pacing rule, deadline, “tomorrow” task or historical “today” in any layer. |
| Z, time zones | Same instant 1 Nov 2026 18:30 UTC viewed in UTC and UTC+07, then offset change during pulse and repeated local hour | Local dates are 1 and 2 Nov respectively. Pinned 1 Nov is historical in the latter. No rewrite, extra reading, moved record or double counting. |
| F, freeze and save | Change picker or locale after press, reload, source edit during pulse, save unrelated group, edit practice 8→18, cancel, fail write, clear, regenerate, restore v1/unknown | A saved tuple belongs to its generation. Appropriate changed saves clear only eligible drafts. Exact earlier text survives failure and rollback. No automatic recomposition. |
| X, workbook | Standard one-row per key, missing fields, duplicate date with agreeing and conflicting rows, blank text with root, mismatched sheet data | Count at most one eligible saved reading per date. Preserve ambiguity. Auto and manual columns never swap roles. See §10. |

### Acceptance and human review

| Dimension | Evaluation and pass condition |
| --- | --- |
| Evidence fidelity | Every claim has an admissible source, date, unit and attribution or a demonstrated absence. Delete a source and its dependent predicates must disappear. Zero invented observations or unsupported reassurance. |
| Root differentiation | Blind the opening on R. A reviewer should identify each manual lead from the question it answers. E must acknowledge the correct missing domain. Fail a body that still fits an unrelated lens after swapping a noun. |
| Temporal fit | Verify all T/Z boundaries, frozen text and past-date language. Changing only time may change scope or optionality, never the factual interpretation of energy or sleep. Identical safe wording is acceptable. |
| Naturalness and repetition | Read adjacent cases aloud in each language. Mark pasted UI labels, unclear pronouns, awkward translation, redundant disclaimers, repeated facts and automatic prompts. No duplicate semantic claim within a reading. Repeated input permits repeated output. |
| Cross-domain relevance | Remove the companion. The primary must remain true. Require an explicit reason to retain each companion. Unrelated additions cannot displace a manual lead. |
| Uncertainty and agency | Review blank, explicit none, conflict and different-perspective pairs separately. No causal, diagnostic, treatment, productivity, spiritual or frequency inference. No required task, correction prompt or hidden preference. |
| Language and projection consistency | Compare claim IDs, negation, scope, qualifiers, numerals, units, feasibility of skipping the invitation and ownership across TH/EN/ZH and both versions. Thai style may vary only the address and approved closing. No saved-only prescription. |

For each family NuTuenSai and language reviewers mark **accept**, **revise** or **block**, identifying the exact claim or phrase and reason. Compare before and candidate without labels first, then inspect sources. Block on any unsupported fact, scope, consent, attribution, ownership or persistence failure. Resolve language revisions and rerun affected pairs before pnat decides. Averages, word counts and sentence complexity cannot offset a failure. Human naturalness, translation acceptance and usability remain unverified.

## 10. Saved Reflection Root History, Excel and future MSS

### Current behavior verified

[Metadata creation](../../script.js#L5900), [row building](../../script.js#L10874), [layer merge](../../script.js#L10980) and [verified write](../../script.js#L11310) show the following boundaries.

| Stored field | Current meaning and limitation |
| --- | --- |
| `Reflection_Root` | Supported picker key read on Reflection save. Unknown keys normalize to blank. No resolved Auto domain exists. |
| `Reflection_Root_Label` | Localized matrix display label at save. It may differ from the language in the reading. Never group by label. |
| `Reflection_Root_Source` | `manual_picker` for every current key, **including initial Auto**. Does not prove a click, explicit selection or generation-time authorship. |
| `Reflection_Root_Declaration` | Manual opening or Auto preview copy at save. A human-readable description, unsuitable for inferring the selected root or language of an older generation. |
| `Reflection_Text` | Full stored reading. [Saved status](../../script.js#L11054) depends on actual text. Tomorrow focus, reminder, picker and draft are insufficient. Draft provenance does not accompany the saved row as a generation record. |

Normal saves update the first same-date row with confirmation or append a new one. Today and Mind Note writes can preserve an older saved reflection alongside newer observations. Neither the row's current observations nor the current profile can reconstruct a historical generation. [Restoring a saved row](../../script.js#L11281) sets the picker from its key or Auto, independently of restoring a dated draft.

[Export](../../script.js#L11824) projects the four fields into both `Daily_Log` and `Reflections`. The latter includes text and Mind Note fields and emits a row even if reflection text is blank. `DAILY_LOG_COLUMNS` excludes `Reflection_Text`. [Import](../../script.js#L14811) starts from Daily_Log dates, merges nonempty mapped fields individually ahead of the row fallback, and applies legacy normalization. [readReflectionMap](../../script.js#L14883) keeps the last Reflections row encountered for each normalized date. This is file order, without an edit timestamp.

**Synthetic worksheet evidence.** For each of the seven keys, generated R, saved, exported to the in-memory XLSX stub following [inclusiveActivity.test.js](../../tests/inclusiveActivity.test.js#L84), then imported the two sheet objects into fresh synthetic storage. All four fields and those seven English texts matched. This cannot guarantee byte identity for arbitrary legacy workbooks. In a second probe, two 1 Nov Daily_Log rows (500 and 800 ml, first labeled Hydration) and two Reflections rows (hydration/A then mind_state/B without labels) yielded two rows with `mind_state` and B. The first retained label Hydration. Earlier information can already be lost on import.

### Proposed statistics boundary

1. Derive locally on request from valid saved dates and nonblank full text. Ignore clicks, drafts, previews, generation attempts and empty reflection rows. A confirmed same-date replacement changes one date. Clearing a preview changes no count. Do not write an event stream.
2. Group by normalized date before aggregation. Count an unambiguous saved tuple once. Collapse demonstrably identical copies only with reliable provenance. Quarantine disputed or potentially lossy duplicate joins and surface excluded-date counts separately. Never elect a winner by row order. Once a join has erased a distinction, the post-import row cannot recover it.
3. Separate **requested manual lens**, **Auto mode**, **system-selected subject under Auto** and **unknown/legacy**. Today's non-Auto values can describe saved picker labels only. They cannot safely measure verified generation-time intention. Do not infer that initial Auto was explicitly chosen. Do not backfill an Auto subject from text or today’s algorithm. Show a denominator of eligible saved dates and disclose unclassified coverage.
4. Before claiming explicit choice statistics, decide how to preserve the generation-bound request and distinguish explicit choice, inherited/default mode and any Auto subject through save and export. Keep original field meanings. If new semantics need transport, use a separately authorized versioned migration and round-trip contract. Until then withhold unsupported breakdowns. No new fields in R1.
5. No inference about concerns, adherence, health, psychological state or future preference from frequency. Keep records and exports under user control. No behavioral logging, model-training collection, automatic personalization, or data transfer.

### Optional MSS × MHB boundary

An eventual authorized local experiment could give MSS a minimal, versioned set of permitted claim IDs, values, units, relationships, uncertainty and language. MHB owns evidence admission, intention, consent, dates, canonical text and all writes. MSS could propose **expression only** in an isolated review flow. Start with synthetic plans and reviewed phrase IDs, no raw workbook, name, private notes, GYC settings, history or credentials. Require a distinct user-authorized handoff, no remote fallback, retention or training. Reject added claims, missing qualifications and altered values. Free-form paraphrase has no reliable automatic semantic guarantee, so keep it outside canonical Daily save. A disabled or unavailable model, timeout or failed validation leaves deterministic output intact. No endpoint, runtime, transport or integration was invoked or added.

## 11. Risks, trade-offs and alternatives

| Option or risk | Judgment and mitigation |
| --- | --- |
| Patch each string or prepend period greetings | Fast for grammar, leaves the empty Light Load, duplicated meaning and save mismatch intact. Reserve copy changes for validated relations. |
| Reuse Overview wholesale | Strong evidence trace, incompatible record scope and different roots. Reuse the separation of concerns. Do not import multi-date statistics into Daily. |
| Make the current matrix executable as-is | Fewer files, but conceptual aliases, default values and differing roles would silently admit unsupported claims. Validate the mapping first. |
| Pick the most extreme value or vary by date seed | Creates implicit urgency or changes wording without a reason. Stable rules are easier to explain but may favor a recurring subject. Review repeated rich fixtures and compare a two-fact Auto fallback. |
| Two complete composers versus one shared plan | Independent prose preserves legacy detail at a risk of unseen assertions. One plan can lose valued detail. Inventory each dropped full-only observation with pnat. Preserve already saved output literally. |
| Record more time and intent metadata | Can improve auditability at the cost of privacy and migration complexity. Prefer the minimal generation binding and coarse period. Defer history claims that need unavailable provenance. |
| Ask users to confirm each inferred relation | Adds work and encourages over-monitoring. Keep focus, explicit Orb, optional save, and existing real conflict decisions. Drop uncertain relations automatically. |

## 12. Suggested implementation sequence

Each slice requires separate authorization. No production work begins in R1.

| Slice | Depends on | Exit evidence |
| --- | --- | --- |
| R2 · Characterization and contracts | Review of §§3–5 | Convert replay, mismatch probes, clock cases and legacy handling to synthetic tests. Freeze baseline and field mapping. Decide which old outputs must change. |
| R3 · Request ownership and lifecycle | R2 and approved draft compatibility rules | Binding survives picker and locale changes, reload and save. Practice source changes invalidate only the appropriate reading. Verified failure, rollback and older-client behavior. No new Excel semantics. |
| R4 · Isolated daily evidence and planning | R2, approved root and earlier-context rules | Pure planner over immutable fixtures with claim/exclusion trace. Test empty and conflicting forms first, then practice, water, sleep, activity, drinks, mind and Auto. No app wiring. |
| R5 · Time and expression | R4, approved period experiment and tone scope | Boundary, mixed language, address, optionality and compact/full tests. NuTuenSai and native-language review of paired examples. R3 and R4 may proceed independently after decisions. |
| R6 · Integrate only after review | R3–R5 | Explicit Orb only, frozen draft lifecycle, no GYC or Overview regression, offline upgrade, browser and physical mobile accessibility checks, full regression and release assessment. No historic text rewrite. |
| Future private history or MSS study | Separate approval and appropriate provenance or handoff contract | Independent opt-in scopes. Neither is a prerequisite for Daily. |

## 13. Decisions for pnat with NuTuenSai review

1. **Generation ownership.** Approve binding the reading and its localized metadata to the request, with a compatible draft version and practice-aware invalidation. Decide the conservative treatment of old text with uncertain roots before saving or counting it.
2. **Attention.** Trial the proposed direct-pair Auto order against a two-independent-fact alternative. Keep manual lenses locked and practice outside default Auto. Decide whether cross-root practice presence or explicit note quotation is ever appropriate.
3. **Continuity.** Choose whether to retain one dated earlier cue in empty Auto, and whether rich Daily history should be narrowed. Keep GYC consent and Overview unchanged in either case.
4. **Time and voice.** Evaluate the proposed four windows, Afternoon vs Daytime, action label vs separate hint, and date-neutral Thai endings. Decide whether optional observations add value for the specific pair. No new schedule setting is recommended.
5. **Visibility and portability.** Approve the shared semantic coverage requirement before removing full-only content. Defer saved history claims until duplicate handling and exportable provenance are settled. Reserve MSS for separate authorization.

**Release communication.** Under the [release protocol](../MHB_RELEASE_COMMUNICATION_PROTOCOL.md), R1 is an Internal Patch. Documentation only, no user-facing behavior, data, privacy, action or cache change. No announcement recommended. Keep `gentle-yesterday-context-introduction` and its TH/EN/ZH content. No new localized notice required. Architecture and UX review remain pending. Assess any future behavior change against its actual release scope.
