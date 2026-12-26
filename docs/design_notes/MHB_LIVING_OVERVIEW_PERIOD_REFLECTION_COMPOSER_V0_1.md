# Living Overview · O2-B Period Reflection Composer and NuTuenSai Attention Policy

26 December 2026 · v0.1 · Human Owner and NuTuenSai review draft

## Decision and boundaries

[O0](MHB_LIVING_OVERVIEW_PERIOD_REFLECTION_DISCOVERY_V0_1.md) identified Option C, a short primary reflection with optional deeper exploration. The [O1 amendment](MHB_LIVING_OVERVIEW_EVIDENCE_TIMEFRAME_CONTRACT_V0_1.md) selects the latest 7, 14, 30 or all eligible saved records. The [O2-A foundation](MHB_LIVING_OVERVIEW_EVIDENCE_FOUNDATION_V0_1.md) owns selection, field admission, duplicate reconciliation, thresholds, co-occurrence and Pearson calculations. Its interface is sufficient for this slice.

The [isolated composer](../../js/livingOverviewReflection.js) takes one O2-A result. Its inputs are explicit, its output transient. The module loads only when explicitly imported. It has no access path to the Daily Log store, form, drafts, workbook, private note body, profile store, Meal, DOM or network. It supplies no score or clinical advice. Contextual Clinical Alignment here means respecting what was recorded, who recorded it and what the evidence leaves uncertain.

```js
const { composePeriodReflection } = require("./js/livingOverviewReflection");
const reading = composePeriodReflection(evidence, {
  focus: "hydration",
  language: "th",
  personalization: { displayName: "นที", addressStyle: "polite_name" }
});
```

## What carries over from Daily Reflection

