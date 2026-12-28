# MHB GYC-D · Gentle Yesterday Context in Daily Reflection v0.1

**Yesterday is context, not a verdict about today.** The optional strip shows up to two recorded facts before the Daily Reflection heading. A person can ignore it, inspect the comparison, or continue to the existing Orb. This implementation is ready for Human Owner and NuTuenSai review.

## Baseline and design decisions

The clean starting tree was main at `c89498d`, five commits ahead of `origin/main` at `49899ea`. The full Node suite passed 230/230. Product v2.5 — Back to Balance used shell v0.1.21 and notice `living-overview-introduction`.

The [discovery](MHB_GENTLE_YESTERDAY_CONTEXT_DISCOVERY_V0_1.md) at `c2bf21a` and [awareness contract](MHB_AWARENESS_POLICY_TRANSPARENCY_CONTRACT_V0_1.md) at `d1dfc95` define the evidence and communication boundaries. The [engine](MHB_GYC_EVIDENCE_POLICY_ENGINE_V0_1.md) at `6f96029`, [Profile preview](MHB_GYC_PROFILE_POLICY_TRANSPARENCY_V0_1.md) at `8b8bfd1` and [consent record](MHB_GYC_PREFERENCE_PERSISTENCE_CONSENT_V0_1.md) at `c89498d` supply the implementation baseline. The first release covers recorded water and activity load only.

## Consent compatibility

GYC-C.2 explicitly said “Daily Reflection does not yet show previous-day messages.” Its dedicated Save confirmed a configuration in the browser. The user had yet to confirm use of saved observations on the Reflection page. GYC-D therefore requires a fresh explicit Save for existing active choices.

The [Profile](../../js/awarenessProfile.js) now explains in TH, EN and ZH that saving Auto or Custom allows MHB to show matching entries from the calendar day before the selected date in Daily Reflection. It identifies local storage and Excel scope. The Save action is separate from name, addressing and closing tone. No extra confirmation dialog is required.

The [store](../../js/awarenessPreferences.js) retains `mhb_awareness_preferences_v1`, schema 1 and policy 0.1. A successful active Save adds `reflectionConsent: true` to the serialized record. The store separates that field before passing the unchanged policy shape to GYC-B. The saved configuration and its revision are still verified by readback. An explicit Off removes the permission field and can retain previously confirmed Custom choices. Forget removes the record.

| Stored state | Effective behavior |
|---|---|
| Missing or explicit Off | Inactive. No GYC evaluation or log access. |
| C.2 Auto or Custom without the permission field | Inactive. Valid choices appear as a review draft. Loading leaves the old bytes intact. |
| Compatible active record with explicit confirmation | Only the saved selections apply, including while the user edits a draft. |
| Changed policy version | Inactive pending review and explicit Save. |
| Invalid configuration, unknown schema, malformed permission or unavailable storage | Inactive. No inferred Auto, automatic repair or threshold substitution. |

Profile's `confirmed()` refreshes the stored snapshot before returning a compatible active record. A failed write preserves the prior confirmed state when readable. A dirty cross-tab draft keeps its inputs while effective eligibility follows storage. The C.2 conflict and discard flow still applies. Local storage has no atomic compare-and-swap. A simultaneous write can race with another tab between the comparison and write.

## Runtime and evidence

[index.html](../../index.html) places a named, initially hidden aside at the start of the Reflection panel, after the shared status area and before the heading. It is outside the generated text and Orb live region. [style.css](../../style.css) uses the existing light and dark glass palettes, wrapped date labels, a 44 px disclosure target and a visible keyboard outline. Native details and summary keep the explanation optional. The surface has no live announcements, generation controls, navigation or focus changes.

1. [script.js](../../script.js) calls `refreshYesterdaySurface` for the active Reflection view, passing the resolved `appState.date`, current local calendar label, pending rollover state and the existing date formatter.
2. [yesterdaySurface.js](../../js/yesterdaySurface.js) asks Profile for a confirmed record. Off exits here. The evaluator requests the saved log through a lazy getter only after validating the selected date and rollover.
3. `getDailyLogStorageState` delegates to [storage integrity](../../js/dailyLogStorageIntegrity.js). Only an `ok` snapshot supplies records. The [engine](../../js/yesterdayContext.js) selects the exact preceding calendar date and checks evidence independently per domain.
4. The renderer consumes triggered observations in registry order. It uses the engine's value, unit, operator, threshold, origin, explanation keys and version. It shares comparison and limitation wording with Profile. The [registry](../../js/config/awarenessPolicy.js) remains the sole source of thresholds.

