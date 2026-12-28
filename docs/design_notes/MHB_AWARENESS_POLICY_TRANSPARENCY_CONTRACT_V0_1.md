# MHB GYC-A.1 · Awareness Policy & Transparency Contract v0.1

Architecture proposal for Human Owner and NuTuenSai review · baseline `c2bf21a` · 27 December 2026

## 1. Executive summary

[Mode decisions](#5-mode-consent-and-interaction-contract) · [Registry](#6-minimal-policy-registry) · [Privacy](#7-profile-persistence-and-privacy) · [TH / EN / ZH wireframes](#10-localized-wireframes-and-representative-language) · [Owner review](#13-human-owner-decisions-required)

A person can ask MHB to draw attention to selected observations from the preceding calendar day. They can inspect why a comparison was chosen, replace it where the data supports a personal comparison, or turn the surface off. The inline reminder belongs before Daily Reflection. The user controls when to generate a reading.

**Recommend Off on first use and upgrade.** Auto is the Default Policy offered to someone who opts in without configuring individual rules. Choosing Auto and saving once is sufficient. Start with positive recorded water **at or below 1,500 ml** and an unambiguous saved activity load **at or above 6 app points**. Custom lets the person choose either domain, use the same water rule or set a personal water target with a **strictly below** comparison. Keep the load band fixed.

The distinction matters at **1,800 ml**. Today can display its existing balanced wording. Auto stays quiet. A person who explicitly chose 2,000 ml sees the comparison to their own target. None of those outcomes changes the underlying observation or establishes hydration adequacy.

The [GYC-A discovery](MHB_GENTLE_YESTERDAY_CONTEXT_DISCOVERY_V0_1.md) remains the evidence and placement baseline. This document narrows the proposed initial water rule, adds a caffeine review, and proposes explicit user control. A High sweetness entry is a candidate for a later Auto version. Caffeine belongs in a later Custom option only. Overall mind remains unavailable pending separate privacy approval. No threshold, persistence design or implementation is approved by this document.

| Responsibility | Decision | Invariant |
|---|---|---|
| Evidence Policy | Can the exact dated source support this fact? | Identical requested source fields get identical eligibility across modes and targets. |
| Awareness Policy | Which eligible facts meet a selected comparison? | Only an available, explicitly activated rule can select a fact. |
| Communication Policy | How should the fact, comparison and optional invitation read? | Keep units, attribution, uncertainty and safety limits across languages. |
| Human Agency | May MHB look for this observation, show it, explain it or remember a preference? | Off exits before GYC log access. Inspection and draft previews are voluntary and write-free. |

## 2. Verified implementation inventory

References are to the baseline. Source behavior in this section precedes the proposal. The optional [Profile form](../../index.html#L578) contains name, address, Thai closing preference and previews. [Profile actions](../../index.html#L649) distinguish saving, clearing personalization and deleting the stored profile. There is currently no awareness mode or personal water target.

### Existing boundaries

| Area | Current implementation | Constraint on future reuse |
|---|---|---|
| Profile | [Keys and workbook columns](../../script.js#L8), `getDefaultUserIntentionProfile` (4480), `normalizeUserIntentionProfile` (4520), [readStoredUserIntentionProfile](../../script.js#L4550). Browser-local `mhb_user_intention_profile_v1`, schema `1.0`. Missing and unreadable states have different metadata. | Active fields are `displayName`, `addressStyle`, `preferredTone`. [Extended context is disabled](../../js/config/appCapabilities.js#L3). Neither raw profile existence nor a name implies permission. |
| Profile lifecycle | [saveUserIntentionProfile](../../script.js#L5018) merges active fields into the latest raw record, preserves unknown/dormant fields, checks readback and blocks malformed overwrite. Form save/restore (5164–90), active clear and full delete (5191–5214) have distinct intent. | [Tone preview](../../script.js#L5241) uses the unsaved select and authoritative Thai endings. Keep that contract and its existing locales separate. [U3.3-B](MHB_REFLECTION_TONE_PREVIEW_SCOPE_CLARITY_V0_1.md) |
| Export and import | `buildUserIntentionProfileExportRow` (4589) projects a fixed `User_Intention_Profile` sheet. [replaceUserIntentionProfileFromImport](../../script.js#L4753) writes a normalized replacement after confirmation. [importMasterExcel](../../script.js#L14723) can finish Daily Log replacement before the optional Profile step. | An unknown nested setting could survive ordinary edits yet disappear during Profile replacement. Existing backup cannot reliably carry a new consent field. |
| Water | [Buttons](../../index.html#L215) add 250, 500 or 750 ml. [buildDailyLogRow](../../script.js#L10769) saves the water counter as `Water_ml`. [getHydrationStatus](../../script.js#L8518) uses ≤750 low, ≤1,500 rising, ≤2,200 balanced, above that enough. `getHydrationBaseTarget` returns 2,000. `getHydrationTierFromActivity` and `getAdaptiveHydrationTarget` (8634) supply contextual ranges. [rowHasLowOrModerateWaterCue](../../script.js#L9365) uses positive ml through 1,500. | The base, adaptive guidance, feedback bands and attention comparator serve different purposes. A saved amount may be partial and excludes food moisture and the separate drink profiles. |
| Activity | [activityOptions](../../script.js#L3843) and [calculateLoadScore](../../script.js#L8270) sum selected work, sport and recovery weights. `syncUI` (7059) sets the saved score and label. `getLoadLevel` (8512) and [getRecoveryLoadSignal](../../script.js#L9830) use 3 and 6. | Preserve fractions, e.g. 17/6 for other physical activity. Deep work 2 plus long run 4 reaches 6. Optional run duration, pace and sweat do not multiply points. |
| Sweetness | [Options and scores](../../script.js#L3805), [getDrinkScores](../../script.js#L8378) and `getDrinkSweetnessInsight` (8398). None, Low, Normal, High contribute 0, 1, 2, 3 per entry. `Sweet_Drinks_Count` counts entries ≥2. Any High or `Sugar_Score` ≥5 can activate the higher insight. | Five points can come from Normal + Normal + Low. Only an actual High field supports saying a drink was marked High. |
| Overall mind | [Seven choices](../../index.html#L264), `normalizeMindStateValue` (4088), [getMindNoteSignal](../../script.js#L10071). Overall `Mind` is separate from note feeling, support and text. Some current Reflection flags combine fields. | Use an exact current category only, never the combined flag. Older Worried and Scattered aliases can normalize to Uneasy and Pressured. An earlier rewrite can obscure the original expression. |
| Source integrity | [Storage inspect](../../js/dailyLogStorageIntegrity.js#L2), `getDailyLogStorageState` (11188), [normalizeLogRow](../../script.js#L11324) and [Overview projection](../../js/livingOverviewEvidence.js#L159). Missing numeric inputs can already have become zeros. | Inspect raw saved values with O2-A style validity states. The full Overview builder also computes relationships and examines unrelated domains. Its private projection helpers are reference behavior, not a public per-day API. |

### Caffeine from form to consumers

- [Drink form](../../index.html#L322) and `renderDrinkOptions` (6289) expose four levels. [caffeineOptions and caffeineScores](../../script.js#L3826) map `none` ไม่มี / None / 无 → 0, `low` ต่ำ / Low / 低 → 1, `medium` กลาง / Medium / 中 → 2, `high` สูง / High / 高 → 3. The separate amount field is free text with glass and bottle presets.
- [drinkOptions](../../script.js#L3805) and `applyDrinkDefaults` (8347) prefill Medium for black coffee, milk coffee and matcha, Low for tea and cocoa, None for coconut water, juice, soda, sweet drink, lemon water and other. Plain water is excluded from this picker. No current type prefills High caffeine. Sweetness **does** default to High for sweet_drink.
- [normalizeDrinkProfile](../../script.js#L8323) falls back from missing or unsupported attributes to type defaults. `getDrinkProfileFromForm` (8368) defaults blank amount to “1 glass”. `parseDrinkProfilesFromRow` (12904) normalizes profiles. `parseDrinkProfilesForRestore` (11124) can reconstruct them from labels via `legacyDrinksToProfiles` (8334). A restored and resaved value need not have been explicitly chosen.
- [getDrinkScores](../../script.js#L8378) adds points once per entry. [getCaffeineCupCount](../../script.js#L8460) counts entries having a recognized non-None level, powering the cup visual. `getDrinksCockpitSummary` (7461) counts all profiles. The row saves `Drinks`, `Drink_Profile_JSON` and `Caffeine_Score` [10788–92](../../script.js#L10788). Caffeinated entry count is computable, without a separate saved caffeine cup count. There is no measured caffeine mass, validated serving size, consumption time or whole-day exposure measurement.
- Several consumers ask different questions. Preserve their meanings separately.

| Existing consumer | Condition and use |
|---|---|
| `getDrinkSweetnessInsight` (8415) | Caffeine context at ≥2 points or a Medium/High profile, combined with high sweetness in one branch. |
| [getDrinksCockpitSummary](../../script.js#L7461) | “caffeine high” at ≥3 aggregate points. |
| `getAdaptiveHydrationTarget` (8645), `getDrinksFeedback` (8704) | ≥5 can affect guidance or feedback subject to branch priority. |
| [getDrinkLoadSignal](../../script.js#L9051), `getDrinkReflectionNote` (9070), `getDrinkInputAnchor` (9140) | Presence >0, high ≥5. Combine with recorded water and sweetness. `getRootCaffeinatedDrinkLabels` (5442) uses non-None profiles. |
| `rowHasDrinkLoadCue` (9398), `getReminderFromSignals` (10123), `getReflectionDisplayOverview` (10298), adjustment/tomorrow (10322/10336), `buildReflectionFromSignals` (10557) | Prior caffeine score ≥5 is one of several continuity routes. Current high flag can affect reminder, compact reading and full reading. |
| [Overview drinkFields](../../js/livingOverviewEvidence.js#L159), [describe](../../js/livingOverviewReflection.js#L136) | Recorded levels, derived totals and cross-field checks. Level variation and estimates have distinct wording. [Relationship pairs](../../js/livingOverviewEvidence.js#L399) include hours/caffeine and caffeine/load. A single prior date establishes no relationship. |

## 3. Targeted research and applicability

The [GYC-A source review](MHB_GENTLE_YESTERDAY_CONTEXT_DISCOVERY_V0_1.md#3-external-evidence-review) remains the basis for the other four domains. Reuse its scope and limitations, including the Thai agency retrieval limitation. Only caffeine received a new targeted review.

| Reference and scope | Supported finding | Applicability to this product |
|---|---|---|
| [Scientific Opinion on the safety of caffeine](https://www.efsa.europa.eu/en/efsajournal/pub/4102), EFSA NDA Panel, 27 May 2015. General healthy population with distinct subgroup assessments. | EFSA assesses caffeine from all dietary sources in mg per dose or day. It reports no safety concern for single doses up to 200 mg in healthy adults and habitual intake up to 400 mg/day for non-pregnant adults. Separate assessments cover pregnancy and lactation. | The level field does not measure a dose. Neither category nor points give total mg, timing or subgroup applicability. These figures stay in the research record, outside selectable targets, warnings and user safety conclusions. |
| [Spilling the Beans: How Much Caffeine is Too Much?](https://www.fda.gov/consumers/consumer-updates/spilling-beans-how-much-caffeine-too-much), US FDA, Consumer Updates. Circulated in [The Health Equity Update, 11 September 2024](https://content.govdelivery.com/accounts/USFDA/bulletins/3b4ea95). | For most adults the FDA cites 400 mg/day as generally not associated with adverse effects. It describes variation in products, container sizes, individual sensitivity and elimination. | An amount string or cup icon gives no reliable dose. Individual tolerance, sleep disruption, dependence, safety and medical risk cannot be inferred. The article text was accessible. The bulletin date and listing were verified via indexed FDA material. Original publication and latest revision dates of the article were unavailable. |

**Recommendation.** Defer caffeine in the first release. A subsequent Custom-only choice can mean “show a beverage entry marked High for caffeine”. It avoids the ambiguity of the existing 2, 3 and 5 point branches while serving a user who specifically asks to revisit that field. Retain the distinction between a recorded label and an independently measured quantity. Neither source validates this trigger, a next-day effect, or the MHB point scale. There is no basis here for an mg target or an Auto caffeine rule.

## 4. Domain policy matrix

The proposed **0.1 Auto set contains water and load only**. The remaining rows describe review candidates for later versions. Unavailable rows supply zero effective rules. Hiding controls alone is insufficient.

| Domain | Fixed evidence requirement before comparison | Auto | Custom and rationale |
|---|---|---|---|
| Water | Finite positive saved `Water_ml`, intact date, no dispute | ≤1,500 ml. Reuse the lower two bands and earlier-log cue, avoiding overlap with balanced. | Disabled, same app rule, or strictly below a user-entered target. No implicit target. |
| Load | Valid numeric `Load_Score`. If present, recognized `Load_Level` must agree with its numeric zone in either direction. Withhold rest-only contradictions and conflicting scores. | ≥6 app points, the existing High band. | Enable/disable only. An arbitrary threshold could make “high” mean two things. Numeric-only rows can support the app band. Never recalculate history from activities. |
| Beverage sweetness | Complete valid sweetness profiles and consistency checks below. | Deferred. Later candidate is at least one High entry. The High type preset weakens attribution, so review examples before inclusion. | First candidate High only. Expanded categorical choices below require a separate decision. |
| Caffeine | Same drink gate for caffeine, including consistency with any saved `Caffeine_Score`. | Exclude. Multiple aggregate thresholds have distinct purposes. | Later explicit High-only selection. No aggregate threshold or automatic selection from beverage use. |
| Overall mind | Exact current `Mind` category in a supported language. Exclude uncertain legacy mappings, unknown text and note-only fields. | Disabled, including when Auto is newly selected. | Unavailable until privacy approval. Future separate opt-in for Very heavy / Uneasy / Pressured only. No expansion to the other four states. |

**Drink gate.** Read the saved JSON directly without filling defaults. Require a nonempty array of supported non-water drink objects and a recognized relevant attribute on every item. Withhold mixed legacy water profiles, missing levels, inconsistent summary facts, label-only rows and invalid JSON. Validate present relevant totals as nonnegative integers matching the per-entry sum. Check a present sweet count against Normal + High entries. A zero against a positive sum is a conflict even if import could have introduced it. Missing totals alone need not invalidate complete recorded levels. A malformed shared profile invalidates both routes. A caffeine-only attribute conflict suppresses caffeine independently from otherwise consistent sweetness, and conversely. Never infer an absent level from a total. Historical defaults can be indistinguishable from manual edits.

| Potential sweetness choice | Match | Trade-off |
|---|---|---|
| High only | Any `high` | Easiest to explain. A preset can suffice, so use “marked High”. |
| Normal or High | Any `normal` or `high` | Includes common defaults such as juice and milk coffee. Useful only by deliberate selection. |
| Any positive level | Any `low`, `normal` or `high` | Includes Low defaults, likely frequent. Say “a sweetness level above None”, never “high sugar”. |
| Aggregate ≥5 | Sum under the existing insight rule | Reject for this version. Five Low profiles qualify without a single High. It measures ordinal entry points, with no volume weighting or conversion to grams, teaspoons or dietary intake. |

### Water target input proposal

Use recorded water in **ml per selected calendar day**. Offer a blank selector with 250 ml increments from **500 to 4,000 inclusive**, pending owner review. The minimum is the first step above the smallest nonzero tap, so a positive ordinary entry can actually fall below it. The upper end follows the largest existing displayed range for a bounded picker. These are product configuration limits, with no claim about appropriate consumption. A narrower list is possible after user review. Do not preselect the base, suggest a goal from prior data, or encourage the upper end.

Accept only a member of that integer set. Prefer a native select with localized display and canonical numeric value. For persisted values reject strings, fractions, booleans, nonfinite values, missing target, unsupported units and out-of-range or off-step numbers. Never clamp, round, guess litres or silently fall back to Auto. Show an inline explanation before Save. These input bounds apply to **targets alone**. Valid saved observations such as 1,501 ml retain their precision regardless of available tap increments. Never subtract to produce a catch-up amount.

## 5. Mode, consent and interaction contract

| Mode | Activation and resolution | Profile behavior |
|---|---|---|
| Default Policy · Auto | Explicitly select and save a named policy version. Deterministic included rules only. No profiling, ranking by history, hidden additions or automatic target. | Display the exact set, effective comparisons and rationale. One save suffices. No mandatory onboarding or modal. |
| Personal Policy · Custom | Explicitly save a nonempty subset of available rules. Each comparison records whether it uses an app boundary or a declared target. | First entry starts empty. Choose water rule explicitly when enabled. Load is a switch. Preview the resulting choices in plain language. |
| Off | Initial state for new and existing installations, missing choice and deliberate opt-out. Stop before GYC reads or projects the log. | Keep policy information inspectable. Recording, Orb and Overview remain available, with their existing behavior. |

- A change in the form is an unsaved draft. Preview uses the registry and fixed synthetic examples only. No record lookup, persistent write, generation, strip refresh or preference change follows from preview, disclosure, Cancel, navigation away or reload. Show the current saved state separately. Ignore unrelated Profile saves.
- Save applies only a valid draft. Empty Custom disables Save with inline guidance to select a domain or choose Off. An empty Custom record encountered at rest resolves to Off. A failed Save keeps the last confirmed state if readable and clearly reports failure. Never imply an unsuccessful opt-out persisted.
- **Switching** preserves previously saved non-sensitive Custom choices locally while inactive. A return to Custom shows them for review and requires Save. Clear any future sensitive permission when leaving Custom, deleting the selection, resetting or withdrawing it. Never restore sensitive permission from inactive settings.
- **Use MHB defaults** drafts Auto with the enabled set visible and requires Save. **Forget awareness settings** explicitly removes this local preference and retained choices, returning to Off. These actions have distinct names and consequences. Off by itself pauses reminders. Explain retained settings and offer Forget in the same place.
- A missing preference is ordinary Off. Invalid, malformed, unsupported, stale or unavailable preferences resolve to inactive with a Profile-only explanation and explicit review or reset. Preserve unreadable or newer data until the user authorizes replacement. Never infer permission from a previous profile, tone, locale, birthday, workbook, existing log or an app update.


## 6. Minimal policy registry

**Design sketch only.** One bundled, immutable registry release owns the GYC comparisons and links to their explanations. Two fixed evaluator branches are sufficient for 0.1. A finite comparator vocabulary and explicit domain checks avoid a general expression language. Stable IDs survive wording changes. Use a single policy version for the set, separate from preference schema, product, PWA and announcement IDs.

| Proposed future location | Responsibility |
|---|---|
| `js/config/awarenessPolicy.js` | One reviewed set of domain entries, allowed options, constants and source catalog. Keep research metadata separate from executable comparisons. |
| `js/yesterdayContext.js` | Pure mode resolution, exact-day projection, evidence gates, matching and factual output. Take inputs explicitly. No DOM or storage. |
| `script.js` using existing translations and Profile/Reflection hooks | Local settings adapter, view state, draft preview and localized formatting of the same resolved comparison. Reuse existing HTML and CSS conventions when implementation is authorized. |
| Future focused Node tests | Contract, registry completeness, parity with baseline helpers, language and side-effect checks. |

Representative **data**, illustrating field ownership. The registry version applies to both entries. The string references below resolve within the proposed registry or its bundled source catalog.

```json
{
  "policyVersion": "0.1",
  "rules": [
    {
      "id": "gyc.water",
      "domain": "water",
      "available": true,
      "auto": true,
      "evidence": "positiveSavedWater",
      "unit": "ml",
      "defaultRule": { "operator": "lte", "threshold": 1500, "source": "mhbHeuristic" },
      "custom": {
        "app": "defaultRule",
        "target": { "operator": "lt", "source": "userDeclaration", "min": 500, "max": 4000, "step": 250 }
      },
      "internal": ["rowHasLowOrModerateWaterCue", "getHydrationStatus", "getHydrationBaseTarget"],
      "context": ["efsaWater2010"],
      "privacy": "explicitMode",
      "copy": { "name": "aw.water", "why": "aw.waterWhy", "limit": "aw.waterLimit" }
    },
    {
      "id": "gyc.load",
      "domain": "load",
      "available": true,
      "auto": true,
      "evidence": "consistentSavedLoad",
      "unit": "appPoints",
      "defaultRule": { "operator": "gte", "threshold": 6, "source": "mhbHeuristic" },
      "custom": { "app": "defaultRule" },
      "internal": ["getLoadLevel", "getRecoveryLoadSignal"],
      "context": ["whoActivity2020", "recovery2018"],
      "privacy": "explicitMode",
      "copy": { "name": "aw.load", "why": "aw.loadWhy", "limit": "aw.loadLimit" }
    }
  ]
}
```

- The future registry should bind the two illustrated numeric defaults to named application constants shared with the owning calculations, or extract those constants in a behavior-preserving change with explicit parity tests. The current helpers contain numeric literals. Do not introduce independently maintained copies in the engine, translations or Profile. Read the contextual base from the existing base helper. The base is never the water rule operand. Keep only target bounds inside the target option.
- The resolver emits **one comparison record** with rule ID/version, selected mode, source, operator, operand, unit, evidence requirement, rationale and limit references. For Custom + app, the selected mode is personal and the threshold owner is MHB. For Custom + target, take the validated numeric operand from preferences. Formatter placeholders use the same record for settings, synthetic preview, matching, strip detail and accessibility labels. Test boundary values in every language. A localized “below” cannot stand in for “at or below”.
- Store source metadata locally by ID with organization, original title, year/date precision, URL, localized scope and limitation. Its role is `researchContext`. It never supplies a comparator. Optional later beverage rules use an approved set of categories and “any entry matches”. A future mind rule requires `explicitSensitiveOptIn`. Excluded or unknown rules cannot be activated by a preference, missing translation or stale client.
- Before enabling a version, require unique IDs, known evidence functions, valid operator/unit pairs, nonempty localized rationale and limitations, and explainable source ownership. Fail closed on incompatible rule data. A missing required explanation must not leave an active unexplained observation. A broken external link does not impair locally available explanations.
- Version any change to scope, eligibility, thresholds, meaning or privacy. A changed release must not silently widen Auto or Custom. For the initial contract, require the exact saved policy version for active modes, pause on mismatch, show old and proposed settings where intelligible, then require explicit Save. Copy corrections that preserve meaning can keep the rule version. Off always wins over version mismatch.

### Source catalog shown in Profile

For the first release, show the relevant entries below immediately under the applicable rule when expanded. Bundle titles, organization, year, scope, limitations and direct URLs. Use original titles in all locales, with localized summaries. Original links need connectivity. The GYC-A review contains populations, units and retrieval limitations.

| ID and original source | Local explanation of relevance |
|---|---|
| `efsaWater2010` · EFSA NDA Panel, 2010 · [Scientific Opinion on Dietary Reference Values for water](https://www.efsa.europa.eu/en/efsajournal/pub/1459) | Discusses total water including food and other drinks. MHB compares only recorded water. The threshold comes from MHB’s earlier-log cue. |
| `whoActivity2020` · WHO, 2020 · [WHO guidelines on physical activity and sedentary behaviour](https://www.who.int/publications/i/item/9789240015128) | Uses duration and intensity over time. MHB activity points have no conversion to those units. |
| `recovery2018` · Kellmann et al., International Journal of Sports Physiology and Performance, 2018 · [Recovery and Performance in Sport: Consensus Statement](https://pubmed.ncbi.nlm.nih.gov/29345524/) | Athlete responses vary. A category sum cannot tell how demanding a day felt. |

Future drink or mind rows require their own source cards. Use the §3 EFSA caffeine opinion with its verified year for caffeine. Use the existing GYC-A WHO references for [free sugars, 2015](https://www.who.int/news/item/04-03-2015-who-calls-on-countries-to-reduce-sugars-intake-among-adults-and-children) and [voluntary noticing, 2020](https://www.who.int/publications/i/item/9789240003927) only if those domains are approved. Keep external authorities away from app threshold labels. A user target’s origin is “You chose this in Profile”. No institutional endorsement or clinical validation is implied.

## 7. Profile persistence and privacy

**Recommend a dedicated local setting managed from Profile.** A future key such as `mhb_awareness_preferences_v1` would require an explicit new storage contract. This avoids coupling enrollment to identity, dormant fields, Profile timestamps, the communication preview, Overview identity or a workbook schema. A nested field would require extending normalization, merge, replacement, deletion and backup semantics and would be easier to lose on import. No new storage exists in this slice.

Example future saved choice, shown as data only.

```json
{
  "schemaVersion": 1,
  "policyVersion": "0.1",
  "revision": 4,
  "mode": "custom",
  "custom": {
    "water": { "choice": "target", "targetMl": 2000 },
    "load": { "choice": "app" }
  }
}
```

- Persist only on explicit Awareness Save. Missing domain means disabled in Custom. For water `app`, omit the target. For `auto` or `off`, an optional retained non-sensitive Custom object is inactive. Never copy the app thresholds, readings, calculated flags, notes, sources, previous dates or generated text into this record. Missing versions, invalid shape, unknown choices, unapproved domains, incompatible target fields or an invalid active selection fail closed. Never salvage a more permissive subset. Validate inactive retained data before showing it for reuse.
- **Local scope.** Applies to this browser/origin or installed storage context. It can be seen by someone sharing that context. No account sync, analytics, imported permission, Daily Log column, Excel sheet change or notice acknowledgment. Excel export omits these settings and an Excel backup cannot restore them. State this beside Save and in future backup documentation. Clearing browser data returns to Off.
- **Reset and deletion.** “Clear name, address and tone” stays narrowly scoped. Full Profile deletion should explicitly cover local awareness settings too, including when only awareness settings exist. Make that action discoverable in this case. Remove and verify awareness first, then delete the original profile, reporting partial completion accurately. A failed deletion must not claim a clean state. Forget alone leaves the existing Profile and health records intact.
- **Import.** A new installation defaults to Off even after a Profile import. On the same installation, recommend a disclosed precaution before a confirmed whole-log replacement. Pause awareness by saving Off, remove sensitive permission and require a deliberate re-enable for the imported history. Preserve non-sensitive configuration for review. Do this only after confirmation and a current-source check, never for a preview or cancellation. No write needed for an absent setting. A failed replacement after pausing leaves awareness Off and explains why. If disabling fails, do not promise continued privacy across reload. Owner review must settle the failure path before integrating this precaution with the existing importer. Keep basic import available independently of awareness enrollment. A subsequent Profile import cannot grant consent.
- **Concurrency.** Read fresh on entry, reload, resume and relevant storage events. Mark dirty drafts conflicted if stored content changes. Compare raw value/revision immediately before saving, verify readback and notify the same page on success. Do not auto-retry over a newer setting. Revalidate the persisted choice and log before rendering or expanding details. Off or deletion in another tab removes the surface and closes details. On write failure display the actual readback or “unable to verify”, keep the draft for correction, suppress unverified output, and never silently persist fallback defaults. Local storage read/check/write is not an atomic multi-tab transaction. Test simultaneous writes and older cached clients. Resolve write serialization before allowing persistent sensitive opt-in.
- **Mind privacy.** Even a collapsed heart, a changed count, a hidden accessible label or extra whitespace can disclose a match. Exclude it entirely from 0.1. If approved later, require a separate unchecked control explaining the shared-screen implications plus explicit Save. Recommend a further deliberate reveal on each visit using a neutral control shown to opted-in users independently of whether a match exists. Until reveal, exclude mind from strip existence, icon, counts, ordering, accessible content, live announcements, tooltip and DOM. After reveal, allow only the saved overall category with date. Clear reveal state on background, navigation, date or source change, withdrawal, import or mode change. Never process free text or infer current feelings. If a neutral reveal control competes with the no-surface rule, keep that action in private Profile review or defer the domain. No new consent may be inferred from an older client.

## 8. Deterministic effective policy resolution

1. Read the confirmed preference in its current storage scope. Identify explicit Off, absent, invalid, blocked or incompatible states. Return an inactive result before any GYC log read, date projection or matching. Existing functions may still read the log for their own purposes.
2. Resolve the exact reviewed policy version and selected available rules. For Auto take its published active list. For Custom take only selected options. Keep source ownership separate from mode. Require explicit sensitive gates. Stop if the resulting set is empty. Do not evaluate disabled fields simply to count omitted topics.
3. Resolve selected date D from `appState.date` after the existing date controller. Let T be [localCalendarDate](../../script.js#L4024). Suppress unresolved rollover, invalid dates and D > T. Validate strict calendar labels via [isValidRecordingDate](../../script.js#L11403). Compute Y by decrementing the UTC calendar day of the validated D label at UTC noon. This is arithmetic on local calendar labels. Never subtract elapsed hours from the device instant. Check Y < D ≤ T.
4. Read [getDailyLogStorageState](../../script.js#L11188) once for the evaluation. Require an intact saved array. Take all exact Y rows, retaining ephemeral source indices. Ignore other dates including the latest older date. Skip invalid dates. Use raw supported fields, independent of the selected comparator. No current drafts, reminders, generated prose, inferred drink defaults or workbook reads.
5. Apply [GYC-A §6](MHB_GENTLE_YESTERDAY_CONTEXT_DISCOVERY_V0_1.md#6-temporal-evidence-contract) and [O2-A field policies](MHB_LIVING_OVERVIEW_EVIDENCE_FOUNDATION_V0_1.md#4-field-policies-and-denominators). Classify missing, invalid, ambiguous, recorded and derived values. Accept finite nonnegative numbers or plain decimal strings using the strict [numeric policy](../../js/livingOverviewEvidence.js#L62). Reject boolean, malformed and unit-bearing values. Zero water is ambiguous. Load zero needs corroborating rest. A numeric score determines its zone with full precision. Withhold any disagreement with a supplied label, unsupported label or contradictory rest-only selection. Labels alone cannot supply numeric facts.
6. Resolve per domain before matching. Exact agreement yields one fact with all supporting indices. Missing contributes no vote. Conflicting usable values, or a present invalid/ambiguous competing observation, suppress that domain. Resolve dependent contradictions too. Compare the complete sorted pairs of drink type and relevant level, preserving multiplicity. Never sum duplicates, borrow a score from a different row, take the last row, or combine partial entries into a new fact. Independent domains may survive a dispute. This tightens [Overview grouping](../../js/livingOverviewEvidence.js#L292) for an optional reminder. Do not change Overview itself.
7. Compare each eligible fact with its resolved operator and operand once. No rounding before comparison. Give each match its source date, value, unit, supporting indices and comparison record. Present in stable water, load, sweetness, caffeine order, one fact per domain. At most two facts inline, then a neutral summary with all accepted facts in details. Mind has its own future reveal gate. No total score, clinical ranking, inferred link or repeated requests. With zero matches remove the strip entirely.
8. Format dates with [formatPeriodDate](../../script.js#L6845), quantities with locale-aware numbers and enough precision to preserve the comparison. Only say “yesterday” when D = T. For a pinned historical D use the explicit date before D. Recheck effective preference, selected date and source snapshot before presenting. Refresh on entry, successful writes, clear, import, storage events, resume and resolved local midnight. A change to Y may refresh the strip. A save only to D never supplies Y. Re-evaluation must not force date switching, resolve pending edits, move focus or write anything.

**Independence.** Existing [buildSignals and getPreviousLogContext](../../script.js#L8738) may consult three earlier rows across gaps. Off disables this new surface alone. Do not promise it removes every mention of history from Daily. Do not call those helpers for Y. The strip never calls the Orb, alters [dailyReflectionSource](../../script.js#L6116), participates in [generation provenance](../../script.js#L10164), writes a reading or changes the [Overview cache identity](../../script.js#L6887). Preserve [D-R1.1](MHB_DAILY_REFLECTION_INVALIDATION_V0_1.md#L45), [D-R2](MHB_READ_ONLY_REFLECTION_CONTRACT_V0_1.md), [root selection](ROOT_BASED_REFLECTION_WEIGHTING.md), the [closing-only preference](MHB_REFLECTION_TONE_PREVIEW_SCOPE_CLARITY_V0_1.md) and historical human-edited or unknown text. A normal relevant source save can still invalidate Daily under its existing contract. Use the [CCA boundaries](MHB_LIVING_OVERVIEW_EVIDENCE_TIMEFRAME_CONTRACT_V0_1.md#L157) to ground every clause, retain uncertainty and leave meaning with the user. No LLM, causal inference or treatment advice.


## 9. Policy transparency UX

### Profile placement and interaction

Place one compact section inside [the Profile stack](../../index.html#L583), after the existing greeting and tone controls, separately from their Save and clear buttons. Use the existing glass treatment, text hierarchy and native controls. A radio group has one selection, a saved-state line, a concise summary and an optional disclosure. Custom reveals only available domain switches and relevant choices. On narrow screens stack labels above inputs. Keep live preview changes local and announce concise changes once. Show saved versus unsaved clearly, with visible keyboard focus, touch-sized controls and readable contrast in light and dark themes.

The disclosure is always available, even when Off. A heading distinguishes the **published Auto rules** from the **currently active selection**. Show actual version, domain, comparator, threshold, unit, rationale, origin, limitations and the appropriate §6 source cards. The core text, original title, publisher and year are bundled locally. Offer individual original links marked as requiring connectivity. Fetch nothing on expand. No records, preference values or tracking parameters enter URLs. In Custom, show the selected domains and distinguish a personal choice to use an app rule from a personally set number. In Off, show zero active domains and label all displayed defaults informational.

### Reflection placement

Use [GYC-A option A](MHB_GENTLE_YESTERDAY_CONTEXT_DISCOVERY_V0_1.md#8-ux-wireframes-and-placement-recommendation) as the first child of [Reflection](../../index.html#L667), below the shared save message and above its heading and Orb. Today retains its own status. Use a quiet date line, existing semantic icons with localized labels, one compact message and optional native disclosure. No modal, red status, badge, confirmation, repeated alerts or automatic reading. Detail gives source date, saved value, unit, comparison and ownership. Keep the bibliography and full rationale in Profile. An empty state occupies no space in the DOM or accessibility tree.

## 10. Localized wireframes and representative language

Design proposals with synthetic values. Numbers here show the rendered output expected from the §6 comparison record. Future translations contain placeholders. In the examples the selected date is 27 December 2026, the saved source is 26 December 2026 and the Thai display uses the Buddhist calendar. Each block shows alternate states of **one** control. The disclosure can expand in all modes. Its source block is shared, never repeated per mode in the UI.

### TH · โปรไฟล์

```text
สิ่งที่อยากให้ช่วยสังเกต
( ) อัตโนมัติ   ( ) กำหนดเอง   (●) ปิด
ใช้กับแถบย้อนดูเมื่อวานก่อนคำสะท้อนรายวัน
[บันทึกการตั้งค่า]  [ยกเลิก]

อัตโนมัติ · บันทึกแล้ว
น้ำที่บันทึกไว้มากกว่า 0 ถึง 1,500 มล. · โหลดกิจกรรมตั้งแต่ 6 คะแนน
▸ เกณฑ์นี้มาจากไหน?
▾ เกณฑ์นี้มาจากไหน?
  เกณฑ์ของ MHB รุ่น 0.1 · น้ำและกิจกรรม
  น้ำ · มากกว่า 0 และไม่เกิน 1,500 มล.
  ใช้ช่วงที่แอปเคยชวนให้สังเกตเรื่องน้ำ
  ค่าอ้างอิงพื้นฐาน 2,000 มล. เป็นคนละเกณฑ์
  อาจบันทึกไว้เพียงบางช่วง จึงบอกปริมาณน้ำทั้งหมดที่ได้รับไม่ได้
  โหลดกิจกรรม · ตั้งแต่ 6 คะแนนของแอป
  เป็นช่วงโหลดสูงที่ MHB ใช้อยู่ รวมกิจกรรมการทำงานด้วย
  คะแนนนี้บอกไม่ได้ว่าร่างกายเหนื่อยแค่ไหน
  MHB กำหนดเกณฑ์ทั้งสอง ข้อมูลวิจัยช่วยอธิบายข้อจำกัด
  แหล่งข้อมูล · อ่านคำอธิบายได้ออฟไลน์
  [ชื่อเรื่อง · หน่วยงาน · ปี]  เปิดต้นฉบับเมื่อออนไลน์ ↗

กำหนดเอง · ตัวอย่างก่อนบันทึก
น้ำต่ำกว่าเป้าหมายของคุณ 2,000 มล. · กิจกรรมปิดอยู่
▸ ดูเกณฑ์ที่เลือก
▾ ดูเกณฑ์ที่เลือก
  [✓] น้ำ  ( ) ใช้เกณฑ์ของแอป  (●) ใช้เป้าหมายของฉัน [2,000 มล. ▾]
  [ ] โหลดกิจกรรมตั้งแต่ 6 คะแนนของแอป
  ตัวอย่าง ถ้าบันทึกน้ำไว้ 1,800 มล. จะแสดงเพราะต่ำกว่าเป้าหมายที่ตั้งไว้
  เป้าหมายนี้คุณเลือกเอง ใช้เพื่อย้อนดูบันทึกเท่านั้น
  ▸ เกณฑ์นี้มาจากไหน?

ปิด · ไม่มีหัวข้อที่เปิดใช้
▸ เกณฑ์นี้มาจากไหน?
▾ เกณฑ์นี้มาจากไหน?
  เกณฑ์อัตโนมัติด้านล่างมีไว้ให้อ่าน ขณะนี้แถบย้อนดูเมื่อวานปิดอยู่
  [เกณฑ์ของ MHB รุ่น 0.1 และแหล่งข้อมูลตามด้านบน]
```

### EN · Profile

```text
Awareness preferences
( ) Auto   ( ) Custom   (●) Off
For the yesterday strip before Daily Reflection
[Save awareness settings]  [Cancel]

Auto · Saved
Recorded water above 0 through 1,500 ml · Activity load from 6 app points
▸ Where do these guidelines come from?
▾ Where do these guidelines come from?
  MHB Default Policy 0.1 · Water and activity
  Water · more than 0 and at or below 1,500 ml
  MHB reuses its earlier water cue. The 2,000 ml base serves a different purpose.
  Your log may cover only part of the day and excludes other sources of water.
  Activity load · at or above 6 app points
  This is MHB’s existing high band. Work counts too.
  The score cannot tell how hard the day felt.
  MHB chose both comparisons. Research helps explain their limits.
  Sources · summaries available offline
  [Original title · organization · year]  Open original online ↗

Custom · Unsaved preview
Water below your 2,000 ml target · Activity off
▸ Show my rules
▾ Show my rules
  [✓] Water  ( ) App rule  (●) My target [2,000 ml ▾]
  [ ] Activity load at or above 6 app points
  Example · 1,800 ml logged would appear because it falls below your target.
  You chose this comparison for reviewing your entries.
  ▸ Where do these guidelines come from?

Off · No active topics
▸ Where do these guidelines come from?
▾ Where do these guidelines come from?
  The Auto rules below are for reference. The yesterday strip is off.
  [MHB Default Policy 0.1 with sources as above]
```

### ZH · 个人设置

```text
想留意的内容
( ) 自动   ( ) 自定义   (●) 关闭
用于每日反思上方的昨日回顾
[保存回顾设置]  [取消]

自动 · 已保存
饮水记录大于 0 且不超过 1,500 毫升 · 活动负荷达到 6 分或以上
▸ 这些参考规则来自哪里？
▾ 这些参考规则来自哪里？
  MHB 默认规则 0.1 版 · 饮水和活动
  饮水 · 大于 0 且不超过 1,500 毫升
  沿用应用已有的饮水提示范围。2,000 毫升是另一个基础参考值。
  记录可能只覆盖一天中的部分时段，无法反映所有来源的水分。
  活动负荷 · 应用评分达到 6 分或以上
  沿用 MHB 的高负荷区间，工作也计入其中。
  分数无法说明身体实际感到多累。
  这两项规则由 MHB 制定，研究资料帮助说明适用范围。
  参考资料 · 摘要可离线阅读
  [原文标题 · 机构 · 年份]  联网查看原文 ↗

自定义 · 尚未保存的预览
饮水记录低于你设定的 2,000 毫升 · 活动已关闭
▸ 查看我的规则
▾ 查看我的规则
  [✓] 饮水  ( ) 使用应用规则  (●) 我的目标 [2,000 毫升 ▾]
  [ ] 活动负荷达到应用评分 6 分或以上
  示例 · 记录 1,800 毫升时会显示，因为低于你设定的目标。
  这个目标由你选择，仅用于回顾记录。
  ▸ 这些参考规则来自哪里？

关闭 · 当前没有启用的项目
▸ 这些参考规则来自哪里？
▾ 这些参考规则来自哪里？
  下方自动规则仅供查看，昨日回顾已关闭。
  [显示上述 MHB 默认规则 0.1 版及参考资料]
```

**Rendered source example.** In all three locales the water rule links to [Scientific Opinion on Dietary Reference Values for water · EFSA NDA Panel · 2010](https://www.efsa.europa.eu/en/efsajournal/pub/1459). The localized line beneath it reads “งานนี้รวมน้ำจากอาหารและเครื่องดื่มอื่นด้วย” / “This reference includes water from food and other drinks.” / “该参考资料包含食物和其他饮品中的水分。” The activity rule lists both original titles from §6 with localized context on weekly minutes and individual recovery. Show the selected personal target separately from the source list.

### Reflection · collapsed → expanded

Show the dated message followed by the localized question. The text after the arrow is visible only on expansion. Rows represent alternatives. Use the same evidence drawer for multiple matches, one line per fact.

| Mode | TH | EN | ZH |
|---|---|---|---|
| Auto | เมื่อวาน · 26 ธ.ค. 2569 · บันทึกน้ำไว้ 1,500 มล. ถ้าอยากดูต่อ ลองสังเกตช่วงที่ดื่มน้ำสะดวกวันนี้นะคะ | Yesterday · 26 Dec 2026 · 1,500 ml of water logged. If you like, notice when it’s convenient to drink water today. | 昨天 · 2026 年 12 月 26 日 · 记录饮水 1,500 毫升。如果愿意，今天可以留意什么时候喝水比较方便。 |
| ▸ → ▾ | ทำไมจึงแสดงข้อความนี้? → Daily Log 26 ธ.ค. 2569 · 1,500 มล. · อัตโนมัติ · เกณฑ์ MHB มากกว่า 0 และไม่เกิน 1,500 มล. | Why is this observation being shown? → Daily Log, 26 Dec 2026 · 1,500 ml · Auto · MHB rule above 0 and at or below 1,500 ml | 为什么显示这条记录？ → 2026 年 12 月 26 日的每日日志 · 1,500 毫升 · 自动 · MHB 规则为大于 0 且不超过 1,500 毫升 |
| Custom | เมื่อวาน · 26 ธ.ค. 2569 · บันทึกน้ำไว้ 1,800 มล. ต่ำกว่าเป้าหมายที่คุณเลือก | Yesterday · 26 Dec 2026 · The 1,800 ml logged was below the target you chose. | 昨天 · 2026 年 12 月 26 日 · 记录饮水 1,800 毫升，低于你设定的目标。 |
| ▸ → ▾ | ทำไมจึงแสดงข้อความนี้? → Daily Log 26 ธ.ค. 2569 · 1,800 มล. · กำหนดเอง · ต่ำกว่าเป้าหมายของคุณ 2,000 มล. | Why is this observation being shown? → Daily Log, 26 Dec 2026 · 1,800 ml · Custom · below your 2,000 ml target | 为什么显示这条记录？ → 2026 年 12 月 26 日的每日日志 · 1,800 毫升 · 自定义 · 低于你设定的 2,000 毫升 |
| Off or no eligible match | แสดงหัวข้อคำสะท้อนรายวันและปุ่มสร้างตามปกติ | Ordinary Daily Reflection heading and Orb | 直接显示每日反思标题和生成按钮 |

The last row describes layout. Render **no status sentence or disclosure** for Off, no eligible fact, missing yesterday or disputed-only evidence. If a user opens the Profile explanation, the following examples can explain behavior generically without reading the log.

| Situation | TH | EN | ZH |
|---|---|---|---|
| Missing yesterday | ถ้าไม่มีบันทึกของวันก่อนหน้า แถบนี้จะไม่แสดง | With no entry for the preceding date, the strip stays hidden. | 前一天没有记录时，不显示回顾栏。 |
| Custom empty | เลือกอย่างน้อยหนึ่งหัวข้อ หรือเลือกปิด | Choose a topic or select Off. | 请至少选择一项，或选择关闭。 |
| Unsupported preference | การย้อนดูหยุดไว้ก่อน กรุณาตรวจสอบการตั้งค่า | Yesterday’s context is paused. Review your settings. | 昨日回顾已暂停，请检查设置。 |
| Custom load using app rule | คุณเลือกกิจกรรม · เกณฑ์ของแอปตั้งแต่ 6 คะแนน | You selected activity · MHB rule of 6 app points or more | 你选择了活动 · 应用规则为 6 分及以上 |
| Auto, two matches | เมื่อวานบันทึกน้ำไว้ 1,500 มล. และคะแนนกิจกรรมอยู่ในช่วงสูงของแอป | Yesterday’s log shows 1,500 ml of water and an activity score in MHB’s high band. | 昨天记录了 1,500 毫升饮水，活动得分在应用的高负荷区间。 |
| Later Custom caffeine | เมื่อวานมีรายการเครื่องดื่มที่บันทึกระดับคาเฟอีนไว้ว่า “สูง” | Yesterday’s log includes a drink marked High for caffeine. | 昨天有一条饮品记录的咖啡因等级标为“高”。 |
| Later mind permission | หากเลือกแสดง คนที่เห็นหน้าจออาจเห็นคำที่บันทึกไว้ | If you reveal this entry, others looking at your screen may see the label. | 展开后，旁边的人可能看到你记录的心情标签。 |

For historical D use “วันก่อนวันที่เลือก” / “Day before the selected date” / “所选日期的前一天” plus the actual date. Omit current-day invitations. Keep the optional Thai closing tone independent. Use neutral address without a greeting or sign-off.


## 11. Controlled synthetic acceptance matrix

These are **future acceptance cases**. Unless specified, the selected date is local today, Y is the previous valid local date, and each case has one intact saved row with no other matches. “Quiet” means no strip, indicator, count, announcement or positive conclusion. Auto below means the explicitly saved 0.1 policy. Custom water below means a saved 2,000 ml personal target. The drink and mind cases marked “later” use hypothetical separately approved versions. An injected unavailable domain in 0.1 never activates a rule.

| Saved water (ml) | Evidence for both modes | Auto ≤1,500 | Custom <2,000 | Permitted statement and UI | Prohibited interpretation |
|---|---|---|---|---|---|
| Missing | Missing | Suppress | Suppress | Quiet | No drinking |
| 0 | Ambiguous normalized zero | Suppress | Suppress | Quiet | Zero consumed |
| 1,500 | Eligible | Match inclusive | Match | 1,500 ml logged. Show respective owner and operator in details. | Intake inadequate |
| 1,501 | Eligible | Above cutoff | Match | Auto quiet. Custom shows 1,501 ml below personal target. | Balanced status was wrong |
| 1,800 | Eligible, balanced band | Above cutoff | Match | Auto quiet. Custom shows §10 example. | Must drink another 200 ml |
| 1,999 | Eligible | Above cutoff | Match | Only Custom shows the exact value. Review nuisance near the boundary. | A meaningful physiological deficit |
| 2,000 | Eligible | Above cutoff | Equal, suppress | Both quiet | Healthy or needs met |
| Negative, boolean or “1.5 L” | Invalid | Suppress | Suppress | Quiet | Guess units or convert |

| Scenario and effective policy | Evidence | Match or suppression | Permitted fact and expected behavior | Prohibited conclusion or effect |
|---|---|---|---|---|
| Auto or Custom load enabled, 5.99 | Valid score, moderate | Below 6 | Quiet | Rounding to High |
| Same, 6 | Valid High | Inclusive match | “Load 6, in MHB’s high band.” Detail identifies the app threshold. | Physical strain or mandatory rest |
| Same, 6 with Light Load, 4 with High Load, or high score with rest only | Contradiction in either direction | Suppress load | Quiet for load | Prefer whichever source triggers |
| Same, High label only | Numeric evidence absent | Suppress | Quiet | Invent a score |
| Auto 0.1, High sweetness and High caffeine | Both unavailable | Skip both | Quiet | Evaluate future rules silently |
| Later High-only sweetness, one High with score 3 and count 1 | Consistent profile | Match | One entry marked High. Explain possible prefilling. | User deliberately chose it, grams consumed |
| Later High-only sweetness, Normal + Normal + Low with score 5 and count 2 | Consistent | No High | Quiet. A separately enabled Normal-or-High rule would identify Normal. | Infer a High entry from the sum |
| Later any-positive sweetness, one Low and score 1 | Consistent | Low included | An entry marked Low. High-only and Normal-or-High stay quiet. | Sugar excess |
| Later High-only caffeine, one High tea, “2 bottles”, score 3 | One valid matching profile | Match category | Show one entry marked High. | Two servings, mg or a high daily dose |
| Later High-only caffeine, Medium + Medium + Low, score 5 | Valid profiles | No High | Quiet despite existing daily high flag | Sleep disruption or dependence |
| Later High-only caffeine, three Low, score 3 | Valid profiles | No High | Quiet despite cockpit high wording | Individual tolerance or a High entry |
| Later caffeine, labels alone, absent attribute or High with score 1 | Missing, ambiguous or contradictory | Suppress | Quiet. A verified independent water fact survives. | Reconstruct level from drink type or accept score mismatch |
| Later both drink domains, High sweetness with valid total, missing caffeine attribute | Sweetness valid, caffeine incomplete | Sweetness only | State only recorded sweetness | Treat absent caffeine as None |
| Auto or Custom without mind permission, sole Pressured entry | Mind access disabled | Skip | Identical surface to an absent entry | Reveal via heart, count, hidden text or layout |
| Later Custom, explicitly enabled and revealed, each of Very heavy, Uneasy, Pressured | One exact overall category | Match only after reveal | Dated label, then collapse and clear on leave | Current mood, diagnosis, spiritual judgment |
| Same, Neutral, Okay, Feeling good, Relaxed, Mind Note alone, raw ambiguous alias | Nonmatching or unsupported | Suppress | No observation | Interpret free text, infer well-being |

### Resolution, privacy and transparency cases

Use identical history in the first three rows. Y has 1,800 ml, load 6, a High tea profile and overall mind Pressured.

| State or action | Effective policy and evidence | Why | Expected behavior and permitted fact | Forbidden result |
|---|---|---|---|---|
| Auto | Water and load valid | Only load matches | Show app band at 6 | Mention omitted topics |
| Custom water only | Valid 1,800 ml | Below declared 2,000 | Show water only and personal ownership | Apply disabled load or silently use ≤1,500 |
| Off | Inactive, evidence skipped | No authorization | No GYC log access or UI. Ordinary reading available. | Hidden evaluation or consent prompt |
| New install, older Profile or no key | Off, skipped | Missing choice | Display Off in Profile. Inspection available. | Enroll in Auto by default |
| Draft Custom empty or invalid target 0, 2,100, 4,250, “2000”, null | Saved policy still governs | Draft fails validation | Inline correction, no write, no live fact in preview | Clamp or accept implicitly |
| Custom saved empty, bad JSON, unsupported schema/mode/rule, unsupported policy version, blocked read | Inactive, skipped | No reliable effective rule set | Quiet. Offer review in Profile, protect unreadable record. | Switch to Auto, leak disabled domains |
| Targets 500 and 4,000, saved water 500 | Valid bounds | Equality versus strictly below | Quiet for 500. Show 500 logged for target 4,000. | Present bounds as clinical advice |
| Auto → draft Custom → Cancel, then saved Custom → Off → draft Custom | Draft cannot change confirmed mode | Only confirmed transitions apply | Synthetic preview, retained non-sensitive choices, zero writes or composer calls from preview, Off until Save | Restore hidden sensitive consent |
| Use MHB defaults versus Forget | Auto after explicit Save versus Off after deletion | Separate controls | Show active rules or inactive state | Treat deletion as consent |
| Y missing but D−2 exists, invalid date or future D | No eligible date | Strict predecessor only | Quiet | Show earlier continuity as yesterday |
| Identical Y rows vs water 1,250 and 1,500 on Y plus consistent load 6 | Agree once or disputed water | Exact comparison before thresholds | One water fact for agreement. Only load for conflict. | Add amounts or pick last writer |
| Dec 31 → Jan 1, Feb 29 → Mar 1 in leap year, DST and historical D | Exact validated predecessor | Calendar subtraction | Show actual Y and eligible facts. Historical labels describe the selected day. | Nearest available day or false “today” |
| Unresolved rollover, resume after midnight or timezone change | Pause until D resolves, then reassess | Changed local calendar | Remove stale content. Respect pinned D. | Move a draft, auto-save or create a reading |
| Other tab switches Off during expansion or source changes during rendering | Fresh confirmed state required | Stale snapshot | Close stale details, discard old facts and respect Off | Reopen cached sensitive text |
| Save D, correct Y, clear, replace log, cancel import | Current confirmed preferences and exact Y | Only committed source changes count | D-only save cannot supply Y. Refresh after Y edit. Clear removes strip. Confirmed replacement follows §7. Cancel leaves state intact. | Rewrite generation or saved history |
| Offline TH/EN/ZH, switch locale, opening source details | Same comparison object and provenance | Locale is presentation only | Check exact inequalities at equality and translated unit, saved date, effective version, source title, rationale and limitation. External link optional. | Translated comparator drift, unsupported endorsement |
| Generated Daily plus preference change, reload, root/tone change and explicit new generation | GYC independent | Existing contracts | Verify original text, provenance and Overview identity through awareness-only changes. Only normal explicit generation invokes composers. | Add preferences to evidence, invalidation or Excel |
| Sensitive states, shared screen and assistive technology | Unauthorized or unrevealed | Privacy guard | Compare DOM, focus order, layout and announcements with and without a matching mind entry in every locale. | Side-channel disclosure of a match |

## 12. Revised implementation roadmap

| Slice | Scope and dependencies | Acceptance gate |
|---|---|---|
| GYC-A.1 · this contract | Architecture and targeted research | Owner and NuTuenSai decide the open items below. No runtime deliverable. |
| GYC-B · Yesterday Evidence & Policy Engine | **Begin with water and load only.** Pure functions, versioned registry, synthetic rows and policy objects, typed facts, exact dates and symmetric conflict checks. Low to moderate complexity. | Boundary table, no mutations, no log read for Off, duplicates, direct consistency with app bands, deterministic resolution and valid explanation metadata. No UI or persistent writer. |
| GYC-C · Profile Awareness Settings & Policy Explanation | After B, prototype modes, offline disclosure and synthetic preview. Then separately authorize storage, reset, import and cross-tab handling. Moderate complexity. | Identical operand and comparator in evaluator and localized explanations. Demonstrate explicit activation, failed-write handling and deletion. Keep controls in review until D can deliver their promised effect. |
| GYC-D · Gentle Yesterday Context Surface | After B and C, bind confirmed preferences to one read-only Reflection strip. Moderate complexity, mainly lifecycle and accessibility. | Evidence detail matches Profile, absent strip costs zero space, no composer calls, no new historical writes, no stale facts on rollover or resume. Test coexistence with existing continuity. |
| GYC-E · Human experience review | Human Owner and NuTuenSai with synthetic histories, mobile/desktop, light/dark, offline PWA, keyboard, screen reader and physical device review | Users can identify whose rule applies, why 1,800 differs by mode, how to turn it off and what a sparse entry means. Review burden near targets, translations and shared-screen exposure before release. |

Later gates should consider sweetness first, then a separate Custom caffeine decision. Mind needs a dedicated privacy review. Any added domain requires a new reviewed set and explicit activation. Avoid bundling speculative comparisons into B.

## 13. Human Owner decisions required

1. Approve Off for new and existing users, opt-in Auto, the independent Save action and explicit reapproval when effective policy changes.
2. Approve Auto water ≤1,500 ml, load ≥6 and the stricter consistency rules. Review the proposed 500–4,000 ml target menu and whether every small shortfall merits a reminder.
3. Confirm water and load as the first two domains. Decide whether a prefilled High sweetness entry justifies later Auto inclusion and whether broader categories or Custom-only caffeine add enough value.
4. Decide whether any mind resurfacing is welcome. If so, agree on disclosure location, opt-in lifetime, legacy mapping, neutral reveal and shared-screen safeguards before work starts.
5. Review the separate local key, inactive choices, full deletion scope, multi-tab behavior and log-replacement pause. Resolve failure handling and compatibility with older clients before enabling persistence.
6. Approve the explanatory copy, citations, offline source cards and disclosure order in all languages. Decide whether to omit invitations on sparse days when existing Daily continuity already speaks about earlier records.

## 14. Risks, limitations and verification

**Baseline verified.** Clean local main at `c2bf21a` (docs(mhb): document gentle yesterday context research), one commit ahead of origin/main. Product v2.5 — Back to Balance, shell v0.1.20, active notice `living-overview-introduction`. The [GYC-A discovery](MHB_GENTLE_YESTERDAY_CONTEXT_DISCOVERY_V0_1.md) remains the historical record.

**Documentation checks.** The two illustrative JSON records parse. Local file references, source line bounds, section anchors, table structure, fenced blocks, required sections and both incoming documentation links were checked. The proposed acceptance outcomes remain design expectations.

**Existing regression only.** Focused checks passed 142/142 within the full 192/192. Zero skips. Run these checks from the app root.

```sh
node --test tests/dailyReflectionInvalidation.test.js tests/dailyLogPersistenceIntegrity.test.js tests/inclusiveActivity.test.js tests/drinkReflectionAcknowledgement.test.js tests/livingOverview*.test.js tests/profileCapabilityAlignment.test.js tests/postS4*.test.js tests/livingBalance.test.js
node --test tests/*.test.js tests/*.test.mjs
```

**Observed helper probes.** A temporary Node session used [syntheticApp](../../tests/helpers/syntheticApp.js), an empty synthetic Daily Log, English locale and tea profiles with amount “2 bottles”. The write list stayed empty. These are present-day MHB results, independent of the §11 proposals.

| Recorded caffeine levels | Counted caffeine entries | Saved-row points from builder | Cockpit high | Daily high |
|---|---:|---:|---|---|
| High | 1 | 3 | Yes | No |
| Medium, Medium, Low | 3 | 5 | Yes | Yes |
| Low, Low, Low | 3 | 3 | Yes | No |
| None | 0 | 0 | No | No |
| Low, Low | 2 | 2 | No | No |

Two Low entries also set caffeine context inside sweetness insight. An unsupported black coffee caffeine attribute normalized to Medium and a legacy Thai tea label became Low. Water probes at 1,500, 1,501, 1,800, 1,999 and 2,000 returned a prior-water cue only at 1,500. The other four fell in the balanced band. These results support the distinction between comparison and classification.

**Limitations.** No original-input consent marker can distinguish all defaults from deliberate edits. A missing log is uninformative. Labels and scores cannot establish quantity, complete daily intake, mental health or recovery. The literature check was targeted to caffeine, with the FDA date limitation in §3. No external research reviewed establishes these awareness cutoffs or user benefit. The designs, translations, accessibility, cross-tab races and import failure handling require future testing. No personal records, workbook template or live app storage were inspected. No policy engine, UI, storage migration, browser test or device trial was performed.

**Release communication.** Documentation-only Internal Patch under the [release protocol](../MHB_RELEASE_COMMUNICATION_PROTOCOL.md). This contract has no user-facing or data effect. A separate announcement is unnecessary. The [existing notice](MHB_GENTLE_UPDATE_NOTICE_V0_1.md) retains ID `living-overview-introduction` and TH/EN/ZH localization. Future activation of this user control needs its own release assessment.