| Implementation inspected | Period policy |
| --- | --- |
| [Daily buildReflection](../../script.js#L9640), [root policy](../../script.js#L3924), [anchor ranking](../../script.js#L8655) and [grounded composer](../../script.js#L8701) | Keep focus first, concrete anchors and deduplication. The daily functions read current state and use daily priorities. The period layer takes only qualified observations from the selected snapshot. |
| [Root weighting](ROOT_BASED_REFLECTION_WEIGHTING.md) and [input-grounded design](INPUT_GROUNDED_REFLECTION_COMPOSER_V1_9_8.md) | Energy can support activity. Practice duration can support sleep. No daily gap opening, tomorrow prompt, task or inference about the whole period. |
| [Address context](../../script.js#L4519), [closing policy](../../script.js#L4624), [personalization](../../script.js#L4670) | `thaiStyle` formats a supplied name once with senior, polite or name-only address. Legacy aliases follow existing normalization. Gentle, concise, data-first, friendly and mindful preferences affect only Thai closing copy. Missing name gets a neutral opening. English and Chinese use their own wording. |
| [Meaning Voice Matrix](SIGNAL_ENGINE_MEANING_VOICE_MATRIX.md), [relationship voice](../../script.js#L13236), [Gentle Next Observation](../../script.js#L13439) | Keep the source pair, direction, strength gate, sample phase and non-causal boundary. A separate invitation is optional. Templates never make an experiment or additional recording a condition of understanding. |

## How attention is chosen

A fixed sequence of room summaries repeats facts and gives sparse observations too much space. A weighted score or absolute-correlation ranking can elevate an isolated extreme and obscures why a topic led. The selected provisional policy uses ordered comparisons and a two-claim reading budget. It ranks evidence coverage, independent of whether a value looks favorable or difficult.

1. [pickThemes](../../js/livingOverviewReflection.js#L59) admits only metrics with eligible date observations. An explicit focus considers only that domain. Empty selection and unavailable focus are separate outcomes. Auto considers one anchor per domain. Sort by most eligible distinct dates, then fewest date conflicts, then stable declaration order. Intermittent recording carries no penalty. Multiple entries on one date cannot increase this priority.
2. [describe](../../js/livingOverviewReflection.js#L76) uses a single observation as a snapshot. Multiple dates permit exact counts, an observed range or identical values. This says nothing about direction through time, regularity or future behavior. Two distinct dates are the minimum for a comparison and for a second Auto theme. This is a brevity rule. There is no threshold for claiming a durable pattern.
3. [contextFor](../../js/livingOverviewReflection.js#L175) prefers a contextual water comparison or a same-record joint observation. Among relevant joint observations prefer more supporting dates, then O2-A order. Sleep accepts low-recovery context, activity accepts low recovery or low energy. Auto needs at least two comparable reference dates or two joint dates to spend its second slot on context. Otherwise it may use the next independent domain with at least two eligible dates.
4. Explicit focus may instead use one relevant admitted relationship when there is no direct context. Auto leaves correlations in evidence. A selected context or association occupies the remaining slot. [invitation](../../js/livingOverviewReflection.js#L242) can follow a lone observation of variation in sleep hours or positive water amounts when the date evidence has no exclusions. It invites recollection without prescribing a change. The user can stop at the reading.
5. [composePeriodReflection](../../js/livingOverviewReflection.js#L267) adds qualifications for material ambiguities, disputed values and split dates. Other omissions are available in the trace. The language layer preserves the same facts and uncertainty in Thai, English and Simplified Chinese.

| Domain in tie order | Anchors in tie order | Limits |
| --- | --- | --- |
| hydration | water | Date mean uses eligible positive amounts, with O2-A min/max. Workbook and record means have different denominators. Activity reference uses its own comparison population. |
| sleep | hours, category, recovery cue | A saved zero duration is a recorded value. The observed range comes from eligible date values. Subjective categories never supply hours. |
| activity | high-load flag, selected activity | Derived estimates cannot establish felt effort. A high-load flag never increases priority. |
| drinks | caffeine levels, sweetness levels, beverage entries, caffeine estimate, sweetness estimate | Variation across supported profile levels can occur within one date. A label of none applies only to the recorded attribute. No inference of abstention. |
| mindNote | note presence, need, feeling, mind selection | Presence or selection coverage only. No quotation, summarization or inferred state. |

## Relationships and legacy differences

The [production pair array](../../script.js#L12874), [O2-A pair list](../../js/livingOverviewEvidence.js#L398) and Meaning Voice Matrix all contain **six** pairs. The earlier reference to four cannot establish the runtime inventory. The [legacy display cap](../../script.js#L13397) is five ranked available cards. The tests compare column identities and order, then exercise each pair separately.

| Legacy columns | O2-A sources | Permitted focus |
| --- | --- | --- |
| Water_ml × Load_Score | water, load | hydration or activity |
| Sleep_Hours × Load_Score | hours, load | sleep or activity |
| Sleep_Hours × Caffeine_Score | hours, caffeineScore | sleep or drinks |
| Sugar_Score × Sleep_Hours | sugarScore, hours | drinks or sleep |
| Caffeine_Score × Load_Score | caffeineScore, load | drinks or activity |
| Practice_Minutes × Sleep_Hours | minutes, hours | sleep |

[assessRelationships](../../js/livingOverviewReflection.js#L208) requires O2-A admission, a known pair, finite coefficient, supported phase, relevant explicit focus, directional moderate or strong band, and no excluded source dates. The last condition is deliberately conservative. A duplicate can disagree on one side while lacking the other field. That can leave a numerical coefficient and a disputed date in the same snapshot. O2-B withholds that pair. Among suitable pairs prefer the largest paired denominator, then source order. No new statistical threshold or coefficient calculation is involved.

[relationshipText](../../js/livingOverviewReflection.js#L231) describes paired records and direction. Ten to 29 pairs retain tentative language. Thirty or more retain exploratory language. Both carry the causal limitation. Same-record co-occurrence uses its own joint count and evaluable high-load denominator. That fact alone cannot explain the result or imply statistical association.

## Evidence trace and O3 handoff

- Pass valid O2-A evidence plus `focus` (default `auto`), `language` (default `th`, also `en` and `zh`) and optional supported preferences. Unsupported language or focus throws. O3 owns storage errors and must distinguish an unreadable source from an empty selection.
- Present `heading` with `text`. The header carries actual ISO date bounds, count of records and count of distinct dates. `coverage` also carries requested limit, reference, span, split date, invalid and future counts. A gap says nothing about self-care. Render all strings as text, including the optional name. Present `nextObservation.text` only when supplied.
- Each substantive block has a `claims[]` entry with rule, facts, text and evidence ID. `selectedEvidenceIds` follows reading order. [metricTrace](../../js/livingOverviewReflection.js#L254) returns the basis, denominator, source positions, dates, matching flag dates and field exclusions. An invitation cites the same evidence as the underlying variation. `limitations[]` links qualifications to those traces or `coverage`. With insufficient data the unavailable candidates explain the limitation. They are excluded from the claim list.
- `relationships[]` carries O2-A status and reasons, eligible pair count, excluded count and fields, direction, phase, strength, O2-B withholding reason and selection flag. A legacy coefficient may include default zeros. Explain `ambiguous_normalization` as uncertain source values, even when ten other pairs remain. A withheld pair supplies no narrative coefficient. Keep the snapshot for source drill-down. IDs are scoped to it.
- Regenerate from the same snapshot for a presentation preference change. Invalidate stale output on a new snapshot, limit, reference date or focus. Preserve optional deep exploration and identify when its population differs. No navigation, live rendering or persistence is part of O2-B.

## Acceptance readings

The following outputs were captured from the module using synthetic December 2026 records, reference 31 December, limit seven (14 for samples 3 and 4), no supplied profile. Each quotation preserves the generated text. The optional invitation follows separately. The trace lists the actual rule, evidence ID, basis and denominator. Sample numbers refer to these fixtures only.

### 1. Sparse water entries · `hydration`

1, 9 and 26 Dec have 2,000, 0 and 3,000 ml. Two positive dates support the mean of 2,500 ml across a 26-day span. The ambiguous zero stays outside the mean. The invitation refers only to the two different amounts.

> 2026-12-01 – 2026-12-26 · 3 บันทึก · 3 วัน
>
> ถ้าดูเฉพาะ 2 วันที่บันทึกปริมาณน้ำไว้มากกว่าศูนย์ ค่าเฉลี่ยอยู่ที่ 2500 มล. ต่อวันค่ะ พอดูทีละวัน ตัวเลขมีตั้งแต่ 2000 ถึง 3000 มล.
>
> ส่วนค่าศูนย์อาจมาจากช่องว่าง หนูจึงเว้นค่านั้นไว้ค่ะ

> ถ้าอยากมองต่อ ในวันที่บันทึกปริมาณน้ำไว้ต่างกัน จังหวะชีวิตต่างกันอย่างไรบ้างคะ

**Trace** `positiveWaterMean` → `hydration.water` (date, n = 2) · `ambiguous` → `hydration.water`

**EN**

> Across the 2 dates with a positive water amount, the average was 2500 ml. The individual entries ranged from 2000 to 3000 ml.
>
> A zero can come from a blank entry, so zero values were left out.
>
> If you like, you could revisit what was happening on dates with different amounts.

**ZH**

> 只看饮水量大于零的 2 天，平均每天记录了 2500 毫升。分开看，每天的记录在 2000 到 3000 毫升之间。
>
> 零值可能来自空白记录，因此没有计入。
>
> 如果愿意，可以回想一下饮水记录不同的那些日子。

### 2. Activity with recovery context · `activity`

2, 3 and 7 Dec have estimated loads 6, 7 and 2. Sleep hours are 5.5, 7 and blank. Two high-load dates have paired context. One includes the existing low-recovery cue. The unpaired date supplies no sleep claim. Direct co-occurrence takes precedence over a correlation.

> 2026-12-02 – 2026-12-07 · 3 บันทึก · 3 วัน
>
> จาก 3 วันที่มีข้อมูลภาระกิจกรรม แอปประเมินว่าอยู่ในระดับสูง 2 วันค่ะ ส่วนวันไหนรู้สึกหนักแค่ไหน ตัวเลขนี้บอกแทนเราไม่ได้
>
> ใน 2 วันที่ภาระกิจกรรมสูงและมีข้อมูลให้เทียบ พบสัญญาณเรื่องการพักผ่อนน้อยในบันทึกเดียวกัน 1 วันค่ะ

**Trace** `highLoad` → `activity.highLoad` (date, n = 3) · `sameRecord` → `activity.highLoad+lowRecovery` (date, n = 2)

### 3. Eligible exploratory relationship · `hydration`

1–10 Dec have 1,000 through 1,900 ml in steps of 100 and loads 1 through 5.5 in steps of 0.5. Ten admitted pairs give a positive, strong, tentative association. Activity labels are absent, so no contextual water range is used. The requested water focus stays first.

> 2026-12-01 – 2026-12-10 · 10 บันทึก · 10 วัน
>
> ถ้าดูเฉพาะ 10 วันที่บันทึกปริมาณน้ำไว้มากกว่าศูนย์ ค่าเฉลี่ยอยู่ที่ 1450 มล. ต่อวันค่ะ พอดูทีละวัน ตัวเลขมีตั้งแต่ 1000 ถึง 1900 มล.
>
> เมื่อเทียบ 10 บันทึกที่มีข้อมูลทั้งคู่ ปริมาณน้ำที่บันทึกกับภาระกิจกรรมที่แอปประเมินมักไปในทิศทางเดียวกันค่ะ เป็นเพียงข้อสังเกตเบื้องต้น ยังบอกไม่ได้ว่าอะไรเป็นสาเหตุของอะไร

**Trace** `positiveWaterMean` → `hydration.water` (date, n = 10) · `exploratoryAssociation` → `correlation.water.load` (record, n = 10)

**EN**

> Across the 10 dates with a positive water amount, the average was 1450 ml. The individual entries ranged from 1000 to 1900 ml.
>
> Across 10 records with both values, recorded water intake and estimated activity load tended to vary in the same direction. This early observation cannot establish cause and effect.

**ZH**

> 只看饮水量大于零的 10 天，平均每天记录了 1450 毫升。分开看，每天的记录在 1000 到 1900 毫升之间。
>
> 在同时有两项数据的 10 条记录中，记录的饮水量和应用估算的活动负荷往往同向变化。这一初步观察无法说明因果关系。

### 4. Withheld legacy relationship · `hydration`

Sample 3 plus 11 Dec with 1,800 ml and load 0 without a recorded rest selection. All eleven dates support water. The legacy engine produces a coefficient, while O2-A blocks water–load for ambiguous_normalization with ten usable pairs. The invitation concerns water variation alone.

> 2026-12-01 – 2026-12-11 · 11 บันทึก · 11 วัน
>
> ถ้าดูเฉพาะ 11 วันที่บันทึกปริมาณน้ำไว้มากกว่าศูนย์ ค่าเฉลี่ยอยู่ที่ 1482 มล. ต่อวันค่ะ พอดูทีละวัน ตัวเลขมีตั้งแต่ 1000 ถึง 1900 มล.

> ถ้าอยากมองต่อ ในวันที่บันทึกปริมาณน้ำไว้ต่างกัน จังหวะชีวิตต่างกันอย่างไรบ้างคะ

**Trace** `positiveWaterMean` → `hydration.water` (date, n = 11)

### 5. Auto with different kinds of days · `auto`

1–3 Dec have sleep durations 5, 8 and 7 hours and loads 6, 1 and 1. The longer and shorter observations coexist. Both domains cover three dates. Sleep wins the tie. The single joint high-load and low-recovery occurrence cannot displace the second direct theme in Auto. No overall verdict on recovery follows.

> 2026-12-01 – 2026-12-03 · 3 บันทึก · 3 วัน
>
> ใน 3 วันที่มีข้อมูล เวลานอนที่บันทึกไว้มีตั้งแต่ 5 ถึง 8 ชั่วโมงค่ะ
>
> จาก 3 วันที่มีข้อมูลภาระกิจกรรม แอปประเมินว่าอยู่ในระดับสูง 1 วันค่ะ ส่วนวันไหนรู้สึกหนักแค่ไหน ตัวเลขนี้บอกแทนเราไม่ได้

**Trace** `sleepVariation` → `sleep.hours` (date, n = 3) · `highLoad` → `activity.highLoad` (date, n = 3)

### 6. Mind Note and personal meaning · `mindNote`

2 and 10 Dec each have nonblank synthetic note text. Only presence contributes. The meaning, mood and content of each note stay outside the reading.

> 2026-12-02 – 2026-12-10 · 2 บันทึก · 2 วัน
>
> มีข้อความในบันทึกใจอยู่ 2 วันค่ะ ความหมายของแต่ละข้อความยังเป็นของคนที่เขียนไว้เสมอ

**Trace** `notePresence` → `mindNote.note` (date, n = 2)

**EN**

> You left a Mind Note on 2 dates. What those words mean is yours to decide.

**ZH**

> 有 2 天写下了心情笔记。那些文字的意义，由你自己决定。

### 7. Insufficient requested focus · `sleep`

12 Dec has 1,900 ml only. The hydration observation is outside sleep focus. No eligible hours, sleep category or low-recovery cue remain. The composer declines to substitute a different topic.

> 2026-12-12 · 1 บันทึก · 1 วัน
>
> ข้อมูลที่เลือกไว้ยังไม่พอให้สะท้อนเรื่องการนอนและการพักผ่อนค่ะ

**Trace** `insufficient` → `sleep.hours`, `sleep.sleep`, `sleep.lowRecovery`

### 8. Drinks · `drinks`

1 and 2 Dec have tea profiles with low and medium caffeine levels. Two recorded levels support variation. The omitted sweetness field supplies no conclusion. No quantities or effects are inferred.

> 2026-12-01 – 2026-12-02 · 2 บันทึก · 2 วัน
>
> เมื่อดูเครื่องดื่มที่บันทึกไว้ใน 2 วัน มีระดับคาเฟอีนมากกว่าหนึ่งระดับค่ะ

**Trace** `drinkLevels` → `drinks.caffeine` (date, n = 2)

### 9. Empty selection · `auto`

No eligible rows. Only the coverage result supports the message. No data claim or next observation is generated.

> 0 บันทึก · 0 วัน
>
> ยังไม่มีบันทึกที่ใช้ทบทวนช่วงนี้ได้ค่ะ

**Trace** `empty` → `coverage`

## Validation and pending review

Clean main and local origin/main at `45fa8ac`. The existing Node suite ran before implementation, 136/136 passed. Afterward, `node --test --test-reporter=spec tests/*.test.js tests/*.test.mjs` passed 155/155, including [19 Composer tests](../../tests/livingOverviewReflection.test.js). Cases include frozen inputs, guarded globals, a browser namespace in a Node VM, all six source pairs, competing themes, extreme outliers, positive and negative association, conflicting duplicates, split boundaries, insufficient or constant pairs, personal address and language parity. Manual review of all nine readings in three languages checked meaning, units, counts, discretion and uncertainty. The quoted translations illustrate the shared facts, conditional invitation and tentative relationship. This was isolated Node verification. Browser presentation and physical iPhone acceptance belong to O3.

**Provisional decisions for review.** Confirm the two-claim budget, tie order, repeated-date rule for Auto context, explicit-focus association gate, use of contextual reference counts, Thai cadence and invitation frequency. Equal coverage can favor the first declared topic. The conservative exclusion of a pair with any disputed source date can omit a usable subset. O2-A cannot recover lost provenance or tell whether a stored profile level came from a default. The Composer makes no claims about actual consumption from such labels. Joint evidence gives dates and an evaluable denominator. A complete list of every contributing row for that denominator would need an O2-A extension if O3 requires it.

**Release assessment.** Internal Patch. No user-visible change, new action or release notice. Product v2.5 — Back to Balance, cache `v0.1.13` and announcement `same-day-restore-guide` remain independent. Localized release notes are unnecessary. Human Owner review is pending under the [release protocol](../MHB_RELEASE_COMMUNICATION_PROTOCOL.md).