| Domain | MHB rule | Custom | Evidence limits |
|---|---|---|---|
| Water | Positive saved `Water_ml` ≤ 1,500 ml | Disabled, MHB rule, or strictly below a confirmed 500–4,000 ml target in 250 ml steps | Missing, zero, invalid or disputed values are suppressed. The counter can cover only part of the day. |
| Activity load | Consistent saved `Load_Score` ≥ 6 app points | Disabled or the same fixed rule | A label alone cannot supply a score. Contradictory labels in either direction suppress load. Points cannot establish fatigue or recovery needs. |

Exact duplicate observations collapse once. Conflicting values and invalid competing facts suppress the affected domain. A valid load survives disputed water. Historic scores retain their saved meaning. A personal target of 2,000 ml can include 1,800 ml while existing hydration feedback still reports Balanced. No clinical inference, catch-up amount or activity restriction follows from the comparison.

The engine performs calendar arithmetic on labels, with no nearest-date fallback. `formatPeriodDate` localizes the source date without a timezone shift. “Yesterday” and one optional invitation appear only for the current selected day. Historical readings identify the selected day and its predecessor and omit the invitation. Future or invalid dates, unresolved rollover, unavailable evidence and zero matches hide the entire aside. Silence conveys no assessment.

## Captured communication

Synthetic selected date 1 November 2026. These examples reproduce the rendered text, with the decorative icons omitted. The adjacent text identifies each domain for assistive technology.

**TH · Auto water**

> การใส่ใจจากวันก่อน<br>
> เมื่อวาน · 31 ต.ค. 2569<br>
> น้ำที่บันทึก 1,250 มล. อยู่ในช่วงที่ MHB ชวนสังเกต<br>
> วันนี้อาจลองสังเกตจังหวะของตัวเองดูนะคะ<br>
> ทำไมจึงแสดงข้อความนี้?

**EN · Custom water**

> Awareness from the previous day<br>
> Yesterday · Oct 31, 2026<br>
> Recorded water was 1,800 ml, below your 2,000 ml target.<br>
> If you like, notice your own pace today.<br>
> Why am I seeing this?

**ZH · Activity load only**

> 前一天的关注内容<br>
> 昨天 · 2026年10月31日<br>
> 活动负荷为 6 分（应用评分），处于 MHB 的高负荷区间。<br>
> 如果愿意，今天可以留意一下自己的节奏。<br>
> 为什么显示这些内容？

The English two-domain display adds “Activity load was 6 app points, in MHB’s high load range.” after the water fact. Both facts share the same invitation. For historical 30 October the date reads “Day before Oct 30, 2026 · Oct 29, 2026”.

The expanded English personal comparison reads

> Daily Log · Oct 31, 2026 · Policy v0.1<br>
> Recorded water · 1,800 ml · above 0 and below 2,000 ml · Your target confirmed in Profile<br>
> Entries can be partial. They exclude water from food and other drinks and cannot establish hydration.

The renderer retains enough significant digits to distinguish values just below a target. Internal indices, reason codes, unrelated free text and the research catalog stay out of the interface. A transient identity in a WeakMap preserves an open disclosure on unchanged evidence and closes it on a changed observation. The app never persists the strip, its explanations or decision traces.

## Refresh and data ownership

Entry, resolved date changes, language changes and opening the disclosure recheck the source. Leaving Reflection clears the strip. The existing minute tick detects a changed local date and delegates to the recording-date controller. Visibility, focus and pageshow also recheck dates and saved state. The strip neither selects a date nor resolves a draft. During a pending decision it stays hidden. A clean rollover follows the existing date controller. Explicitly pinned dates keep their historical wording.

Successful same-tab saves, confirmed imports and clearing Daily Log refresh from the authoritative snapshot. Storage events for awareness, Daily Log or a clear cover other tabs. A same-tab import replaces the evidence while preserving compatible preferences. It cannot grant permission or change a target. The synthetic Excel transport verified both missing and saved preferences through replacement. Daily Log clearing retains Profile settings. Entire Profile deletion retains its existing awareness removal behavior. The app has separate clear actions for these scopes. No new application-wide deletion was added.

The generated reading, root, closing tone, source signature, provenance and invalidation remain independent. A normal edit to a relevant Daily source still follows the established invalidation rules. Living Overview retains its saved-snapshot cache and evidence. A Chrome check generated both readings, opened the disclosure, saved Auto, edited and saved a target, then saved Off. The Daily text, provenance, Overview cache and serialized log stayed identical.

**Overlap for GYC-E.** The existing `getPreviousLogContext` can use up to three earlier rows across gaps. On sparse days the composer can refer to earlier water or activity load. The synthetic upgrade fixture produced a reading mentioning the previous log alongside the new exact-date strip. After a source correction, the strip can change while a frozen reading retains its original wording. Review repetition and the distinction between live context and saved prose with people using the app.

