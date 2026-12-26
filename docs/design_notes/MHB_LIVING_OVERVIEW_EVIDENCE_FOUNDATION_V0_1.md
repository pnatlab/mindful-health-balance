# MHB Living Overview — O2-A Evidence Foundation v0.1

26 December 2026 · v2.5 — Back to Balance · Internal Patch

**Baseline.** Clean `main` and local `origin/main` at `9641b7f`. Node baseline 120/120. PWA shell `v0.1.13`, notice `same-day-restore-guide`. The [O0 discovery](MHB_LIVING_OVERVIEW_PERIOD_REFLECTION_DISCOVERY_V0_1.md) establishes Option C. The [O1 contract and amendment](MHB_LIVING_OVERVIEW_EVIDENCE_TIMEFRAME_CONTRACT_V0_1.md) preserve the earlier calendar proposal and record its supersession.

## 1. Decision and boundary

The Human Owner chose the latest **7, 14 or 30 saved records**, or **all eligible saved records**. A person who records intermittently can still review their last seven entries. A date range describes which entries were read. Elapsed days never determine the limit.

The [isolated module](../../js/livingOverviewEvidence.js) takes a saved Daily Log snapshot and explicit options. The caller owns snapshot acquisition and the local reference date. No clock, storage, UI, network, profile, draft, Reflection or Meal access. No persistence or migration. The module exposes CommonJS and an optional browser namespace when explicitly loaded. It is absent from the application entry point and service worker. The [focused tests](../../tests/livingOverviewEvidence.test.js) exercise it independently.

## 2. Selection and coverage

```js
const { buildLivingOverviewEvidence } = require("./js/livingOverviewEvidence");
const evidence = buildLivingOverviewEvidence(savedRows, { limit: 7, referenceDate: "2026-12-26" });
```

