# MHB Living Overview · O3-A Experience v0.1

26 December 2026 · v2.5 — Back to Balance · Human Owner and NuTuenSai review

## Purpose and baseline

Overview opens with a short, optional reflection on saved records. People can choose their own topic, check the evidence or go straight to the existing tools. Clean main and local origin/main at `eefbc58`, 155/155 tests before implementation, shell `v0.1.13`, notice `same-day-restore-guide`.

[O0](MHB_LIVING_OVERVIEW_PERIOD_REFLECTION_DISCOVERY_V0_1.md) describes the original review. The [O1 amendment](MHB_LIVING_OVERVIEW_EVIDENCE_TIMEFRAME_CONTRACT_V0_1.md) sets record-count selection. [O2-A](MHB_LIVING_OVERVIEW_EVIDENCE_FOUNDATION_V0_1.md) supplies the evidence and [O2-B](MHB_LIVING_OVERVIEW_PERIOD_REFLECTION_COMPOSER_V0_1.md) supplies the reading and trace. The [Living Balance](MHB_LIVING_BALANCE_VISUAL_EXPERIENCE_V0_1.md) design provides the native selector, orb and typography patterns.

## Interaction and ownership

[Overview markup](../../index.html#L729) uses two labeled native selects. The default is the latest 30 eligible records and Auto. Other limits are 7, 14 and all. The date range is inclusive and describes the actual entries. Multiple records on one date count separately. Invalid and future dates are excluded. The six focuses are Auto, hydration, sleep and recovery, activity and load, drinks and Mind Note. Energy and practice can supply context.

[Navigation](../../script.js#L6600) opens Overview on each visit. The subnavigation keeps Log & Excel directly available. Explore your data opens the existing Field Review. The return control restores the period view. The deeper review has independent controls and uses the existing [latest-row selector](../../script.js#L12736). Its selectors now name records and its header explains why results can differ. The Guided Field Rooms, six Signal Engine pairs, ranking, calculations and Excel paths retain their existing implementations.

[Refresh](../../script.js#L6640) reads the validated saved log and the supported profile fields. Before generation it calls O2-A selection for coverage only. Unreadable or malformed storage disables the action and points to Log & Excel. A valid empty history can produce the Composer's empty reading. [Read](../../script.js#L6673) obtains a fresh snapshot, builds evidence once, and passes the chosen focus, active locale and supported personalization to O2-B. It displays the returned heading, text and optional invitation verbatim through textContent. No period storage, draft writes, network request or new schema.

A single in-memory reading holds the result, raw saved log string and identity of the limit, focus, active language, local date and supported profile preferences. Any change to the saved string invalidates conservatively, even outside the selected range. Selection changes, return to Overview, log rendering, visible resume, focus, pageshow and relevant storage events recheck the context. The existing minute tick catches a date change during continuous use. A mismatch clears text, invitation and disclosure. A matching return preserves the reading. Reload starts fresh. No automatic composition.

## Evidence and attention

[Disclosure](../../script.js#L6691) starts closed. It uses selected IDs, claim facts, trace, coverage, relationship status and limitations. It describes eligible dates, counts, ranges, exclusions and short date lists where available. Same-entry observations carry a comparable high-load denominator. An admitted association carries its paired-record count, strength, sample phase and causal limit. Relevant pairs withheld for ambiguous normalization are named separately. The trace stays in memory. No private note body or raw JSON appears in the disclosure.

Auto retains O2-B's provisional priority for coverage on distinct eligible dates. An equally supported topic can win by declaration order. Availability cannot establish personal importance. Explicit focus stays in control, including when evidence is insufficient. No weighting or additional ranking was introduced.

**Sample C reconciliation.** [O1 §5](MHB_LIVING_OVERVIEW_EVIDENCE_TIMEFRAME_CONTRACT_V0_1.md) defines two independent properties. [O2-A](../../js/livingOverviewEvidence.js#L452) assigns strength by absolute r and phase by paired count. [O2-B admission](../../js/livingOverviewReflection.js#L208) requires a relevant moderate or strong directional relationship with eligible sources and no disputed source dates. The [Composer tests](../../tests/livingOverviewReflection.test.js) cover 10 and 30 pairs and excluded legacy coefficients. Sample C has r = 1, n = 10, so it is strong and tentative. The wording rightly qualifies the sample. No policy discrepancy was found.

## Visual and interaction verification

The existing Reflection orb styling is shared. After generation the action contracts to a labeled button and the reading takes priority. Paragraph breaks and full limitations remain visible. Native controls, a focusable reading region, visible keyboard outlines and native disclosure support keyboard use. The action moves focus without forcing scroll. Theme tokens support light and dark. The layout uses one column below 361 px. The period view adds no animation.

Chrome with isolated synthetic storage, reduced motion, local project subpath and external requests blocked. Measured at scroll position zero with 32 entries from 1–16 January and 1–16 February 2025. Values are CSS pixels. Required scroll is the distance to expose the bottom edge of the relevant element. The old view had no equivalent generate action, so the first room button is the comparison point.

| Viewport | Old first room button top–bottom | Scroll to see button | New action top–bottom | Scroll to see action | New reading top–bottom |
| --- | --- | --- | --- | --- | --- |
| 390 × 844, Thai | 1371–1450 | 606 | 460–588 | 0 | Auto 516–696, hydration 516–725 |
| 1280 × 900, Thai baseline and English reading | 773–821 | 0 | 478–628 | 0 | Hydration 534–714 |

The old 390 px selector was already visible at 590–628. The new reading and both actions fit in the initial viewport in these examples. The full expanded evidence can extend below it. Capture set supplied separately with the review report. The browser clock showed 27 December in Bangkok during the run.

Tested at 320, 390, 430, 768 and 1280 px with Thai, English and Simplified Chinese, light and dark themes, keyboard navigation, mobile touch, all four limits and all six focuses. No horizontal overflow in the tested Overview states. The browser reached all seven room tabs, opened Signal Engine and Log & Excel, and invalidated the reading on a simulated visibility return after a saved-log change. On returning to Today the 250 ml tap kept Hydration selected and scroll position at 835 px. Existing regression tests cover first interaction and repeated taps.

## Captured reading samples

The synthetic 30-entry selection spans 3 January through 16 February. The Thai profile supplied the polite address คุณ นที. Auto chose water and sleep, each with 30 eligible dates.

> คุณ นที ถ้าดูเฉพาะ 30 วันที่บันทึกปริมาณน้ำไว้มากกว่าศูนย์ ค่าเฉลี่ยอยู่ที่ 2325 มล. ต่อวันค่ะ พอดูทีละวัน ตัวเลขมีตั้งแต่ 1600 ถึง 3050 มล.
>
> ใน 30 วันที่มีข้อมูล เวลานอนที่บันทึกไว้มีตั้งแต่ 5 ถึง 8 ชั่วโมงค่ะ

The explicit water focus used the same positive mean and a separate 30-pair water–load observation. The sample supplies no beverage scores. Its ambiguous caffeine–load relationship stays outside the reading.

> เมื่อเทียบ 30 บันทึกที่มีข้อมูลทั้งคู่ ปริมาณน้ำที่บันทึกกับภาระกิจกรรมที่แอปประเมินมักไปในทิศทางเดียวกันค่ะ ยังบอกไม่ได้ว่าอะไรเป็นสาเหตุของอะไร

English hydration excerpt

> Across 30 records with both values, recorded water intake and estimated activity load tended to vary in the same direction. This observation cannot establish cause and effect.

Chinese hydration, latest seven entries

> 只看饮水量大于零的 7 天，平均每天记录了 2900 毫升。分开看，每天的记录在 2750 到 3050 毫升之间。

## PWA and validation

[Service Worker](../../sw.js) advances to `v0.1.14` and adds both local modules to the 40-asset shell. The previous worker served the open client while the new one waited. After closing that client the new version activated and the previous cache was removed. Offline reload and generation succeeded. Sorted key/value comparisons confirmed preservation of synthetic Daily Log, profile, preferences and a stored draft including Daily Reflection. The optional SheetJS request was blocked throughout. No bundling or deployment.

The full Node suite passed 160/160, including [five new integration tests](../../tests/livingOverviewExperience.test.js). These exercise explicit generation, context invalidation, incomplete and inaccessible records, duplicate dates, ambiguous zeros, correlation disclosure and localization. Existing navigation, shell version and isolated-module assertions were updated for the approved integration. O2-A and O2-B source files retain their original contracts.

## Review and O3-B handoff

**Human Owner and NuTuenSai decision.** PASS WITH CONDITIONS for the O3-A development checkpoint. Final product acceptance and public release require separate approval. The following items remain open for O3-B / O4 review.

- Review the naturalness of NuTuenSai's reflections and how Auto's evidence coverage relates to what matters in the user's life.
- Review localized date formatting and the distinction between saved records and distinct recorded dates.
- Check evidence disclosure readability, legacy analytical terminology and consistency of denominators across views.
- Validate the experience on a physical iPhone and obtain Human Owner approval for the proposed Gentle Update Notice.

Human review remains open for Thai cadence, Auto's preference for broad coverage, terminology for strength and sample phase, mobile select labels, compact action sizing and whether the independent deeper review should share a snapshot. Legacy room text may still describe a period in days. The selectors show record counts and the header identifies the independent selection. O3-B can reconcile these descriptions and explain differing populations, withheld relationships and detailed source dates using the existing trace. Physical iPhone, standalone Safari and public release acceptance remain pending.

**Release communication** · Experience Patch. Recommend a notice because Overview now starts with a reading and the existing tools have a new entry point. Product v2.5 — Back to Balance, shell v0.1.14, existing ID `same-day-restore-guide`. Human approval pending. Proposed localized copy below is for review only.

- TH — เปิดภาพรวม เลือกจำนวนบันทึกและเรื่องที่อยากมอง แล้วกดอ่านภาพรวม ดูที่มาของข้อความได้ หรือเลือกสำรวจข้อมูลเพิ่มเติมเพื่อเปิดเครื่องมือเดิม
- EN — In Overview, choose your saved records and a focus, then press Reflect. Check the evidence or open Explore your data for the existing review tools.
- ZH — 在概览中选择记录条数和主题，点击“回顾一下”。你可以查看依据，或通过“进一步查看数据”打开原有的分析工具。