## Verification

Node v24.14.1 with synthetic fixtures. [GYC-D tests](../../tests/gycYesterdaySurface.test.js) cover placement, permission, inactive read guards, exact dates, historical copy, rollover, duplicate handling, thresholds, failed storage, log replacement and reading isolation.

| Suite | Passed |
|---|---:|
| GYC-B evidence and policy | 21/21 |
| GYC-C.1 Profile | 6/6 |
| GYC-C.2 consent and storage | 11/11 |
| GYC-D surface | 11/11 |
| Combined focused tests including Profile, storage, invalidation, Overview, integrity, PWA and sharing | 197/197 |
| Full Node regression | 241/241 |

The totals overlap. `node --test tests/*.test.js tests/*.test.mjs` reported zero failures and skips. The 11 surface tests also passed in Asia/Bangkok and America/New_York. Engine tests cover DST transitions in New York and Berlin, Bangkok and Kiritimati, leap days and month/year boundaries. JavaScript syntax and whitespace checks passed.

Playwright drove headless Chrome 159.0.8154.113 on macOS with isolated loopback contexts, synthetic local dates, reduced motion and a stub for external SheetJS. The browser checks used the real production Profile and Reflection. The workbook test used the synthetic Node transport. No personal records or master workbook were used.

| Viewport | Language and theme | Captured case |
|---|---|---|
| 320 × 844 | EN dark | Personal water target |
| 390 × 844 | TH light | Auto water |
| 390 × 844 | TH dark | Both domains |
| 430 × 844 | ZH light | Load only |
| 1280 × 900 | EN light | Off, both domains and keyboard disclosure |

Sixteen screenshots outside the repository cover collapsed, expanded, historical and suppressed states. Touch was emulated on mobile widths. Desktop used Tab and Enter. The browser accessibility tree exposed a named complementary region and the correct expanded state. Suppression removed the region and its layout box. No horizontal overflow or unexpected console exceptions appeared. Two tabs verified target changes, Off, incompatible policy, replacement, deletion and storage clear. A simulated read fault hid the strip on pageshow. Visibility restoration recovered it. The clean rollover fixture had an empty current form and no conflicting saved row. A mismatched form and saved day correctly produced a pending decision.

## PWA transition

[sw.js](../../sw.js) advances the shell to v0.1.22 for the changed assets and new surface module. The 45-entry cache includes the registry, engine, store, main script, Profile and surface in production order. The worker still activates naturally.

The browser served `c89498d` and then the current checkout on the same origin. An observer outside the app scope tracked registration state. A reload while v0.1.22 waited remained controlled by v0.1.21. All 26 local HTML, CSS and script responses matched the old checkout. Closing the last app tab made the original worker redundant and activated the waiting worker. Only the new cache remained.

The next controlled navigation and two offline reloads matched all 27 local responses byte for byte. An actual Auto preference saved by the old shell remained inactive until the user saved again. Auto then showed both facts offline. Custom restored a 2,000 ml target and showed water alone. The synthetic saved Profile, log, generated text and provenance survived the transition and reloads. External links and the online SheetJS dependency were outside this offline check.

## GYC-E human experience review

1. On a physical iPhone, compare Safari and the installed PWA in light and dark themes. Check the first screen, safe areas, larger type, scrolling and touch access to the Orb.
2. With VoiceOver, check heading order, source-date pronunciation, independent facts, the optional disclosure and silence when hidden. Confirm focus stability when evidence changes.
3. In TH, EN and ZH, ask whether people understand the previous calendar day, personal versus MHB criteria, the optional invitation and why older choices require confirmation.
4. Try Off, a quiet day, a missing day, a historical date and both domains. Check whether the context is discoverable without becoming an alert or implying that a quiet day is healthy.
5. Review sparse-day repetition, stale generated wording after a log correction and how the date distinguishes live context from the saved reading.
6. Repeat offline reopen, background resume, midnight rollover, import and withdrawal of consent. Review public wording and user guides only after Human Owner and NuTuenSai approval.

Physical iPhone, Safari, installed PWA and screen-reader speech remain unverified. The existing minute tick can defer a foreground midnight update until the next tick or interaction. Storage events and browser resume are subject to browser scheduling.

**Release communication.** Experience integration patch — Gentle Yesterday Context. Confirmed preferences can now show a read-only strip. Existing active choices require review and a new Save. Product v2.5 — Back to Balance retains the TH/EN/ZH `living-overview-introduction` notice. No new announcement is recommended for this review slice. Public communication and guide changes await GYC-E. See the [release protocol](../MHB_RELEASE_COMMUNICATION_PROTOCOL.md) and [notice record](MHB_GENTLE_UPDATE_NOTICE_V0_1.md).
