# MHB Living Overview — Experience Continuity & Simplification Design v0.1

**O4-A · Design proposal for pnat and NuTuenSai review**

## 1. Recommendation

**Proceed with conditions.** Keep the two selectors and one Orb. Let the chosen topic tint the glass. Make the same button open, close and reopen the reading in place. Keep the explanation of the reading directly below it. Move the single link to the older tools to the end of that explanation, with a short description of their independent scope.

The central decision is whether opening the reading and its explanation is an acceptable route to independent analysis. The tools still answer questions the reflection cannot answer. Approve that trade-off and the interaction copy before O4-B. Verify the behavior on an installed iPhone before release.

**Owner direction.** Observe the selected records and their dates, reflect on a chosen topic, understand the supporting facts when useful, then return to the same choice. A reader can stop at any point. Today, Daily Reflection and Log & Excel retain their separate purposes.

**Evidence boundary.** Sections 2 and 3 describe the inspected implementation. The capability comparison in section 6 describes current behavior. The interaction, palette integration, placement and acceptance criteria are proposals. No runtime changes accompany this note.

## 2. Verified baseline and scope

The initial working tree was clean on `main` with `HEAD` and `origin/main` at `9648c0c`. The five most recent commits in order were `9648c0c` O3-B evidence and exploration, `30bf766` O3-A experience, `eefbc58` O2-B Composer, `45fa8ac` O2-A evidence and `9641b7f` O1 contract. The owner reports that O3-A and O3-B were pushed and received on iPhone.

