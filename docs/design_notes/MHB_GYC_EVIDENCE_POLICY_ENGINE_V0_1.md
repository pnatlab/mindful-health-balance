# MHB GYC-B · Yesterday Evidence & Deterministic Policy Engine v0.1

Implemented foundation · Human Owner and NuTuenSai review pending

## Scope and baseline

The engine answers one question for an explicitly supplied policy and saved snapshot. Which eligible observations from the previous local calendar day meet the selected comparisons? The caller controls the dates and supplies the inputs. A quiet result carries no health conclusion.

The starting tree was clean on main at `d1dfc95` (docs(mhb): define awareness policy and transparency contract), two commits ahead of origin/main at `49899ea`. The preceding discovery commit was `c2bf21a`. Product v2.5 — Back to Balance, shell v0.1.20, active notice `living-overview-introduction`. The baseline suite passed 192/192.

The [GYC-A discovery](MHB_GENTLE_YESTERDAY_CONTEXT_DISCOVERY_V0_1.md#6-temporal-evidence-contract) supplies the exact-date, duplicate and source boundaries. The [GYC-A.1 contract](MHB_AWARENESS_POLICY_TRANSPARENCY_CONTRACT_V0_1.md#8-deterministic-effective-policy-resolution) supplies the modes, registry sketch and resolution order. GYC-B implements the narrower water cue and fixed load band specified for this slice. Beverage sweetness, caffeine, overall mind, sleep, recovery awareness, other domains and cross-domain interpretations remain deferred.

## Modules and public functions

| File | Contract |
|---|---|
| [js/config/awarenessPolicy.js](../../js/config/awarenessPolicy.js) | Deeply frozen registry exported directly via CommonJS or as `window.MHBAwarenessPolicy` when explicitly loaded. |
| [js/yesterdayContext.js](../../js/yesterdayContext.js) | CommonJS API or `window.MHBYesterdayContext` after the registry in a script environment. Three pure functions, with private evidence and comparison helpers. |
| [tests/yesterdayContext.test.js](../../tests/yesterdayContext.test.js) | Node tests with synthetic inputs, existing helper parity, isolated module loading and production wiring checks. |

- `resolveAwarenessPolicy(preferences)` returns `mode`, `policyVersion`, ordered `activeDomains` and `comparisons`. Inactive results add a reason and use empty arrays. This function can explain a draft without reading a log.
- `previousCalendarDate(selectedDate)` returns the preceding valid YYYY-MM-DD label or null. This arithmetic function takes no clock argument. The evaluation function handles the future-date boundary.
- `evaluateYesterdayContext({ preferences, selectedDate, today, records, rolloverPending })` accepts an explicit policy, local calendar labels and an intact array of saved rows. `rolloverPending` defaults to false. Pass the resolved recording date and local today separately, including for a pinned date. Missing today fails closed. Supply the original unsorted snapshot so source indices remain meaningful. An inactive call needs only the preference input.

The files have no production registration. Loading defines the API without evaluation. The engine reads no storage, DOM, clock, network or app state. There are no timers, external dependencies, LLM calls, generated prose, writes or background tasks.

## Registry and policy resolution

The registry has policy version `"0.1"` and preference schema version `1`. Its two entries define stable IDs, availability, Auto inclusion, evidence keys, input fields, units, comparison definitions, Custom choices, source type, internal references, rationale, limitations, privacy and explanation identifiers. The source catalog carries organization, year, original URL, title, scope and limitation. It reuses the [GYC-A.1 research catalog](MHB_AWARENESS_POLICY_TRANSPARENCY_CONTRACT_V0_1.md#L170). The EFSA water opinion, WHO activity guidance and sport recovery consensus provide research context only. No source establishes these app thresholds clinically.

| Domain | Evidence gate | Auto and Custom `app` | Custom alternative |
|---|---|---|---|
| `gyc.water` | Positive, finite, undisputed saved `Water_ml` | `lte` 1,500 ml · `mhbHeuristic` | `lt` a user-declared target, 500–4,000 ml in steps of 250 · `userDeclaration` |
| `gyc.load` | Saved numeric `Load_Score` with consistent corroborating fields | `gte` 6 `appPoints` · `mhbHeuristic` | Disabled by omission. No adjustable threshold. |

The resolver constructs one comparison per active domain. Matching, trace and observation use that same object. It carries the operator, threshold, source, mode and explanation identifiers. Custom using an app rule retains app ownership. A declared target uses `aw.waterTargetWhy` and the personal operand. The app rationale belongs to the app rule. A future formatter can use the returned comparison and registry metadata without maintaining another set of thresholds.

The [current water cue](../../script.js#L9365) uses positive water through 1,500. The [feedback bands and 2,000 ml base](../../script.js#L8512) and adaptive tier logic serve their existing purposes. [Activity scoring](../../script.js#L8270) adds work, sport and recovery selections. [The high flag](../../script.js#L9830) begins at 6. MHB currently embeds its boundaries in existing functions. To preserve isolation, the registry owns the GYC operands and parity tests guard agreement with those functions. The existing medium boundary of 3 is used solely for saved label consistency. No historical score is rebuilt.

### Preference shape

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

- Both versions are required for active modes. `revision` is optional in memory and, if present, must be a nonnegative safe integer. This is a clarification of the contract example. Revision has no evaluation effect. GYC-C owns persistence and confirmation.
- Auto selects the two available defaults. A retained valid Custom object is ignored for selection. Custom uses only explicitly supplied domains. Water `app` and load `app` take no operand. The target must be a number in the approved set. No clamping, coercion, inference or implicit target.
- Off is the initial fallback. Explicit `{ "mode": "off" }` suffices, including with an old version. Missing input, unknown keys, malformed or empty Custom, unsupported modes and incompatible versions all return inactive. Invalid retained Custom data also blocks Auto. A single unsupported domain or bad target disables the entire request. Valid settings are never salvaged from a malformed active object.
- Inputs are plain data objects with own fields. The resolver rejects accessors, arrays and unsupported fields. An existing [Profile object](../../script.js#L4520) cannot supply awareness permission. A future caller must pass a confirmed choice for live evaluation and use the resolver alone for preview.

Inactive reason codes are `off`, `missing_preference`, `invalid_preference`, `unsupported_mode`, `incompatible_version`, `invalid_custom` and `empty_custom`. These distinguish deliberate inactivity from a choice needing review.

## Calendar and evidence rules

1. Resolve mode before reading dates or records. Inactive output has only `status`, `policy` and empty `observations`. An unresolved rollover also stops before record access.
2. Validate the selected and today labels by calendar round-trip, following [isValidRecordingDate](../../script.js#L11403). Require selected date ≤ today. Decrement the selected label by one UTC calendar day at noon, validating the resulting four-digit date. The caller provides local labels. UTC arithmetic avoids shifts at daylight-saving boundaries. No conversion of an instant to a user date occurs.
3. Scan the saved snapshot once for an exact own `Date` match, preserving zero-based indices. Ignore invalid date labels and all other dates. A malformed array member suppresses evaluation of the snapshot. No fallback to the latest entry, current form or [three-row continuity helper](../../script.js#L8757).
4. Read only active fields. The [Overview numeric and field policies](../../js/livingOverviewEvidence.js#L62) guide validation. Accept finite nonnegative numbers and trimmed unsigned decimal strings with digits on both sides of a decimal point when present. Keep JavaScript number precision. Missing, null and blank remain missing. Negative, nonfinite, malformed or unit-bearing numeric strings fail. Other types are unsupported. Isolated zero water and uncorroborated zero load are ambiguous because [normalization](../../script.js#L11324) can erase missingness.
5. For load, accept a score without a label. If supplied, `Load_Level` must be a known light, medium or high key or supported Thai, English, Chinese or legacy label. Match the numeric zone in both directions. The sole rest selection (`rest`, วันพัก, Rest day, 休息日) supports zero. A rest-only entry contradicts positive points. Activities provide no substitute score. A label alone remains missing numeric evidence.
6. Resolve duplicates per domain before applying the comparison. Identical numeric values collapse to one fact with all supporting indices. Missing fields contribute no numeric vote. Contradictory values block the domain even when both would trigger. An invalid, unsupported or ambiguous competitor also blocks an otherwise eligible fact. No averaging, summing, sorting by authority or choosing a winner.
7. Check dependent load evidence across the selected date. A separate label-only row can contradict a numeric score, but cannot create one. Likewise, a rest-only entry cannot manufacture zero for another record. This conservative clarification prevents a contradictory duplicate from being ignored. Eligible indices identify the rows supplying the numeric fact. Suppressed indices identify the rows examined. Independent water and load facts retain separate provenance.

The full Overview builder projects additional fields and calculates relationships. Its private helpers and one-directional load contradiction check do not match this scope. GYC implements the narrow projection locally and leaves [Overview grouping](../../js/livingOverviewEvidence.js#L292) intact.

## Results and suppression

`status` is `inactive`, `rollover_pending`, `invalid_date`, `future_date`, `unavailable_records`, `invalid_records`, `missing_yesterday` or `evaluated`. Once dates are accepted, the result includes `selectedDate` and `yesterday`. A valid array yields a trace in water then load order. Only `observations` is intended for future presentation. Each triggered fact includes date, field, value, unit, indices and effective comparison. Raw rows and unrelated fields stay out of the result.

| Trace outcome or evidence state | Meaning |
|---|---|
| `disabled` | No active rule. Only the domain and outcome appear. |
| `quiet` | Eligible value outside the selected comparison. |
| `triggered` | Eligible value inside the comparison. One observation. |
| `suppressed` · missing | `missing_yesterday` or `missing_observation`. |
| `suppressed` · invalid | `invalid_number` for negative, nonfinite or malformed numeric input. |
| `suppressed` · unsupported | `unsupported_representation` or `unsupported_load_level`. |
| `suppressed` · ambiguous | `normalized_zero` without sufficient corroboration. |
| `suppressed` · conflicting | `conflicting_values`, `disputed_evidence`, `load_label_mismatch` or `rest_score_mismatch`. Disputed evidence includes sorted distinct rejection reasons. |

### Captured synthetic examples

Selected date and local today were 2026-12-27. The saved row for 2026-12-26 contained `Water_ml: 1800`, `Load_Score: 6` and `Load_Level: "High Load"`. Auto returned water as eligible and quiet and triggered load. Custom water only at 2,000 returned the following observation, with load disabled.

```json
{
  "domain": "water",
  "date": "2026-12-26",
  "field": "Water_ml",
  "value": 1800,
  "unit": "ml",
  "indices": [0],
  "comparison": {
    "policyId": "gyc.water",
    "policyVersion": "0.1",
    "mode": "custom",
    "domain": "water",
    "operator": "lt",
    "threshold": 2000,
    "unit": "ml",
    "source": "userDeclaration",
    "evidence": "positiveSavedWater",
    "explanation": {
      "name": "aw.water",
      "why": "aw.waterTargetWhy",
      "limit": "aw.waterLimit",
      "context": ["efsaWater2010"],
      "limitation": "Recorded water may be partial and cannot establish total intake or hydration status."
    }
  }
}
```

Off returned an inactive result with no observations. Adding a second row with 1,250 ml, score 6 and Light Load gave these Auto trace excerpts. Both domains were suppressed.

```json
[
  {"domain":"water","outcome":"suppressed","evidence":{"state":"conflicting","reason":"conflicting_values","indices":[0,1]}},
  {"domain":"load","outcome":"suppressed","evidence":{"state":"conflicting","reason":"load_label_mismatch","indices":[0,1]}}
]
```

## Verification

Node v24.14.1. The baseline passed 192/192. The new suite passed **21/21**. The combined focused run passed **163/163** and the full suite passed **213/213** with zero skips. The focused and full totals include the new tests. Syntax checks and `git diff --check` passed. New files received separate whitespace checks.

```sh
node --test tests/yesterdayContext.test.js
node --test tests/yesterdayContext.test.js tests/dailyReflectionInvalidation.test.js tests/dailyLogPersistenceIntegrity.test.js tests/inclusiveActivity.test.js tests/drinkReflectionAcknowledgement.test.js tests/livingOverview*.test.js tests/profileCapabilityAlignment.test.js tests/postS4*.test.js tests/livingBalance.test.js
node --test tests/*.test.js tests/*.test.mjs
node --check js/config/awarenessPolicy.js
node --check js/yesterdayContext.js
node --check tests/yesterdayContext.test.js
git diff --check
```

Tests cover the exact predecessor, missing days, invalid and future dates, pinned dates, month/year/leap boundaries and DST labels in four time zones. They exercise all 15 supported water targets, threshold equality, fractions, malformed values, supported load labels, contradictions, independent duplicate resolution, frozen inputs and repeatability. Existing app helpers confirm water and load parity across TH/EN/ZH, including balanced feedback at 1,800 ml. Comparison identity is checked across the resolver, decision trace and observation.

An isolated VM guarded storage, DOM, network, timer and composer access during loading and evaluation. No access occurred. Inactive tests guard even date and record access. Disabled-domain getters and unrelated fields are guarded. The production entry points contain no engine wiring. Existing Profile, Daily provenance and invalidation, Overview, persistence, activity and date regressions passed. Browser, installed PWA, device, UI and preference persistence verification remain outside this slice.

## Limits and next review

- A saved amount can be partial. Historical normalization can hide an original blank. Numeric evidence cannot establish total intake, physiological strain, recovery, risk or a recommended action. The engine trusts the caller to supply confirmed saved rows and current local labels. It cannot independently authenticate the source or recover erased values.
- GYC-C should first prototype Profile mode selection and offline explanation using `resolveAwarenessPolicy` and synthetic examples. Keep the source catalog local. Localize the comparison, attribution and limits together. Verify inclusive versus strict wording at equality. Handle the separate local preference, consent, reset, version mismatch, import and cross-tab behavior only under the agreed persistence scope.
- For GYC-D, resolve Off before obtaining a saved snapshot. Recheck the selected date, confirmed preference and snapshot before presentation. Remove stale details on changes. Keep the strip independent of the Orb, source signatures, historical text, root, closing tone and Overview cache.
- Human Owner and NuTuenSai review should confirm the numeric-only load rule, dependent duplicate handling, target menu and near-target burden, version reapproval, privacy and the import failure path. Additional domains need separate decisions. No user-facing language or storage behavior is approved here.

**Release communication.** Internal Patch — isolated engine foundation. No user-facing effect, data action or new announcement. Product v2.5 — Back to Balance and shell v0.1.20 retain the existing TH/EN/ZH `living-overview-introduction` notice. The [release protocol](../MHB_RELEASE_COMMUNICATION_PROTOCOL.md) and [notice record](MHB_GENTLE_UPDATE_NOTICE_V0_1.md) govern future integration.
