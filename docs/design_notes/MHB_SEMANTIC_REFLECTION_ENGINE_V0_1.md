# MHB Semantic Reflection Engine v0.1

**R2-B · READY FOR HUMAN REVIEW · local candidate**

pnat owns the decision. NuTuenSai reviews architecture, UX and alignment. Codex implemented and verified this candidate with synthetic fixtures. The question for review is whether the chosen evidence helps answer the person's question while leaving its meaning with them.

## 1. Starting point

The clean checkout was on `main`. HEAD and the local tracking ref `origin/main` both resolved to `8351dec9b11be2de40bccf6534cd754958333141`. Its parent was `cbcaa22`. No baseline discrepancies. Node v24.14.1 passed 273/273 before edits. Product v2.5 — Back to Balance and the active TH/EN/ZH notice `gentle-yesterday-context-introduction` stay unchanged. The candidate shell moves from v0.1.27 to v0.1.28.

The [R1 design](MHB_CONTEXTUAL_REFLECTION_INTELLIGENCE_ARCHITECTURE_V0_1.md) supplies the question and evidence boundaries. The [R2-A implementation](MHB_REFLECTION_INTEGRITY_FOUNDATION_V0_1.md), [read-only contract](MHB_READ_ONLY_REFLECTION_CONTRACT_V0_1.md) and [invalidation contract](MHB_DAILY_REFLECTION_INVALIDATION_V0_1.md) govern what can replace an existing reading. Earlier source line links in those records refer to their respective revisions.

## 2. Discovery and decision

At the baseline, `generateReflectionWithPulse` captured a request and a single signed string. Manual selection bypassed Auto. Each manual builder combined a topic opening, detail anchors and additional localized context. The descriptive attention arrays listed fields, while the builders made the actual decisions. Sleep could mention caffeine twice and miss energy. Mind could spend its two anchors on an incomplete quote and support, dropping the selected feeling. Practice already distinguished session type, duration, a personal note and the person's ownership of meaning.

Auto ranked translated input anchors and combined overview, continuity, adjustment, tomorrow and Mind blocks. It used wording to group overlapping themes. R2-A's single projection removed facts visible only in the old longer save, including adaptive estimates. Its sparse branch could also leave a real 500 ml entry unnamed. Bringing back a second output would hide claims from the reader again. This candidate restores relevant detail in the one visible reading, including actual drink attributes, energy uncertainty and compatible run details. It leaves targets and general advice out.

The [Root Matrix](../../js/config/reflectionRootMatrix.js) still owns picker identities, labels and boundary vocabulary. Auto is active. Its empty field groups remain deliberate. One executable planner replaces the unused attention copy, manual segment builders and the old Auto ranking and prose deduplication paths. The existing [Overview evidence](MHB_LIVING_OVERVIEW_EVIDENCE_FOUNDATION_V0_1.md) and [period composer](MHB_LIVING_OVERVIEW_PERIOD_REFLECTION_COMPOSER_V0_1.md) illustrate explicit input contracts. Daily has a different owner for evidence, the selected form, including unsaved edits. It does not query Overview or use period statistics.

## 3. One decision before language

