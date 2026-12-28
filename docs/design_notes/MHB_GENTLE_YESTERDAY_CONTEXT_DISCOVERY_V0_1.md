# MHB GYC-A · Gentle Yesterday Context discovery v0.1

Research for Human Owner and NuTuenSai review · source revision `49899ea` · v2.5 — Back to Balance

## 1. Executive summary

Offer one quiet, dated observation above Daily Reflection when a saved entry from the immediately preceding calendar date supports it. Keep the Orb available in the same place in the reading flow. An empty, uncertain or irrelevant day takes up zero space.

**Recommendation for review.** Start with a compact inline strip and a synthetic policy test before UI work. Water and numeric load have the clearest inputs for a first trial. Water below 2,000 ml is a comparison to an app reference, including some values the app already calls balanced. Load combines work, sport and recovery choices. Neither determines what the person needs today. Hold mind resurfacing for an explicit privacy decision. Prefer a recorded High sweetness level over introducing an aggregate-only reminder.

The current app already consults earlier records during explicit generation. This proposal supplies an independent view of one date. It gives no new input to that generation path. Sections 2–4 describe source findings and outside evidence. All GYC rules, layouts and copy below are candidates.

## 2. Actual input and threshold inventory

Line numbers refer to [script.js](../../script.js) at the revision above unless qualified. `buildDailyLogRow` [10769](../../script.js#L10769) explicitly maps inputs and derived values to a dated row. `saveCurrentDailyLog` (11542), `mergeDailyLogRow` (10875) and `setDailyLog` (11203) govern persistence under `mindfulHealthDailyLog`. A Today save copies signal fields, Mind Note may merge nonempty signal groups, and Reflection save can include both layers. Any of these can leave a partial day. A saved row proves neither complete coverage nor a final entry for that day.

### Water

- [Hydration controls](../../index.html#L215) and `bindEvents` (6478–84) increment `appState.waterMl` by 250, 500 or 750 ml or reset to zero. `Water_ml` is the saved water counter. Drink profiles, their free-text amounts and food moisture do not contribute. `Hydration_Support_Count` counts qualifying beverage entries. Neither it nor a displayed water status supplies missing millilitres.
- [getHydrationStatus and getHydrationBaseTarget](../../script.js#L8518), `getHydrationSignal` (9028) and `getAdaptiveHydrationTarget` (8634) have distinct jobs. Status is low through 750, rising above 750 through 1,500, balanced (`steady` signal) above 1,500 through 2,200, then enough. These include the current form’s initial zero. The fixed base is **2,000 ml**. No profile setting or personal water target enters that function. `rowHasLowOrModerateWaterCue` (9365) uses **0 < water ≤ 1,500** for earlier-log continuity.
- `getHydrationTierFromActivity` (8529) sets rough ranges in ml. Base 2,000–2,400, cognitive or qualifying score 2,400–2,800, outdoor 2,600–3,200, light sport 2,600–3,000, short quality sport 2,800–3,300, long run 3,200–4,000. Outdoor plus sport adjusts the bounds by 300 and 500, capped at 3,600 and 4,000. The adaptive cue has additional recovery, caffeine and long-run logic. [Overview hydrationComparison](../../js/livingOverviewEvidence.js#L126) withholds a range without sufficient activity/load context. A fixed-base comparison must be labeled separately. See [adaptive guidance intent](HYDRATION_ADAPTIVE_GUIDANCE.md).
- `normalizeLogRow` (11324) can turn missing values into zero. [projectRecord](../../js/livingOverviewEvidence.js#L202) treats zero water as ambiguous. Positive water supports a statement about the entry only. Even a small positive value can reflect incomplete logging. No field establishes actual total intake, hydration status or a deficit.

### Activity and load

[activityOptions](../../script.js#L3843) defines the following weights. `getActivityOptionByValue` resolves keys, canonical labels, legacy labels and translations. [calculateLoadScore](../../script.js#L8270) sums each selected entry’s points, with unknown entries contributing zero. `syncUI` (7059) updates the score and label. `Activities` contains pipe-separated selections. `Load_Score` and `Load_Level` are saved derivatives.

| Group | Keys and points |
|---|---|
| Work | officeWork 1, lightCodingAiAssist 1, outdoorWork 3, deepWork 2, dentalFocus 3, clinicalShift 3, photoshoot 3, marketWatch 2, otherMeaningfulWork 2.25 |
| Sports | badminton 3, heavyPingPong 3, easyRun 2, shortQualityRun 3, longRun 4, longWalk 2, otherPhysicalActivity 17/6 |
| Recovery | rest 0, lightRecoveryDay 1, legacy hidden lowSleep 2 |

- [Run inputs](../../index.html#L371), `normalizeRunDetail` (7885) and `getRunDetailSignal` (8983) support optional run type, km, duration in minutes from hours/minutes, sweat (blank, low, medium, high) and derived pace in `Run_Detail_JSON`. Categories encode some intensity distinctions. There is no general measured intensity or duration multiplier. A long run alone scores 4. Adding deep work reaches 6. Two work entries can also reach 6.
- `getLoadLevel` (8512) and `getRecoveryLoadSignal` (9830) use light <3, moderate 3 to <6 and high ≥6. Retain precision. `getLoadFeedback` (8715) prioritizes activity wording and considers heavy combinations or low sleep. `getEnergySleepSignal` (9990) considers sleep, energy and causes, including good energy alongside low sleep or high load. These are app interpretations. A high score measures neither physiological strain nor recovery, training volume, injury or overtraining.
- `isHighLoadRow` (12864) accepts a numeric threshold or certain saved high labels. Overview can use a high label alone and marks a high label with a usable lower score ambiguous. Its reverse check differs, as demonstrated in §10. Prefer the saved numeric zone with consistency checks over rescoring history. [Activity policy](MHB_INCLUSIVE_ACTIVITY_AND_LOAD_COVERAGE_V0_1.md) explains the general-choice means.

### Overall mind

[Buttons](../../index.html#L264) use Thai stored values, with translation keys at [1120](../../script.js#L1120), [2359](../../script.js#L2359) and [3598](../../script.js#L3598). `appState.selectedState.mind` becomes `Mind`. These are self-descriptions of the day. The separate `Mind_Note_Feeling` describes a note.

| Key | TH | EN | ZH | Current reading and proposed eligibility |
|---|---|---|---|---|
| very_heavy | หนักมาก | Very heavy | 很沉重 | Heavy, also pressure flag. Candidate only with privacy approval. |
| uneasy | ไม่สบายใจ | Uneasy | 不安 | Uneasy and worried flags. Same gate. |
| pressured | กดดัน | Pressured | 有压力 | Pressure flag. Same gate. |
| neutral | เฉย ๆ | Neutral | 一般 | Descriptive midpoint. Omit. |
| okay | พอไหว | Okay | 还可以 | Workable, positive branch. Omit. |
| feeling_good | รู้สึกดี | Feeling good | 感觉不错 | Overall positive branch. Omit. |
| relaxed | ผ่อนคลาย | Relaxed | 放松 | Relaxed, positive branch. Omit. |

`mindStateAliases` and [normalizeMindStateValue](../../script.js#L4062) accept translations and older Calm → Neutral, Worried → Uneasy, Scattered → Pressured equivalents across locales. Unknown text can pass through. Normalization on import can erase the original wording. Use “the entry shows” for a canonical label, never attribute a translated or remapped word as a verbatim quote. Withhold recognizably older ambiguous mappings pending review.

[getMindNoteSignal](../../script.js#L10071) combines some of these flags with note feeling and support. `getReminderFromSignals` (10123) considers combinations including positive mind with load. `rowHasPressureMindSignal` (8928) even searches note text. None is a direct substitute for an exact allowlist of overall `Mind`. No sentiment inference, spiritual ranking or present-state inference follows from a label. [Wording decision](MIND_STATE_WORDING_DECISION.md)

### Beverage sweetness

- [Drink form](../../index.html#L310), [drinkOptions](../../script.js#L3805), `getDrinkProfileFromForm` (8368) and `normalizeDrinkProfile` (8323) supply type, sweetness, caffeine, milk and free-text amount. Presets include “1 glass” and “1 bottle”. Blank amount defaults to “1 glass”. Plain water is excluded from the type picker. Defaults vary by type, including soda at none and sweet_drink at high. `legacyDrinksToProfiles` (8334) also supplies defaults. A saved level may have been prefilled. The record cannot establish deliberate selection or measured sugar.
- `Drink_Profile_JSON` is the structured source. `Drinks` is a summary. [getDrinkScores](../../script.js#L8378) adds one weight per profile, independent of amount. None / ไม่หวาน / 无糖 = 0, Low / หวานน้อย / 低 = 1, Normal / หวานปกติ / 正常 = 2, High / หวานมาก / 高 = 3. `Sugar_Score` sums points. `Sweet_Drinks_Count` counts entries worth ≥2. A label such as 无糖 cannot certify chemical composition.
- `getDrinkLoadSignal` (9051) uses ≥5 for `sugarHigh`. `getDrinkSweetnessInsight` (8398) uses any High or sum ≥5 for high sweetness, otherwise sum ≥2 or positive sweet count for moderate. Actual copy depends on soda, caffeine, recovery and activity branches. `rowHasHighSugarLoad` (12891) also accepts either high route. `rowHasDrinkLoadCue` (9398) includes caffeine, making it unsuitable here. [Sweetness policy](DRINK_SWEETNESS_INSIGHT.md)
- [drinkFields](../../js/livingOverviewEvidence.js#L159) checks profile attributes and saved score agreement. Its high flag can survive a conflict via a High entry. A single High scores 3. Normal + Normal + Low scores 5 with no High. These facts require different language. Neither supports grams, teaspoons, energy percentage, blood glucose or whole-diet claims.

## 3. External evidence review

The following sources support definitions and limits. No source reviewed validates any of the four MHB reminder triggers or the timing of a next-day prompt.

| Source, organization and date | Population, unit and supported finding | Applicability and limit |
|---|---|---|
| [Scientific Opinion on Dietary Reference Values for water](https://www.efsa.europa.eu/en/efsajournal/pub/1459), EFSA NDA Panel, 25 March 2010 | Adults at moderate temperature and physical activity. Adequate intake of total water is 2.0 L/day for women and 2.5 for men, including drinking water, all beverages and food moisture. | MHB records one component. The numerical overlap with 2,000 ml provides no individual plain-water threshold. |
| [Report Sets Dietary Intake Levels for Water, Salt, and Potassium To Maintain Health and Reduce Chronic Disease Risk](https://www.nationalacademies.org/news/report-sets-dietary-intake-levels-for-water-salt-and-potassium-to-maintain-health-and-reduce-chronic-disease-risk), US National Academies / Institute of Medicine, page dated 11 February 2004 (last update) | Healthy adults, general sedentary temperate conditions. Approximately 2.7 L/day for women and 3.7 for men, total food and beverage water. Activity and heat affect needs. | Different reference populations and methods. Do not choose one target, average references or infer a shortfall. The article gives an update date, separate original publication date unverified. |
| [กรมอนามัย เผย รายงานผู้เสียชีวิตจากความร้อน กว่า 38 ราย แนะ ประชาชนดูแลสุขภาพตนเอง](https://anamai.moph.go.th/th/news-anamai/43642), Thai Department of Health, 3 May 2024 (2567) | Public heat guidance includes regular drinking. Its 2 L/day or 8–10 glasses discussion specifically addresses mothers breastfeeding infants under six months. | Context and population matter. Neither this subgroup nor heat exposure is established by the water counter. Indexed official text and date were accessible, direct page retrieval failed. No general Thai cutoff adopted. |
| [WHO guidelines on physical activity and sedentary behaviour](https://www.who.int/publications/i/item/9789240015128), WHO, 25 November 2020, [adult recommendations](https://iris.who.int/bitstream/handle/10665/336656/9789240015128-eng.pdf#page=42) | Adults 18–64, weekly aerobic activity of 150–300 minutes moderate or 75–150 vigorous, or equivalent mix. | Duration, intensity and week differ from a daily sum of chips including work. No conversion to points, upper danger limit or rest rule. |
| [Recovery and Performance in Sport: Consensus Statement](https://pubmed.ncbi.nlm.nih.gov/29345524/), Kellmann et al., International Journal of Sports Physiology and Performance, February 2018, 13(2), 240–245 | Athlete training, competition, other demands and recovery. Responses vary between and within people. Qualitative consensus, no MHB units. | Supports caution about personal interpretation. Abstract reviewed. No basis to prescribe recovery or extend athlete findings to all users. |
| [Doing What Matters in Times of Stress: An Illustrated Guide](https://www.who.int/publications/i/item/9789240003927), WHO, 29 April 2020, [noticing and naming](https://iris.who.int/bitstream/handle/10665/331901/9789240011670-eng.pdf#page=112) | Anyone experiencing stress. Qualitative noticing and naming of feelings, without a points threshold. | Supports voluntary noticing as a communication principle. Does not validate the seven labels, select the three candidates, establish persistence or show that resurfacing a sensitive entry helps. |
| [WHO calls on countries to reduce sugars intake among adults and children](https://www.who.int/news/item/04-03-2015-who-calls-on-countries-to-reduce-sugars-intake-among-adults-and-children), WHO, 4 March 2015 | Adults and children, free sugars below 10% of total energy, further reduction below 5% conditional. Includes added sugars and sugars in honey, syrups, juices and concentrates. | MHB lacks free-sugar quantity, dependable servings and a whole-diet energy denominator. Beverage category points cannot establish dietary compliance. |

## 4. Evidence-to-input applicability

| Domain | General evidence | MHB heuristic | User declaration | Unsupported inference |
|---|---|---|---|---|
| Water | Total water and needs vary | Base, ranges and feedback bands | Counter increments | Intake completeness, dehydration, catch-up amount |
| Load | Weekly intensity minutes and individual recovery context | Sum of category points | Chosen activities, optional run details | Overtraining, fatigue, recovery readiness |
| Mind | Voluntary noticing | Descriptive flags | Overall day label | A diagnosis, risk score, spiritual progress or today’s feelings |
| Drinks | Whole-diet free sugars | Ordinal points per entry | Recorded profiles, potentially defaulted | Grams, excess sugar or dietary quality |

**Personal targets.** None of the four paths supplies an explicit user-set target. Profile name, address and closing preference concern communication. A target inferred from history, free text, locale or profile would exceed the evidence. Treat a future explicitly declared goal as a separate design decision with its own scope and provenance.

## 5. Candidate signal policy

All thresholds await review. W denotes water, L load, M overall mind and B beverage sweetness. Confidence below concerns the fidelity of the displayed observation. The usefulness of each prompt is untested. Each row links to exact proposed copy in §7.

| ID and required evidence | Candidate trigger and relation to existing rules | Allowed fact and suppression | Confidence and owner decision |
|---|---|---|---|
| W · a finite positive `Water_ml` | 0 < ml < 2,000 using the existing base. A narrower alternative is ≤1,500 using the earlier-log cue. No external plain-water requirement. | State saved ml and name the app comparison. Omit missing, zero, invalid or conflicting totals. Never use a status label, amount from drinks, estimated deficit or current-day need. | High for the number, lower for relevance near 2,000. Decide which comparison, if any, merits attention. |
| L · usable numeric `Load_Score`, consistent `Load_Level` if present | ≥6 using the stored zone. No activity-minutes conversion. | Say the score fell in the app’s high band. Suppress label-only, unsupported label, either direction of zone mismatch, conflicting scores or a plainly contradictory rest-only row. Do not re-score old activities or infer strain. | High for numeric band, limited for what produced it. Decide whether a numeric-only row is sufficient. |
| M · one exact current overall `Mind` value or exact current localized equivalent | Only very_heavy, uneasy or pressured. Existing flags inform the shortlist. No external classification. | If approved, display only the saved category, with neutral attribution. Omit unknown, mixed or disputed labels, visible ambiguous legacy aliases and note-only observations. Withhold the entire domain until privacy approval. | High for a recognizable stored value, uncertain for original intent after migration and user comfort. Decide whether even a chip may disclose it. |
| B · nonempty valid `Drink_Profile_JSON` with supported types and explicit recognized sweetness on every entry | Prefer any High entry, one existing insight route. For review only, consider an alternative aggregate rule ≥5 with a verified matching score. | State that a drink entry is marked High. Withhold missing attributes, unknown type, water-only profiles, labels alone, invalid JSON, conflicting profile sets or mismatched present score/count. Exclude caffeine as a proxy. No grams or total-diet claim. | High for stored level, lower for deliberate choice. Decide whether defaults are acceptable and whether to allow an aggregate-only route. |

For B, use non-water beverage profiles only. Withhold mixed profiles containing legacy water entries for the initial trial. Validate any supplied score and count as nonnegative integers using the §2 sum and count. Distinguish absent values from present zeros, even if an earlier import may have introduced those zeros. A positive score without supporting profiles is insufficient for this proposal. If the aggregate route is approved later, a sum of five made up of five Low entries could support “The recorded beverage sweetness points added up to 5” only. That is a poor reason to surface a warning. Recommend leaving this route off.

**Attention.** Use stable display order W, L, B, M for layout only. Evaluate independently, once per domain. A sole eligible domain uses its single observation. With two or more, show one dated sentence with up to two short facts and one optional question. List every approved eligible domain once in the detail view. For three or four, use the neutral multi-topic summary in §7 and show all facts on expansion, avoiding arbitrary omission. No points across domains, ordering by severity, visual escalation, trend, causal connector or “all clear”. Omitted domains contribute nothing, including to the number of indicators.

## 6. Temporal evidence contract

1. **Anchor.** Read the effective selected recording date `D = appState.date` after the existing date controller resolves it. Let T be [localCalendarDate](../../script.js#L4024) at display time. Require strict round-trip calendar strings via `isValidRecordingDate` (11403). Suppress invalid or future D, even if its predecessor happens to be T. During an unresolved rollover decision, hide stale content. The layer never selects dates or prompts for a decision.
2. **Subtract one calendar day.** Treat D as a local date label. Construct its UTC-noon calendar representation, decrement the UTC day by one and read back the calendar label Y. Validate Y < D and Y ≤ T. UTC here performs arithmetic on labels. Avoid subtracting 24 hours from the device clock, deriving today from UTC, or shifting imported dates by timezone. [formatPeriodDate](../../script.js#L6845) already localizes a label using UTC. Display Y explicitly. Use “yesterday” only with D = T. For historical D say “the day before [D]” and show Y. Replace “today” with “the selected day” or omit the invitation.
3. **Read one snapshot.** [getDailyLogStorageState](../../script.js#L11188) delegates to [inspect](../../js/dailyLogStorageIntegrity.js#L2). Use only `ok` rows from the saved log. Missing, unavailable or malformed storage clears the surface. Keep existing storage error handling. From the snapshot inspect dates first, selecting **all** rows with valid exact `Date === Y`, preserving original indices. Skip invalid/future dates. No nearest record, previous three, draft, chart, workbook reread or generated prose. No match means no strip.
4. **Project only needed fields.** Keep missing, invalid, ambiguous, observed and derived states distinct. Follow [O2-A](MHB_LIVING_OVERVIEW_EVIDENCE_FOUNDATION_V0_1.md) and [number](../../js/livingOverviewEvidence.js#L62) for finite nonnegative numbers or strict decimal strings. Reject booleans, blank coercion, units embedded in values, negatives and non-finite values. Water zero is ambiguous. Load zero with recorded rest can be valid and ineligible. Preserve actual precision for comparisons. Avoid rounding a below-base value into a displayed 2,000. No inferred per-day completeness.
5. **Resolve duplicates by field.** Follow [summarize](../../js/livingOverviewEvidence.js#L292) for agreement, conflict and dependent exclusions. Compare normalized values, including exact score before banding. Identical duplicates yield one fact with all supporting indices. A missing field casts no vote. Contradictory usable values suppress that domain even if both would trigger. For this unsolicited surface, also suppress a domain with present invalid or ambiguous competing evidence. This is stricter than O2-A’s usable-only grouping. Never sum water, merge drink arrays, infer a latest writer or combine a profile on one row with a score on another to repair it. For B compare full sorted type/level pairs with multiplicity and validate each row independently. A disagreement in a dependent source blocks its flag. Independent domains can survive with separate row references. They describe a date, never a joint event.
6. **Recheck before display.** Bind transient facts to D, Y and source indices in the current snapshot. Re-read and compare source identity before presenting stale asynchronous work or expanded details. Discard on mismatch and evaluate the latest confirmed state. Do not retain a second log, note content or snapshot in storage. Ignore `Reflection_Text`, roots, `Tomorrow_Focus`, `NuTuenSai_Reminder`, practice, personal notes and narrative summaries.

### Refresh and lifecycle

| Event | Proposed behavior and existing boundary |
|---|---|
| Enter Reflection, change D, clear or restore current form | Re-evaluate from the effective date and saved Y only. `setActiveView` (6808), `setRecordingDate` (6169) and `restoreCurrentFormFromDailyLog` (11096) own navigation and restoration. Unsaved edits never become Y evidence. |
| Midnight, resume, tab visibility, pageshow, time zone change | Re-read local T and resolved D on visible entry and resume. Respect `refreshRecordingDate` (6230), pinned days and unsaved-draft protection. On a visible date transition hide the old strip before refreshing. Do not call save or switch dates from GYC. Existing hooks at 4285–4300 differ by event. A future visible-midnight check must coordinate with the date owner. |
| Successful save for D, edit to Y, older-date correction or deletion | Re-read persisted rows after readback. A D-only save cannot supply Y. A changed Y replaces or removes its fact. A prior date outside Y has no effect. A same-date save targets the first matching row (11562), so check all surviving duplicates again. A failed or cancelled write supplies no new evidence. |
| Confirmed import, log replacement/clear, other tab | Re-evaluate after a successful `setDailyLog` or clear, on relevant storage events including clear, and on return to Reflection. Same-tab writers need their own refresh. `importMasterExcel` (14631), `validateDailyLogImportNumbers` (14599) and `normalizeExcelDate` (11390) handle import. Use the resulting saved rows only. Import validation alone does not establish domain eligibility. Unknown prior normalization remains unknown. |
| Generate, save or clear Daily, root/language/theme/Profile change | The strip has no generation, editing or save action. Re-localize the same facts on language changes. Theme affects styling. A changed root or closing preference never selects facts. Opening details cannot change provenance, Orb state, stored text or Overview cache. |

**Existing overlap.** [buildSignals and getPreviousLogContext](../../script.js#L8738) already use up to three earlier rows, potentially separated by gaps. `buildContinuitySignals` (8829) and `buildLowDataNuTuenSaiReflection` → `getPreviousLogContinuityCue` (9330–64) can reference prior load, water, sleep, mind or drinks. Do not call them for Y, rewrite their priority or suppress their generated paragraphs. Repetition is possible on sparse days. Test this explicitly before release. A frozen Daily reading can therefore describe older context after Y is corrected. Date and source labeling distinguish the live strip from the generated result.

[D-R1 / D-R1.1](MHB_DAILY_REFLECTION_INVALIDATION_V0_1.md) and [D-R2](MHB_READ_ONLY_REFLECTION_CONTRACT_V0_1.md) govern `dailyReflectionSource` (6116), `reflectionSourceChanged` (6131), `generateReflectionWithPulse` (10164) and `updateReflectionPreview` (7650). Keep Y outside the grouped source, display, dated draft, full saved reading and invalidation tests. Existing relevant source saves retain their own effects. Composer integration requires a separate decision.

## 7. NuTuenSai communication matrix

**Design examples only.** Use [CCA guidance](MHB_LIVING_OVERVIEW_EVIDENCE_TIMEFRAME_CONTRACT_V0_1.md#L157) and [Root-Based Reflection](ROOT_BASED_REFLECTION_WEIGHTING.md#L23). Each factual clause resolves to a saved observation. Any comparison names its app basis. One optional question follows. Omit an invitation if it would become repetitive. The selected Reflection root retains its own attention policy. Preserve human interpretation and agency.

### Single observations

Each single observation assumes Y = 26 December 2026 and D = local today, 27 December 2026. Put the localized source date alongside the message. For M the example assumes separate approval.

| Signal | Thai | English | 简体中文 |
|---|---|---|---|
| W | เมื่อวานบันทึกน้ำไว้ 1,500 มล. ต่ำกว่าค่าอ้างอิงของแอปที่ 2,000 มล. วันนี้ถ้าอยากลองสังเกต ดื่มน้ำช่วงไหนสะดวกบ้างคะ | Yesterday’s log shows 1,500 ml of water, below the app’s 2,000 ml reference. If you like, notice when it’s convenient to drink water today. | 昨天记录的饮水量为 1,500 毫升，低于应用的参考值 2,000 毫升。如果愿意，今天可以留意什么时候喝水比较方便。 |
| L | เมื่อวานคะแนนกิจกรรมอยู่ที่ 6 คะแนน อยู่ในช่วงโหลดสูงของแอป วันนี้ถ้าอยากสังเกต ร่างกายรู้สึกอย่างไรบ้างคะ | Yesterday’s activity score was 6, in the app’s high load range. How does your body feel today, if you’d like to check in? | 昨天的活动得分为 6，属于应用的高负荷区间。如果愿意，可以留意一下今天身体感觉如何。 |
| M | เมื่อวานในช่องใจโดยรวมบันทึกไว้ว่า “กดดัน” ถ้าอยากแวะดู วันนี้ใจเป็นอย่างไรบ้างคะ | Yesterday’s overall mind entry reads “Pressured”. If you’d like to pause, how do you feel today? | 昨天的整体心情记录为“有压力”。如果愿意，看看今天的感受如何。 |
| B | เมื่อวานมีรายการเครื่องดื่มที่บันทึกระดับ “หวานมาก” วันนี้ถ้าอยากสังเกต รสหวานแบบไหนที่ชอบคะ | Yesterday’s log includes a drink marked “High” for sweetness. If you like, notice what sweetness you prefer today. | 昨天有一条饮品记录的甜度标为“高”。如果愿意，今天可以留意自己喜欢怎样的甜度。 |

### Suppression and prohibited copy

“Silent” means omit the domain in TH, EN and ZH, including its icon, details and invitation. If nothing remains, show nothing. The final column contains rejected examples for language review.

| Signal | Missing → silent | Ambiguous → silent | Avoid in TH / EN / ZH |
|---|---|---|---|
| W | No water field | Zero, 1,000 vs 1,500 ml | เมื่อวานขาดน้ำ วันนี้ต้องดื่มชดเชย / You were dehydrated. Catch up today. / 昨天脱水了，今天必须补足。 |
| L | No numeric score | Score 4 with High Load, or 6 with Light Load | ร่างกายยังฟื้นไม่พอ ต้องพัก / You haven’t recovered. You must rest. / 你还没恢复，必须休息。 |
| M | Note feeling only | Two different labels, free text or uncertain alias | วันนี้ก็ยังเครียดอยู่แน่ ๆ / You’re definitely still stressed. / 你今天肯定还很焦虑。 |
| B | Summary or total only | Incomplete JSON or conflicting score | เมื่อวานกินน้ำตาลเกินกำหนด / You exceeded your daily sugar limit. / 昨天摄入的糖超标了。 |

### Integrated examples

| Case | Thai | English | 简体中文 |
|---|---|---|---|
| W + L | เมื่อวานบันทึกน้ำไว้ 1,500 มล. และคะแนนกิจกรรมอยู่ในช่วงโหลดสูงของแอป วันนี้อยากสังเกตอะไรเป็นพิเศษไหมคะ | Yesterday’s log shows 1,500 ml of water and an activity score in the app’s high range. Anything you’d like to notice today? | 昨天记录了 1,500 毫升饮水，活动得分在应用的高负荷区间。今天有什么想留意的吗？ |
| W + L + B | เมื่อวานมีบันทึกเรื่องน้ำ กิจกรรม และความหวานของเครื่องดื่ม ถ้าอยากดูต่อ เลือกเรื่องที่สนใจได้เลยค่ะ | Yesterday’s log includes water, activity and drink sweetness. You can revisit whichever interests you. | 昨天记录了饮水、活动和饮品甜度。可以只看看自己感兴趣的部分。 |
| Historical D, 12 Dec | วันก่อนวันที่เลือก (11 ธ.ค.) บันทึกน้ำไว้ 1,500 มล. | The day before the selected date, 11 Dec, has 1,500 ml of water logged. | 所选日期的前一天（12 月 11 日）记录了 1,500 毫升饮水。 |

For four approved domains add “ใจโดยรวม / overall mind / 整体心情” to the neutral list. Avoid suggesting that one explains another. Put any omitted reference in details, for example “ค่าอ้างอิงพื้นฐานของแอป / App base reference / 应用基础参考值 · 2,000 ml”. Historical variants always include a full dated header. Never place untrusted saved strings into template HTML.

**Address and tone.** Prefer neutral, pronoun-light copy. A Thai named address could feel familiar, but repeating a name beside sensitive information increases exposure and duplicates the greeting. If authorized later, use only a confirmed saved name through `formatUserAddress` (4793) and the existing senior_name, polite_name or name_only style, once. Omit an absent name. [U3.3-B](MHB_REFLECTION_TONE_PREVIEW_SCOPE_CLARITY_V0_1.md) gives `preferredTone` a closing-only meaning for Thai Daily and Overview. Applying it here might sound consistent but would add an unrequested sign-off and change what Profile promises. Keep the strip independent in all locales. Never read dormant context or infer preference from the observations.

## 8. UX wireframes and placement recommendation

**Source placement.** [index.html](../../index.html#L96) places shared `#saveStatus` before view panels. Persistent `#dailySaveStatus` is inside Today’s Living Balance (140), rendered by `updateDailySaveStatus` (11010). There is no equivalent persistent row inside Reflection. Interpret “below status” as the first child of [the Reflection panel](../../index.html#L667), before its heading and outside `#reflectionPreview` and the Orb’s live region. Leave the shared status where it is. Avoid copying Today’s status into Reflection or adding the strip to Today.

| Option | Useful properties | Cost |
|---|---|---|
| A · Inline strip with one optional source disclosure | Date, small icons with text and one message visible together. One interaction reveals supporting facts. | A long translation can wrap. Keep the invitation optional and allow growth. |
| B · Collapsible glass card with chips | Can conceal detail, especially a sensitive label. More room to distinguish level from score. | More prominent and one more decision before understanding the observation. Even closed chips can disclose topics. |

**Choose A.** Use the existing glass surface, one line of date and topic indicators followed by a short message. Optional native disclosure for the saved value, units, applicable app rule and “recorded amounts may be partial”. For multiple domains expose each accepted fact in the same disclosure. Decorative icons match the [Living Balance legend](../../index.html#L131) and have visible localized text. No colored severity scale or count badge. Keep keyboard focus visible, controls touch-sized, content readable at zoom, and text free to wrap. Keep the disclosure closed on a new date or changed source. Avoid live re-announcements on focus or resume. Scope all state to the visible view.

### Proposed layouts, schematic only

Light uses translucent cool blue with dark ink. Dark uses translucent indigo with pale lavender text. Both use the same hierarchy, visible text labels and subtle border. Arrows below represent disclosure controls. The status line denotes the existing shared message when present. The bracketed chips are descriptive, without separate actions.

**A · Mobile, 390 px light, one eligible signal**

```text
[existing save status]
╭───────────────────────────────────╮
│ Yesterday · 26 Dec 2026           │
│ 💧 Water                  ▸ Source │
│ 1,500 ml logged, below the app’s  │
│ 2,000 ml reference.               │
│ When is water convenient today?   │
╰───────────────────────────────────╯
Reflection
[Focus                            ▾]
                ◯
```

**A · Mobile, 390 px dark, multiple signals with details open**

```text
[existing save status]
╭───────────────────────────────────╮
│ Yesterday · 26 Dec 2026           │
│ 💧 Water   ↗ Activity    ▾ Source  │
│ 1,500 ml logged. Activity score   │
│ in the app’s high range.          │
│ Anything to notice today?         │
│ ───────────────────────────────── │
│ Daily Log · 26 Dec 2026           │
│ Water 1,500 ml · app base 2,000 ml│
│ Load 6 · app high band starts at 6│
│ Entries may cover part of the day.│
╰───────────────────────────────────╯
Reflection
[Focus ▾]        ◯
```

**A · Desktop, 1280 px, centered at the existing reading width**

```text
Light   [existing save status]
    ╭────────────────────────────────────────────────────────────────────────╮
    │ Yesterday · 26 Dec 2026    💧 Water   ↗ Activity   ☕ Drinks   ▸ Source │
    │ Water, activity and drink sweetness were logged. Review any you like. │
    ╰────────────────────────────────────────────────────────────────────────╯
    Reflection     [Focus ▾]                         ◯

Dark    [existing save status]
    ╭────────────────────────────────────────────────────────────────────────╮
    │ Yesterday · 26 Dec 2026                          ☕ Drinks    ▸ Source │
    │ A drink was marked “High” for sweetness.                              │
    ╰────────────────────────────────────────────────────────────────────────╯
    Reflection     [Focus ▾]                         ◯
```

**A · No qualifying signals and missing yesterday, both themes**

```text
                Mobile both themes               Desktop both themes
No match        [existing save status]   [existing save status]
                Reflection               Reflection   [Focus ▾]   ◯
                [Focus ▾]   ◯

Missing Y       [existing save status]   [existing save status]
                Reflection               Reflection   [Focus ▾]   ◯
                [Focus ▾]   ◯
```

Both states omit the component, margin, disclosure, placeholder and accessibility node. If the shared status is empty, the ordinary heading leads directly.

**B · Alternative, both themes**

```text
Mobile closed                        Desktop open
╭──────────────────────────────╮     ╭─────────────────────────────────────────╮
│ ▸ Yesterday · 26 Dec 2026    │     │ ▾ Yesterday · 26 Dec 2026               │
│ [💧 Water] [↗ Activity]      │     │ [💧 Water] [↗ Activity]                 │
╰──────────────────────────────╯     │ 1,500 ml logged. Load 6 in high band.   │
Reflection   [Focus ▾]  ◯            │ App references · 2,000 ml and ≥6 points │
                                     ╰─────────────────────────────────────────╯
                                     Reflection        [Focus ▾]       ◯
```

Wireframes abbreviate the §7 copy for layout. Neither variant uses a modal, warning banner, push, forced acknowledgment, navigation badge or repeated dashboard reminder. Theme colors, wrapping, zoom, reading order and screen-reader behavior need prototype testing.

## 9. Architecture proposal

| Responsibility | Input → output | Reuse and constraints |
|---|---|---|
| Saved yesterday record | Resolved D, local T, inspected saved log → Y and exact rows with original indices | Use existing date validator and read-only storage inspection. A single pass over dates is sufficient. `getTodayRawDailyLogRow` (6022) is unsuitable for multiple rows. |
| Evidence eligibility | Exact rows → field states, typed values, supporting indices and exclusion reasons | Reuse O2-A semantics. `selectSavedRecords` with all and a strict Y filter is possible but sorts history. The full `buildLivingOverviewEvidence` (464) projects unrelated fields and computes relationships. Its field helpers are private. Prefer a minimal projection or separately reviewed extraction with parity tests. |
| Context signal evaluation | Eligible fields → independent fact IDs, values, units, optional reference ID | Use the fixed base helper and tested boundaries. Avoid current-form defaults, translated comparisons and historical score recalculation. Reject profile default filling. |
| Attention and aggregation | Valid fact IDs → one ordered set and optional invitation | One per domain. Keep row links per fact. No cross-domain interpretation, focus selection or root weights. |
| NuTuenSai communication | Fact set, locale and date mode → localized clauses and source labels | Fixed templates, approved labels only, localized numbers and calendar. No LLM, external calls, inferred profile or user text interpolation. |
| Read-only surface | Latest snapshot and clauses → optional strip | Show or remove atomically. No write, storage key, session acknowledgment, personal analytics, export field or new dependency. |

Keep ephemeral evidence limited to date, domain, contributing field names, row indices, typed fact, unit, applicable reference and reason for exclusion. Discard ignored content. A supporting row index only has meaning inside its current snapshot. Keep excluded facts out of markup, assistive descriptions and production logs. Re-rendering one source must be deterministic and idempotent. Treat source rows as immutable.

[Root policy](../../js/config/reflectionRootMatrix.js#L183), `composeRootAwareReflection`, Daily source signatures and Overview selection keep their current contracts. Never use generated text to infer whether a reminder is needed. If content feels duplicated, evaluate placement or visibility with users before considering any Composer change.

## 10. Synthetic acceptance scenarios

### Checks performed against existing code

Started clean on main tracking origin/main at `49899ea`, v2.5 — Back to Balance, shell v0.1.20, active notice `living-overview-introduction`. The full Node suite passed **192/192**. Focused tests passed **142/142**, included in that total. Neither run skipped a test.

```sh
node --test tests/dailyReflectionInvalidation.test.js tests/dailyLogPersistenceIntegrity.test.js tests/inclusiveActivity.test.js tests/drinkReflectionAcknowledgement.test.js tests/livingOverview*.test.js tests/profileCapabilityAlignment.test.js tests/postS4*.test.js tests/livingBalance.test.js
node --test tests/*.test.js tests/*.test.mjs
```

Ad hoc Node probes used [syntheticApp](../../tests/helpers/syntheticApp.js) with an empty synthetic log and the actual Overview evidence module. The synthetic storage write list stayed empty. These reproduce current helper behavior.

| Probe | Observed at baseline |
|---|---|
| Water 750, 751, 1,500, 1,501, 1,800, 2,000, 2,200, 2,201 | Low, rising, rising, balanced, balanced, balanced, balanced, enough. Base returned 2,000. |
| longRun + deepWork and score boundaries | 6 High Load. 5.99 Moderate Load. 2.99 Light Load. |
| High tea with “1 glass” then “2 bottles” | Both scored 3. Normal + Normal + Low tea scored 5 with sweet count 2. |
| Prior log on Dec 20 only for Dec 27, alias Scattered | `getPreviousLogContext` returned Dec 20. `normalizeLogRow` mapped Scattered to กดดัน. |
| Same-date water 0, 1,250 and 1,750 | Zero ambiguous. O2-A excluded that date’s water with conflicting_values. |
| Load 6 with Light Load, High tea profile with saved score 1 | O2-A highLoad true and highSugar true. Sugar score itself ambiguous with profile_score_mismatch. GYC proposes stricter suppression in both cases. |

### Proposed acceptance tests, pending implementation

| Synthetic setup | Required outcome |
|---|---|
| D Jan 1 2027, Mar 1 2028, Mar 1 2027 | Y Dec 31 2026, Feb 29 2028, Feb 28 2027 respectively, with exact matches only. |
| DST spring/fall, timezone switch, pinned historical date, unsaved rollover | Calendar predecessor survives 23/25-hour days. Refresh against resolved D. Historical date copy replaces today language. Pending decision hides stale context. |
| Invalid D, future D, future row, row from D, D−2 only or deleted Y | No fallback. Only a valid Y can contribute. |
| Unreadable, malformed, absent log, valid Y with no triggers | Remove the component and old accessible content. Existing storage errors retain their own handling. |
| Water blank, zero, negative, 1,500, 1,999, 2,000, 2,001 | First three suppressed. Next two eligible under broad W. Last two excluded. Under narrower W only 1,500 qualifies. |
| Water recorded twice identically, two different below-base entries, a partial row with only load | Agree once. Conflict suppresses W. Evaluate L independently without combining observations into a causal claim. |
| Score 5.99, 6, 6.01, high label alone, mismatched label, rest-only with high score | Only consistent numeric 6 and 6.01 qualify. Two work activities must never become a claim about exercise. |
| All seven localized Mind values, ambiguous legacy word, note text only, feeling only | M off until agreed. If enabled, only three exact current difficult-state categories qualify. Never inspect free text. |
| High tea score 3 and count 1, Normal + Normal + Low score 5, soda with none, missing sweetness, score mismatch | Only the first yields a High-level fact in the recommended policy. Count versus volume never changes the meaning. |
| All domains, conflicting drinks, then all missing | One message. Drop B only on conflict. Clear when no facts remain. No severity or all-clear statement. |
| Draft edit, confirmed or cancelled import, cross-tab replacement, same-day save, prior-day correction, deletion while details open | Use latest confirmed Y only. Remove stale details. Preserve frozen reading even if a historical edit changes the strip. |
| Generate Daily, change root or closing, reload, open strip, save relevant changed source | Zero extra generation calls or writes from the strip. Identical full text, compact display and provenance through reload until normal invalidation. Unrelated saved rows, Excel columns and Overview behavior preserved. |
| All locales, light/dark, 320/390/1280 px, zoom, long labels, keyboard, assistive technology | Source date visible, no overflow, no badge or extra focus stop when absent. Test named and unnamed profiles, every tone, sparse-day repetition and privacy on shared screens. |

## 11. Safety boundaries and limitations

MHB offers self-care awareness. A day’s entry cannot establish physiological need, current emotional state, readiness, dietary compliance or a causal relationship. No ranking, diagnosis, pressure to compensate, unsolicited treatment, spiritual assessment or reassurance from silence. No expansion of Signal Engine, Overview, Daily Log, Excel or Profile permissions.

This review used source code, existing synthetic tests, targeted probes and public references. No personal records, workbook template or live browser storage were examined. The proposed component has no running implementation. Its thresholds, notification burden, privacy acceptability, translations, accessibility and medical safety have not undergone user or clinical validation. The Thai agency page was accessible through indexed excerpts only. Sport evidence was reviewed at abstract level. Literature review was targeted, without a systematic evidence search. Logged data cannot recover entries never made, distinguish defaults from deliberate choices or reconstruct values lost in prior normalization.

**Release communication.** Internal Patch under the [protocol](../MHB_RELEASE_COMMUNICATION_PROTOCOL.md). Documentation only, with no user action or user-facing change. No announcement recommended. Current TH/EN/ZH notice `living-overview-introduction`, product v2.5 and shell v0.1.20 retain their existing identities. Reassess when a surface is implemented.

## 12. Human Owner decisions required

1. Choose W below 2,000 explicitly labeled as base, the narrower 1,500 continuity cue, or omit W pending user testing. In particular review 1,800 and 1,999 ml against the existing balanced wording.
2. Accept high numeric L at 6 with symmetric contradiction checks, or require corroborating activities. Decide how to treat legacy label-only rows.
3. Decide whether resurfacing overall mind is welcome at all, especially on shared screens. Review each label and translation, historical aliases, explicit opt-in versus omission and whether a collapsed topic itself discloses too much.
4. Decide whether saved drink levels with possible defaults are adequate. Prefer High-level evidence alone. Keep aggregate wording and score-only rows out until separately justified.
5. Approve or revise the stricter duplicate rules, historical-date phrasing, maximum two inline facts, order, disclosure and neutral voice. Review repetition alongside sparse Daily readings. Confirm placement relative to shared status.
6. Review the proposed Thai, English and Chinese language with NuTuenSai. Any use of Profile tone, changes to the Composer, or new preferences need separate scope and approval.

## 13. Recommended implementation slices

- **GYC-B · Low to moderate complexity.** After policy approval, build an isolated, read-only evaluation of dates, duplicates and water and load facts with synthetic tests only. Include disputed examples and date rollover before UI work. Stop for review of the exact emitted facts and suppression reasons.
- **GYC-C · Moderate complexity.** Prototype A on Reflection only with localized copy and source disclosure. Verify save/import/resume behavior, zero side effects, existing generation counts and unchanged historical text. Compare sparse and populated days on phones and desktop in both themes. Require device and assistive-technology checks before release.
- **Later, separately gated.** Add B only after the default/score decision. M requires a privacy and wording review of its own. Evaluate whether the strip helps people remember or creates pressure before extending coverage.

The principal engineering work is handling uncertain historical rows and refreshing reliably without coupling the two readings. Human Owner and NuTuenSai review precedes implementation.