`selectSavedRecords` also accepts the string limits `"7"`, `"14"`, `"30"` and `"all"`. Invalid options fail explicitly. Validate strict local `YYYY-MM-DD` labels by calendar round-trip, consistent with [isValidRecordingDate](../../script.js#L10830). Exclude bad dates and dates after the reference. Today is eligible. UTC arithmetic measures the distance between calendar labels independently of daylight saving. It never converts a user's instant to a date.

Sort a new array by date ascending, then original array index ascending. Take its tail, or all eligible entries. Ties at the cutoff retain later source positions. Position is a reproducible tie-breaker with no claim about edit order or record authority. The selector returns references to the original rows for read-only use. The builder returns projected evidence only. [Legacy getFieldReviewRows](../../script.js#L12426) still uses its own normalized latest-row selection.

| Coverage property | Meaning |
| --- | --- |
| `requestedLimit`, `referenceDate` | Explicit request and local cutoff |
| `eligibleCount`, `selectedCount`, `uniqueDateCount` | Eligible before slicing, selected rows, distinct selected dates |
| `earliestDate`, `latestDate`, `calendarSpanDays`, `gapDays` | Actual endpoints, inclusive length and span minus distinct dates. Empty means null endpoints and zero length. |
| `duplicateDates`, `partialBoundary` | Selected indices and available count for each repeated date, including a date split by the limit. Null boundary when intact. |
| `invalidDateCount`, `futureDateCount`, `exclusions` | Exclusion totals and source indices with reasons. Older eligible rows outside the limit are simply outside the selection. |

## 3. Evidence and provenance

`projectRecord` builds one `rows[]` entry per selected record, with `index`, `date`, `fields` and `recoveryCues`. The index identifies a row only within this snapshot. Field states are `recorded`, `explicit_zero`, `derived`, `missing`, `invalid` or `ambiguous`. Only the first three support observations. A metric with no eligible observations reports `insufficient`. A zero in an ambiguous field documents the saved representation alone.

`collectDomains` and `summarize` provide `domains[domain][metric]`. Each stable ID uses `domain.metric`. The snapshot supplies scope once. Each metric includes its unit, source columns, limitations, observed row count including rejected nonblank observations, and separate missing, invalid and ambiguous counts. `record` gives eligible source indices. `date` gives dated values, their source indices and exclusions. Each basis carries a status, eligible count and denominator. IDs identify evidence kinds. Cite the basis and indices with the ID to identify a specific finding.

The same field on a date can have one usable value alongside missing or ambiguous entries. Identical eligible values contribute once per date. Distinct eligible values produce `conflicting_values` with the affected entries. A derived category cannot hide a disputed input (`conflicting_source`). A split date is withheld from date statistics (`partial_date`). No daily total is summed, averaged or assigned a winner. The separate record statistic describes eligible rows including repeated dates. Use the date basis for statements about days.

## 4. Field policies and denominators

[Daily Log construction](../../script.js#L10165) and [normalization](../../script.js#L10751) can already have erased the difference between a blank and a zero. Reading the snapshot directly preserves remaining evidence. Unknown provenance stays unknown.

| Domain | Evidence and limits |
| --- | --- |
| `hydration` | `water` uses positive ml for the rounded mean, minimum and maximum. Denominator is eligible positive rows or dates. An isolated zero is ambiguous. [Field Review](../../script.js#L12454) also uses positive rows. [Workbook Summary](../../script.js#L12364) and [Field_Review](../../script.js#L12221) use all respective rows with zero fallback. Both workbook paths remain independent. |
| `hydration.reference` | `hydrationComparison` follows [existing tier bounds](../../script.js#L7939) and outdoor adjustments. Below, within inclusive bounds and above use the denominator with both water and supported context. Missing or unknown activity, or unavailable load when it determines the tier, withholds comparison. These are contextual app ranges without medical meaning. |
| `sleep` | Hours 0–16, two decimals. A valid duration derives a category at 5 and 7 hours. Category-only observations remain separate. [Field Review recovery](../../script.js#L12439) uses below 6 hours, a low category, a low-sleep cause or legacy low-sleep activity. A cause alone supplies a cue without a duration. The narrower [Summary rule](../../script.js#L12390) uses below 5 hours with the other cues. |
| `activity` | `activityList` resolves supported labels, keys and aliases. Recovery-only requires recorded recovery selections. Saved scores retain precision. Zero requires corroborating rest. [Load levels](../../script.js#L7922) change at 3 and 6. A recognized high label can support a flag without a numeric score. A high label that contradicts a usable lower score is ambiguous. No historical recalculation or health judgment. |
| `drinks` | `drinkFields` reads profile types or legacy drink labels. Missing attributes receive no inferred defaults. Saved scores are derived indicators, with zero eligible only for a nonempty supported profile with corresponding none levels. Mismatched scores are ambiguous. [Drink scoring](../../script.js#L7788) and [sweetness flags](../../script.js#L12298) provide the existing rules. A level or score cannot establish abstention. |
| `mindNote` | Mind, feeling and support selections include legacy `Support_Need` fallback. Note presence counts nonblank text over all selected rows or distinct dates. No note content, sentiment or interpretation enters the result. |
| `energy`, `practice` | Energy category, low flag and stated causes provide context. Practice root, type, minutes and note presence can use structured fallback. Minutes 0–1,440 round to integers. Zero duration survives, with a saved none-type zero treated as derived. Practice and Mind Note presence stay separate. |

## 5. Joint evidence and relationships

`coOccurrence` intersects high load with low recovery or low energy on the **same row**. The denominator is high-load observations with usable context. The result separately reports paired coverage, high-load rows without context, joint indices and distinct eligible dates. Separate rows on one date cannot create a pair. Co-occurrence establishes no direction or cause.

`correlation` uses only the [six Signal Engine pairs](../../script.js#L12874). It mirrors [pair selection](../../script.js#L13289), [Pearson and bands](../../script.js#L13299) and [sample policy](../../script.js#L13356) for supported inputs. The original functions depend on the application and normalize blanks. The isolated implementation uses its own explicit inputs. Tests compare coefficients and tier bounds with the existing functions to detect drift.

- Positive water and valid sleep or practice values participate. Missing water, sleep or practice leaves a row unpaired. Missing or ambiguous load, caffeine or sugar that would enter a legacy pair as a default blocks that relationship. Invalid scores also block it.
- Fewer than ten eligible pairs, constant inputs, repeated paired dates and paired split dates withhold the coefficient. The structured `reasons` and indexed `exclusions` preserve the cause. There is no silent substitution of a filtered coefficient for a contaminated legacy result.
- Eligible coefficients are exploratory. The unrounded magnitude bands are unclear below 0.20, weak below 0.40, moderate below 0.70 and strong thereafter. Unclear is neutral. Other signs give positive or negative direction. Ten to 29 pairs are tentative. From 30 the phase is observed. The [Meaning Voice Matrix](SIGNAL_ENGINE_MEANING_VOICE_MATRIX.md) stays independent. No causal or narrative output.

## 6. Synthetic validation

Node suite 120/120 before and 136/136 after, including 16 focused tests. Focused tests also passed under `Pacific/Auckland` and `America/New_York`. The synthetic harness exercised application functions in memory. Frozen inputs, read guards on Meal and Reflection fields, an isolated browser namespace and synthetic storage checked integrity. No real records or workbook were used.

| Fixture | Observed result |
| --- | --- |
| 1, 4, 9, 12, 12, 21, 26 Dec. Water 2,000, 3,000, 0, 900, 1,600, 0, blank. | Seven rows, six dates, 26 calendar days, 20 gaps. The 12 Dec totals conflict. Four positive rows, two eligible dates. Date mean 2,500 ml, min 2,000, max 3,000. Two ambiguous zeros and one blank. |
| Four rows with water 0, 0, 2,000, 3,000 | Positive mean 5,000 ÷ 2 = 2,500 ml. Existing workbook calculations give 5,000 ÷ 4 = 1,250 ml. |
| Eight entries with two at the cutoff, limit seven | Exactly seven rows. The split date retains its selected index and is withheld from date findings. |
| 19, 20, 26, 27 Dec and invalid 30 Feb | Three selected on 26 Dec, four on 27 Dec. Invalid date stays excluded. Leap day and empty inputs also tested. |
| Eleven rows including unresolved defaults | Ten usable pairs can coexist with a legacy coefficient. Five affected relationships withheld, practice–sleep retained. Constant, repeated-date and 9/10/29/30 pair cases tested separately. |

## 7. O2-B handoff and decisions

Ready for isolated composition against a single transient result. Auto can inspect all eligible domains. The five focuses map to `hydration`, `sleep`, `activity`, `drinks` and `mindNote`. Energy and practice provide supporting context. Use `coverage`, the metric ID, basis, denominator and supporting indices together. Rebuild on any snapshot, limit or local-date change. Never reuse findings from a stale selection.

Implementation choices include source-index ties, withholding split dates and dependent conflicts, conservative contextual eligibility and separate row/date statistics. Legacy defaults, profile defaults and prior normalization cannot establish the user's original intent. Selection labels alone support reporting what was recorded. The caller must provide saved rows and a valid local date. No observation can establish a diagnosis or score.

Human Owner and NuTuenSai review remain necessary for Auto prioritization, recurrence language, optional relationship display, handling disagreement with legacy views and synchronization of optional deeper exploration. Any future note excerpts require a separate decision. O2-B composition and O3 integration remain outside this phase.

**Release communication.** Internal Patch. No user-facing change or required action. No announcement or localization. Existing product, cache and announcement ID retained. Human Owner review pending under the [release protocol](../MHB_RELEASE_COMMUNICATION_PROTOCOL.md).