1. [Admission](../../script.js#L8468) starts with the existing reflection-specific signal checks. [Daily facts](../../script.js#L5053) select values, category keys, source kinds and explicit choices. Translated feedback, adaptive targets and legacy reminder interpretations cannot supply facts.
2. [Auto attention](../../script.js#L5104) runs only for an Auto request. Manual requests retain their requested topic, including when it is empty.
3. [Planning](../../script.js#L5131) returns `requested`, `focus`, `reason`, `status`, `relation`, ordered `primary` and `support`, `boundaries`, an optional earlier topic and selected-date scope. A missing primary yields no substitute. `reason: manual` identifies a manual lens. Auto has its own reason even when the facts coincide with a manual reading.
4. [Expression](../../script.js#L5240) maps only selected observations and their qualifiers to TH/EN/ZH. The root declaration, existing rhythm opening, Thai addressing, [Thai closing preference](MHB_REFLECTION_TONE_POLICY_DISCOVERY_V0_1.md) and signature surround the result. Complete quoted text stays outside address substitution. A historical form uses its date in the greeting and avoids today's gap wording. There are no clock periods or automatic updates.
5. The [Orb](../../script.js#L9092) freezes the same text for preview and saving. The plan goes out of scope. It never enters a draft, workbook, telemetry or root counter. Synthetic diagnostics call `planDailyReflection(root, buildSignals({forReflection:true}))` in the test harness. Plans may contain a short private quote. Never log them on real data.

For the synthetic sleep and energy pair, the plan has the following shape, with the date omitted here.

```json
{
  "requested": "auto",
  "focus": "sleep_recovery",
  "reason": "unexplainedEnergy",
  "status": "supported",
  "primary": [{ "kind": "hours", "hours": 4.5 }],
  "support": [{ "kind": "energy", "rating": "ดี", "uncertain": true, "attributed": [] }],
  "relation": "differentPerspectives",
  "boundaries": [],
  "earlier": null
}
```

The form uses canonical Thai state values in every UI language. A separate label maps each to its localized option. The planner never searches a rendered sentence. Optional next observations are omitted from current factual readings. Existing sparse earlier-topic invitations remain optional. This avoids a second generic instruction after an explicit need.

## 4. Manual contracts

| Request | Answerable question and minimum evidence | Context and stopping rule |
| --- | --- | --- |
| Hydration | What amount is in the water counter? Require positive finite water. Zero has ambiguous origin. | Prefer a compatible run or selected sport/outdoor work. An attached sweat rating cannot determine water requirements. Otherwise name one separately logged drink. Never add its assumed volume. |
| Sleep / Recovery | How does recorded sleep sit beside felt energy? Use valid hours, including zero, or a selected category. | Prefer self-rated energy and the person's declared possible factors. Short sleep and good energy, or good sleep and low energy, can coexist. Otherwise allow recorded activities. A cause alone supplies no sleep. |
| Load / Activity | Which work, movement or rest was selected? Require distinct recognized choices. | Keep rest beside work. Link distance, duration and sweat only to one compatible run. Label a supported classification as the app's grouping. Omit the band for rest alone, mixed rest and activity, or an excluded legacy sleep chip. Prefer energy, then sleep, when mixed rest is not already the point. |
| Drinks | Which entry carries which choices? Require a recognized type. | Describe the first and next distinct profile by type, caffeine and sweetness. This is a sample, never a cup count. Absent attributes stay absent. Explicit “None” belongs only to its item. One non-water drink can sit beside the separate counter. No doses or effects. |
| Mind | What did the person report or ask for? Overall choice, personal note, note feeling or support each suffice. | Attribute overall and note choices separately. Preserve the expressed need as a selection. Only the existing v1 supporting slot may add a practice observation. No inferred sentiment or evidence that the requested support occurred. |
| Practice Context | What practice entry is present? Type, positive duration, note or explicit none suffice. A group or zero alone does not. | Keep type and duration together. The existing short band permits a non-comparative acknowledgment. Other durations describe time only. A separate mind observation, sleep or activity can accompany a session. No quality, achievement or calm inference. A declared none never licenses a session. |

**Free text.** Keep the existing 90 UTF-16 unit manual quote budget. Quote only a complete, trimmed, single-line note without nested typographic double quotes in its own requested topic. Otherwise acknowledge presence. Never quote in Auto or across topics. This favors preserving the whole thought over showing a partial negative that the final clause changes. The original form field remains intact. Human review should consider whether to move to presence-only even for short manual notes.

## 5. Auto policy and limits

The first eligible row wins. Within each row read left to right. These are design choices for review. No score, field total, health severity, recency weighting, preference history or random rotation enters selection.

| Order | Opportunity |
| --- | --- |
| 1–4 | Sleep with rated energy and explicit uncertainty → expressed Mind need → sleep plus energy → overall Mind plus note feeling |
| 5–9 | Rest alongside activity → water with run sweat → energy with explicit cause choices → attached run detail → drink with at least one attribute |
| 10–11 | Activity with sleep or energy → water with relevant activity or a drink |
| 12–17 | Standalone Mind → sleep → activity → water → drinks → energy |
| Fallback | One bounded earlier topic for sparse current Auto if eligible, otherwise a scope statement |

An energy-only focus is internal. Practice remains outside Auto under R1's privacy recommendation and R2-A's dependency contract. No eighth picker option. A practice-only form gets a sparse Auto response. Auto may select a later drink with an attribute. For sleep plus energy, an explicit rest day with activity can add one short pair of names without a load verdict. Auto and manual Sleep may agree exactly on the observations.

Examples of priority changes include a single water entry becoming a water-and-sweat reading after a compatible run, or a sleep pair with an expressed need yielding to Mind when “Not sure” is cleared. Both require another Orb press. Repeated rich days may favor the same early rule. Review that bias with pnat before adjusting priority. Counting fields would bias selection toward detailed forms. Rotating by time or previous requests would make identical evidence harder to explain and require new context.

## 6. Uncertainty, continuity and CCA

The [R1 source review](MHB_CONTEXTUAL_REFLECTION_INTELLIGENCE_ARCHITECTURE_V0_1.md#4-cca-inspired-policy-bounded-to-reflection) records that the [published CCA reference](https://medium.com/@peeranat.earth/contextual-clinical-alignment-cca-a989110581d0) was inaccessible. The publication remains unverified here. These are engineering choices from approved local principles. There is no claim of clinical validation or professional assessment.

* Missing, invalid and conflicting primary entries are distinct where the form retains the distinction. Opposing reports on different dimensions are separate perspectives. A mismatched sleep category and duration or a positive practice duration with “No practice” withholds the disputed claim. Auto can still use another independently supported observation.
* “Not sure” is explicit uncertainty. An omitted cause says nothing about certainty. Multiple selected causes remain possible factors attributed to the person, including when uncertainty is also checked. Unknown no longer enters the depletion list. The planner never consumes the old physiological flags.
* The old continuity builder could treat one earlier coding entry plus light coding now as several days of cognitive effort. It scanned earlier free text for pressure. That builder and its use in Daily and the separate reminder fallback were removed. The latest three earlier rows remain the maximum for the existing sparse topic cue, with duplicate dates inside that window withheld. Retain load, water, sleep, structured Mind and drink topic order. No richer trend or prior-day prescription. Existing gap greetings are independent of topic selection.
* [Gentle Yesterday Context](MHB_GYC_REFLECTION_SURFACE_V0_1.md) remains a separate consented exact-date surface. No strip data, settings, thresholds or inferred preferences enter this plan. The earlier Daily channel predates the strip. No new historical reader or lookback was added.

## 7. R2-A lifecycle and compatibility

The [source signature](../../script.js#L5674) retains the dated v1 shape, four signal groups, Mind values and conditional practice signature. The existing Mind practice eligibility predicate is shared. Two raw conflicts needed special care. A derived category can mask a conflicting selected sleep choice, and the practice projection normally forces “none” to zero. Preserve those differing source values in the existing slots so a correction during the pulse rejects the earlier result. Equivalent valid inputs still compare equally.

The pending token, root/date checks, read-only display, explicit generation, ordinary Save, failed-write handling, legacy draft protections and restoration paths remain. A changed picker offers the Orb and keeps the earlier label. A changed relevant save retires a generated reading without replacing historical text. Language changes before save retain generation-time words and metadata. Auto still exports `Reflection_Root=auto`, its existing label and declaration and `Reflection_Root_Source=manual_picker`. The source cannot establish that the default picker was touched. No internal focus is exported. `Daily_Log` and `Reflections` share the four root fields. The latter carries the signed `Reflection_Text`.

Generated reflection and the independently computed `NuTuenSai_Reminder` and `Tomorrow_Focus` workbook fields have separate purposes. Those fields still use legacy guidance outside the semantic plan. No workbook column, scoring formula, new storage key or migration. Older normalization may already have erased conflicts or filled attributes. Unknown historical intent stays unknown. A peer save can retire a result without synchronizing another open form.

## 8. Synthetic comparison and December 31 observations

Human observations at about 19:19 and 21:30 motivated probes. Times have no effect on generation. The table compares actual English builder output at the baseline and candidate, excerpted without greetings. The synthetic evening form had 2,000 ml, 4.5 hours, Good, Not sure yet, black coffee with medium caffeine and no sweetness, light coding and explicit rest. For Mind add a fictional sewing note whose final sentence changes the emphasis, Learning and Thank myself. For Practice also add eight minutes of breath awareness.

| Request | Baseline excerpt or behavior | Candidate excerpt |
| --- | --- | --- |
| Auto | “Rest and not pushing more may fit the day better than adding more.” Two further invitations repeated the body and mind distinction. | “You rated your energy ‘Good’. You marked the reason as ‘Not sure yet’.” Sleep and the work/rest choices are retained. |
| Hydration | “Water today was about 2,000 ml, giving the day a steadier base.” | “You logged 2,000 ml of water.” Black coffee stays separate. |
| Sleep | “If the body still feels underfilled, recovery can lead the next rhythm before adding more.” | “You logged 4.5 hours of sleep.” The energy report and its uncertainty follow. “Both can be true without needing an explanation.” |
| Load | “This load asks to be read with recovery nearby.” | “A rest day can still include the activities you recorded.” |
| Drinks | “Today’s caffeine came from ‘Black coffee’.” | “The ‘Black coffee’ entry lists caffeine ‘Medium’ and sweetness ‘None’.” |
| Mind | The quote ended at “until next w…” and the feeling disappeared. | “You wrote a Mind Note.” Both “Learning” and “Thank myself” appear. “What this means is yours to say.” |
| Practice | “Today included Notice the breath for about 8 minutes.” | “You recorded ‘Notice the breath’ for 8 minutes.” “A short practice can stand on its own.” Meaning stays with the person. |

The first fixture without earlier rows did not itself reproduce every reported historical phrase. The earlier-load issue was separately traced in code. The private note and health records were never used. The same rich seven-request fixture in tests adds a measured run and an overall Mind choice to check distinct evidence sets under identical inputs.

## 9. Verification

| Check | Observed result |
| --- | --- |
| [Semantic tests](../../tests/semanticReflection.test.js) | 14 passed. Compare typed propositions and rendered text, 126 locale/tone/root combinations with rotating address styles, deterministic replay, UAT equivalents, conflicts, zeros, partial drinks, run ownership, sparse dates and private text. |
| [Lifecycle tests](../../tests/dailyReflectionInvalidation.test.js) | 45 passed including 19 R2-A tests and two new pulse/Auto cases. A former test of the retired thin-data helper now exercises the actual Orb with one and multiple observations while retaining its three-row assertion. |
| Focused command | `node --test tests/semanticReflection.test.js tests/dailyReflectionInvalidation.test.js` passed 59/59. |
| Full command | `node --test tests/*.test.js tests/*.test.mjs` passed 289/289. Zero failures, skips, cancellations or todos. Includes GYC, Profile, Overview, storage, workbook and service worker regressions. |

Chrome 159.0.8154.113 ran headless in fresh, temporary Playwright contexts on loopback. The 390 × 844 touch viewport and 1280 × 900 desktop, TH/EN/ZH and light/dark gave 12 combinations. Checks covered horizontal overflow, picker switch after water, previous status and matching text, save, practice 8 → 18, retirement and explicit regeneration, reload, same-date restore, Auto with sleep/energy/unknown, and both worksheet projections. A separate two-tab save invalidated the older preview. Switching English to Chinese before save preserved the English practice label and words.

The browser used an in-memory SheetJS adapter with external requests blocked. The Node harness also checks import and all 21 locale/root combinations. No native Excel round trip, external template or personal workbook was involved.

**Natural upgrade.** Started with the committed v0.1.27 assets, generated and saved a synthetic Auto reading, served the candidate, and requested a standard worker update check. Both caches coexisted while the new worker waited and the waiting notice appeared. Closing the last old client allowed activation and cleanup to v0.1.28 alone. All stored values and old v1 text/provenance matched after reopening and after two offline reloads. Saving the old reading after switching focus kept Auto. New offline Activity with missing evidence omitted Light Load. No forced activation, data clearing or real browser profile.

## 10. Review and handoff

* **Human review.** Evaluate early-rule bias, preserving the practice boundary, complete short quotes versus presence only, the activity pair beside Auto sleep, and omission of broad continuity. Thai technical terms in existing option names may remain. Automated checks establish fact coverage, not native-language acceptance.
* **Physical acceptance pending.** Test iPhone Safari and the installed Home Screen app separately with synthetic drafts. Check switching during the pulse, language changes, saving and restoring, retiring a reading after an edit, and updating with an open client followed by offline reopening. With VoiceOver check focus, previous status, read-only paragraph order and whether the Orb is available without an unsolicited reading.
* **R3.** Start with an injectable selected-date and local-observation snapshot. Agree on date boundaries, rollover, travel and explicit regeneration before adding any time periods. Freeze past words and keep period metadata outside persistence until approved. **R4** can refine the expression functions and assess fluency without changing the plan or splitting display and save. Root history, LLM integration and new preferences remain deferred.
* **Release.** [Protocol](../MHB_RELEASE_COMMUNICATION_PROTOCOL.md) classification is Product Update candidate because new Daily readings can emphasize different observations. No user action, new collection or change of ownership. Recommend communicating this with a future reviewed product milestone after R4 and Human UAT. Keep v2.5 and the current TH/EN/ZH notice for this candidate. No new announcement ID, copy or v2.6 approval. pnat retains publication authority.