The product is **v2.5 — Back to Balance**, the shell is **v0.1.15** and the active notice ID is `same-day-restore-guide`. See [translations and notice](../../script.js#L57) and [service worker](../../sw.js#L1). The [O3-B record](MHB_LIVING_OVERVIEW_EVIDENCE_EXPLORATION_V0_1.md) reports 165/165. This review ran 49 focused tests and a synthetic in-memory probe, described in section 9.

The [context bundle](../MINDFUL_HEALTH_BALANCE_CONTEXT_BUNDLE.md) records the owner decision superseding the calendar-window proposal. **Latest 7, 14, 30 or all eligible saved records** remains the rule. The range shows when those entries were recorded. Gaps carry no judgment. The [O2-A foundation](MHB_LIVING_OVERVIEW_EVIDENCE_FOUNDATION_V0_1.md), [O2-B Composer](MHB_LIVING_OVERVIEW_PERIOD_REFLECTION_COMPOSER_V0_1.md), [O3-A experience](MHB_LIVING_OVERVIEW_EXPERIENCE_V0_1.md) and [Living Balance record](MHB_LIVING_BALANCE_VISUAL_EXPERIENCE_V0_1.md) provide design history. Runtime findings below follow the code at this baseline.

## 3. Current implementation

| Surface | State and behavior | Source |
| --- | --- | --- |
| Today / Living Balance | `getLivingBalanceSignals(appState)` reads the current form. `renderLivingBalance` projects availability onto SVG layers and a labeled legend. The separate note preview is human-authored. Unsaved input can change this picture. | [Today markup](../../index.html#L98), [signal projection](../../script.js#L7186), [layer opacity](../../style.css#L8694) |
| Daily Reflection | `#reflectionRootOptions` selects a daily root. `#generateReflection` runs `generateReflectionWithPulse`, sets `appState.generatedReflection` and persists the form draft. `updateReflectionPreview` coordinates generating, reading and editing. The daily control has a separate clear action. | [Daily controls](../../index.html#L663), [preview](../../script.js#L7477), [generation](../../script.js#L9999) |
| Living Overview | `#periodLimit` defaults to 30, `#periodFocus` to Auto. Native changes call `refreshPeriod`. The preview selects saved records and shows coverage. `#readPeriod` calls `readPeriod` on explicit activation. `currentView` owns navigation. | [Overview markup](../../index.html#L729), [events](../../script.js#L6248), [view switching](../../script.js#L6666) |
| Period reading and evidence | `periodReading` holds the in-memory identity, raw saved snapshot and Composer result. `#periodReading.hidden` controls visibility. `#periodText` and `#periodInvitation` receive the result verbatim. `#periodEvidence` is a native disclosure. `periodEvidenceLines` uses claims, trace, selected IDs, relationships and limitations to populate `#periodFacts`. | [State](../../script.js#L4097), [refresh and read](../../script.js#L6719), [evidence rendering](../../script.js#L6770) |
| Independent exploration | `#explorePeriod` is the sole visible entry to `field-review`. `openPeriodView` focuses and scrolls to the destination heading. `#backToPeriod` returns to Overview. `#fieldReviewTimeframe` and guided room state are independent of the period selectors. | [Entry and workspace](../../index.html#L760), [route handlers](../../script.js#L6255), [room events](../../script.js#L6475), [review renderer](../../script.js#L14384) |
| Data ownership | `#overviewTabs` exposes Log & Excel directly. The log table, import, export and recovery remain accessible without a reading. `renderDailyLogTable` also calls `renderFieldReview` and `refreshPeriod`. `exportMasterExcel` calls workbook builders independently of the visible review panel. | [Tabs](../../index.html#L92), [Log & Excel](../../index.html#L811), [render and export](../../script.js#L11461) |

**Current flow**

```text
Saved Daily Log → getDailyLogStorageState → selectSavedRecords → range and counts
Explicit press  → buildLivingOverviewEvidence → composePeriodReflection
                → periodReading.result → text, invitation and supporting facts
Explore         → separately normalized rows → Field Review → rooms / Signal Engine
Log & Excel     → saved rows → workbook builders
```

[Storage inspection](../../script.js#L11047) distinguishes empty from malformed or inaccessible data. [O2-A](../../js/livingOverviewEvidence.js#L10) filters invalid and future dates against the local reference date, orders by date with original row index as the tie-breaker, then takes the latest eligible records. A limit may split a duplicate date. It never expands the selection to fill that date. [O2-B](../../js/livingOverviewReflection.js#L267) composes only from that evidence. Auto prefers coverage on eligible dates, then fewer conflicts, then stable order. It can add a second theme supported on multiple dates. [Theme selection](../../js/livingOverviewReflection.js#L59) describes evidence availability. It cannot establish what matters most in someone's life.

**Why pressing again feels irreversible.** The compact control is still `#readPeriod`. The early return in `refreshPeriod` explicitly excludes the `"read"` event. A second press clears the prior result and facts, recomposes, closes the disclosure, shows the article again and focuses `#periodText` with `preventScroll`. The button retains its original action label. No close branch exists.

**Existing validity boundary.** The identity contains limit, focus, language, local date and normalized `displayName`, `addressStyle` and `preferredTone`. The full raw log string is compared separately. Even a saved change outside the selected rows can invalidate the reading. Preserve this conservative rule. [Lifecycle listeners](../../script.js#L4231) recheck on visibility return, pageshow, focus and relevant storage events. [Date refresh](../../script.js#L5917) checks for local rollover while Overview is active. View return rechecks the context. Reload starts with an empty in-memory result.

## 4. Shared semantic color language

**Verified palette.** The [Today SVG](../../index.html#L105) defines radial stops inline. The [legend](../../style.css#L8868) repeats the core colors in selectors for present signals. The [theme palettes](../../style.css#L1) and [dark overrides](../../style.css#L2276) provide general tokens. There is no shared named token for each of the five topics. [Overview](../../style.css#L8630) inherits the [Daily glass gradients](../../style.css#L5895) in every focus. The [dark glass](../../style.css#L5935) changes lighting, independent of topic.

**Proposed mapping.** The first column is the actual `#periodFocus` value. The last column proposes CSS properties, with no new focus values. Core and edge are the existing SVG colors. Today keeps its original edge opacity.

| Focus value | Existing Today signal and gradient | Core / edge | Proposed shared properties |
| --- | --- | --- | --- |
| `auto` | Balanced Daily glass | Existing lavender and blue blend | Reuse `--lavender` and `--accent-2` |
| `hydration` | `hydration` · `#livingWater` | `#60b8e5` / `#8fd8f0` | `--living-hydration` / `--living-hydration-edge` |
| `sleep` | `rest` · `#livingRest` | `#a69ae6` / `#d2c9f3` | `--living-rest` / `--living-rest-edge` |
| `activity` | `activity` · `#livingActivity` | `#7ac7b2` / `#b8e7cb` | `--living-activity` / `--living-activity-edge` |
| `drinks` | `drinks` · `#livingDrinks` | `#dfa875` / `#f6d6a6` | `--living-drinks` / `--living-drinks-edge` |
| `mindNote` | `mind` · `#livingMind` | `#be9bdb` / `#e2c4f3` | `--living-mind` / `--living-mind-edge` |

The mind color is a visual family association. Today's mind layer represents a selected state. The period focus can refer to recorded choices, needs and note presence. Neither implies a reading of private prose. Energy and practice retain their Today layers and supporting roles. Caffeine and sweetness stay within Drinks.

**Proposed implementation.** Extract the five existing color pairs once in `style.css`. Reference them from the corresponding SVG stops and legend borders. Preserve the current gradient positions and opacities. Let `refreshPeriod` mirror the native selection into `#readPeriod.dataset.focus` before any early return. Scope the tint to that button in both sizes. A CSS-only alternative uses `.living-overview:has(#periodFocus option[value="sleep"]:checked)` and equivalent selectors for the other values. A single presentation attribute is easier to inspect and avoids relying on native option styling in WebKit.

Keep the white highlight, soft surface glow and theme-sensitive shadow. Use a solid or sufficiently light backing under the existing `#152a50` action text in both themes. A simple relative-luminance check against the five opaque core colors gives 5.67–7.19 to one. Those figures cover flat swatches only. Actual gradients, theme backgrounds, intermediate frames and disabled appearance need rendered checks. Aim for at least 4.5 to one for normal text. [Theme resolution](../../script.js#L5840) already handles automatic mode.

The native label and selected option remain visible. Color follows the selected topic even on an empty dataset. Changing the evidence, attention order or relationship strength never changes the palette. Today continues to show recorded form availability.

## 5. Motion and reversible reading

### Existing motion

[Daily generation](../../script.js#L9999) uses an 850 ms delay, shortened to 120 ms for reduced motion. Its generating state enables a [1.15 s shimmer](../../style.css#L5553) and [1.2 s pulse and ring](../../style.css#L5926). The layered glass itself is static at rest. [Daily text](../../script.js#L7528) uses paragraph spans with staggered delays of 120 ms capped at 540 ms. [CSS](../../style.css#L5647) provides a 220 ms reveal from 6 px and a 360 ms line reveal. [Reduced-motion rules](../../style.css#L5729) remove those animations.

The [Daily hero](../../style.css#L8774) is 155–210 px wide. The [Overview Orb](../../style.css#L8630) is 120–150 px wide. The existing `:has(#periodReading:not([hidden]))` rule changes it to a pill with automatic width, at least 44 px height and a 24 px radius. The [general button transition](../../style.css#L4373) covers transform, border, background and color over 160 ms. The shape change itself snaps. The period reading uses plain text and no Daily generation phase.

### Proposed motion

| Moment | Treatment |
| --- | --- |
| Ready and reading at rest | Static glass. Preserve the smaller Overview footprint and current spacing around the action. |
| Focus changes | Ease the tint over 160 ms using a background-color layer under fixed highlights or a bounded opacity crossfade. CSS gradient strings alone can switch abruptly. |
| Open | Commit the new layout once. Ease the surface from circle to pill over 220 ms with `ease-out`. Reuse `reflectionReveal` once for the text and invitation together. Keep the Composer's paragraph breaks and full limitations. |
| Close | Hide the article and its disclosure immediately. Reverse the surface transition over 220 ms on the same button. Keep the label readable throughout. |
| Reduced motion | Make all state changes immediate. Disable Overview transitions, reveal, hover movement and any optional surface animation under `prefers-reduced-motion: reduce`. |

Use the existing shape selector for final geometry. A bounded transform on a decorative layer can bridge the two sizes using the before and after rectangles. Keep the text and hit area at their real size. Avoid per-frame layout reads, animated `auto` dimensions, scroll locking and generation timers. Cancel an unfinished visual effect on reversal or invalidation. If the geometry causes clipping or scroll movement on WebKit, use the final geometry immediately with a short opacity transition. Never delay the result for the effect.

### Proposed interaction contract

```text
Ready · large Orb, selected range and focus, article hidden
  │ press → check live context → reuse matching result or compose once
  ▼
Reading · compact close control, text, optional invitation, evidence
  │ press → hide article and fold evidence, retain valid result in memory
  ▼
Return · same Ready presentation, same range and focus, cached result
  │ press → recheck live context before showing anything
  └─────────────────────────────────────────────→ Reading

Any identity mismatch → discard result and facts together → Ready
Malformed or inaccessible log → clear and disable action → Log & Excel available
```

| State | Valid result | Article | Action |
| --- | --- | --- | --- |
| A · Ready | None initially | Hidden | Read |
| B · Reading | Current | Visible | Close |
| C · Return | Retained while valid | Hidden | Read again using the same label as A |

**Smallest state change.** Reuse `periodReading` for validity and the article's `hidden` property for visibility. Return is a transition into the Ready presentation. No third persistent state, history or new storage key is needed.

1. Keep the native click binding. In `readPeriod`, branch on actual article visibility. Closing folds the details and hides the article without clearing its text, trace or result. Keep the selected controls and coverage intact.
2. On opening, let `refreshPeriod` compare the current identity and raw log before reuse. Return an explicit cache hit for a matching read request. Use the existing snapshot and O2-A/O2-B path on a miss. A read request must never bypass the storage availability check.
3. Centralize the visible state update for the article, action text and `aria-expanded`. On a context change, including while closed, clear the cached result, text, invitation, facts and disclosure together. Show the existing changed or unavailable message as appropriate. Never generate on navigation, resume or a selection change.
4. A visit to Field Review leaves an open reading and its evidence open on return if the context still matches. A deliberate close folds the evidence for the next open. Theme changes alone leave a valid reading intact. A normal empty or sparse dataset still supports the existing bounded response. Explicit changes to language and theme continue to save their settings through the existing controls. The reading toggle writes nothing.

**Proposed labels**

| Language | Open and reopen | Close |
| --- | --- | --- |
| Thai | อ่านภาพรวม | ปิดข้อความสะท้อน |
| English | Reflect | Close reflection |
| Simplified Chinese | 回顾一下 | 收起回顾 |

Retain `period.read` and add `period.close` in the three existing dictionaries. Update the button's `data-i18n` key and text together because [applyTranslations](../../script.js#L4289) rewrites translated text. The Thai close label names the reading to keep the action distinct from leaving Overview. A shorter alternative is “ปิดบทสะท้อน”. Confirm the wording with the owner.

Keep one `type="button"`, native Enter and Space behavior, `aria-controls="periodReading"` and truthful `aria-expanded`. Preserve the 44 px minimum touch target, visible focus and logical order into the reading and evidence. Prefer keeping keyboard focus on the same button through both transitions. The current automatic focus on the text makes a second keyboard activation less direct. Check VoiceOver reading order and announcement of the new state before accepting that change. If invalidation hides the focused descendant, restore focus to the available action or the heading for an unavailable log. Do not move focus from an unrelated selector.

Use the existing heading scroll only for explicit view navigation. Keep the toggle local to the page. Test the position of the action before and after opening and closing near the bottom of a short screen. A shorter document can legitimately clamp the scroll position. Avoid an additional forced jump to the heading or top.

## 6. Legacy capability audit

| Experience and user question | Current behavior and unit | Living Overview coverage | Primary placement and consequence of hiding |
| --- | --- | --- | --- |
| **Living Overview** · What do these saved observations bring to my attention? | One requested reading over the latest eligible rows. Direct metrics use eligible dates. The explanation identifies the selected evidence and limitations. | Primary experience. A focus limits the subject. Coverage can be much smaller than the record count. | Keep the selectors, action, actual coverage and evidence here. Hiding these would remove the user's choice or ability to check the reading. |
| **Field Review** · What does a different slice of my record history contain? | [Row selection](../../script.js#L12845) normalizes and sorts dated rows, then takes the latest 7, 14, 30 or all. The [summary strip](../../script.js#L14343) counts rows and shows positive-water averages, high load, recovery and drink context. | Partial. The period range and focused observations overlap. Independent selection and the simultaneous row summary are unique. | Secondary. Hiding the only route loses independent comparison, even though [log rendering](../../script.js#L11503) still updates the review. |
| **Guided Field Rooms** · Can I follow one subject, revisit its evidence and choose what to notice next? | [Room and reading choices](../../script.js#L13029) cover hydration, recovery, load, drinks, mind and missing information, plus the Signal Engine. [Workspace](../../script.js#L14292) supports overview, evidence, next observation and all, with room-local progress, history and exit. Scope changes reset guided reading. | Partial. The reflection, optional invitation and disclosure cover one selected reading. The missing-data room, complete card set, related-room links and guided navigation are unique. The cards share Field Review row statistics. | Secondary. Removing access loses the guided sequence and the ability to check topics that Auto did not choose. The rooms depend on the review workspace. |
| **Signal Engine** · Which recorded quantities vary together, and how many paired records support each result? | [Six pairs](../../script.js#L13300) feed [Pearson cards](../../script.js#L13781). [Ranking](../../script.js#L13823) presents at most five coefficients by absolute magnitude, with [pair detail and interpretation](../../script.js#L13990). | Partial. A focused reflection can use one admitted relationship. The broader comparison, ranking, pair-specific wording and source columns are unique. Auto does not narrate correlations. | Secondary. Removing the route loses access to independent exploration, including results the Composer excludes. It does not prevent O2-A from evaluating its own pairs. |

No legacy surface is fully replaced. [Workbook export](../../script.js#L11552) calls `buildMasterSummary` and `buildFieldReview` using saved rows. The similarly named workbook sheet is independent of the on-screen review selection and guided state. Moving a button does not require changing either builder.

### Why results can differ

| Topic | Period reflection and evidence | Legacy review or workbook |
| --- | --- | --- |
| Population | Eligible saved rows through the local reference date. Show actual rows, distinct dates and range. A split boundary stays within the limit. | Review includes normalized rows with a nonempty date, including duplicates. The selector has no equivalent future-date filter. The workbook uses export rows. |
| Missing and duplicate observations | [Date summaries](../../js/livingOverviewEvidence.js#L292) count identical eligible values once per date. Conflicting values, disputed source dates and split dates are withheld for affected metrics. Missing, invalid and ambiguous values have separate counts. | [Normalization](../../script.js#L11176) can turn blanks into zero for water, load and drink scores. Multiple rows on one date can each contribute. A normalized zero cannot recover the original intent. |
| Water | Mean and extrema use positive, eligible date values. Zero water is ambiguous. [Contextual comparisons](../../js/livingOverviewEvidence.js#L126) require supported activity and sufficient load context where applicable. | [Review statistics](../../script.js#L12880) use positive rows and contextual ranges with fallback inputs. [Workbook Summary](../../script.js#L12790) divides by all export rows. [Workbook Field_Review](../../script.js#L12647) uses normalized dated rows, including zeros. Its `Total_Days` counts rows. Summary separately counts unique nonempty date labels. |
| Sleep and recovery | [Projection](../../js/livingOverviewEvidence.js#L202) permits valid zero hours and excludes blanks from duration. A duration below five hours yields the low sleep category. The recovery cue includes under six hours, low category, relevant energy causes or the low-sleep activity. | [Review recovery](../../script.js#L12865) includes under six hours. [Summary low sleep](../../script.js#L12816) uses under five hours plus category and other cues. Category-only records do not supply a duration. Both cutoffs describe app-specific cues. |
| Activity and drinks | A zero load needs support such as rest alone. A high label that conflicts with usable load can be ambiguous. [Drink scores](../../js/livingOverviewEvidence.js#L176) check available profile information. Missing or unsupported scores do not establish absence. | [High-load rows](../../script.js#L12702) accept a score of at least six or a recognized high label. Review uses row-level drink indicators. Legacy pairs can include normalized load, caffeine or sugar zeros. |
| Same-record context | [Co-occurrence](../../js/livingOverviewEvidence.js#L374) requires both observations in one record. The denominator is eligible high-load dates with comparable recovery or energy context. A date with unrelated observations in different rows is insufficient. | Room cards can summarize related cues separately. A correlation uses paired numeric rows and answers a different question. Neither establishes causality. |

**Relationship boundary.** Water ↔ Load, Sleep ↔ Load, Sleep ↔ Caffeine, Sugar ↔ Sleep, Caffeine ↔ Load and Practice Minutes ↔ Sleep are the six pairs. [Legacy pairing](../../script.js#L13715) requires finite values, positive water and valid sleep or practice values. It retains eligible zeros and counts pairs by row. Both paths require at least ten pairs and variation in both inputs. Magnitude bands start at absolute coefficients of 0.2, 0.4 and 0.7 for weak, moderate and strong. A coefficient can be strong and still tentative with 10–29 pairs. At 30 pairs the phase becomes observed.

[O2-A eligibility](../../js/livingOverviewEvidence.js#L404) rejects contaminated normalized scores, duplicate paired dates and partial-date pairs. [O2-B admission](../../js/livingOverviewReflection.js#L208) additionally checks the explicit focus, direction, moderate or strong magnitude and disputed source dates. A second row can dispute one side even without a partner. [Composition](../../js/livingOverviewReflection.js#L295) can prefer direct context over an admitted pair. Keep supporting facts, admitted but unused relationships and exclusions distinct. Never use a legacy coefficient to fill a gap in the reading.

## 7. Simplification options and journey

| Option | Benefit | Cost and decision |
| --- | --- | --- |
| A · Remove the entry | Simplest primary surface. Engines still run. | The current tabs offer only Overview and Log & Excel. Removing the button alone makes the analytical workspace unreachable through normal navigation. Reject. |
| B · Move the one entry | Retains independent scope, rooms and pair details. Uses the existing disclosure and destination. | Requires opening a reading and evidence first. Recommend subject to owner approval of that access cost. |
| C · Fold selected capabilities into evidence | Could answer a few additional questions in place. | A full row summary, missing-data room or relationship list would add a second population to the explanation. A limited subset loses unique capabilities. Defer unless the owner identifies a specific recurring question. |

**Recommended placement.** Move `#explorePeriod` to the end of `#periodEvidence`, after `#periodFacts` as a sibling. The renderer replaces the facts' HTML. Keeping the action outside that container preserves the existing event binding. Place it outside optional technical details so it is available after one disclosure. Reuse `period.explore` and the existing independent-scope wording or shorten it for this position.

Suggested Thai cue above the button

> เลือกช่วงข้อมูลแยกได้ ส่วนนี้นับทีละบันทึก ผลจึงอาจต่างจากภาพรวม

Keep [Field Review's existing scope note](../../index.html#L779) at the destination. In English the cue can read “Choose a separate range. This view counts individual entries, so results may differ.” In Chinese use “可另选范围。这里逐条统计，结果可能与概览不同。” Keep the sole action and its original destination. A valid empty or insufficient reading should still permit the route. Unreadable storage already blocks useful analysis. Keep recovery directly reachable from Log & Excel.

**Trade-off for review.** A person who only wants the Signal Engine would need two additional actions. The path also depends on a successful read. If independent access without generation is essential, keep the existing single link as a quiet text action below the primary control, with no additional menu. Test both paths with a first-time reader and a returning room user before deciding. Avoid inserting analytics into Log & Excel, where people manage data.

### Before and proposed after

```text
Current
Overview → choose records and focus → read → same control generates again
         → evidence when wanted
         → Explore your data is always visible
         → Log & Excel directly

Proposed
[ ทบทวนช่วงที่ผ่านมา                         Log & Excel ]
ภาพรวม
[ 7 บันทึกล่าสุด ]    [ การดื่มน้ำ ]
1 ม.ค. 2568 – 9 ม.ค. 2568
4 บันทึก · 3 วันที่มีบันทึก

Ready                          Reading
     ( อ่านภาพรวม )            [ ปิดข้อความสะท้อน ]
                               Reflection and optional invitation
                               ▸ ทำไมหนูจึงสะท้อนแบบนี้
                                 Supporting observations and limits
                                 Independent scope note
                                 สำรวจข้อมูลเพิ่มเติม

Return → same Ready screen and selectors
Explore → existing workspace → กลับไปภาพรวม → same open evidence if valid
```

For the explicit return from exploration, prefer restoring focus to `#explorePeriod` when still visible. If the context changed while away, return to `#periodTitle` and announce the updated coverage. [Current navigation](../../script.js#L6691) always moves to the heading. Limit the proposed change to this return path. Keep the primary selectors independent of room selection.

## 8. Additional field observations

### Thai date range

**Reported by the owner.** An ISO-style range appeared among Thai controls on an iPhone. The owner also reports receiving the new patch. The precise screen, label and active shell at the time remain unverified.

**Verified in source.** At `30bf766`, the O3-A preview joined ISO dates and the reading used the Composer's heading. At `9648c0c`, [formatPeriodDate](../../script.js#L6699) validates the calendar label and formats UTC noon with an explicit UTC timezone. [Coverage](../../script.js#L6711) uses it before and after generation. [Evidence](../../script.js#L6802) and [the exploration range](../../script.js#L14413) also use localized dates. Thai uses `th-TH`, consistent with [Today](../../script.js#L5977). The Composer still returns an [ISO heading](../../js/livingOverviewReflection.js#L267). The inspected UI uses structured coverage instead.

**Other paths.** Invalid date strings pass through the formatter unchanged. The period selector filters these out. Legacy review can retain nonempty date strings after [normalization](../../script.js#L11242). The [Log table](../../script.js#L14616) passes date values through, and workbook dates retain their export representation. These are plausible sources of ISO text outside valid period coverage.

**Deployment check.** At inspection, public HTML, main script, Composer and worker response text matched the local files. This establishes the served assets at that moment. The [worker](../../sw.js#L55) caches the shell and waits for normal activation. [Registration](../../js/pwa.js#L21) handles waiting updates. An older controlled client is possible. No installed-device cache was inspected. [Public HTML](https://pnatlab.github.io/mindful-health-balance/index.html) · [Main script](https://pnatlab.github.io/mindful-health-balance/script.js) · [Composer](https://pnatlab.github.io/mindful-health-balance/js/livingOverviewReflection.js) · [Worker](https://pnatlab.github.io/mindful-health-balance/sw.js)

**Disposition.** Keep the existing formatter. If the observation recurs, use only synthetic records to identify the exact surface and whether it occurs before or after reading. Compare Safari and standalone behavior, active locale and controlling assets if available. Check again after normal closure and reopening of all clients. Preserve storage. A valid ISO range in the current period coverage would warrant a separate reproducible localization investigation.

### Other visual observations

| Observation | Source finding and proposed check |
| --- | --- |
| Heavy select outlines | [Overview styles](../../style.css#L8669) use a 2 px `--text-main` outline with 4 px offset on focus-visible. The [general focus rule](../../style.css#L5492) covers buttons and textareas. Native control rendering may contribute. Inspect actual keyboard and touch focus first. If necessary, trial a 2 px offset for these selects only, with a visible contrasting ring in both themes. |
| Reflection spacing | [Period text](../../style.css#L8649) uses 1.04 rem, 1.8 line height and pre-wrapped paragraph breaks. The invitation has 14 px margins. Keep the original text. Inspect Thai wrapping, larger text and long limitations before adjusting any spacing. |
| Visual continuity | Today uses layered signal presence. Overview uses an action with a single selected topic. A shared palette connects them while the different shapes preserve their roles. |
| Mobile stability | The control changes geometry and the article changes document length. The [selectors](../../style.css#L8611) stack at 360 px and below. Measure the button and viewport before and after each transition, including when evidence is expanded. Check for clipping and unintended jumps. |

These checks are separate from the core proposal. No physical cause or need for a global style change has been established.

## 9. Verification and acceptance plan

### Checks completed in O4-A

Ran the existing Node tests in [Overview experience](../../tests/livingOverviewExperience.test.js), [evidence](../../tests/livingOverviewEvidence.test.js), [Composer](../../tests/livingOverviewReflection.test.js) and [Living Balance](../../tests/livingBalance.test.js). **49 passed, zero failed.** The 165-entry result belongs to O3-B. The checks below used the [synthetic application harness](../../tests/helpers/syntheticApp.js) in memory. They verify execution and text, with no browser layout, motion or physical-device claim.

**Fixture 1.** Latest seven requested, Hydration selected. Four records in January 2025. The first date had two identical 2,000 ml entries, the fifth had zero and the ninth had 3,000 ml and 5.5 hours of sleep. No other sleep cues. The preview and the generated coverage matched in all three languages.

| Locale | Actual range | Actual count |
| --- | --- | --- |
| Thai | 1 ม.ค. 2568 – 9 ม.ค. 2568 | 4 บันทึก · 3 วันที่มีบันทึก |
| English | Jan 1, 2025 – Jan 9, 2025 | 4 records · 3 distinct dates |
| Chinese | 2025年1月1日 – 2025年1月9日 | 4 条记录 · 涉及 3 个日期 |

The result object still held the ISO range. Field Review showed localized endpoints. A second press after expanding evidence replaced the result object, folded the disclosure and left the article visible. The harness recorded zero writes. The Thai reading began “ถ้าดูเฉพาะ 2 วันที่บันทึกปริมาณน้ำไว้มากกว่าศูนย์ ค่าเฉลี่ยอยู่ที่ 2500 มล. ต่อวันค่ะ” and the evidence showed “ใช้ข้อมูล 2 จาก 3 วันที่มีบันทึก”.

| Observed result | Calculation |
| --- | --- |
| Period water · 2,500 ml | Two positive dates. The equal duplicate contributes once. The zero is ambiguous. |
| Field Review water · 2,333 ml | Three positive rows. Both 2,000 ml entries contribute. |
| Summary and Field_Review builders · 1,750 ml | Four rows including zero. These are builder outputs, without opening or writing a workbook. |
| Review recovery · 1 row. Summary low sleep · 0 rows | The 5.5-hour observation falls between the two existing thresholds. |

**Fixture 2.** Ten distinct February 2025 dates, water 1,000–1,900 ml in steps of 100, load 0–9, sleep 5.5 hours and no rest-only entry. Legacy Water ↔ Load returned a coefficient of 1. O2-A had nine admissible pairs with ambiguous normalization and insufficient pairs. O2-B withheld that relationship. Activity reported four high-load dates out of nine eligible dates, with a recovery cue in the same entry on all four. This is a concrete reason to keep the analytical workspace separate from the explanation.

### O4-B regression gates

1. **State.** Count Composer calls. Entry, selection and resume produce zero. First open produces one. Close and unchanged reopen preserve that count, the result, focus choice and timeframe. Evidence starts folded after deliberate close. A changed context requires a new explicit press. Test rapid alternation and interrupted effects.
2. **Identity.** Exercise all four limits, six focuses and three languages. Change the saved log, active language, each supported profile field and the local date while reading and while closed. Recheck on focus, visibility, pageshow, storage events, navigation and reload. Test changes while in Field Review and just before reopening. Verify empty, malformed and inaccessible states. Theme changes and unsaved inputs must leave the reading valid.
3. **Evidence.** Compare output, claims, trace, invitation, selected IDs and limitations with the baseline for identical inputs. Check sparse history, duplicate conflicts, a split boundary, invalid and future dates, ambiguous scores, zero sleep and the two fixtures above. Keep six evaluated pairs, the five-result legacy display cap and disputed-source exclusions. Test coverage in all locales, including a leap date and opposite timezone offsets.
4. **Navigation and ownership.** Open every room and its reading choices. Change its independent scope and return to the same reading. Confirm direct Log & Excel access, unchanged synthetic workbook outputs and existing recovery. Assert zero writes from the Overview cycle, including no changes to the daily draft, saved records, profile or historical data. Exercise Today recording and Daily Reflection separately to catch shared-style regressions.
5. **Release safety.** Run the full suite and new focused tests. Verify local startup and reflection offline. Test an update with synthetic records and drafts while a reading is open. Confirm normal waiting and activation, storage preservation and no forced reload. Verify the active announcement and product identity independently.

### Browser and physical acceptance

| Check | Acceptance evidence |
| --- | --- |
| Layout | Test 320, 390 and 430 px mobile widths, tablet and desktop. Compare light, dark and automatic themes in Thai, English and Chinese. Capture Ready, Reading, expanded evidence and Return at equal viewport sizes. Check large text, long labels, landscape, line wrapping and horizontal overflow. |
| Motion and control | Measure the control's bounds and viewport position during repeated open and close, including a scrolled page. Verify a stable action, no persistent motion, no stray focus movement and immediate reduced-motion behavior. Verify contrast on the rendered glass and an uninterrupted touch area of at least 44 px. |
| Accessible reading | Test Tab, Shift+Tab, Enter, Space, visible focus, announced expanded state and navigation to the text and evidence. Test VoiceOver on a physical iPhone. Confirm the action remains reachable after closing and after invalidation. |
| Installed iPhone | With isolated synthetic data, compare Safari and the installed application after cold start, resume and offline reopen. Record the actual localized range before and after reading. Check the native select outline, focus tint, closing motion, evidence access and return from a different exploration scope. |
| Human review | Ask a reader to find why a statement appeared, return to the Orb, find a specific exploratory pair and export data. Record any confusion between the two scopes and the number of actions to reach the pair. Obtain owner and NuTuenSai approval for the access path, copy, motion and visual continuity. |

## 10. Proposed O4-B scope and decisions

The following is a candidate file list if the owner approves the combined proposal. This design phase creates only this note.

| Files | Proposed responsibility |
| --- | --- |
| `index.html` | Button disclosure semantics and single exploration link placement. Keep the existing native selectors, article, details and tabs. |
| `script.js` | Presentation toggle, context revalidation and reuse, localized close action and scope cue, focus tint attribute and return focus. |
| `style.css` | Extract shared signal colors, preserve Today appearance, scope Overview glass and transitions, honor reduced motion. |
| `sw.js` | Advance the shell revision only for the future runtime change. Keep the asset list and update lifecycle. |
| `tests/livingOverviewExperience.test.js`, `tests/livingBalance.test.js`, `tests/pwaFoundation.test.js` | Exercise the interaction, shared palette and existing shell-version assertions. |
| `README.md`, `USER_GUIDE_TH.md`, `USER_GUIDE_EN.md`, `USER_GUIDE_ZH.md` | Update how to close, reopen and reach exploration if that route changes. |
| `docs/MINDFUL_HEALTH_BALANCE_CONTEXT_BUNDLE.md`, `docs/design_notes/README.md`, `docs/design_notes/MHB_LIVING_OVERVIEW_EXPERIENCE_SIMPLIFICATION_V0_1.md` | Record the reviewed decision, actual implementation and acceptance results when authorized. |

**Decisions for pnat and NuTuenSai**

- Approve the single exploration entry inside evidence or retain the direct quiet link for independent use. This is the main product decision.
- Confirm the close labels, evidence folding on explicit close and keyboard focus continuity. Review the Thai wording and VoiceOver behavior with the actual interface.
- Accept the focus palette and the short reversible transition subject to rendered contrast and physical stability. A static shape change remains a fallback.
- Keep the prior O3-B questions about wording and Auto attention for separate review. Coverage alone cannot determine a person's priorities. If the owner wants different denominators, eligibility, thresholds, profile policy or a new source of evidence, require a separate architectural decision with synthetic comparisons.

The proposal leaves the evidence foundation, Composer, Daily Reflection, canonical data, Excel contracts, clinical boundaries and dormant capabilities outside the implementation scope. No new persistent state, analytics or dependency is required.

**Release communication.** Under the [protocol](../MHB_RELEASE_COMMUNICATION_PROTOCOL.md) this design record is an Internal Patch with no user-facing impact. No announcement or localized notes are recommended. The active ID is `same-day-restore-guide`. The prior `living-overview-introduction` proposal remains a separate owner decision. If O4-B moves the exploration route, evaluate a future Experience Patch notice that explains where to find it. Human approval is pending.

**Handoff.** Proceed with conditions after the design review. The next phase begins only with explicit approval.

## 11. O4-B implementation record

**Approval.** pnat approved the O4-A design and Option B. NuTuenSai approved implementation with conditions. Sections 1–10 preserve the proposal and observations at `9648c0c`. This section records the implemented behavior and the remaining O4-C checks. The owner accepted the two additional actions required to reach independent exploration.

**Visual language.** The [shared palette](../../style.css#L6) supplies the five core and edge pairs from section 4 to the [Today SVG](../../index.html#L107), legend and [Overview glass](../../style.css#L8640). Auto uses the theme's lavender and blue. `refreshPeriod` mirrors the selected focus into the button before checking validity. The same tint applies in both sizes. The active topic remains visible as text. Today retains its original stops and opacity.

**Interaction.** The [native action](../../index.html#L751) controls the article. [setPeriodVisible](../../script.js#L6729) synchronizes visibility, the translated action and `aria-expanded`. A deliberate close folds the evidence and retains the in-memory result. [refreshPeriod](../../script.js#L6751) checks the complete identity, raw log and storage availability before any reuse. A mismatch clears text, invitation, facts and result together. [readPeriod](../../script.js#L6787) composes only on an explicit open without a valid result. No additional storage key or draft write is involved.

**Motion.** The selected colors transition over 160 ms. A bounded 220 ms ease-out transform on the decorative surface bridges the two sizes. The label and target take their final geometry immediately. A repeat action cancels the previous surface effect. The article uses the existing 220 ms `reflectionReveal`. Reduced motion removes the transition and reveal. The implementation uses immediate geometry when the browser lacks the animation API. The optional opacity fallback for WebKit remains a field decision if the transform proves unstable. The pill follows the button's expanded attribute rather than a separate article selector. No generation delay is involved.

**Exploration.** The only link is a sibling of `#periodFacts` at the end of the evidence disclosure. It follows a localized cue about independent row counts. [Return navigation](../../script.js#L6697) restores focus to the link when the reading still matches, otherwise to the heading. Log & Excel remains a direct tab. The analysis modules, daily reasoning, storage, workbook builders, localized date formatter and general focus styling retain their existing contracts.

### Verification

- The full Node suite passed **165/165 before** and **168/168 after**. The four focused suites passed **52/52**. The new coverage checks repeated toggles, visible and closed invalidation, full snapshot comparison, localized action labels, shared colors and the single exploration route. Existing synthetic workbook checks retain the three hydration denominators and the distinct recovery conventions.
- Isolated Chromium sessions covered 320, 390, 430, 768 and 1280 CSS px, Thai, English and Chinese, light and dark, touch and keyboard. The six focus palettes were checked in both sizes. The four record limits remained available. Repeated rapid actions preserved the final state. Reduced motion produced no active surface or reveal animation. No horizontal overflow or unexpected page exceptions were observed in the tested states.
- The same 14 records displayed **3 ก.พ. 2568 – 16 ก.พ. 2568**, **Feb 3, 2025 – Feb 16, 2025** and **2025年2月3日 – 2025年2月16日** before and after opening. The reported Thai ISO display did not recur in these sessions.
- The synthetic comparison against the baseline matched Today SVG stop colors, Daily Reflection control styling and generated text. The keyboard path reached each guided room and its four choices, the Signal Engine and Log & Excel. Returning after a saved change cleared the stale reading. An empty reading still offered the exploration path.
- At 390 × 545, the action's top was approximately 366 px before opening, 362 px during reading and 366 px after closing. The dark keyboard focus ring measured 2 px with a 4 px offset. The scope and text spacing were left as designed.
- The [shell](../../sw.js#L2) advanced from `v0.1.15` to `v0.1.16`. The new worker waited with the old reading open. After closing the client, only the new cache remained. Offline reload, opening, evidence, closing and reopening passed with identical synthetic local storage, including the saved log and draft. The asset list and activation policy are unchanged.

### O4-C physical acceptance

1. On an installed iPhone, compare Safari and standalone behavior after launch, resume and offline reopen using synthetic records. Check the Thai range before and after reading and identify the exact surface if ISO text appears.
2. Check the six tints, text contrast, large text, automatic theme, focus outlines, rapid reversals and motion with Reduce Motion enabled. Confirm that scrolling near the bottom preserves orientation. If the transform clips or jumps, consider the short opacity fallback.
3. With VoiceOver, check the translated action name, expanded state, reading order, disclosure and return focus. Confirm the close action remains reachable after long readings.
4. Ask a returning user to find a specific relationship through the evidence, change the independent scope and return. Review the added access steps and direct Log & Excel path with pnat and NuTuenSai.

**Release review.** Experience Patch. The changed route merits a brief explanation in the proposed Living Overview introduction after field review. The active ID remains `same-day-restore-guide`. Product v2.5 — Back to Balance remains current. Publication and any localized notice require owner approval.
