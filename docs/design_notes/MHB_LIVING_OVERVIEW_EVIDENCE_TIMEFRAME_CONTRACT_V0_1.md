# MHB Living Overview — O1 Evidence & Timeframe Contract v0.1

26 December 2026 · Mindful Health Balance v2.5 — Back to Balance

> **Human Owner amendment · 26 December 2026 · supersedes the calendar-window proposal.** Living Overview selects the latest **7, 14 or 30 eligible saved records**, or **all eligible saved records**. Intermittent recording can span many months. The reference local date excludes future rows. The earliest and latest selected dates, distinct dates and inclusive span describe coverage only. The [O2-A foundation](MHB_LIVING_OVERVIEW_EVIDENCE_FOUNDATION_V0_1.md) implements this decision. Option C and the evidence boundaries stand. §§2, 6–9 below retain the original proposal, examples and questions for historical context. Where they differ, this amendment governs.
>
> **O2/O3 handoff.** Use the same ordered snapshot throughout. Sort valid dates ascending, then original input position ascending, and take the tail. A cutoff may split a date. Keep the selected rows, disclose the split and withhold date-level findings for that date. Show actual selected count, date range and distinct-date coverage. No assumed calendar denominator, artificial zero days or automatic reconciliation. Rebuild on snapshot, limit or local reference date change. The existing Field Review remains independent.
>
> **Amended acceptance cases for §8.** Cases 1–7 and 10 use up to seven rows. Report gaps only inside the actual span. Case 2 spans 20–26 with three records and two positive observations. Case 3 spans one day with two disputed totals. Case 5 needs explicit activity context for each reference comparison. Cases 8–9 use up to 14 rows, with 9 and 10 pairs respectively. Case 11 selects the sole 19 Dec row. An empty result requires no eligible rows. Case 12 still uses All. Case 13 includes 19, 20 and 26 Dec, then adds 27 Dec on the next reference date. The invalid date stays excluded. No row expires solely because a day passes. Add seven rows on 1, 4, 9, 12, 12, 21 and 26 Dec. Expect seven rows, six dates and a 26-day span, with conflicting 12 Dec values excluded from date statistics.

**Status:** design contract for review. The Human Owner and NuTuenSai selected Option C and calendar windows. The details marked **Proposed** guide O2 and O3 pending the decisions in §9. O1 changes documentation only.

**Baseline:** clean `main` at `bf6e402`, aligned with local `origin/main`. PWA shell `v0.1.13`, announcement `same-day-restore-guide`. The [O0 discovery](MHB_LIVING_OVERVIEW_PERIOD_REFLECTION_DISCOVERY_V0_1.md) reports 120/120 Node tests at `a86e6b6`. O1 used bounded synthetic checks (§8) and did not rerun the suite.

**Approved direction:** a mobile period reflection, supporting evidence on request, optional Guided Field Rooms and Signal Engine. The first release reads saved Daily Log only. Auto and five focuses cover hydration, sleep/recovery, activity/load, drinks and Mind Note. Energy and practice supply context. This supersedes O0's proposal to label the future windows as latest records. The [timeframe roadmap](FIELD_REVIEW_TIMEFRAME_LAYER_V2.md) is historical design intent.

## 1. Verified implementation and legacy contract

The links below point to the inspected source. An analytical row is a saved entry. A calendar date may have several rows.

