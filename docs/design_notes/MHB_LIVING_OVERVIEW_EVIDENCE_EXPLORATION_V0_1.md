# Living Overview · O3-B Evidence & Exploration v0.1

27 December 2026 · MHB v2.5 — Back to Balance · Development checkpoint for Human Owner and NuTuenSai review

Clean `main` at `30bf766`, one commit ahead of `origin/main` at `eefbc58`. Baseline 160/160, shell `v0.1.14`. The [discovery](MHB_LIVING_OVERVIEW_PERIOD_REFLECTION_DISCOVERY_V0_1.md), [record-count amendment](MHB_LIVING_OVERVIEW_EVIDENCE_TIMEFRAME_CONTRACT_V0_1.md), [O2-A evidence](MHB_LIVING_OVERVIEW_EVIDENCE_FOUNDATION_V0_1.md), [O2-B composer](MHB_LIVING_OVERVIEW_PERIOD_REFLECTION_COMPOSER_V0_1.md) and [O3-A checkpoint](MHB_LIVING_OVERVIEW_EXPERIENCE_V0_1.md) establish the boundaries. The [Living Balance design](MHB_LIVING_BALANCE_VISUAL_EXPERIENCE_V0_1.md) supplies the interaction patterns.

## Three levels and state ownership

1. **Period Reflection.** [Overview](../../index.html#L729) opens with the latest 30 eligible records and Auto. Choose 7, 14, 30 or all and a focus, then press the orb. The compact action stays available after generation. [refreshPeriod and readPeriod](../../script.js#L6719) retain the O3-A identity and render the Composer text and optional invitation verbatim. The reading and its disclosure clear together when the limit, focus, saved log, supported preferences, active language or local date changes. The app rechecks on return, resume and relevant storage events. A reload starts fresh.
2. **Supporting Evidence.** The scope above the action shows the requested limit in the selector, then the actual first and last dates, selected record count and distinct recorded dates. [formatPeriodDate](../../script.js#L6699) uses Today’s locale with a short month and UTC formatting of a date-only value. Thai uses the Buddhist year. The ISO labels in storage and evidence keep their original values. A single date appears once. A gap is simply a gap between entries.
3. **Deep Exploration.** Explore your data opens [Field Review](../../script.js#L14384) directly. Its own selector, actual row count, range and explanation identify a separate population. The original Guided Field Rooms and Signal Engine are available there. Back to reflection restores the reading and the open disclosure if the context still matches. Changing the exploration limit or room only affects that view. Log & Excel remains available from the Overview tabs.

## Reading the evidence

[periodEvidenceLines](../../script.js#L6770) uses the selected IDs in reading order, one group per ID, with the claim's structured facts and its trace. It renders escaped text and avoids parsing the prose. The collapsed disclosure presents the same scope as the reading above it. Each group identifies its topic, usable dates and relevant amounts, range or counts. The brief date list uses the actual trace. No distribution or time series is inferred.

- A water mean uses the positive date denominator. Reference comparisons use their own context coverage. A single amount, repeated equal amounts and a sleep duration or range use the corresponding facts.
- Co-occurrence names the two cues and counts dates with both in the same entry among evaluable high-load dates. An exploratory association shows the pair, paired-record count, direction, strength and sample phase, with a causal limitation.
- Exclusions follow the supporting facts. Relevant disputed and ambiguous pairs stay outside the supporting groups. A pair with no usable observations adds no speculative explanation. The optional detail shows available field exclusions, dates omitted from day-level evidence, and eligible relationships that lost the context slot. Other unrelated pairs stay in the independent tools.
- An insufficient focus shows the absence of usable dates for that topic. An empty log has its own reading. A storage failure disables generation and points to Log & Excel.

## Denominator audit

The [O2-A selector](../../js/livingOverviewEvidence.js#L10) excludes invalid and future dates, sorts by ISO date and original index, and takes the requested tail. A split date keeps its selected records but loses date-level eligibility. [Field Review](../../script.js#L12852) takes the latest normalized dated rows with its own limit and no today cutoff. All counts below refer to their own population.

| Metric | Source and unit | Eligibility, exclusions and denominator |
| --- | --- | --- |
| Period water | [O2-A date evidence](../../js/livingOverviewEvidence.js#L292) | Positive ml on distinct eligible dates. Equal repeated values count once. Disputed or split dates are withheld. Zero can be a default. Mean, min and max use only positive dates. Contextual ranges require supported activity and, where needed, load. |
| Field Review water | [Review stats](../../script.js#L12880) | Positive rows, including duplicate dates. The same rows supply min, max and reference comparisons. Missing context can use a fallback range. Blank or nonpositive water is excluded from the mean. The missing-water count includes nonpositive values. |
| Excel water and coverage | [Summary](../../script.js#L12790) and [Field_Review](../../script.js#L12647) | Summary divides by all export rows. Field_Review first filters dated rows and normalizes them. Both include default zeros. Field_Review extrema also include zeros. Total_Days and most Days counters count rows. Unique_Days counts distinct nonblank date labels with a total-row fallback. |
| Sleep, recovery, energy | [O2-A projection](../../js/livingOverviewEvidence.js#L202), [sleep flag](../../script.js#L12816), [review cue](../../script.js#L12865) | Valid sleep hours retain explicit zero and omit blanks. Category-only entries supply no duration. The review cue includes under six hours. Summary uses under five hours. Both also consider low category, low-sleep causes and legacy activity cues. Low energy uses recorded labels. Review counts rows. Period evidence uses eligible dates. |
| Activity and load | [Load flag](../../script.js#L12702), [co-occurrence](../../js/livingOverviewEvidence.js#L374) | Saved load at least six or a recognized high label. O2-A regards zero without corroborating rest as ambiguous and withholds conflicting sources. Legacy intersections count rows. Period joint counts use distinct high-load dates with usable context on the same row. |
| Drinks | [Drink flags](../../script.js#L12724), [normalization](../../script.js#L11176) | Legacy counts positive caffeine, sweetness cues and drink context by row. Sweet count above zero, sugar at least two or a normal/high profile can qualify. High sweetness uses score five or a high profile. O2-A withholds unsupported or inconsistent profile attributes and ambiguous score zeros. No inference of consumption from blanks. |
| Mind Note and practice | [Review stats](../../script.js#L12880), [O2-A projection](../../js/livingOverviewEvidence.js#L202) | Nonblank text presence and support choices are counted independently. Legacy uses rows. Period uses distinct eligible dates with presence among the selected dates. Practice minutes preserve valid zero and exclude missing duration. No note content is presented in the evidence. |
| Signal Engine | [Pair inputs](../../script.js#L13697), [legacy cards](../../script.js#L13782), [O2-A](../../js/livingOverviewEvidence.js#L404) | Same-row numeric pairs. Positive water, valid sleep and practice including zero. Legacy normalization may supply zeros for missing load, caffeine and sugar. Affected O2-A relationships are withheld, including ambiguous defaults that a legacy coefficient may include. Repeated paired dates, split dates, constant inputs and insufficient samples also prevent admission. |

**Reproduced comparison.** Four rows on 1, 1, 5 and 9 January 2025 with water 2,000, 2,000, 0 and 3,000 ml give three distinct dates. Overview uses 5,000 ÷ 2 = 2,500 ml. Field Review uses 7,000 ÷ 3 = 2,333 ml. Both workbook summaries give 7,000 ÷ 4 = 1,750 ml. The labels identify which population is being read. The comparison uses the actual summary functions in memory.

**Legacy limitations.** An isolated 5.5-hour record qualifies for the review recovery cue and does not meet the duration-only Summary rule. A review over dated rows can include future entries. A stored zero may have lost its original provenance. The legacy selectors and the room introductions now use record wording. Existing workbook identifiers such as Total_Days and the legacy voice about a day's context remain. A separate owner decision would be needed for a shared population, changes to normalization or revised workbook definitions.

## Relationship boundaries

[Six pairs](../../script.js#L13300) cover water–load, sleep–load, sleep–caffeine, sugar–sleep, caffeine–load and practice minutes–sleep. [Legacy ranking](../../script.js#L13823) shows up to five by absolute r. The independent room identifies this limit. It does not supply support to the period reading.

O1 and O2-A require ten paired records and variation. Absolute r below 0.20 is unclear, 0.20 to below 0.40 weak, 0.40 to below 0.70 moderate, and 0.70 or higher strong. The sign gives direction outside the unclear band. Ten through 29 pairs are tentative. Thirty or more are observed in the sample. A strong tentative association is therefore possible. [O2-B](../../js/livingOverviewReflection.js#L208) admits relevant moderate or strong relationships for explicit focus, subject to other context and source checks. A single disputed source date can withhold a coefficient even if a duplicate has no partner. The UI retains `disputed_source_date` as an exclusion. None of these observations establishes a cause.

## Generated Thai samples and O4 questions

The following readings were generated with synthetic saved rows and no profile. The first two use water 1,500 through 2,100 ml over seven dates. The first has one four-hour sleep entry and one note. The second adds sleep of six or seven hours, load, drinks and a note on every date. The third uses water alone. The fourth uses the four-row denominator fixture. The last uses two loads of six and seven alongside 5.5 and seven hours of sleep.

### Auto · uneven coverage

> ถ้าดูเฉพาะ 7 วันที่บันทึกปริมาณน้ำไว้มากกว่าศูนย์ ค่าเฉลี่ยอยู่ที่ 1800 มล. ต่อวันค่ะ พอดูทีละวัน ตัวเลขมีตั้งแต่ 1500 ถึง 2100 มล.

**Trace** `hydration.water` · A single sleep entry and the note receive no theme slot. This is a coverage choice. A rarely recorded experience may matter more to the person.

### Auto · five domains tied

> ถ้าดูเฉพาะ 7 วันที่บันทึกปริมาณน้ำไว้มากกว่าศูนย์ ค่าเฉลี่ยอยู่ที่ 1800 มล. ต่อวันค่ะ พอดูทีละวัน ตัวเลขมีตั้งแต่ 1500 ถึง 2100 มล.
>
> ใน 7 วันที่มีข้อมูล เวลานอนที่บันทึกไว้มีตั้งแต่ 6 ถึง 7 ชั่วโมงค่ะ

**Trace** `hydration.water` · `sleep.hours` · Water and sleep take the two slots by stable order. Activity, drinks and Mind Note also have seven eligible dates. Repeated ties may favor the first domains.

### Sleep · insufficient focus

> ข้อมูลที่เลือกไว้ยังไม่พอให้สะท้อนเรื่องการนอนและการพักผ่อนค่ะ

**Trace** sleep focus · insufficient · The requested focus stays in place. No selected observation supports sleep.

### Hydration · duplicates and ambiguous zero

> ถ้าดูเฉพาะ 2 วันที่บันทึกปริมาณน้ำไว้มากกว่าศูนย์ ค่าเฉลี่ยอยู่ที่ 2500 มล. ต่อวันค่ะ พอดูทีละวัน ตัวเลขมีตั้งแต่ 2000 ถึง 3000 มล.
>
> ส่วนค่าศูนย์อาจมาจากช่องว่าง หนูจึงเว้นค่านั้นไว้ค่ะ

**Trace** `hydration.water` · The amount and its denominator are clear. The phrase “มากกว่าศูนย์” is mathematically precise but can sound like an instruction for filtering a spreadsheet. Consider a shorter opening that keeps the positive-value restriction explicit in the evidence.

### Activity · same-record context

> จาก 2 วันที่มีข้อมูลภาระกิจกรรม แอปประเมินว่าอยู่ในระดับสูง 2 วันค่ะ ส่วนวันไหนรู้สึกหนักแค่ไหน ตัวเลขนี้บอกแทนเราไม่ได้
>
> ใน 2 วันที่ภาระกิจกรรมสูงและมีข้อมูลให้เทียบ พบสัญญาณเรื่องการพักผ่อนน้อยในบันทึกเดียวกัน 1 วันค่ะ

**Trace** `activity.highLoad` · `activity.highLoad+lowRecovery` · The high-load estimate and low-recovery cue have separate denominators. Review whether “พบสัญญาณเรื่องการพักผ่อนน้อย” can be made more conversational while retaining its status as a cue.

O4 should review the cadence of “พอดูทีละวัน ตัวเลขมีตั้งแต่” and whether a more natural description of the observed range could preserve the same boundaries. Review the order of equal-coverage topics and whether a rare observation deserves a place through a future, explicitly approved policy. The current policy remains provisional. There is no estimate of contextual importance.

## Verification and visual evidence

The complete Node run passed 165/165, including [five additional integration cases](../../tests/livingOverviewExperience.test.js). The ten Overview experience cases also passed with Pacific/Kiritimati and America/Los_Angeles timezones. The leap date 29 February 2024 remained the same day in all three locales. Tests covered duplicate and sparse data, explicit zero hours, ambiguous zero water, exclusions, the three water denominators, independent navigation, all six relationships and a maximum of five cards. Synthetic storage remained unchanged.

Local Chrome, isolated browser contexts at the project subpath, mobile touch emulation and keyboard interaction with reduced motion. Widths 320, 390, 430, 768 and 1280 px covered Thai, English and Simplified Chinese with light, dark and automatic settings. The screenshots are supplied outside the repository. Native selects, disclosure controls and visible focus inherit the existing interaction patterns. No horizontal overflow or page errors appeared in the tested Overview states. The 14-record hydration reading and open evidence survived switching the exploration limit to seven and then 30 and opening Signal Engine.

At 390 × 844, the same 14-record hydration example had the disclosure body at 818–1024 px before and 841–1055 px after. From scroll position zero the distance to see the whole disclosure grew from 180 to 211 px. The exploration button needed 240 then 271 px. The two-line localized range and clearer separation of phase and strength take more room. The reading still fits above the fold. The optional detail stays collapsed. The 320 px layout needs more scrolling and warrants physical review.

[Service Worker](../../sw.js) advances to `v0.1.15` with the same shell list. The update waited while the old reading was open. Closing the client allowed activation and removal of the previous shell. Offline reopen, reflection and evidence disclosure passed with SheetJS blocked and an identical set of synthetic storage values, including the saved log, profile and draft. No production release. Physical iPhone, standalone Safari and screen-reader acceptance remain open.

## Release review

Experience Patch, pending O4 and Human Owner approval. The shared announcement should explain how to read the new Overview and reach the previous tools. Proposed ID `living-overview-introduction`. Active ID `same-day-restore-guide`. The product remains v2.5 — Back to Balance. The [release protocol](../MHB_RELEASE_COMMUNICATION_PROTOCOL.md) governs publication.

- TH — เปิดภาพรวม เลือกจำนวนบันทึกและเรื่องที่อยากมอง แล้วกดอ่านภาพรวม ดูที่มาของข้อความได้ หรือกดสำรวจข้อมูลเพิ่มเติมเพื่อเลือกช่วงบันทึกสำหรับการวิเคราะห์แยกกัน
- EN — In Overview, choose saved records and a focus, then press Reflect. Check what shaped the reading or choose Explore your data to review a separate selection.
- ZH — 在概览中选择记录条数和主题，点击“回顾一下”。你可以查看回顾依据，或选择“进一步查看数据”，单独选取记录进行分析。