| Path | Observed behavior |
| --- | --- |
| [Storage inspection](../../js/dailyLogStorageIntegrity.js#L2), [getDailyLogStorageState](../../script.js#L10622) | `mindfulHealthDailyLog` is a browser array. Inspection distinguishes missing, malformed, unavailable and readable storage. It checks for nonblank dates, not calendar validity. `getDailyLog()` returns an empty array on a fault. The current workspace checks the fault separately. |
| [Save](../../script.js#L10969), [mergeDailyLogRow](../../script.js#L10313), [setDailyLog](../../script.js#L10637) | `Date` is the normal save identity. An explicit same-date save confirms and updates the first matching row using the save source. Otherwise it appends. The write normalizes and sorts rows without deduplicating. `getTodaySavedLogRow` also uses the first matching date. There is no stable per-row Daily Log ID or authoritative last edit order. |
| [Import](../../script.js#L14036), [readReflectionMap](../../script.js#L14164) | Import validates dates and numeric cells, joins Reflection fields by date, then replaces the destination log after confirmation. Repeated dates can survive. A later Reflection sheet row for the same date replaces the earlier map entry and can supply the same text to several log rows. Do not infer separate reflections from that join. |
| [Local Field Review](../../script.js#L12419), [renderFieldReview](../../script.js#L13956) | `getAllFieldReviewRows` normalizes and sorts dated rows. `getFieldReviewRows` takes the latest 7, 14 or 30 **rows**, or all. The UI defaults to 30 and the helper defaults to 7. Gaps do not shorten the selection. Repeats use multiple slots. There is no cutoff at today. Room and relationship readings use these rows. Window voice follows the selected option even with sparse data. |
| [Export](../../script.js#L11080) | `buildMasterSummary` and `buildFieldReview` use the export history, independent of the current screen selection. Their denominators differ from the screen (§4). |
| [Daily Reflection](../../script.js#L9574) | `generateReflectionWithPulse` uses current inputs and persists a draft. O2 must avoid this entry point, its form-dependent signal builders and its save path. |

**Compatibility boundary.** Keep the legacy selection and all existing results in O1. In a future Option C implementation, pass the same selected rows and date bounds to the period composer and optional readers. Adapt their callers, not the underlying calculations. Never call the legacy latest-N selector again to populate a linked detail. Supply accurate coverage wording instead of the legacy window introduction. Label row counts as records. If an existing reader needs a different population, identify it as a separate legacy view with its own range and denominator. Do not silently substitute its results for the generated evidence.

## 2. Proposed timeframe contract

Capture the device's **local civil date** once at generation. Use the same year/month/day convention as [localCalendarDate](../../script.js#L3777), independent of the Today form's selected date, a draft held overnight or the latest log date. Store the reference date and available timezone identifier in memory. Use local calendar arithmetic, not elapsed 24-hour blocks or a UTC timestamp truncated to a date. Preserve saved date labels when travelling. The log does not reliably identify the recording timezone.

| Selection | Inclusive start | Inclusive end | Calendar days | Example with reference 26 Dec 2026 |
| --- | --- | --- | ---: | --- |
| Last 7 days | reference − 6 dates | reference | 7 | 20–26 Dec |
| Last 14 days | reference − 13 dates | reference | 14 | 13–26 Dec |
| Last 30 days | reference − 29 dates | reference | 30 | 27 Nov–26 Dec |
| All history | earliest valid recorded date through today | latest valid recorded date through today | inclusive span between endpoints | 3 Jan–20 Dec if those are the first and last eligible dates |

The 30-day window rolls across months. **Proposed for All:** use the observed span, with no artificial empty dates after the last entry. An empty All has null endpoints and zero days. A fixed window retains its full bounds when empty. Reject unknown selectors explicitly.

1. Read one validated storage snapshot. Missing key or empty array means no history. Malformed or unavailable storage stops composition and surfaces the existing recovery boundary. Never report a read failure as an empty period.
2. Accept valid `YYYY-MM-DD` civil labels using [isValidRecordingDate](../../script.js#L10830). Import already handles date cells and supported serials via `normalizeExcelDate`. Do not reinterpret a stored string as an instant. Flag impossible or unsupported dates separately. A structurally invalid log still follows the existing integrity stop.
3. Include valid imported and local records with the same rule. **Proposed:** exclude future dates from all four windows and disclose the count. Keep past dates outside the chosen window distinct from data errors. Never change a row to make it eligible.
4. Keep every in-range row, ordered by date then snapshot position. Identify a row by its position in this snapshot only. Retain repeated dates, even if entries look identical. No sum, merge, overwrite or assumed winner across duplicates.
5. Report the window bounds, actual first/last recorded dates, selected record count **R**, unique recorded dates **D**, and missing dates **calendar days − D**. Track repeated dates and their rows. For each metric separately report eligible records and distinct dates with eligible observations. A date with a blank field still contributes to D. A missing date contributes no row or value. A sparse span can be summarized by counts without materializing a long list of empty dates.
6. On midnight, timezone change, resume, focus change, window change or saved-log change, recheck the result's inputs. If the reference, zone, source or selection differs, mark the old result stale and require explicit regeneration. Recheck before opening evidence or deeper exploration. Never relabel an old reading as current.

**Proposed duplicate policy:** show all entries in evidence. Keep row-based statistics clearly labeled. For a date-level statement, use a date once only when its supporting records agree on the relevant fact. Show conflicting values together and omit that date from the disputed claim. Do not construct co-occurrence across different rows of one date. Withhold period correlation claims involving duplicate paired dates pending owner review. The legacy reader can still display its row-based calculation with a duplicate warning.

## 3. Proposed evidence representation

Inspect saved fields before the next normalization pass, retaining field presence and provenance where observable. A value in storage can already be the output of normalization. **A stored numeric zero proves only that the stored value is zero.** The [default form](../../script.js#L3781) starts water and load at zero. [buildDailyLogRow](../../script.js#L10165) writes these and the drink totals. [normalizeLogRow](../../script.js#L10751) converts blanks and absent water, load, sugar, caffeine and several counts to zero. Both import and subsequent save can erase the original distinction. No reconstruction from the current draft, profile, or note text is permitted.

| State | Meaning and allowable use |
| --- | --- |
| Recorded | A supported value is present, such as a positive water quantity or a selected activity. Attribute it to the record. |
| Explicit zero | A supported zero is distinguishable from absence, such as saved `Sleep_Hours: 0` or `Practice_Minutes: 0` with a valid numeric field. A recorded rest choice supports a calculated zero load. A zero alone does not establish intent or absence of consumption. |
| Missing | Field absent or blank in the available source. An absent date is tracked separately. Never fill it with a value. |
| Invalid or unsupported | Bad date, nonfinite or out-of-range value, malformed JSON or unrecognized category. Keep the reason and omit it from affected claims. An unsupported field need not invalidate an unrelated fact. |
| Derived | A rule produced the value, such as a load total, sleep category or reference range. Keep the inputs and rule. A derived value can be zero. |
| Ambiguous | A legacy or default value lacks enough provenance, including a zero without its supporting activity or drink data. Keep it visible as a stored value and exclude it from claims requiring confirmed observations. |
| Insufficient evidence | A result-level status when eligible data cannot support the requested reading. Distinguish no observations, sparse pairs, constant values and conflicts. A single observation may still support a dated fact. |

Use separate **value state**, **origin** and **eligibility**. For example, a rest record can have a recorded activity and a derived zero score. A missing field can be excluded from a mean while its row still contributes to coverage. An aggregate with no denominator has a null result even when a legacy helper returns 0.

### O2 interface sketch

Illustrative in-memory data only. IDs are scoped to one snapshot. Store row references once, reuse them across evidence items and keep localized prose outside the evidence model.

```text
snapshot = {
  window: { mode, referenceDate, zone, start, end, calendarDays,
            firstRecorded, lastRecorded, records, uniqueDates, missingDates,
            duplicateDates, invalidDateCount, futureCount },
  rows: [{ ref, date, fields: { field: { value, state, origin, reason } } }],
  evidence: [{ id, domain, sourceFields, method, unit, value, status,
               observedCount, eligibleCount, eligibleDateCount,
               numerator, denominator, basis, supportingRefs, excludedByReason,
               boundary }]
}
reflection = { focus, snapshotRef, parts: [{ role, templateKey, evidenceIds }] }
```

`observedCount` counts supported input observations before metric-specific filters. `eligibleCount` counts observations used, with the unit declared in `basis` (rows, dates, drinks or pairs). `eligibleDateCount` counts contributing distinct dates. A mean uses the sum and eligible count. A count has no division unless a proportion is stated. A relationship records paired n, both columns and variation status. Each exclusion group carries a reason, count and row references. For an item, reconcile eligible and excluded rows against its candidate population. A single row can contribute to several different items.

Example for §8 scenario 5: `water.positive.mean` → `Water_ml`, `getFieldReviewStats`, 5,000 ml ÷ 2 positive rows = 2,500 ml, two distinct dates, two excluded rows (zero and blank), no daily requirement inferred. The snapshot supplies the selected range. A statement about that average links to this ID. A question about the two days links to the same observations without asserting a cause.

## 4. Metric and denominator inventory

The current rules below come from [getFieldReviewStats](../../script.js#L12454), [room builders](../../script.js#L12747), [Field_Review](../../script.js#L12221) and [Summary](../../script.js#L12364). Their “day” counts usually count rows. `Summary.Unique_Days` counts distinct dates separately. O2 should preserve these definitions when citing a metric and expose distinct-date coverage alongside it.

### Hydration

| Verified metric | Population and method | Proposed use |
| --- | --- | --- |
| Local review mean, min and max | Positive `Water_ml` only. Mean rounded to whole ml. Zero, blank and absent values are excluded. `missingWaterDays` groups nonpositive values after normalization. | Use the positive mean with the number of positive rows and dates, out of R and D. Show range only with data. Identify omitted values without treating zero as no intake. |
| Workbook averages | `Summary` divides the sum of numeric water with zero fallback by every export row. `Field_Review` first normalizes dated rows and uses every such row. Its extrema also include defaults. Both means round to whole ml. | Retain workbook meanings. A comparison must name each population. Never use an entire-history workbook figure as a period result. |
| Reference comparison | [getHydrationReferenceForLogRow](../../script.js#L12444) passes activity, saved load, energy, mind and recovery cues into [getHydrationTierFromActivity](../../script.js#L7939). Each positive row is below, within inclusive bounds, or above its own range. The three counts sum to the positive count. | Use counts with the positive denominator. Keep the row context and any fallback visible. A reference is an app convention, never a medical requirement. |
| Reading of averages | [getHydrationAdequacyReadingKey](../../script.js#L12522) compares mean water with the rounded mean lower and upper bounds over positive rows. Its near-lower margin is max(250 ml, rounded 10% of the mean lower bound). | Keep distinct from the count within individual ranges. A near-lower mean cannot establish that most days were below range. |

The reference order in ml is long run 3,200–4,000, short quality run/badminton/heavy pingpong 2,800–3,300, light sport or physical/standing load 2,600–3,000, outdoor 2,600–3,200, cognitive or load ≥3 2,400–2,800, then base 2,000–2,400. Outdoor with sport adds 300/500 up to 3,600/4,000. Recovery can change the cue. Incomplete context can default to base. Do not infer a person's activity from that fallback.

### Other domains

| Domain | Verified evidence and limits | Proposed denominator and interpretation |
| --- | --- | --- |
| Sleep | [normalizeSleepHours and deriveSleepCategory](../../script.js#L7231) accept 0–16 hours, round to two decimals and derive categories at 5 and 7 hours. Valid hours override the saved category on normalization. A category without hours can be a selection or legacy value. | Count valid duration rows separately from category-only rows. A duration mean would be a new derivation. Do not translate subjective categories into hours. A blank is not short sleep. |
| Recovery | [rowHasLowSleepSignal](../../script.js#L12390) accepts hours below 5, low Sleep labels, a low-sleep energy cause or legacy `lowSleep` activity. Workbook Summary uses this rule. [hasLowSleepRecoverySignal](../../script.js#L12439) also includes hours below 6. Missing sleep means no category and no valid hours, even if a contextual cue exists. | Count flagged rows once and identify their actual cue. Report eligible sleep/recovery coverage separately. A reported energy cause is context, not a measured duration. |
| Activity and load | [calculateLoadScore](../../script.js#L7680) sums registered activity weights. [getLoadLevel](../../script.js#L7922) splits at 3 and 6. [isHighLoadRow](../../script.js#L12276) accepts saved score ≥6 or a recognized high label. `rest` is 0, `lightRecoveryDay` is 1 and legacy `lowSleep` is 2. Multiple selections can coexist. | Count high flags among rows with interpretable load evidence. Show saved activity context. Do not recompute historical weights. A zero alone cannot establish rest. Recovery-only requires recorded recovery selections and no other activity. High load is a rule-based activity estimate, not a health or productivity judgment. |
| Co-occurrence | `highLoadLowSleepRows` and `highLoadLowEnergyRows` are intersections on the same row. Below-reference water with high load uses positive-water rows. | Give the intersection count and coverage of both inputs. For “of high-load records” use only high-load records with the second field interpretable. A joint occurrence cannot show that one caused the other. |
| Drinks | [getDrinkScores](../../script.js#L7788) sums profile scores. None/low/normal/high sweetness and none/low/medium/high caffeine map to 0/1/2/3. Caffeine context is score >0. Sweet flags use sweet count >0, sugar ≥2 or normal/high sweetness. High sugar uses ≥5 or a high profile. Drink context is caffeine OR sweet. [normalizeDrinkProfile](../../script.js#L7733) can supply defaults. | Count drink records separately from rows with known caffeine or sweetness. Report positive indicators against relevant coverage. A profile specifying “none” supports that selection for that drink. Empty lists or default zeros cannot establish no consumption. Scores are neither grams nor mg. |
| Mind Note | `Mind`, `Mind_Note_Feeling`, `Mind_Note_Support` and `Mind_Note_Text` are distinct. Legacy `Support_Need` can supply support. The room counts nonblank note, support and practice notes independently. Export counts common mind and support labels. | Note presence uses nonblank text out of R, with dates separately. For selected states or needs use rows with that selection. Keep free text human-authored. Do not infer sentiment, motives, psychological state or diagnosis. A practice note alone is not a Mind Note. |
| Energy and practice | Low Energy recognizes Thai, English and Chinese labels. `Energy_Causes` holds user context. Practice root, type, note and [minutes](../../script.js#L7470) can be recovered from structured context. Valid minutes are 0–1,440, rounded to integers. | Use recorded energy as context for sleep/load. Use practice presence or valid duration as context only. Count each source separately. Do not infer spiritual progress, discipline or productivity. |

**Evidence rule:** a legacy count may include defaults. Retain it as a labeled calculation. For narrative eligibility require actual supporting inputs. Report a restricted count separately if it differs. Never silently replace the original metric. Missing fields and excluded rows belong primarily in evidence, with a short qualification in the reflection when they materially limit meaning.

## 5. Signal Engine eligibility

**Verified.** [Pair definitions](../../script.js#L12874) cover water–load, sleep hours–load, sleep hours–caffeine, sugar–sleep hours, caffeine–load and practice minutes–sleep hours. [getPairedNumericRows](../../script.js#L13289) normalizes each row and retains finite x/y pairs from that row. Water must be positive. Sleep and practice retain valid zero and omit blanks. Load, sugar and caffeine may include default zero. Pair objects contain x and y without source dates.

[buildSignalRelationshipCards](../../script.js#L13356) requires n ≥10 paired rows. [calculatePearsonCorrelation](../../script.js#L13299) returns null when either input is constant. The engine ranks up to five available pairs by absolute r. Display rounds to two decimals. Use the unrounded coefficient for bands.

| Rule | Existing meaning |
| --- | --- |
| n <10 | No coefficient. Too few pairs. |
| n 10–29 / n ≥30 | Tentative / observed in the selected data. Neither establishes causality. |
| absolute r <0.20 | Unclear, neutral direction. No directional story. |
| 0.20–<0.40 / 0.40–<0.70 / ≥0.70 | Weak / moderate / strong descriptive association. Positive means same direction, negative opposite. |

[Meaning Voice Matrix](SIGNAL_ENGINE_MEANING_VOICE_MATRIX.md) and [correlation reference](SIGNAL_ENGINE_CORRELATION_REFERENCE.md) describe these boundaries. [buildSignalRelationshipVoice](../../script.js#L13236) combines sample, strength, direction and pair wording. [buildSignalRelationshipNextObservation](../../script.js#L13439) offers a separate observation prompt.

**Proposed O2 gate.** Use the existing calculator only with traceable inputs. Track the original pair population, eligible pair dates and exclusions. If an included zero may be a default, an origin is unsupported, a paired date repeats, n is insufficient or variation is absent, withhold the relationship from the reflection. A known rest activity may support zero load. A drink profile can support a zero score only where the relevant selections are available and consistent. Defaulted fields cannot supply that proof. Do not silently filter and recalculate a different coefficient. Keep relationships optional in the initial scope. The existing detail can present its actual calculation with the population and ambiguity disclosed.

Seven calendar days cannot supply ten distinct paired dates. Even if duplicate rows give the legacy engine n ≥10, the proposed gate blocks a period claim. A co-occurrence is a count of joint observations. A correlation is a description of paired variation. Neither explains why something happened.

## 6. O2 composer handoff

**Approved scope.** Read the selected saved rows once. Use the evidence interface in §3 and existing domain predicates. Keep the result transient. No writes to the form, Daily Reflection draft, Daily Log, profile, workbook or browser storage. No dormant capability access. The only profile input to wording is the existing supported presentation preference. It cannot change evidence or ranking.

| Focus | Evidence to admit | Supporting context |
| --- | --- | --- |
| Auto | Eligible findings from the five domains, each with coverage and row references | One related observation if it adds meaning |
| Hydration | Positive-water observations, range counts and reference context | Recorded activity, recovery or drinks on the same row |
| Sleep and recovery | Duration, separately identified category and recovery cues | Recorded energy or load |
| Activity and load | Recorded activities, interpretable saved load and recovery-only selections | Sleep or energy on the same row |
| Drinks | Recorded beverages, supported caffeine and sweetness indicators | Water or sleep with known coverage |
| Mind Note | Presence, recorded mind state, feeling and selected need | Energy or practice where recorded, without interpretation of free text |

**Eligibility first.** An observation must have a supported source, the right window and a valid basis for the statement. Require a known denominator for a proportion, distinct dates for recurrence and §5 eligibility for a relationship. A single observation supports a dated statement. A focus with no evidence gets a short, honest response. An empty or unreadable source has its own state. Avoid default reassurance about an unseen domain.

**Priority second.** A valid fact can remain in evidence. For a selected focus, lead with its own evidence. For Auto, propose choosing one clearly supported observation, preferring repeated evidence across distinct dates and clear coverage over an isolated or ambiguous signal. Add one contextual fact only where it contributes a different meaning. Deduplicate by fact, population and supporting rows. Use a stable tie order agreed before implementation. Avoid a composite score, clinical cutoffs, forced topic rotation and automatic preference for a large coefficient. The number of observations, coverage criteria and tie order remain design decisions.

**Meaning.** Observation → context → bounded interpretation → gentle next observation. These are internal roles. Any role after the observation may be omitted. A substantive part must reference its evidence IDs. A question must be grounded in the observation and leave the answer to the user. CCA here means respecting the recorded context and limits of interpretation, with no diagnostic, predictive, medical or prescriptive claim.

Use deterministic localized templates and the existing Thai name, address and supported tone policy from [personalizeReflectionOutput](../../script.js#L4670) and the [capability record](MHB_CAPABILITY_AND_UX_ALIGNMENT_V0_1.md). Adapt daily wording to the period. Do not import the daily gap opening, tomorrow cues or current-form anchors. English and Chinese retain their existing language boundaries. Dormant profile context stays outside the reading. No live LLM or inferred enforcement of personal boundaries.

**O2 acceptance:** identical snapshot, focus, language and supported preferences yield identical output and evidence links. Each assertion resolves to a fact and its supporting rows. Changing preferences can alter phrasing only. Test unsupported values, contradictory duplicates, sparse windows and unavailable storage. Compare the snapshot with the source again before presenting a result. Assert no writes and no mutation of source objects.

## 7. O3 evidence presentation handoff

Select timeframe → select focus → generate → read → optionally inspect evidence. Keep the main reading short. Put a material qualification beside its claim, such as “on the two days with recorded amounts.” Use the evidence section to show:

- Local calendar bounds, actual recorded span, unique dates versus calendar days and selected records. Show missing dates and repeated entries separately.
- Relevant observations, units, count used and denominator, with dates available on request. Identify exclusions and uncertainty in everyday language.
- The distinction between recorded facts, derived indicators and a question for the user. Show reference context and the limits of any relationship next to its detail.
- Optional Guided Field Rooms and Signal Engine for the same snapshot. If their population differs, make that difference explicit before comparing numbers. Keep technical columns and Pearson help behind the detail.

The main reflection should make sense without opening any other view. O3 owns visual design, translations, accessibility and the exact disclosure layout.

## 8. Synthetic acceptance scenarios

**Design examples, not implemented output.** Unless specified, reference date is 26 Dec 2026 and the selection is **20–26 Dec inclusive**. Day numbers below are December dates. R = selected records, D = distinct dates. “Blank” means the source actually exposes a blank. When normalization has erased that distinction, disclose ambiguity instead.

| # | Synthetic input and expected selection | Eligible / excluded or ambiguous | Permitted reading / unsupported claim | Evidence disclosure |
| --- | --- | --- | --- | --- |
| 1 | Seven complete records, one per day, water 1,800–2,400 ml in 100 ml steps. R7 D7. | Seven positive values. No gaps. | Recorded mean 2,100 ml. No claim of adequacy or improvement. | 7/7 dates, 7 positive rows, min 1,800 and max 2,400. |
| 2 | Days 20, 23, 26 with water 1,200, 1,800, blank. R3 D3. | Two quantities. Four dates absent and one field blank. | Mean 1,500 ml where recorded. No seven-day consumption estimate. | 3/7 dates, 2/3 positive rows. Four missing dates, one missing field. |
| 3 | Day 23 appears twice with 900 and 1,600 ml. R2 D1. | Both entries visible. The date's single total is disputed. | Two different amounts were recorded. No sum, winner or repeated-day trend. | One date, two rows, six missing dates, both values and conflict. |
| 4 | Day 20 has a source zero, day 21 has no water field. R2 D2. | Distinct source states before normalization. Neither enters the positive mean. A saved default zero may be ambiguous. | No positive amount available. No inference of zero intake. | Zero and blank separately if supported, otherwise unresolved zero. Mean unavailable. |
| 5 | Days 20, 21, 22, 25 contain water 0, blank, 1,800, 3,200. Day 25 is a long run. R4 D4. | Two positive entries. Two excluded from the review. | Positive mean 2,500 ml, one below base and one within the long-run range. No required target. | 5,000 ÷ 2 for review. Workbook 5,000 ÷ 4 = 1,250 ml if these are all export rows. |
| 6 | Day 20 has a coffee record with caffeine and sweetness omitted. Day 21 has no drinks. R2 D2. | One beverage entry. Default profile attributes and empty list cannot establish consumption levels. | Coffee appears once. No conclusion about caffeine or sugar absence. | One beverage row, zero confirmed attribute rows, defaulting disclosed. |
| 7 | Day 25 has load 6 and 5.5 hours sleep. Day 26 has load 6 and no sleep. R2 D2. | One joint observation. One high-load row lacks sleep. | High load and a recovery cue occurred together once. No causal or health claim. | 1/1 evaluable high-load row, 1/2 high-load rows missing sleep. The narrower Summary sleep rule does not flag 5.5 hours alone. |
| 8 | Last 14 days, 13–26 Dec. Nine dates with both water and load, five absent. R9 D9. | Nine pairs, below threshold. | Describe paired coverage. No coefficient or trend. | n = 9, five missing dates, insufficient pairs. |
| 9 | Last 14 days, 13–26 Dec. Ten paired dates with sleep 7 hours and varying load. R10 D10. | Ten pairs, zero sleep variance. | Same recorded duration across ten rows. No correlation or independence claim. | n = 10, constant sleep, r unavailable. |
| 10 | Days 21 and 25 have mind selections, no note text. One has a practice note. R2 D2. | Two selections, zero Mind Notes. Practice stays separate. | Describe recorded selections. No inference about feelings from missing text. | 0/2 notes, 2/2 selections, one practice note. |
| 11 | Only entry is 19 Dec. R0 D0. | No in-window observations. | No records in this window. No assumption about the person's week. | 20–26 Dec, 0/7 dates, seven missing. No numeric averages. |
| 12 | All history. Imported 3 Jan and 5 Jan 2025. One source row omits load and drink scores, the other has zeros. R2 D2. | Saved normalized zeros may be identical. Both dates retain coverage. | Two records available. No conclusion of rest, abstention or an association. | 3–5 Jan, 2/3 dates, one missing date, ambiguous scores excluded. |
| 13 | Rows on 19, 20, 26, 27 Dec and invalid 30 Feb. At midnight advance reference to 27 Dec. | Initially 20 and 26. Then 26 and 27. R2 D2 each. Invalid date excluded both times. | Date coverage changed. No retroactive change to saved values. | Before 20–26, after 21–27. Initially one future row. Invalidate old reading and show one invalid date. |

**Illustrative wording for #7:** “ในบันทึกวันที่ 25 ธ.ค. พี่บันทึกการนอน 5 ชั่วโมงครึ่ง และวันนั้นค่า Load อยู่ในกลุ่มสูงค่ะ อีกวันยังไม่มีข้อมูลการนอน พี่จำได้ไหมคะว่าสองวันนี้ต่างกันอย่างไร” The first clause links to the joint row, the second to sleep coverage and the question to both. It makes no causal claim.

**O1 checks actually run.** Node with `tests/helpers/syntheticApp.js` exercised the existing summary, review, normalization, import and pair functions in memory. The seven-row mean was 2,100 ml. The sparse and mixed fixtures yielded 1,500/1,000 and 2,500/1,250 ml respectively for review/workbook. Zero sleep survived and blank sleep remained blank. The recovery count included 5.5 hours, whereas Summary did not. A synthetic workbook import with duplicate rows differing only by omitted versus zero water, load, caffeine and sugar produced identical normalized rows. A coffee profile with missing attributes received defaults. The legacy seven-row selector included a future row and repeated a date. Pair sizes 7 and 9 withheld r, 10 and 29 returned tentative r = 1 for increasing inputs, and 30 returned observed r = 1. Constant sleep yielded null.

Independent Python civil-date checks verified the proposed 7/14/30 starts, empty and sparse coverage, duplicates, invalid dates, midnight, leap day and a timezone change. At 18:00 UTC on 26 Dec, Bangkok was already on 27 Dec while Los Angeles was on 26 Dec. These checks validate examples and existing functions. They do not exercise a future composer, a real workbook or device UI.

## 9. Open decisions and readiness

**Ready for O2 evidence prototyping.** The following decisions require Human Owner and NuTuenSai review before fixing the narrative policy or integrating the readers.

1. Approve the proposed All span, future-date exclusion and disclosure of invalid records. Confirm the local reference policy when travelling.
2. Approve duplicate handling. The conservative proposal retains every row and withholds disputed date claims and correlations with repeated paired dates. Any canonical reconciliation would need separate authorization.
3. Decide how to present legacy zero defaults, especially when current Signal Engine shows a coefficient that the period reflection must withhold. Confirm whether to keep relationships exclusively in optional evidence.
4. Agree on the maximum number of main observations, coverage needed for repeated-pattern language, tie order and whether to allow any note excerpts. No new clinical thresholds are proposed.
5. Confirm the integration boundary for Guided Field Rooms and Signal Engine. The recommended path shares one calendar snapshot and accurately labels row denominators. Keep workbook history and the legacy selector independent.

**Release assessment:** Internal Patch. Documentation only, with no new user action or runtime impact. Retain `same-day-restore-guide`. No new announcement or localization is required. Human Owner review is pending under the [release protocol](../MHB_RELEASE_COMMUNICATION_PROTOCOL.md).
