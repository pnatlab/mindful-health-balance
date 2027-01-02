# Human Language & Meaning Alignment v0.1

## Round A · Language audit and communication design

**Decision for review.** Keep Daily and Living Overview as separate readers. Give them a common editorial rule. Name the observation, identify who supplied it, and put the limitation next to the claim it qualifies. Use the existing Overview disclosure to explain how a comparison was made. Start with Thai sentence construction and the hydration comparison. Both have reproducible issues. Preserve the original language of saved readings.

### Baseline and evidence

Clean main, tracking ref and live main all matched `cf4fa729388b247285318065785c686c1370e2a9`. GitHub Pages run 36 succeeded. Public index.html, script.js, style.css, sw.js, js/livingOverviewEvidence.js and js/livingOverviewReflection.js matched the committed blobs byte for byte. Product v2.6.6 — In Tune with Life, shell v0.1.39, notice `v2-6-4-care-and-clarity`. Observation & Stabilization. Node regression 356/356, zero failures, skips, cancellations or todos.

The January 2, 2027 iPhone observations supplied two questions. Why did a name run into คะ, and what did “1 of 5” mean in a seven-date reading? The examples below use synthetic inputs, including the requested sample names. No private records were inspected. The exact source record, selected tone and root for the phone observations remain unknown.

The audit followed the [profile bridge](USER_INTENTION_ALIGNMENT_BRIDGE.md), [integrity foundation](MHB_REFLECTION_INTEGRITY_FOUNDATION_V0_1.md), [semantic plan](MHB_SEMANTIC_REFLECTION_ENGINE_V0_1.md), [temporal policy](MHB_TEMPORAL_REFLECTION_INTELLIGENCE_V0_1.md), [communication](MHB_CONTEXTUAL_COMMUNICATION_INTELLIGENCE_V0_1.md), [voice](MHB_NUTUENSAI_VOICE_AND_RELEASE_ALIGNMENT_V0_1.md), [hydration foundation](MHB_HYDRATION_FOUNDATION_AND_AUTO_REFLECTION_REBALANCING_V0_1.md), [Overview selection amendment](MHB_LIVING_OVERVIEW_EVIDENCE_TIMEFRAME_CONTRACT_V0_1.md), [evidence](MHB_LIVING_OVERVIEW_EVIDENCE_FOUNDATION_V0_1.md) and [composer](MHB_LIVING_OVERVIEW_PERIOD_REFLECTION_COMPOSER_V0_1.md). The older closing-only tone description and original calendar-window proposal are historical. The implementation below governs current behavior.

## Where meaning becomes language

| Responsibility | Daily Reflection | Living Overview |
|---|---|---|
| Input and owner | Current form at selected date, including unsaved edits. Explicit Orb captures date, local perspective, requested root and grouped source snapshot. | Saved raw Daily Log only. refreshPeriod binds log bytes, limit, focus, local reference date, language and normalized profile. |
| Admission and derivation | buildSignals and admitReflectionEvidence validate measurements and choices. dailyReflectionFacts turns them into observations. Zero water is withheld, zero sleep can be recorded. Contradictory sleep hours and category pause the sleep claim. | selectSavedRecords, projectRecord and summarize retain record and date bases separately. Raw missing, invalid, ambiguous, derived and explicit-zero states matter. |
| Relevance and uncertainty | planDailyReflection uses the requested root or first eligible Auto rule. Sleep with uncertain energy precedes expressed need. Auto can include water and recognized drink count alongside focus. Practice stays manual. A sparse current Auto can mention a prior topic from up to three earlier rows after duplicate filtering. GYC remains a separate consented surface. | pickThemes ranks eligible dates, fewer conflicts then stable anchor order. Manual focus restricts the domain. Auto can add a second theme supported on multiple dates. contextFor can take that slot. Explicit focus can use a qualifying exploratory relationship. |
| Time and voice | frameDailyReflection selects soFar, alongside, review, open or dated. expressDailyPlan uses dailyCopy, dailyOption, dailySentences, localized number formatting and Thai dailyVoice. | composePeriodReflection uses its own localized labels, describe, contextFor, relationshipText and thaiStyle. Period dates describe the selected records. There is no Daily clock framing. |
| Presentation and explanation | generateReflectionWithPulse freezes one signed reading. The renderer reveals intact paragraphs. The root explanation describes intention. The alignment panel and Save status describe source and retention. | #periodText displays composed text and #periodInvitation holds an optional question. #periodEvidence opens periodEvidenceLines. Field Review has a separate selection and record basis. |
| Persistence | Save checks the source and resulting record. Daily Log and Excel retain exact words and generation-bound root fields. Draft provenance carries the snapshot. | periodReading is transient. Changes to selection, source or personalization can retire it. It creates no saved daily choice. |

Runtime anchors in [script.js](../../script.js#L8719) include buildSignals, [planDailyReflection](../../script.js#L5111), [expressDailyPlan](../../script.js#L5497), [generation](../../script.js#L9305) and [Overview UI](../../script.js#L6752). Overview uses [evidence](../../js/livingOverviewEvidence.js#L126) and [composition](../../js/livingOverviewReflection.js#L267). Shared inputs include profile normalization and the saved log. Thai address assembly and tone expression are independent. Today greeting and Profile address preview use formatUserAddress. The fixed 500 ml tone preview calls the Daily renderer with an empty address and separately shows the Overview closing. It cannot reveal a name-particle collision.

New Reminder and Tomorrow Focus cells are empty. Earlier guidance is labelled and preserved. The independent NuTuenSai note, root hints and Today hydration feedback have different purposes. A Thai hint such as “สิ่งที่พี่เลือกบันทึกเกี่ยวกับใจ” can still imply senior address even with a polite or name-only profile. Review generic hints separately. No rewriting of legacy text, user quotations or saved signatures.

## A · Addressing and grammar

[Profile controls](../../index.html#L611) expose senior_name, polite_name and name_only. The empty tone value means Default. Name edges are trimmed and internal spaces retained. Legacy sibling, formal and name map to those three choices. Legacy custom maps to senior_name. customAddressStyle is normalized as text but has no active address control or renderer. Unrecognized styles default to senior_name. Without a name, Daily returns พี่ even for polite or name-only. Overview omits the opening. Today omits the name. There is no selectable neutral mode.

The cause is [thaiDailyLead](../../script.js#L4712). It appends คะ directly to the complete address in Default and Gentle. The other four tones append a space. Thai text, Latin text, mixed names and internal spaces all take the same path. Default daytime adds หนูเห็นว่า. Gentle daytime omits that lead. The latter reproduces the two supplied openings exactly. This establishes a possible path. The phone’s actual preference is unknown. The water template supplies the closing ค่ะ. Overview independently prefixes the name and a space, then optionally adds a closing.

**Proposed policy.** Separate the address from the sentence role. Use a standalone vocative once, such as “พี่ Toon คะ” or “คุณ เมฆ คะ”, before a new thought. For a sentence subject use “วันนี้พี่ Toon บันทึก…” with a statement ending ค่ะ. Reserve คะ for questions or direct calls and นะคะ for a soft invitation or acknowledgment. Keep a single natural particle at the relevant boundary. Use หนู sparingly to identify what NuTuenSai sees in the record. Keep the note writer's voice intact. Avoid repeated names, repeated วันนี้ and multiple courtesy endings in one thought. A name-only choice gains no title. Never infer status or gender from script, spelling or tone. Preserve the person's internal spacing. Do not globally replace particles or edit quoted text.

**Owner decision.** Choose between retaining the documented unnamed พี่ fallback and using a neutral sentence without a vocative. Recommend neutral wording when a name is absent, especially for polite and name-only. Review legacy custom separately. Do not silently activate stored free text or change the mapping in a wording patch. Keep Thai personalization scoped to Thai.

### Address comparisons

The following are exact first paragraphs from the same Gentle daytime Auto fixture. The common second paragraph is “สำหรับ “กาแฟดำ” เลือกคาเฟอีน “กลาง” และ ความหวาน “ไม่หวาน” ไว้ค่ะ 🩵”. The proposed lines retain the separate beverage entry. The unchanged second paragraph can be refined independently.

| Profile | Current opening | Proposed opening |
|---|---|---|
| No profile | พี่คะ บันทึกน้ำไว้ 1,000 มล. และแยกบันทึกเครื่องดื่มไว้ 1 รายการค่ะ | บันทึกน้ำไว้ 1,000 มล. และมีบันทึกเครื่องดื่มแยกอีก 1 รายการค่ะ |
| Blank profile | พี่คะ บันทึกน้ำไว้ 1,000 มล. และแยกบันทึกเครื่องดื่มไว้ 1 รายการค่ะ | บันทึกน้ำไว้ 1,000 มล. และมีบันทึกเครื่องดื่มแยกอีก 1 รายการค่ะ |
| Senior · Latin | พี่ pnatคะ บันทึกน้ำไว้ 1,000 มล. และแยกบันทึกเครื่องดื่มไว้ 1 รายการค่ะ | พี่ pnat คะ บันทึกน้ำไว้ 1,000 มล. และมีบันทึกเครื่องดื่มแยกอีก 1 รายการค่ะ |
| Senior · Latin | พี่ Toonคะ บันทึกน้ำไว้ 1,000 มล. และแยกบันทึกเครื่องดื่มไว้ 1 รายการค่ะ | พี่ Toon คะ บันทึกน้ำไว้ 1,000 มล. และมีบันทึกเครื่องดื่มแยกอีก 1 รายการค่ะ |
| Senior · Thai | พี่ เมฆคะ บันทึกน้ำไว้ 1,000 มล. และแยกบันทึกเครื่องดื่มไว้ 1 รายการค่ะ | พี่เมฆคะ บันทึกน้ำไว้ 1,000 มล. และมีบันทึกเครื่องดื่มแยกอีก 1 รายการค่ะ |
| Senior · mixed | พี่ มะลิ Mayคะ บันทึกน้ำไว้ 1,000 มล. และแยกบันทึกเครื่องดื่มไว้ 1 รายการค่ะ | พี่ มะลิ May คะ บันทึกน้ำไว้ 1,000 มล. และมีบันทึกเครื่องดื่มแยกอีก 1 รายการค่ะ |
| Senior · spaces | พี่ Nok Deeคะ บันทึกน้ำไว้ 1,000 มล. และแยกบันทึกเครื่องดื่มไว้ 1 รายการค่ะ | พี่ Nok Dee คะ บันทึกน้ำไว้ 1,000 มล. และมีบันทึกเครื่องดื่มแยกอีก 1 รายการค่ะ |
| Polite | คุณ เมฆคะ บันทึกน้ำไว้ 1,000 มล. และแยกบันทึกเครื่องดื่มไว้ 1 รายการค่ะ | คุณเมฆคะ บันทึกน้ำไว้ 1,000 มล. และมีบันทึกเครื่องดื่มแยกอีก 1 รายการค่ะ |
| Name only | Toonคะ บันทึกน้ำไว้ 1,000 มล. และแยกบันทึกเครื่องดื่มไว้ 1 รายการค่ะ | Toon คะ บันทึกน้ำไว้ 1,000 มล. และมีบันทึกเครื่องดื่มแยกอีก 1 รายการค่ะ |
| Legacy custom | พี่ Toonคะ บันทึกน้ำไว้ 1,000 มล. และแยกบันทึกเครื่องดื่มไว้ 1 รายการค่ะ | พี่ Toon คะ บันทึกน้ำไว้ 1,000 มล. และมีบันทึกเครื่องดื่มแยกอีก 1 รายการค่ะ |
| Polite without name | พี่คะ บันทึกน้ำไว้ 1,000 มล. และแยกบันทึกเครื่องดื่มไว้ 1 รายการค่ะ | บันทึกน้ำไว้ 1,000 มล. และมีบันทึกเครื่องดื่มแยกอีก 1 รายการค่ะ |

Thai single-script examples illustrate an editorial option. Confirm spacing for Thai names with the owner before adopting it. The proposed legacy line illustrates current normalization only. The Thai address formatter supplies the prefix and space before the name. Daily sentence composition owns the boundary after it. The new unnamed wording needs the decision above.

## B · Daily readings

The corpus used the production buildReflection and ensureReflectionSignature with synthetic storage and a fixed local clock. It covered all seven roots with rich and empty forms across 09:30, 14:30, 19:19, 23:30 and historical December 29, in TH, EN and ZH. That gives 210 core readings. Additional cases included zero, conflicting sleep, energy without sleep, water alone, explicit rest, profiles and six tones. The rich form included 1,000 ml, one black coffee with medium caffeine and no sweetness, 4.5 hours of sleep, good energy with unknown cause, light coding and rest, relaxed mind, a short note, learning, thanking oneself and eight minutes of breath awareness. These are selected complete readings with authored proposals. Paragraph breaks are retained.

### Same water and drink, six voices

Default and Gentle both attach คะ. Friendly and Mindful repeat the record framing. Concise and Data-first retain the counts but can read like labels. Use the same facts across voices. In Overview the five alternatives add a closing only, such as “เท่านี้ก่อนนะคะ” for Concise. In Daily they affect the lead, detail and closure. The six Thai variants were distinct. EN and ZH each returned one identical output across all six preferences. No new tone capability is proposed.

| Tone | Actual first paragraph | Proposed first paragraph |
|---|---|---|
| Default | พี่ Toonคะ หนูเห็นว่า บันทึกน้ำไว้ 1,000 มล. และแยกบันทึกเครื่องดื่มไว้ 1 รายการค่ะ | พี่ Toon คะ หนูเห็นว่าบันทึกน้ำไว้ 1,000 มล. และมีเครื่องดื่มแยกอีก 1 รายการค่ะ |
| gentle | พี่ Toonคะ บันทึกน้ำไว้ 1,000 มล. และแยกบันทึกเครื่องดื่มไว้ 1 รายการค่ะ | พี่ Toon คะ บันทึกน้ำไว้ 1,000 มล. และมีรายการเครื่องดื่มแยกไว้อีก 1 รายการนะคะ |
| concise | พี่ Toon น้ำ 1,000 มล. · เครื่องดื่ม 1 รายการ | พี่ Toon · น้ำ 1,000 มล. · เครื่องดื่มแยก 1 รายการ |
| data_first | พี่ Toon ตามบันทึก น้ำ 1,000 มล. · เครื่องดื่ม 1 รายการ | พี่ Toon ตามบันทึก น้ำ 1,000 มล. และเครื่องดื่มแยก 1 รายการ |
| friendly | พี่ Toon ในบันทึกนี้เราเห็นว่า บันทึกน้ำไว้ 1,000 มล. และแยกบันทึกเครื่องดื่มไว้ 1 รายการค่ะ | พี่ Toon เรามาดูบันทึกกันค่ะ มีน้ำ 1,000 มล. และเครื่องดื่มแยกอีก 1 รายการ |
| mindful | พี่ Toon สิ่งที่สังเกตได้จากบันทึกนี้คือ บันทึกน้ำไว้ 1,000 มล. และแยกบันทึกเครื่องดื่มไว้ 1 รายการค่ะ | พี่ Toon ลองสังเกตสองรายการนี้นะคะ น้ำ 1,000 มล. และเครื่องดื่มแยกอีก 1 รายการ |

The coffee paragraph remains separate. Keep both category labels and their ownership. Suggested full sentence for the non-compact voices is “สำหรับกาแฟดำ ระบุคาเฟอีนไว้ที่ระดับ “กลาง” และเลือกความหวานว่า “ไม่หวาน” ค่ะ 🩵”. The label means a selected category, with no inferred milligrams or grams. Apply in expressDailyObservation and thaiDailyLead. Test the full reading with every tone. Do not turn a count into volume or infer that an additional beverage was consumed.

The six-tone comparison also exposed an uncertainty issue. Gentle can stack “นะคะ” after the opening, after the energy rating and again after the coexistence statement. Concise uses “· สาเหตุ “ยังไม่แน่ใจ”” while Data-first keeps the full attribution. Preserve the explicit choice in each tone. A compact option is “ที่มาของพลังงาน · เลือก “ยังไม่แน่ใจ””. The absence of a reason selection needs silence on that point. When several causes were selected alongside uncertainty, keep both the possible factors and the uncertainty.

### Seven roots and boundaries

| Root and context | Actual signed reading | Proposed reading | Reason and location |
|---|---|---|---|
| auto · 19:19 | พี่ pnatคะ เมื่อมองบันทึกวันนี้ หนูเห็นว่า บันทึกน้ำไว้ 1,000 มล. และแยกบันทึกเครื่องดื่มไว้ 1 รายการค่ะ<br><br>นอน 4.5 ชั่วโมง และบันทึกว่ารู้สึกมีพลังงานระดับ “ดี” ส่วนเหตุผลที่รู้สึกแบบนั้น เลือกไว้ว่า “ยังไม่แน่ใจ” ทั้งสองอย่างอยู่ด้วยกันได้นะคะ โดยไม่ต้องรีบหาคำอธิบาย<br><br>ในบันทึกกิจกรรมมี “โค้ดดิ้งเบา ๆ / AI ช่วยงาน” และ “วันพัก” ค่ะ 🩵 | พี่ pnat คะ เมื่อมองบันทึกวันนี้ หนูเห็นว่าบันทึกน้ำไว้ 1,000 มล. และมีเครื่องดื่มแยกอีก 1 รายการค่ะ<br><br>บันทึกว่านอน 4.5 ชั่วโมงและรู้สึกมีพลังงานระดับ “ดี” ส่วนที่มาของพลังงาน เลือกไว้ว่า “ยังไม่แน่ใจ” ทั้งสองอย่างอยู่ด้วยกันได้โดยไม่ต้องรีบหาคำอธิบายนะคะ<br><br>ในบันทึกกิจกรรมมีทั้ง “โค้ดดิ้งเบา ๆ / AI ช่วยงาน” และ “วันพัก” ค่ะ 🩵 | Keep hydration and sleep focus. Avoid making water the reason for energy. expressDailyPlan and expressEnergyContext. |
| hydration · 14:30 | พี่ pnatคะ หนูเห็นว่า บันทึกน้ำไว้ 1,000 มล. นะคะ ส่วน “กาแฟดำ” แยกไว้อีกรายการค่ะ<br><br>ถ้าอยากลองสังเกต ตอนนี้รายการไหนสะดุดตาบ้างคะ 🩵 | พี่ pnat คะ บันทึกน้ำไว้ 1,000 มล. และแยก “กาแฟดำ” ไว้อีกรายการค่ะ<br><br>ถ้าอยากลองสังเกต รายการไหนสะดุดตาบ้างคะ 🩵 | Manual water with separate drink. Preserve the optional invitation. No total fluid inference. expressDailyObservation and expressDailyInvitation. |
| sleep_recovery · 09:30 | พี่ pnatคะ จนถึงตอนนี้ หนูเห็นว่า นอน 4.5 ชั่วโมง และบันทึกว่ารู้สึกมีพลังงานระดับ “ดี” ส่วนเหตุผลที่รู้สึกแบบนั้น เลือกไว้ว่า “ยังไม่แน่ใจ” ทั้งสองอย่างอยู่ด้วยกันได้นะคะ โดยไม่ต้องรีบหาคำอธิบาย 🩵 | พี่ pnat คะ จนถึงตอนนี้ บันทึกว่านอน 4.5 ชั่วโมงและรู้สึกมีพลังงานระดับ “ดี” ส่วนที่มาของพลังงาน เลือกไว้ว่า “ยังไม่แน่ใจ” ทั้งสองอย่างอยู่ด้วยกันได้โดยไม่ต้องรีบหาคำอธิบายนะคะ 🩵 | Preserve explicit uncertainty and coexistence. Morning describes the record, with no assumed sleep time. expressSleepPair and expressEnergyContext. |
| load_activity · 19:19 | พี่ pnatคะ เมื่อมองย้อนกลับไป หนูเห็นว่า บันทึกไว้ทั้ง “โค้ดดิ้งเบา ๆ / AI ช่วยงาน” และ “วันพัก” วันพักก็มีช่วงที่ทำกิจกรรมได้ค่ะ<br><br>ถ้าอยากทบทวน วันพักครั้งนี้มีความหมายอย่างไรบ้างคะ 🩵 | พี่ pnat คะ เมื่อมองย้อนกลับไป บันทึกไว้ทั้ง “โค้ดดิ้งเบา ๆ / AI ช่วยงาน” และ “วันพัก” วันพักก็มีช่วงที่ทำกิจกรรมได้ค่ะ<br><br>ถ้าอยากทบทวน วันพักครั้งนี้มีความหมายอย่างไรบ้างคะ 🩵 | Retain both selections and optional reflection. No inferred productivity or recovery. thaiDailyLead and expressPrimaryObservations. |
| drinks_caffeine_sweetness · 14:30 | พี่ pnatคะ หนูเห็นว่า สำหรับ “กาแฟดำ” เลือกคาเฟอีน “กลาง” และ ความหวาน “ไม่หวาน” ไว้ค่ะ บันทึกน้ำแยกไว้ 1,000 มล. ค่ะ 🩵 | พี่ pnat คะ ในรายการ “กาแฟดำ” เลือกคาเฟอีนระดับ “กลาง” และความหวาน “ไม่หวาน” ไว้ค่ะ ส่วนปริมาณน้ำบันทึกแยกไว้ 1,000 มล. 🩵 | Remove repeated endings. Preserve separate water and selected attributes. expressDailyObservation. |
| mind_state · 23:30 | ค่อย ๆ มองบันทึกวันที่ 2027-01-02<br><br>พี่ pnatคะ ภาพรวมของใจที่เลือกไว้คือ “ผ่อนคลาย” ในบันทึกใจ เขียนไว้ว่า “วันนี้ได้เดินเล่น” ในบันทึกใจ ความรู้สึกที่เลือกคือ “กำลังเรียนรู้” และสิ่งที่อยากให้ตัวเองคือ “ขอบคุณตัวเอง” ภาพรวมของใจกับความรู้สึกในบันทึกเป็นคนละมุมกันได้ค่ะ<br><br>จะเว้นความหมายไว้ก่อนก็ได้ค่ะ 🩵 | ค่อย ๆ มองบันทึกวันที่ 2027-01-02<br><br>พี่ pnat คะ ภาพรวมของใจที่เลือกไว้คือ “ผ่อนคลาย” ในบันทึกใจเขียนไว้ว่า “วันนี้ได้เดินเล่น” ความรู้สึกที่เลือกคือ “กำลังเรียนรู้” และสิ่งที่อยากให้ตัวเองคือ “ขอบคุณตัวเอง” สองมุมนี้อยู่ด้วยกันได้ค่ะ<br><br>จะเว้นความหมายไว้ก่อนก็ได้ค่ะ 🩵 | Keep the complete quotation, feeling and need. Two perspectives can coexist. No resolution implied. expressPrimaryObservations and expressDailyPlan. |
| practice_context · historical | บันทึกวันที่ 2026-12-29<br><br>พี่ pnatคะ บันทึก “รู้ลมหายใจ” ไว้ 8 นาทีค่ะ<br><br>ภาพรวมของใจที่เลือกไว้คือ “ผ่อนคลาย”<br><br>ช่วงสั้น ๆ นี้ไม่จำเป็นต้องเทียบกับเป้าหมายค่ะ ความหมายของการภาวนาเป็นเรื่องของแต่ละคนค่ะ 🩵 | บันทึกวันที่ 2026-12-29<br><br>พี่ pnat คะ บันทึก “รู้ลมหายใจ” ไว้ 8 นาทีค่ะ<br><br>ภาพรวมของใจที่เลือกไว้คือ “ผ่อนคลาย”<br><br>ไม่จำเป็นต้องเทียบเวลานี้กับเป้าหมาย ความหมายของการภาวนาเป็นเรื่องของแต่ละคนค่ะ 🩵 | Retain date, type, duration and separate mind entry. No causal link or progress claim. expressDailyBoundary and thaiDailyLead. |

For Mind and Practice the quote is available only in its own requested root, after trimming, within 90 UTF-16 code units and without line breaks or curly double quotes. Keep the exact admitted quote. A long note can be acknowledged without a fragment. The night anchor does not imply bedtime. Historical wording stays explicitly dated. The 24-hour labels here describe test times, never event times.

### Sparse and multilingual checks

| Case | Actual | Proposed | Meaning and location |
|---|---|---|---|
| th/auto/14:30/sparse | พี่ pnatคะ บันทึกนี้ยังมีข้อมูลไม่พอให้เลือกเรื่องที่จะสะท้อนค่ะ 🩵 | ตอนนี้ยังมีข้อมูลไม่พอให้เลือกเรื่องที่จะทบทวนค่ะ 🩵 | No topic selected. expressDailyLimit. |
| th/hydration/14:30/sparse | พี่ pnatคะ เรื่องน้ำ ยังมีข้อมูลไม่พอที่จะสะท้อนค่ะ 🩵 | ยังไม่มีข้อมูลน้ำที่ใช้ทบทวนได้ค่ะ 🩵 | Manual choice stays water. Missing or zero does not establish no drinking. expressDailyLimit. |
| thconflict | พี่ pnatคะ เรื่องการพัก ข้อมูลที่บันทึกไว้ไม่ตรงกัน จึงยังสะท้อนเรื่องนี้ไม่ได้ค่ะ 🩵 | ข้อมูลการนอนที่บันทึกไว้ไม่ตรงกัน หนูจึงยังสรุปเรื่องการพักไม่ได้ค่ะ 🩵 | Conflict remains unresolved. Name the fields only with support. expressDailyLimit. |
| thzero | พี่ pnatคะ หนูเห็นว่า บันทึกว่านอน 0 ชั่วโมงค่ะ 🩵 | บันทึกเวลานอนไว้ 0 ชั่วโมงค่ะ 🩵 | Explicit zero hours only. expressDailyObservation. |
| thunknown | พี่ pnatคะ เรื่องการพัก ยังมีข้อมูลไม่พอที่จะสะท้อนค่ะ 🩵 | ยังมีข้อมูลการนอนไม่พอให้ทบทวนค่ะ 🩵 | Energy alone cannot supply sleep. expressDailyLimit. |
| ensimple | You logged 1,000 ml of water and 1 separate drink entry.<br><br>The “Black coffee” entry lists caffeine “Medium” and sweetness “None”. 🩵 | You logged 1,000 ml of water and one separate drink entry.<br><br>For black coffee, you selected “Medium” caffeine and “None” for sweetness. 🩵 | Keep selected categories. No Thai vocative. expressDailyObservation. |
| zhsimple | 记录了 1,000 毫升水，另有 1 条饮品记录。<br><br>“黑咖啡”这条记录标了咖啡因“中”、甜度“无糖”。 🩵 | 你记录了 1,000 毫升水，另有一条饮品记录。<br><br>黑咖啡的咖啡因等级选的是“中”，甜度选的是“无糖”。 🩵 | Retain categories and Chinese punctuation. expressDailyObservation. |
| en/sleep_recovery/14:30/rich | Alongside 4.5 hours of sleep, you rated your energy “Good”. As for why, you chose “Not sure yet”. There’s room for both observations without having to explain them. 🩵 | You logged 4.5 hours of sleep and rated your energy “Good.” You chose “Not sure yet” about the reason. Both can be true without an explanation. 🩵 | Explicit choice, no inferred cause. expressSleepPair and expressEnergyContext. |
| zh/sleep_recovery/14:30/rich | 睡眠时长为 4.5 小时，精力评价是“好”。至于原因，你选了“还不确定”。这两项记录可以并存，不必急着解释。 🩵 | 你记录了 4.5 小时的睡眠，精力评价为“好”。对于原因，你选了“还不确定”。这两项记录可以并存，不必急着解释。 🩵 | Preserve uncertainty and coexistence. Same helpers. |

## C · Living Overview

### Selection and denominator

The four choices are the latest 7, 14 or 30 eligible saved records and all eligible records. A valid calendar date through local today qualifies for selection. Sort by date then input order, take the last N. A row can be selected without supplying any usable measurement. Count distinct dates separately. Gaps are possible. A cutoff through duplicate rows excludes the partial date from daily comparisons. Equal usable values on a date count once. Conflicting values and disputed dependencies exclude that date from the affected metric. Missing rows do not supply values. A usable value can survive another missing row on the same date. No summing or averaging conflicting entries. Coverage, metric denominators and paired-record denominators must stay distinct.

The six foci are auto, hydration, sleep, activity, drinks and mindNote. Overview has no Practice picker. Water is the hydration anchor. Other choices can surface sleep hours, categories or a low-rest cue, activity estimates or selections, drink levels or estimates, and note presence or selections. Presence does not reveal the note's meaning. A high-load coexistence claim counts dates with both usable values in the same row. Its denominator is high-load dates with usable paired context. A low-rest cue can come from hours under six, low sleep category, a low-sleep cause or activity choice. These are clues, not a measure of recovery.

The six supported exploratory pairs are water/load, hours/load, hours/caffeine score, sugar score/hours, caffeine score/load and practice minutes/hours. They need at least ten usable pairs, variation, no duplicate paired or split date, no flagged score ambiguity, and an eligible direction and strength. A disputed source date can withhold a pair. Only a relevant manual focus can show a moderate or strong association. The composer prefers direct context. A tentative phase below 30 pairs needs the early-observation qualification. Keep the non-causal limit in the main text. Do not equate co-occurrence with correlation. The selected scope can differ from Field Review or workbook summaries.

### How seven became five

The synthetic fixture exactly reproduced all three observed Thai paragraphs. The sum of the seven positive amounts was 18,000 ml. The arithmetic mean over seven distinct eligible dates rounds to 2,571 ml. The minimum and maximum are 1,000 and 4,000 ml. Only the comparison uses five dates. The actual phone exclusions and split among below and above are unknown. A second simulation with the same seven amounts and no activity returned the same mean and range, with no comparison. Adding a zero value to the seven-date fixture preserved the mean and produced a generic ambiguity message covering both metrics.

| Synthetic date in December 2026 | Water ml | Activity and saved load | Comparison |
|---|---:|---|---|
| 10 | 1,000 | rest, 0 | Below 2,000–2,400 |
| 11 | 2,000 | officeWork, 1 | Below 2,400–2,800 |
| 12 | 2,500 | officeWork, 1 | Within 2,400–2,800 |
| 13 | 3,000 | rest, 0 | Above 2,000–2,400 |
| 14 | 4,000 | officeWork, 1 | Above 2,400–2,800 |
| 15 | 2,500 | no activity, 1 | activity_context_unavailable |
| 16 | 3,000 | rest, missing score | load_context_unavailable |

[hydrationComparison](../../js/livingOverviewEvidence.js#L126) first requires positive usable water and recognized activity selections in the same record. Any unrecognized activity token makes that activity list ambiguous. A score alone cannot supply activity. Some activities select a band directly. Otherwise a usable saved load is required. A zero load is usable only with explicit rest alone. A water zero is ambiguous because earlier normalization can turn blank into zero. The summary rejects disputed water, activity or load dates and partial dates. A date can count in the mean without a comparison. A comparison is inclusive at both ends.

| First applicable condition | App comparison band in ml |
|---|---|
| longRun | 3,200–4,000 |
| shortQualityRun, badminton or heavyPingPong | 2,800–3,300 |
| easyRun, longWalk or photoshoot | 2,600–3,000 |
| outdoorWork | 2,600–3,200 |
| officeWork, deepWork, lightCodingAiAssist, marketWatch, clinicalShift, dentalFocus or usable load ≥3 | 2,400–2,800 |
| Remaining recognized activity with usable load | 2,000–2,400 |

Outdoor plus one of the first three groups adds 300 to the lower and 500 to the upper endpoint, capped at 3,600 and 4,000. These are application rules for comparing recorded water. They establish no physiological requirement, adequacy, dehydration, excess, adherence or cause. The Overview comparison does not use a personalized prescription, beverage volume or an inferred activity schedule. It is distinct from the Today guidance and any optional GYC comparison. The supporting [tests](../../tests/livingOverviewEvidence.test.js#L123) cover activity aliases and different workbook denominators.

### What the existing disclosure can explain

The actual panel said “ใช้ข้อมูล 7 จาก 7 วันที่มีบันทึก”, then “ใช้ข้อมูล 5 จาก 7 วันที่มีบันทึก” and “ต่ำกว่าช่วง 2 วัน · อยู่ในช่วง 1 วัน · สูงกว่าช่วง 2 วัน”. Further detail said “เทียบช่วงอ้างอิงตามกิจกรรม · ว่าง 0 · ไม่ชัดเจน 2 · ใช้ไม่ได้ 0 บันทึก”. A separate pair warning mentioned possible blank-derived zeros. Neither exclusion in this fixture was a water zero.

The immediate cause of “บางค่ายังบอกความหมายได้ไม่ชัด” is the generic ambiguity qualifier in composePeriodReflection. When a primary exists it checks the selected trace, including contextFor. Here hydration.water had zero ambiguous rows and hydration.reference had two. **The generic sentence refers to the two comparison exclusions.** A separate pair warning can suggest a different explanation. The panel currently gives the reference trace 5 eligible dates, two ambiguous records and no date conflict. The reference trace contains no separate entries for December 15 and 16. The projected rows retain their distinct reasons. With both ambiguous water and reference inputs the same generic sentence can cover both. The special zero-only text appears when hydration.water is the sole ambiguous metric. With no primary the composer considers the available anchors.

The trace carries eligible dates, counts, indices and conflicts. It drops the row reasons and per-date bands when metricTrace projects observations. periodEvidenceLines only lists dates for small sets. With no eligible comparison, the comparison claim disappears. Auto also suppresses a one-date context. Do not infer a reason from a missing claim. A separate nested details section already holds record counts. Keep essential qualifications in the main reading and put the short explanation immediately inside the current disclosure.


### Three layers of explanation

**Main reading.** Keep the comparison when selected. State the narrower denominator, why the band varies and the limit on interpretation. Make the two exclusions explicit only when the date evidence supports the reason. In the fixture all seven dates contributed to the mean, while five had enough information for a band. A missing date or disputed date cannot be described as outside the band. In mixed or duplicate records use separate counts for each claim, without subtracting record counts from date counts.

**Existing disclosure.** Under “ทำไมหนูจึงสะท้อนแบบนี้” show the comparison basis, the 2/1/2 split, actual eligible dates and bands, and the reason for each excluded date. Use a short summary followed by the existing More detail expander for long lists. Separate possible pair exclusions from exclusions affecting the reading. Example for this fixture:

> 7 วันที่มีปริมาณน้ำที่ใช้คำนวณได้ รวม 18,000 มล. หารด้วย 7 แล้วปัดเป็น 2,571 มล. ต่อวัน
>
> เทียบได้ 5 วัน ต่ำกว่าช่วง 2 วัน อยู่ในช่วง 1 วัน สูงกว่าช่วง 2 วัน
>
> วันที่ 15 ธ.ค. ไม่มีรายการกิจกรรม วันที่ 16 ธ.ค. ระบุวันพักแต่ไม่มีคะแนนกิจกรรมที่ใช้เลือกช่วง ทั้งสองวันยังนับในค่าเฉลี่ย
>
> ตัวอย่าง วันที่ 12 ธ.ค. บันทึกงานออฟฟิศไว้ แอปใช้ช่วง 2,400–2,800 มล. น้ำที่บันทึกไว้ 2,500 มล. อยู่ในช่วงนี้

Use dates and reasons from the selected trace. The total is illustrative. Omit it unless the composer supplies the exact numerator. Do not reverse the rounded mean. Never label an unknown activity as missing, a disputed date as zero or a split date as a complete day. Explain the applicable activity or load rule, with inclusive endpoints. A band can be used without a score for named activities.

**Technical documentation.** Keep rule precedence, caps, input aliases, duplicate handling and correlation thresholds here. The main reading needs the non-medical and non-causal boundaries even with the disclosure closed.

### Before and after · same seven dates

#### TH

**Actual**

พี่ Toon ถ้าดูเฉพาะ 7 วันที่บันทึกปริมาณน้ำไว้มากกว่าศูนย์ ค่าเฉลี่ยอยู่ที่ 2571 มล. ต่อวันค่ะ พอดูทีละวัน ตัวเลขมีตั้งแต่ 1000 ถึง 4000 มล.

ใน 5 วันที่มีบริบทกิจกรรมพอให้เทียบได้ มี 1 วันที่ปริมาณน้ำอยู่ในช่วงอ้างอิงของแอปค่ะ

บางค่ายังบอกความหมายได้ไม่ชัด จึงเว้นไว้ก่อนนะคะ

**Proposed**

พี่ Toon คะ ใน 7 วันที่บันทึกน้ำไว้มากกว่า 0 มล. ค่าเฉลี่ยอยู่ที่ประมาณ 2,571 มล. ต่อวัน แต่ละวันบันทึกไว้ตั้งแต่ 1,000 ถึง 4,000 มล. ค่ะ

มี 5 วันที่ข้อมูลกิจกรรมช่วยให้แอปเลือกช่วงสำหรับเปรียบเทียบได้ ใน 5 วันนี้ มี 1 วันที่ปริมาณน้ำอยู่ในช่วงนั้น อีก 2 วันต่ำกว่าและ 2 วันสูงกว่า ช่วงนี้ใช้เปรียบเทียบบันทึกเท่านั้น ไม่ได้บอกว่าร่างกายต้องการน้ำเท่าไรค่ะ

อีก 2 วันยังนับในค่าเฉลี่ย แต่ข้อมูลกิจกรรมไม่พอให้เลือกช่วงค่ะ

#### EN

**Actual**

Across the 7 dates with a positive water amount, the average was 2571 ml. The individual entries ranged from 1000 to 4000 ml.

Activity context was available for 5 dates. The recorded amount was within the app’s reference range on 1 date.

Some values were left out because their meaning is unclear.

**Proposed**

Across 7 dates with a positive water entry, you logged about 2,571 ml per day on average. Daily entries ranged from 1,000 to 4,000 ml.

For 5 dates, the app could choose a comparison range from the activity details. One amount fell within its range, two were below and two were above. These ranges describe the comparison, not how much water you need.

The other 2 dates still count toward the average. There was too little activity information to choose a range.

#### ZH

**Actual**

只看饮水量大于零的 7 天，平均每天记录了 2571 毫升。分开看，每天的记录在 1000 到 4000 毫升之间。

有 5 天 的活动信息足够用来比较，其中 1 天 的饮水量在应用的参考范围内。

有些值的含义还不明确，因此已略过。

**Proposed**

在饮水量记录大于零的 7 天里，平均每天记录约 2,571 毫升，每天的记录在 1,000 到 4,000 毫升之间。

其中有 5 天的活动信息足够让应用选出当天的对照范围。1 天在范围内，2 天低于范围，2 天高于范围。这个范围仅用于比较记录，不能说明身体需要多少水。

另外 2 天也计入平均值，但活动信息不足，无法选出对照范围。

These examples retain the rounded mean, two distinct denominators and the actual split. The proposed text uses the existing comparison facts in contextFor. Keep existing numeric values and use grouped display in describe and periodEvidenceLines. Where the activity reason is unavailable, describe only the eligible comparison count. Prefer two short paragraphs on mobile. The last sentence can join the comparison paragraph. Avoid repeating the same exclusion in a generic closing.

### Other Overview cases

| Case | Actual output or excerpt | Proposed expression | Meaning and limit |
|---|---|---|---|
| missing/7/th/hydration | พี่ Toon มีปริมาณน้ำที่อ่านได้เพียงวันเดียว คือ 1900 มล. หนูเลยขอเล่าเฉพาะวันนั้นนะคะ<br><br>ส่วนค่าศูนย์อาจมาจากช่องว่าง หนูจึงเว้นค่านั้นไว้ค่ะ | มี 1 วันที่บันทึกน้ำไว้ 1,900 มล. อีกวันมีค่า 0 ซึ่งอาจมาจากช่องว่าง จึงไม่นำมาคำนวณค่ะ | One usable date, no inferred zero intake. describe and qualify. |
| noContext/7/th/hydration | พี่ Toon ถ้าดูเฉพาะ 7 วันที่บันทึกปริมาณน้ำไว้มากกว่าศูนย์ ค่าเฉลี่ยอยู่ที่ 2571 มล. ต่อวันค่ะ พอดูทีละวัน ตัวเลขมีตั้งแต่ 1000 ถึง 4000 มล. | พี่ Toon คะ ใน 7 วันที่บันทึกน้ำไว้มากกว่า 0 มล. ค่าเฉลี่ยอยู่ที่ประมาณ 2,571 มล. ต่อวัน แต่ละวันบันทึกไว้ 1,000 ถึง 4,000 มล. ค่ะ | No selected comparison. Preserve the separate optional invitation. describe. |
| duplicate/7/th/hydration | วันแรกมีบันทึกอยู่นอกชุดที่เลือก จึงเว้นวันนั้นไว้ในการอ่านรายวันค่ะ | วันแรกมีบันทึกบางรายการอยู่นอกช่วงที่เลือก จึงไม่นับวันนั้นในการเปรียบเทียบรายวันค่ะ | Partial date only. Keep other supported claims. qualify. |
| paired/14/th/sleep | เมื่อเทียบ 12 บันทึกที่มีข้อมูลทั้งคู่ เวลานอนกับภาระกิจกรรมที่แอปประเมินมักไปในทิศทางเดียวกันค่ะ เป็นเพียงข้อสังเกตเบื้องต้น ยังบอกไม่ได้ว่าอะไรเป็นสาเหตุของอะไร | ใน 12 บันทึกที่มีทั้งเวลานอนและคะแนนกิจกรรมที่แอปประเมิน ตัวเลขทั้งสองมักเพิ่มหรือลดไปด้วยกันค่ะ เป็นข้อสังเกตเบื้องต้น ยังบอกสาเหตุไม่ได้ | Record basis and tentative association. relationshipText. |
| paired/14/en/activity | Of 12 dates with activity load estimates, 7 fell in the app’s high category. That estimate can’t tell us how demanding those days felt. | The app estimated high activity load on 7 of 12 dates. Only you can say how demanding those days felt. | App estimate, no felt exertion inferred. describe. |
| paired/14/th/drinks | พี่ Toon มีบันทึกเครื่องดื่มอยู่ 12 วันค่ะ | มีบันทึกเครื่องดื่มใน 12 วันค่ะ | Presence, no frequency or quantity claim. describe. |
| paired/14/th/mindNote | พี่ Toon มีข้อความในบันทึกใจอยู่ 12 วันค่ะ ความหมายของแต่ละข้อความยังเป็นของคนที่เขียนไว้เสมอ | มีข้อความในบันทึกใจ 12 วันค่ะ ความหมายของแต่ละข้อความยังเป็นของคนเขียน | Presence only. Avoid adding a new address when one is supplied. describe. |
| empty/7/zh/auto | 这次还没有可供回顾的记录。 | 这次没有可供回顾的记录。 | Selection empty, no claim about habits. qualify. |

## D · Vocabulary and localization

The forms in the first column are current wording or close variants. Proposed expressions are editorial options. Classification 1 means ordinary reading, 2 supporting explanation, 3 technical documentation, and 4 owner decision. Use each phrase only with its stated evidence.

| Current TH / EN / ZH | What it means and why it can confuse | Proposed TH / EN / ZH | Placement and guard |
|---|---|---|---|
| ช่วงอ้างอิงของแอป / app’s reference range / 应用的参考范围 | Activity-dependent band. “Reference” can sound like a medical standard. | ช่วงที่แอปใช้เปรียบเทียบตามกิจกรรม / the app’s activity-based comparison range / 应用按活动选出的对照范围 | 1. State the limit in the reading. 2. Give the actual band and basis. |
| บริบทกิจกรรม / activity context / 活动信息 | Recognized selection and sometimes a usable saved score. “Context” hides the required inputs. | ข้อมูลกิจกรรมที่ใช้เลือกช่วง / activity details used to choose the range / 用来选出对照范围的活动信息 | 2. Explain which rule applied. Avoid implying a score is always required. |
| ข้อมูลเพียงพอ / enough information / 信息足够 | A particular claim has support. Vague without a subject. | ยังไม่มีข้อมูลการนอนที่ใช้ทบทวนได้ / There’s no usable sleep entry here yet / 暂时没有可用于回顾的睡眠记录 | 1. Use only for missing sleep support. Conflicts need separate wording. |
| ข้อมูลที่นำมาเปรียบเทียบได้ / enough context to compare / 信息可供对照 | A qualifying same-row pair or eligible date. Generic counts can hide the unit. | บันทึกที่มีข้อมูลทั้งสองอย่าง / entries with both values / 同时记录了两项数值的记录 | 1 for pairs. For date summaries use วันที่ / dates / 天. |
| บางค่ายังบอกความหมายได้ไม่ชัด / some values were left out / 有些值的含义还不明确 | Ambiguity in considered evidence. Does not identify the value or cause. | สองวันยังเลือกช่วงเปรียบเทียบไม่ได้ / No comparison range could be chosen for two dates / 有两天无法选出对照范围 | 1 only for proven date counts. 2 for reasons. Never turn two ambiguous rows into two days by default. |
| ภาระกิจกรรม / estimated activity load / 估算的活动负荷 | App classification from entries. Could sound like measured effort. | ระดับกิจกรรมที่แอปประเมิน / the app’s activity estimate / 应用估算的活动负荷 | 1 with attribution. 2 for score and category. Preserve distinction from how demanding it felt. |
| การฟื้นตัว / recovery / 恢复 | Sleep domain or low-rest cue. May imply physiological recovery. | ข้อมูลเรื่องการนอนและการพัก / sleep and rest entries / 睡眠和休息记录 | 1 for entries. 2 for cue source. 4 for changing root labels. Keep the actual recorded category. |
| ข้อมูลที่เข้าเงื่อนไข / eligible records / 可用记录 | Valid selected saved rows or metric-specific observations. “Eligible” can suggest approval. | บันทึกที่ใช้ในการทบทวนครั้งนี้ / records included in this review / 本次回顾使用的记录 | 1 for selected count. 2 for exclusions. State whether counting rows or dates. |
| normalized_zero / ambiguous_normalization / internal reason codes | Storage ambiguity. A default zero may be a blank. | ค่า 0 อาจมาจากช่องว่าง / A blank may have been saved as zero / 空白项可能被保存为零 | 3 for code names. 2 for a proven ambiguity, 1 if essential to interpretation. |
| ความสัมพันธ์ / exploratory association / 关联 | A directional pattern in qualifying pairs. | ตัวเลขทั้งสองมักเปลี่ยนไปในทิศทางเดียวกัน / the two values tended to move together / 两项数值往往同向变化 | 1 only for an admitted positive relationship with uncertainty and non-causality. 3 for coefficient and thresholds. |

### Language-specific editing

Thai needs a readable boundary between the person's address and the statement. Keep particles attached to their grammatical role. In English prefer active descriptions and place punctuation consistently around quoted choices. In Simplified Chinese keep natural classifiers and punctuation, avoid spaces between a classifier phrase and 的, and distinguish records from days. Preserve direct labels and uncertainty. Avoid duplicating introductions with the opening of the next paragraph.

Daily uses formatNumberForLocale with up to two fractional digits and localized units. Overview interpolates raw numbers into both narrative and disclosure. Use consistent grouping for integers, e.g. 2,571 ml, 2,571 มล. and 2,571 毫升. Keep the stored numeric precision and existing rounded mean. Never round a displayed amount across a comparison boundary. Use a locale formatter with precision appropriate to the source. Preserve selected ISO ownership and existing localized date labels. Daily dailyCopy defaults to English for an unsupported language, while Overview localized rejects unsupported locales. Reuse the current supported locale selection. Do not translate the user's note, reinterpret a category as an amount or add address preferences to EN/ZH.

## E · Priorities and Round B proposal

| Priority | Finding | Decision |
|---|---|---|
| Data or semantic integrity | No calculation, attribution or save defect reproduced. The synthetic seven-date comparison reconciles. A record count can still be misread as a date count. | Keep calculation and admission unchanged. Escalate any future arithmetic or ownership discrepancy separately. |
| Misleading or difficult communication | The main comparison lacks the purpose and limit of the band. The panel lacks reasons and individual ranges. Generic ambiguity can obscure the exact excluded metric. | First priority. Keep the metric and clarify its meaning. |
| Grammar and addressing | Default and Gentle glue คะ to the name. Unnamed พี่ and the legacy custom mapping can conflict with preference. | Fix sentence roles and spacing. Owner review for fallback and legacy behavior. |
| Tone and style | Repeated lead phrases, duplicate particles, generic questions, ungrouped thousands and awkward Chinese spacing. | Refine only affected passages and their direct explanations. |
| Future design | Broader terminology harmonization, Profile controls, generic Thai hints and cross-language tone support. | Defer. No new preferences, AI, scoring, longitudinal interpretation or separate communication engine. |

### B1 · Daily and address composition

Expected runtime file **script.js**. Reuse normalizeUserIntentionProfile, formatUserAddress, dailyVoice, dailyCopy, dailyOption and formatNumberForLocale. Define a local vocative helper if needed, with explicit subject, direct address and no-address roles. Keep formatUserAddress available for Today and Profile. Refine thaiDailyLead, expressEnergyContext, expressSleepPair, expressDailyObservation, expressPrimaryObservations, expressDailyLimit and expressDailyPlan where the matrix demonstrates a problem. Keep optional invitations gated by the existing frame. Check the synthetic preview and preserve the independent Overview closing. Retain the manual note boundary and every root, source signature and saved identity.

### B2 · Overview comparison and explanation

Expected runtime files **js/livingOverviewReflection.js** and **script.js**. Reuse contextFor, describe, metricTrace, periodEvidenceLines, periodEvidenceSection and localized period keys. Add a narrowly scoped transient explanation projection for selected hydration evidence. Copy the admitted date, band and comparison from date.observations. Use existing excluded-date reasons and the selected evidence rows for missing or ambiguous input. Group by selected date and show reasons only for dates absent from the eligible set. Preserve partial and conflict precedence. A missing activity plus an unrecognized label must stay distinguishable. The generic comparison reason alone cannot distinguish those cases. Inspect the already projected activity state and reason. Use a neutral explanation where a record or date has mixed reasons. Do not reimplement the range rules or infer a total.

Use localized number formatting for the reading and the disclosure. Keep thaiStyle independent unless a shared pure address helper demonstrably preserves both surfaces. Start with an explicit Overview opening and the existing tone closings. Reuse the native details, accessible headings and escaped text. Do not add a persistence field, alter js/livingOverviewEvidence.js, reopen Signal Engine or change the saved scope. If a reason requires unavailable evidence, preserve uncertainty and return the policy decision to the owner.

### Qualification and human review

- Extend tests/semanticReflection.test.js, tests/dailyReflectionInvalidation.test.js and tests/profileCapabilityAlignment.test.js with paired profile, tone, quote and temporal cases. Check mixed scripts, names with spaces, no name, legacy custom, all seven roots and explicit uncertainty. Verify that only new Orb requests receive revised wording. Check existing signed text, root metadata, reload, import, Excel projection, stale and destructive rejection with zero writes.
- Extend tests/livingOverviewReflection.test.js and tests/livingOverviewExperience.test.js with the seven-date fixture, zero, unknown labels, missing scores, direct activity without score, outdoor combinations, inclusive endpoints and duplicates. Verify unchanged evidence, claims and denominators across four limits and six foci. Test no comparison, one date, mixed issues, conflicting and partial dates, correlations and language switches. Preserve escaped content, disclosure focus and keyboard behavior.
- Run the complete regression suite, syntax and whitespace checks. Compare the public shell with the approved runtime candidate. If published assets change, advance sw.js and version assertions under the existing release policy. Exercise natural waiting and activation, offline generation, disclosure, saved history, draft provenance and notice acknowledgment in an isolated synthetic origin.
- Human acceptance on iPhone should check Thai names and particles, night and historical framing, enlarged text, VoiceOver order and the disclosure at 320 and 390 px. Ask a reader to explain the two denominators, why two dates were excluded and what can be concluded about water needs. Ask fluent TH, EN and ZH reviewers to assess grammar, cultural fit, clarity and voice separately from fact preservation.

The core matrix included 210 Daily readings and 576 Overview compositions (eight fixture sets × four limits × six foci × three languages). The corpus sampled every Daily root, all five temporal contexts, six tones and the active addressing modes. Overview included empty, rich, missing, zero, ambiguous, repeated-date and paired fixtures. It did not exhaust every option, alias, prefix, correlation pair, note length, clock boundary or combination. The audit used the actual runtime in a synthetic Node harness. Human comprehension, physical devices, native-language acceptance and proposed outputs remain unverified.

**Release assessment.** Round A is an Internal Patch for documentation only. The provisional recommendation is one v2.6.7 — In Tune with Life Language & Communication Experience Patch with two independently reviewable implementation slices. The owner should approve the unnamed fallback, Thai-name spacing, exact range explanation and how much detail belongs in the main reading. Retain the existing TH/EN/ZH notice v2-6-4-care-and-clarity. No additional announcement is recommended. Current product and shell remain v2.6.6 and v0.1.39.

---

## Round B.1 · Daily Language Composition implementation

### Scope and baseline

The clean main checkout at 6b81aa4a007423130c9d5e759d55082c02b51e3d was one documentation commit ahead of live main cf4fa729388b247285318065785c686c1370e2a9. Pages run 36 succeeded. The public HTML, CSS, script, service worker and both Overview modules matched the local blobs. Product v2.6.6 — In Tune with Life, shell v0.1.39. All 356 baseline tests passed. The preceding Round A findings and proposals are retained above.

### Address and composition decisions

- Daily reads the raw stored profile through readStoredUserIntentionProfile so legacy normalization cannot turn a custom preference into senior address before rendering. The existing formatUserAddress helper now has a Daily option. Today, Profile preview, Overview and the workbook bridge use their existing paths. The Daily voice still normalizes the six Thai tone values. Default uses the empty selector value. The others are gentle, concise, data_first, friendly and mindful. English and Simplified Chinese continue to use their existing single voice.
- Daily trims outer name whitespace and preserves spelling and internal spaces. A Thai-only name joins the title directly, as in พี่ตูน. Latin, mixed and internally spaced names keep a boundary after the title. Default and Gentle separate the vocative คะ from the address. The other voices retain a short lead without that particle. Use the name once. Unnamed, missing, malformed and unsupported preferences use a neutral opening. A stored senior choice can supply พี่ when there is a valid name.
- The legacy custom field has no general grammar. Daily recognizes only the documented literal patterns พี่ {name}, คุณ {name} and {name}. They map to the corresponding existing display forms. Other values, including bare titles, missing patterns and repeated placeholders, use a neutral lead. No arbitrary template substitution, migration or write. Existing Profile and Excel normalization still has the old compatibility mapping. A later explicit profile edit or import follows that contract. Review that limitation separately before expanding custom support.
- thaiDailyLead, expressEnergyContext and expressSleepPair now separate direct address, observation and uncertainty. A recorded unknown remains a choice. Possible factors and uncertainty can coexist. Missing information stays distinct from conflict. expressDailyObservation, expressPrimaryObservations, expressDailyLimit, expressDailyBoundary and expressDailyPlan reduce repeated wording and improve connections across water, drinks, mind and practice. No new invitation becomes eligible. Thai uses คะ for calls and questions, ค่ะ for statements and นะคะ for soft acknowledgment. The first-person หนู remains available to Default. Keep the user's complete quoted words untouched.
- Existing formatNumberForLocale already groups Daily amounts. Reuse it with the same precision and units. No change to measurements or rounding. English attributes the uncertain answer to the person. Chinese uses localized punctuation and more explicit wording for the selected reason. No new Thai social titles or six-tone behavior in those locales.

### Actual before and after

The following are generated output pairs, not the Round A proposals. The same synthetic fixture was run with the committed and working scripts. Signed paragraphs are preserved with line breaks. The main rich case uses the Round A record. For the opening comparisons the common input is 1,000 ml and one black coffee entry. The second paragraph retains the recorded caffeine and sweetness categories.

| Address | Original opening | Candidate opening |
|---|---|---|
| pnat | พี่ pnatคะ บันทึกน้ำไว้ 1,000 มล. และแยกบันทึกเครื่องดื่มไว้ 1 รายการค่ะ | พี่ pnat คะ บันทึกน้ำไว้ 1,000 มล. และมีบันทึกเครื่องดื่มแยกอีก 1 รายการค่ะ |
| Toon | พี่ Toonคะ บันทึกน้ำไว้ 1,000 มล. และแยกบันทึกเครื่องดื่มไว้ 1 รายการค่ะ | พี่ Toon คะ บันทึกน้ำไว้ 1,000 มล. และมีบันทึกเครื่องดื่มแยกอีก 1 รายการค่ะ |
| Thai senior | พี่ ตูนคะ หนูเห็นว่า บันทึกน้ำไว้ 1,000 มล. และแยกบันทึกเครื่องดื่มไว้ 1 รายการค่ะ | พี่ตูน คะ หนูเห็นว่า บันทึกน้ำไว้ 1,000 มล. และมีบันทึกเครื่องดื่มแยกอีก 1 รายการค่ะ |
| Thai polite | คุณ เมฆคะ บันทึกน้ำไว้ 1,000 มล. และแยกบันทึกเครื่องดื่มไว้ 1 รายการค่ะ | คุณเมฆ คะ บันทึกน้ำไว้ 1,000 มล. และมีบันทึกเครื่องดื่มแยกอีก 1 รายการค่ะ |
| Name only | Toonคะ บันทึกน้ำไว้ 1,000 มล. และแยกบันทึกเครื่องดื่มไว้ 1 รายการค่ะ | Toon คะ บันทึกน้ำไว้ 1,000 มล. และมีบันทึกเครื่องดื่มแยกอีก 1 รายการค่ะ |
| Mixed script | พี่ มะลิ Mayคะ บันทึกน้ำไว้ 1,000 มล. และแยกบันทึกเครื่องดื่มไว้ 1 รายการค่ะ | พี่ มะลิ May คะ บันทึกน้ำไว้ 1,000 มล. และมีบันทึกเครื่องดื่มแยกอีก 1 รายการค่ะ |
| Internal spaces | Nok  Deeคะ หนูเห็นว่า บันทึกน้ำไว้ 1,000 มล. และแยกบันทึกเครื่องดื่มไว้ 1 รายการค่ะ | Nok  Dee คะ หนูเห็นว่า บันทึกน้ำไว้ 1,000 มล. และมีบันทึกเครื่องดื่มแยกอีก 1 รายการค่ะ |
| No profile | พี่คะ หนูเห็นว่า บันทึกน้ำไว้ 1,000 มล. และแยกบันทึกเครื่องดื่มไว้ 1 รายการค่ะ | หนูเห็นว่า บันทึกน้ำไว้ 1,000 มล. และมีบันทึกเครื่องดื่มแยกอีก 1 รายการค่ะ |
| Unnamed polite | พี่คะ หนูเห็นว่า บันทึกน้ำไว้ 1,000 มล. และแยกบันทึกเครื่องดื่มไว้ 1 รายการค่ะ | หนูเห็นว่า บันทึกน้ำไว้ 1,000 มล. และมีบันทึกเครื่องดื่มแยกอีก 1 รายการค่ะ |
| Custom with explicit polite pattern | พี่ Toonคะ หนูเห็นว่า บันทึกน้ำไว้ 1,000 มล. และแยกบันทึกเครื่องดื่มไว้ 1 รายการค่ะ | คุณ Toon คะ หนูเห็นว่า บันทึกน้ำไว้ 1,000 มล. และมีบันทึกเครื่องดื่มแยกอีก 1 รายการค่ะ |
| Ambiguous custom | พี่ Toonคะ หนูเห็นว่า บันทึกน้ำไว้ 1,000 มล. และแยกบันทึกเครื่องดื่มไว้ 1 รายการค่ะ | หนูเห็นว่า บันทึกน้ำไว้ 1,000 มล. และมีบันทึกเครื่องดื่มแยกอีก 1 รายการค่ะ |

The changed boundary preserves the name, selected title, amount and separate drink count. A title is omitted when the preference cannot be resolved safely. Confirm the Thai title spacing and use of bare names with fluent reviewers. The internal-space case contains two literal spaces in the source and output, which a Markdown table may collapse visually.

#### Root and context comparisons

| Root and setting | Original signed reading | Candidate signed reading | Meaning retained and review point |
|---|---|---|---|
| auto · 19:19 | พี่ pnatคะ เมื่อมองบันทึกวันนี้ หนูเห็นว่า บันทึกน้ำไว้ 1,000 มล. และแยกบันทึกเครื่องดื่มไว้ 1 รายการค่ะ<br><br>นอน 4.5 ชั่วโมง และบันทึกว่ารู้สึกมีพลังงานระดับ “ดี” ส่วนเหตุผลที่รู้สึกแบบนั้น เลือกไว้ว่า “ยังไม่แน่ใจ” ทั้งสองอย่างอยู่ด้วยกันได้นะคะ โดยไม่ต้องรีบหาคำอธิบาย<br><br>ในบันทึกกิจกรรมมี “โค้ดดิ้งเบา ๆ / AI ช่วยงาน” และ “วันพัก” ค่ะ 🩵 | พี่ pnat คะ เมื่อมองบันทึกวันนี้ หนูเห็นว่า บันทึกน้ำไว้ 1,000 มล. และมีบันทึกเครื่องดื่มแยกอีก 1 รายการค่ะ<br><br>นอน 4.5 ชั่วโมง และบันทึกว่ารู้สึกมีพลังงานระดับ “ดี” ส่วนที่มาของพลังงาน ระบุไว้ว่า “ยังไม่แน่ใจ” ทั้งสองอย่างอยู่ด้วยกันได้ โดยไม่ต้องรีบหาคำอธิบายนะคะ<br><br>ในบันทึกกิจกรรมมี “โค้ดดิ้งเบา ๆ / AI ช่วยงาน” และ “วันพัก” ค่ะ 🩵 | Separate hydration and sleep focus. Check the flow from water to energy. |
| hydration · 14:30 | พี่ pnatคะ หนูเห็นว่า บันทึกน้ำไว้ 1,000 มล. นะคะ ส่วน “กาแฟดำ” แยกไว้อีกรายการค่ะ<br><br>ถ้าอยากลองสังเกต ตอนนี้รายการไหนสะดุดตาบ้างคะ 🩵 | พี่ pnat คะ หนูเห็นว่า บันทึกน้ำไว้ 1,000 มล. นะคะ ส่วน “กาแฟดำ” แยกไว้อีกรายการค่ะ<br><br>ถ้าอยากลองสังเกต ตอนนี้รายการไหนสะดุดตาบ้างคะ 🩵 | Separate coffee entry and optional question. Check whether the question feels useful. |
| sleep_recovery · 09:30 | พี่ pnatคะ จนถึงตอนนี้ หนูเห็นว่า นอน 4.5 ชั่วโมง และบันทึกว่ารู้สึกมีพลังงานระดับ “ดี” ส่วนเหตุผลที่รู้สึกแบบนั้น เลือกไว้ว่า “ยังไม่แน่ใจ” ทั้งสองอย่างอยู่ด้วยกันได้นะคะ โดยไม่ต้องรีบหาคำอธิบาย 🩵 | พี่ pnat คะ จนถึงตอนนี้ หนูเห็นว่า นอน 4.5 ชั่วโมง และบันทึกว่ารู้สึกมีพลังงานระดับ “ดี” ส่วนที่มาของพลังงาน ระบุไว้ว่า “ยังไม่แน่ใจ” ทั้งสองอย่างอยู่ด้วยกันได้ โดยไม่ต้องรีบหาคำอธิบายนะคะ 🩵 | Preserve uncertain reason and coexistence. Check the distinction between selected and inferred cause. |
| load_activity · 19:19 | พี่ pnatคะ เมื่อมองย้อนกลับไป หนูเห็นว่า บันทึกไว้ทั้ง “โค้ดดิ้งเบา ๆ / AI ช่วยงาน” และ “วันพัก” วันพักก็มีช่วงที่ทำกิจกรรมได้ค่ะ<br><br>ถ้าอยากทบทวน วันพักครั้งนี้มีความหมายอย่างไรบ้างคะ 🩵 | พี่ pnat คะ เมื่อมองย้อนกลับไป หนูเห็นว่า บันทึกไว้ทั้ง “โค้ดดิ้งเบา ๆ / AI ช่วยงาน” และ “วันพัก” วันพักก็มีช่วงที่ทำกิจกรรมได้ค่ะ<br><br>ถ้าอยากทบทวน วันพักครั้งนี้มีความหมายอย่างไรบ้างคะ 🩵 | Work and rest coexist. The activity label retains its existing mixed vocabulary. |
| drinks_caffeine_sweetness · 14:30 | พี่ pnatคะ หนูเห็นว่า สำหรับ “กาแฟดำ” เลือกคาเฟอีน “กลาง” และ ความหวาน “ไม่หวาน” ไว้ค่ะ บันทึกน้ำแยกไว้ 1,000 มล. ค่ะ 🩵 | พี่ pnat คะ หนูเห็นว่า สำหรับ “กาแฟดำ” เลือกคาเฟอีน “กลาง” และความหวาน “ไม่หวาน” ไว้ค่ะ ส่วนปริมาณน้ำบันทึกแยกไว้ 1,000 มล. 🩵 | Preserve selected levels and separate water. Check the transition after the coffee sentence. |
| mind_state · 23:30 | ค่อย ๆ มองบันทึกวันที่ 2027-01-02<br><br>พี่ pnatคะ ภาพรวมของใจที่เลือกไว้คือ “ผ่อนคลาย” ในบันทึกใจ เขียนไว้ว่า “วันนี้ได้เดินเล่น” ในบันทึกใจ ความรู้สึกที่เลือกคือ “กำลังเรียนรู้” และสิ่งที่อยากให้ตัวเองคือ “ขอบคุณตัวเอง” ภาพรวมของใจกับความรู้สึกในบันทึกเป็นคนละมุมกันได้ค่ะ<br><br>จะเว้นความหมายไว้ก่อนก็ได้ค่ะ 🩵 | ค่อย ๆ มองบันทึกวันที่ 2027-01-02<br><br>พี่ pnat คะ ภาพรวมของใจที่เลือกไว้คือ “ผ่อนคลาย” ในบันทึกใจเขียนไว้ว่า “วันนี้ได้เดินเล่น” ความรู้สึกที่เลือกคือ “กำลังเรียนรู้” และสิ่งที่อยากให้ตัวเองคือ “ขอบคุณตัวเอง” ภาพรวมของใจกับความรู้สึกในบันทึกเป็นคนละมุมกันได้ค่ะ<br><br>จะเว้นความหมายไว้ก่อนก็ได้ค่ะ 🩵 | Preserve date, complete quote, feeling and need. Check the pace of the long sentence. |
| practice_context · historical | บันทึกวันที่ 2026-12-29<br><br>พี่ pnatคะ บันทึก “รู้ลมหายใจ” ไว้ 8 นาทีค่ะ<br><br>ภาพรวมของใจที่เลือกไว้คือ “ผ่อนคลาย”<br><br>ช่วงสั้น ๆ นี้ไม่จำเป็นต้องเทียบกับเป้าหมายค่ะ ความหมายของการภาวนาเป็นเรื่องของแต่ละคนค่ะ 🩵 | บันทึกวันที่ 2026-12-29<br><br>พี่ pnat คะ บันทึก “รู้ลมหายใจ” ไว้ 8 นาทีค่ะ<br><br>ภาพรวมของใจที่เลือกไว้คือ “ผ่อนคลาย”<br><br>ช่วงสั้น ๆ นี้ไม่จำเป็นต้องเทียบกับเป้าหมาย ความหมายของการภาวนาเป็นเรื่องของแต่ละคนค่ะ 🩵 | Keep recorded duration, separate mind context and personal meaning. Check the closing cadence. |

#### Six Thai tones · same sleep and energy record

Each sample preserves 4.5 hours, good energy, the explicit unknown selection and the coexistence boundary. Compare the introductions and the shorter uncertainty phrase for the two compact voices. Check whether the Gentle invitation and Mindful observation feel distinct in Thai.

| Tone | Original | Candidate |
|---|---|---|
| Default | พี่ Toonคะ เมื่อมองบันทึกวันนี้ หนูเห็นว่า นอน 4.5 ชั่วโมง และบันทึกว่ารู้สึกมีพลังงานระดับ “ดี” ส่วนเหตุผลที่รู้สึกแบบนั้น เลือกไว้ว่า “ยังไม่แน่ใจ” ทั้งสองอย่างอยู่ด้วยกันได้นะคะ โดยไม่ต้องรีบหาคำอธิบาย 🩵 | พี่ Toon คะ เมื่อมองบันทึกวันนี้ หนูเห็นว่า นอน 4.5 ชั่วโมง และบันทึกว่ารู้สึกมีพลังงานระดับ “ดี” ส่วนที่มาของพลังงาน ระบุไว้ว่า “ยังไม่แน่ใจ” ทั้งสองอย่างอยู่ด้วยกันได้ โดยไม่ต้องรีบหาคำอธิบายนะคะ 🩵 |
| gentle | พี่ Toonคะ เมื่อมองย้อนกลับไป หนูขอชวนมองเบา ๆ นะคะ นอน 4.5 ชั่วโมง และบันทึกว่ารู้สึกมีพลังงานระดับ “ดี” นะคะ ส่วนเหตุผลที่รู้สึกแบบนั้น เลือกไว้ว่า “ยังไม่แน่ใจ” ทั้งสองอย่างอยู่ด้วยกันได้นะคะ โดยไม่ต้องรีบหาคำอธิบาย 🩵 | พี่ Toon คะ เมื่อมองย้อนกลับไป ค่อย ๆ ดูบันทึกกันนะคะ นอน 4.5 ชั่วโมง และบันทึกว่ารู้สึกมีพลังงานระดับ “ดี” ส่วนที่มาของพลังงาน ระบุไว้ว่า “ยังไม่แน่ใจ” ทั้งสองอย่างอยู่ด้วยกันได้ โดยไม่ต้องรีบหาคำอธิบายนะคะ 🩵 |
| concise | พี่ Toon ย้อนดูวันนี้ นอน 4.5 ชั่วโมง · พลังงาน “ดี” · สาเหตุ “ยังไม่แน่ใจ” ทั้งสองอย่างอยู่ด้วยกันได้ค่ะ 🩵 | พี่ Toon ย้อนดูวันนี้ นอน 4.5 ชั่วโมง · พลังงาน “ดี” · ที่มาของพลังงาน “ยังไม่แน่ใจ” ทั้งสองอย่างอยู่ด้วยกันได้ค่ะ 🩵 |
| data_first | พี่ Toon สรุปจากบันทึก นอน 4.5 ชั่วโมง · พลังงาน “ดี” ส่วนเหตุผลที่รู้สึกแบบนั้น เลือกไว้ว่า “ยังไม่แน่ใจ” ทั้งสองอย่างอยู่ด้วยกันได้นะคะ โดยไม่ต้องรีบหาคำอธิบาย 🩵 | พี่ Toon สรุปจากบันทึก นอน 4.5 ชั่วโมง · พลังงาน “ดี” · ที่มาของพลังงาน “ยังไม่แน่ใจ” ทั้งสองอย่างอยู่ด้วยกันได้ โดยไม่ต้องรีบหาคำอธิบายนะคะ 🩵 |
| friendly | พี่ Toon เมื่อมองย้อนกลับไป เราเห็นว่า นอน 4.5 ชั่วโมง และบันทึกว่ารู้สึกมีพลังงานระดับ “ดี” ส่วนเหตุผลที่รู้สึกแบบนั้น เลือกไว้ว่า “ยังไม่แน่ใจ” ทั้งสองอย่างอยู่ด้วยกันได้นะคะ โดยไม่ต้องรีบหาคำอธิบาย 🩵 | พี่ Toon เมื่อมองย้อนกลับไป เราเห็นว่า นอน 4.5 ชั่วโมง และบันทึกว่ารู้สึกมีพลังงานระดับ “ดี” ส่วนที่มาของพลังงาน ระบุไว้ว่า “ยังไม่แน่ใจ” ทั้งสองอย่างอยู่ด้วยกันได้ โดยไม่ต้องรีบหาคำอธิบายนะคะ 🩵 |
| mindful | พี่ Toon เมื่อมองย้อนกลับไป สิ่งที่สังเกตได้คือ นอน 4.5 ชั่วโมง และบันทึกว่ารู้สึกมีพลังงานระดับ “ดี” ส่วนเหตุผลที่รู้สึกแบบนั้น เลือกไว้ว่า “ยังไม่แน่ใจ” ทั้งสองอย่างอยู่ด้วยกันได้นะคะ โดยไม่ต้องรีบหาคำอธิบาย 🩵 | พี่ Toon เมื่อมองย้อนกลับไป สิ่งที่สังเกตได้คือ นอน 4.5 ชั่วโมง และบันทึกว่ารู้สึกมีพลังงานระดับ “ดี” ส่วนที่มาของพลังงาน ระบุไว้ว่า “ยังไม่แน่ใจ” ทั้งสองอย่างอยู่ด้วยกันได้ โดยไม่ต้องรีบหาคำอธิบายนะคะ 🩵 |

#### Other languages and evidence limits

| Case | Original | Candidate | Review point |
|---|---|---|---|
| ensleep | Looking back, you recorded 4.5 hours of sleep and rated your energy “Good”. As for why, you chose “Not sure yet”. There’s room for both observations without having to explain them. 🩵 | Looking back, you recorded 4.5 hours of sleep and rated your energy “Good”. You marked the reason as “Not sure yet”. There’s room for both observations without having to explain them. 🩵 | Explicit selected uncertainty. Check English attribution. |
| zhsleep | 回看记录，睡眠时长为 4.5 小时，精力评价是“好”。至于原因，你选了“还不确定”。这两项记录可以并存，不必急着解释。 🩵 | 回看记录，睡眠时长为 4.5 小时，精力评价是“好”。关于精力状态的原因，你选了“还不确定”。这两项记录可以并存，不必急着解释。 🩵 | Same facts and uncertainty without Thai address. Check Chinese cadence. |
| zh/drinks_caffeine_sweetness/14:30/rich | “黑咖啡”这条记录标了咖啡因“中”、甜度“无糖”。另记饮水 1,000 毫升。 🩵 | “黑咖啡”这条记录里标注了咖啡因“中”、甜度“无糖”。饮水量另行记录为 1,000 毫升。 🩵 | Keep beverage labels and water separate. Check punctuation. |
| thconflict | พี่ pnatคะ เรื่องการพัก ข้อมูลที่บันทึกไว้ไม่ตรงกัน จึงยังสะท้อนเรื่องนี้ไม่ได้ค่ะ 🩵 | พี่ pnat คะ ข้อมูลเรื่องการพักที่บันทึกไว้ไม่ตรงกัน จึงยังสรุปไม่ได้ค่ะ 🩵 | Conflict remains unresolved. Avoid inferring a cause. |
| thunknown | พี่ pnatคะ เรื่องการพัก ยังมีข้อมูลไม่พอที่จะสะท้อนค่ะ 🩵 | พี่ pnat คะ เรื่องการพัก ยังมีข้อมูลไม่พอให้ทบทวนค่ะ 🩵 | Energy alone does not establish sleep. |
| thzero | พี่ pnatคะ หนูเห็นว่า บันทึกว่านอน 0 ชั่วโมงค่ะ 🩵 | พี่ pnat คะ หนูเห็นว่า บันทึกว่านอน 0 ชั่วโมงค่ะ 🩵 | Zero sleep remains recorded. Zero water does not establish intake. |
| en14:30measure | You logged 2,571 ml of water. 🩵 | You logged 2,571 ml of water. 🩵 | 2,571 ml grouping predates B.1. Keep the exact value. |
| th14:30note | พี่ pnatคะ หนูเห็นว่า ในบันทึกใจ เขียนไว้ว่า “พี่ Toonคะ  1000 มล. 🩵”<br><br>ความหมายของบันทึกนี้เป็นของคนเขียนเองค่ะ 🩵 | พี่ pnat คะ หนูเห็นว่า ในบันทึกใจเขียนไว้ว่า “พี่ Toonคะ  1000 มล. 🩵”<br><br>ความหมายของบันทึกนี้เป็นของคนเขียนเองค่ะ 🩵 | Preserve the literal name, particles, spaces and ungrouped number inside the quotation. |

### Verification and handoff

The synthetic harness compared 387 identical inputs across the committed script and candidate. All 387 framed plans, grouped source signatures and generation-bound root tuples matched exactly. Text changed in 228 cases. The matrix includes the 210 core readings, address variants, six tones, zero and missing data, conflicts, uncertainty with other selected factors, quoted notes, numeric values and dates. All seven roots and all five temporal contexts remained covered. The existing Thai matrix also exercises 630 combinations. Three new focused tests cover raw profile compatibility, numeric and quotation integrity, explicit uncertainty and older signed readings. Updated existing assertions for changed spacing, neutral fallback and beverage wording while retaining the checks on meaning.

The 120 focused tests and full 359/359 suite passed with zero failures, skips or cancellations. Syntax checks and git diff whitespace checks passed. Slice A P0 and P1 rejection tests checked zero writes. Existing invalidation, date ownership, status, reveal and provenance tests passed. A synthetic older signed reading retained its exact words through profile change, reload and Excel projection. Explicit regeneration changed the visible words without replacing the saved row. Only explicit Save replaced it. The workbook projections preserved the resulting reading and root. This is in-memory workbook verification.

Chrome 159 used isolated loopback contexts with service workers blocked and external requests blocked. Eight screenshots compare the committed script with the candidate for Thai 390 px dark, Thai 320 px light, Chinese 390 px light and English 1280 px dark. Thai 320 and Chinese used 125% root text. Chinese used Reduced Motion. Keyboard generation, active reveal, focus on the reading identity in normal motion, Save descriptions, mid-reveal Save, settled Save and reload passed. The old signed draft and storage matched across the script switch. The new DOM text matched the signed words. No horizontal overflow or page errors appeared in these layouts. The normal 520 ms and reduced zero-delay policies were observed. Browser checks did not cover native screen-reader speech.

Round B.1 is an internal implementation slice. Keep v2.6.6 and v0.1.39 for this isolated work. Keep TH/EN/ZH v2-6-4-care-and-clarity and its acknowledgment. No separate announcement or independent publication. A publicly deployed cache version must never serve different assets.

Round B.2 requires separate authorization. Use the existing Overview comparison evidence and disclosure design above. Preserve the independent Overview voice and the Daily contract. Recheck the combined candidate, then apply the provisional v2.6.7 — In Tune with Life and v0.1.40 versions and qualify a natural upgrade from public v0.1.39. Physical iPhone, installed PWA, VoiceOver and fluent-language acceptance remain pending. Prioritize Thai address boundaries, the explicit uncertainty sentence and the clarity of the Chinese phrasing. No broader tone expansion in this slice.

## Round B.2 · Living Overview language and meaning comprehension

The Human Owner’s iPhone observation prompted a question about two denominators. The seven-date example below is synthetic. Its two exclusions describe only this fixture.

### Baseline and scope

Clean main at 8120189, parent 6b81aa4, two commits ahead of origin/main and live main cf4fa729388b247285318065785c686c1370e2a9. Pages #36 succeeded. The public index, script, stylesheet, worker and both Overview modules matched that public commit. The starting suite passed 359/359. This internal slice retains v2.6.6 — In Tune with Life, shell v0.1.39 and the TH/EN/ZH notice v2-6-4-care-and-clarity.

### What the reading counts

Latest 7, 14 and 30 select saved records. All selects all eligible records. The existing header reports the actual date span, record count and distinct dates. Gaps are possible. The evidence module handles invalid and future dates, duplicate rows, conflicting measurements and a date split by the selection boundary. The daily summaries use admitted dates. Exploratory relationships use paired records. A same-entry observation uses the existing count of comparable high-load dates.

The water summary uses positive amounts on eligible dates. A normalized zero can represent a blank. The activity comparison uses the smaller set with a usable daily range. Recognized activities select existing bands. Some activities require a usable load score. In the fixture, office work selects 2,400–2,800 ml and rest with a recorded zero load selects 2,000–2,400 ml. Both endpoints are inclusive. The ranges compare entries and cannot determine fluid requirements.

The composer retains the existing selection, ranking, context limits, invitations and relationship rules. When the comparison is selected, the main reading gives both denominators, all three counts and the interpretation limit. An unavailable comparison stays out of the main reading. Auto still withholds a single comparison. The disclosure can explain why no range was available while retaining the amounts used for the water summary.

The presentation trace now carries dateDetails from the admitted observations, exclusions and row-level reasons. The disclosure uses the original classification, never the rounded display value. It distinguishes missing water, ambiguous zero, invalid water, unavailable activity, required load, disagreement and a split date. Mixed or unavailable explanations remain qualified. A disputed amount is withheld. A valid water value can remain visible when only the comparison is disputed. The existing expandable panel remains closed by default. Daily values and paired records have separate labels.

The app passes the raw Profile choice through the B.1 address formatter. Thai uses one vocative with a space before คะ. Latin and mixed-script names retain a title boundary. Known custom patterns work through the shared helper. Unresolved choices use a neutral opening. English and Chinese retain their existing unaddressed composition. Thai closing preferences continue independently of evidence. Full multilingual tone expansion remains deferred. Display formatting groups digits without changing calculation precision, units, dates or stored values.

### Generated comparisons

Each pair uses identical inputs. The baseline is 8120189. The candidate uses the working files. The scope of every comparison is the selected records. The language examples await fluent review.

#### Thai · seven recorded dates

**Baseline**

> พี่ Toon ถ้าดูเฉพาะ 7 วันที่บันทึกปริมาณน้ำไว้มากกว่าศูนย์ ค่าเฉลี่ยอยู่ที่ 2571 มล. ต่อวันค่ะ พอดูทีละวัน ตัวเลขมีตั้งแต่ 1000 ถึง 4000 มล.
>
> ใน 5 วันที่มีบริบทกิจกรรมพอให้เทียบได้ มี 1 วันที่ปริมาณน้ำอยู่ในช่วงอ้างอิงของแอปค่ะ
>
> บางค่ายังบอกความหมายได้ไม่ชัด จึงเว้นไว้ก่อนนะคะ

**Candidate**

> พี่ Toon คะ จาก 7 วันที่บันทึกน้ำไว้มากกว่าศูนย์ เฉลี่ยวันละ 2,571 มล. โดยแต่ละวันบันทึกไว้ 1,000–4,000 มล. ค่ะ
>
> MHB เลือกช่วงเปรียบเทียบตามกิจกรรมที่บันทึกไว้ได้ 5 จาก 7 วันค่ะ ต่ำกว่าช่วง 2 วัน อยู่ในช่วง 1 วัน และสูงกว่าช่วง 2 วัน การเปรียบเทียบนี้ไม่ได้บอกว่าร่างกายต้องการน้ำเท่าไรนะคะ

The vocative separates Toon from คะ. Five of seven dates contribute to the comparison. The other two still contribute to the mean.

#### English · same dates

**Baseline**

> Across the 7 dates with a positive water amount, the average was 2571 ml. The individual entries ranged from 1000 to 4000 ml.
>
> Activity context was available for 5 dates. The recorded amount was within the app’s reference range on 1 date.
>
> Some values were left out because their meaning is unclear.

**Candidate**

> Across 7 dates with a positive water amount, you recorded an average of 2,571 ml per day, ranging from 1,000 to 4,000 ml.
>
> MHB could use activity information to choose a water comparison range for 5 of those 7 dates. The recorded amounts fell below their ranges on 2 dates, within them on 1 date and above them on 2 dates. These ranges don’t tell you how much water your body needs.

The distribution accounts for all five comparisons. The range belongs to each date and gives no estimate of bodily need.

#### Simplified Chinese · same dates

**Baseline**

> 只看饮水量大于零的 7 天，平均每天记录了 2571 毫升。分开看，每天的记录在 1000 到 4000 毫升之间。
>
> 有 5 天 的活动信息足够用来比较，其中 1 天 的饮水量在应用的参考范围内。
>
> 有些值的含义还不明确，因此已略过。

**Candidate**

> 有 7 天的饮水量大于零，日均记录 2,571 毫升，每天的记录在 1,000 至 4,000 毫升之间。
>
> 在这 7 天里，有 5 天的活动信息足够让 MHB 选出当天的饮水量对照范围。2 天低于当天的范围，1 天在范围内，2 天高于范围。这些范围只用于比较记录，不能说明身体需要多少水。

The wording connects the two date counts, removes the gap before 的 and preserves all three classifications.

#### Full coverage

**Baseline**

> Across the 7 dates with a positive water amount, the average was 2571 ml. The individual entries ranged from 1000 to 4000 ml.
>
> Activity context was available for 7 dates. The recorded amount was within the app’s reference range on 2 dates.

**Candidate**

> Across 7 dates with a positive water amount, you recorded an average of 2,571 ml per day, ranging from 1,000 to 4,000 ml.
>
> MHB could use activity information to choose a water comparison range for 7 of those 7 dates. The recorded amounts fell below their ranges on 2 dates, within them on 2 dates and above them on 3 dates. These ranges don’t tell you how much water your body needs.

Office activity on all seven dates gives seven comparisons. The water measurements stay fixed. The separate bands produce 2 below, 2 within and 3 above.

#### One comparison

**Baseline**

> Across the 7 dates with a positive water amount, the average was 2571 ml. The individual entries ranged from 1000 to 4000 ml.
>
> Activity context was available for 1 date. The recorded amount was within the app’s reference range on 0 dates.
>
> Some values were left out because their meaning is unclear.

**Candidate**

> Across 7 dates with a positive water amount, you recorded an average of 2,571 ml per day, ranging from 1,000 to 4,000 ml.
>
> MHB could use activity information to choose a water comparison range for 1 of those 7 dates. The recorded amounts fell below their ranges on 1 date, within them on 0 dates and above them on 0 dates. These ranges don’t tell you how much water your body needs.

One day contributes to the comparison. The two zero counts describe that single comparison only.

#### No comparison

**Baseline**

> พี่ Toon ถ้าดูเฉพาะ 7 วันที่บันทึกปริมาณน้ำไว้มากกว่าศูนย์ ค่าเฉลี่ยอยู่ที่ 2571 มล. ต่อวันค่ะ พอดูทีละวัน ตัวเลขมีตั้งแต่ 1000 ถึง 4000 มล.

**Candidate**

> พี่ Toon คะ จาก 7 วันที่บันทึกน้ำไว้มากกว่าศูนย์ เฉลี่ยวันละ 2,571 มล. โดยแต่ละวันบันทึกไว้ 1,000–4,000 มล. ค่ะ

The water summary stands alone. The disclosure explains that activity was missing on every date.

#### Sparse observations

**Baseline**

> 只有一天有可用的饮水量记录，为 1900 毫升。我们能看到的只是那一天。
>
> 零值可能来自空白记录，因此没有计入。

**Candidate**

> 只有 1 天的饮水记录可用，那天记录了 1,900 毫升。
>
> 零值可能来自空白记录，因此没有计入。

Only one date contributes 1,900 ml. A zero may represent a blank and stays outside the calculation.

#### Paired observations

**Baseline**

> พี่ Toon จาก 12 วันที่มีข้อมูลภาระกิจกรรม แอปประเมินว่าอยู่ในระดับสูง 7 วันค่ะ ส่วนวันไหนรู้สึกหนักแค่ไหน ตัวเลขนี้บอกแทนเราไม่ได้
>
> เมื่อเทียบ 12 บันทึกที่มีข้อมูลทั้งคู่ ปริมาณน้ำที่บันทึกกับภาระกิจกรรมที่แอปประเมินมักไปในทิศทางเดียวกันค่ะ เป็นเพียงข้อสังเกตเบื้องต้น ยังบอกไม่ได้ว่าอะไรเป็นสาเหตุของอะไร

**Candidate**

> พี่ Toon คะ จาก 12 วันที่มีข้อมูลภาระกิจกรรม แอปประเมินว่าอยู่ในระดับสูง 7 วันค่ะ ส่วนวันไหนรู้สึกหนักแค่ไหน ตัวเลขนี้บอกแทนเราไม่ได้
>
> เมื่อเทียบ 12 บันทึกที่มีข้อมูลทั้งคู่ ปริมาณน้ำที่บันทึกกับภาระกิจกรรมที่แอปประเมินมักไปในทิศทางเดียวกันค่ะ เป็นเพียงข้อสังเกตเบื้องต้น ยังบอกไม่ได้ว่าอะไรเป็นสาเหตุของอะไร

Seven high estimates among twelve dates and twelve paired records have different bases. Their shared direction cannot establish cause.

#### Thai-script senior address

**Baseline**

> พี่ เมฆ ถ้าดูเฉพาะ 7 วันที่บันทึกปริมาณน้ำไว้มากกว่าศูนย์ ค่าเฉลี่ยอยู่ที่ 2571 มล. ต่อวันค่ะ พอดูทีละวัน ตัวเลขมีตั้งแต่ 1000 ถึง 4000 มล.
>
> ใน 5 วันที่มีบริบทกิจกรรมพอให้เทียบได้ มี 1 วันที่ปริมาณน้ำอยู่ในช่วงอ้างอิงของแอปค่ะ
>
> บางค่ายังบอกความหมายได้ไม่ชัด จึงเว้นไว้ก่อนนะคะ

**Candidate**

> พี่เมฆ คะ จาก 7 วันที่บันทึกน้ำไว้มากกว่าศูนย์ เฉลี่ยวันละ 2,571 มล. โดยแต่ละวันบันทึกไว้ 1,000–4,000 มล. ค่ะ
>
> MHB เลือกช่วงเปรียบเทียบตามกิจกรรมที่บันทึกไว้ได้ 5 จาก 7 วันค่ะ ต่ำกว่าช่วง 2 วัน อยู่ในช่วง 1 วัน และสูงกว่าช่วง 2 วัน การเปรียบเทียบนี้ไม่ได้บอกว่าร่างกายต้องการน้ำเท่าไรนะคะ

The title joins the Thai name. The vocative has a separate boundary.

#### Name only

**Baseline**

> Toon ถ้าดูเฉพาะ 7 วันที่บันทึกปริมาณน้ำไว้มากกว่าศูนย์ ค่าเฉลี่ยอยู่ที่ 2571 มล. ต่อวันค่ะ พอดูทีละวัน ตัวเลขมีตั้งแต่ 1000 ถึง 4000 มล.
>
> ใน 5 วันที่มีบริบทกิจกรรมพอให้เทียบได้ มี 1 วันที่ปริมาณน้ำอยู่ในช่วงอ้างอิงของแอปค่ะ
>
> บางค่ายังบอกความหมายได้ไม่ชัด จึงเว้นไว้ก่อนนะคะ

**Candidate**

> Toon คะ จาก 7 วันที่บันทึกน้ำไว้มากกว่าศูนย์ เฉลี่ยวันละ 2,571 มล. โดยแต่ละวันบันทึกไว้ 1,000–4,000 มล. ค่ะ
>
> MHB เลือกช่วงเปรียบเทียบตามกิจกรรมที่บันทึกไว้ได้ 5 จาก 7 วันค่ะ ต่ำกว่าช่วง 2 วัน อยู่ในช่วง 1 วัน และสูงกว่าช่วง 2 วัน การเปรียบเทียบนี้ไม่ได้บอกว่าร่างกายต้องการน้ำเท่าไรนะคะ

The name appears once with no inferred title.

#### Unresolved legacy custom address

**Baseline**

> พี่ Toon ถ้าดูเฉพาะ 7 วันที่บันทึกปริมาณน้ำไว้มากกว่าศูนย์ ค่าเฉลี่ยอยู่ที่ 2571 มล. ต่อวันค่ะ พอดูทีละวัน ตัวเลขมีตั้งแต่ 1000 ถึง 4000 มล.
>
> ใน 5 วันที่มีบริบทกิจกรรมพอให้เทียบได้ มี 1 วันที่ปริมาณน้ำอยู่ในช่วงอ้างอิงของแอปค่ะ
>
> บางค่ายังบอกความหมายได้ไม่ชัด จึงเว้นไว้ก่อนนะคะ

**Candidate**

> จาก 7 วันที่บันทึกน้ำไว้มากกว่าศูนย์ เฉลี่ยวันละ 2,571 มล. โดยแต่ละวันบันทึกไว้ 1,000–4,000 มล. ค่ะ
>
> MHB เลือกช่วงเปรียบเทียบตามกิจกรรมที่บันทึกไว้ได้ 5 จาก 7 วันค่ะ ต่ำกว่าช่วง 2 วัน อยู่ในช่วง 1 วัน และสูงกว่าช่วง 2 วัน การเปรียบเทียบนี้ไม่ได้บอกว่าร่างกายต้องการน้ำเท่าไรนะคะ

An unsupported expression gives a neutral opening. The stored choice stays intact.

### Expanded evidence for the seven-date fixture

**Baseline · English disclosure before opening More detail**

> Positive water amounts
> Usable dates · 7 of 7 recorded dates
> Mean 2571 ml per date · range 1000–4000 ml
> Activity-based reference range
> Usable dates · 5 of 7 recorded dates
> Dates below 2 · within 1 · above 2
> Excluded information
> Some values were left out because their meaning is unclear.
> Hydration and Estimated activity load · some values may come from blanks recorded as zeros or have unclear origins

**Candidate · English disclosure before opening More detail**

> Positive water amounts
> Usable dates · 7 of 7 recorded dates
> Mean 2,571 ml per date · range 1,000–4,000 ml
> Water comparison by activity
> Usable dates · 5 of 7 recorded dates
> Dates below 2 · within 1 · above 2
> MHB uses recorded activities and, for some activities, a usable load score. Both endpoints count as within the range.
> Dec 10, 2026 · 1,000 ml · 2,000–2,400 ml · Below range
> Dec 11, 2026 · 2,000 ml · 2,400–2,800 ml · Below range
> Dec 12, 2026 · 2,500 ml · 2,400–2,800 ml · Within range
> Dec 13, 2026 · 3,000 ml · 2,000–2,400 ml · Above range
> Dec 14, 2026 · 4,000 ml · 2,400–2,800 ml · Above range
> Dec 15, 2026 · 2,500 ml · No activity recorded
> Dec 16, 2026 · 3,000 ml · This activity needs a load score. None was recorded.
> Excluded information
> Paired records · Hydration and Estimated activity load · some values may come from blanks recorded as zeros or have unclear origins

### Qualification

- Baseline 359/359. Candidate 364/364, including five new tests. Focused Overview 52/52 and Daily 120/120. No failures, skips or cancellations. JavaScript syntax and git diff whitespace checks passed.
- 15 synthetic fixture sets across 7, 14, 30 and all, six focus modes and three languages produced 1,080 paired Overview readings. Coverage, selected IDs, claim rules and numeric facts, previous trace fields, relationship decisions, limitations and invitations matched. All 255 selected comparisons reconciled with the date classifications. The evidence module is unchanged.
- The 387 B.1 cases matched exactly for generated text, framed plans, source signatures and root metadata. The integrated suite covered six Thai tones, historical retention, explicit regeneration, canonical text, mid-reveal Save, invalidation, reveal timing, reduced motion and Save Status. Slice A P0 clear/import and P1 stale Save rejection checks retained zero unintended writes.
- Synthetic storage snapshots and write counters stayed unchanged during Overview generation, disclosure, close and reopen. The cached result was reused. Changing the period invalidated the visible reading. Existing tests cover changes to saved data, language and Profile.
- Isolated Chrome 159 used loopback, blocked service workers and external requests, and synthetic storage. Thai 390 dark, Thai 320 light at 125%, Chinese 390 light at 125% with reduced motion and English 1280 dark each produced paired main and expanded screenshots. Keyboard activation, visible focus, named reading region, disclosure toggle, cache reuse and zero horizontal overflow passed. The reduced-motion case had no Orb animation. Sixteen captures remain outside the repository.

### Remaining acceptance and release gate

Physical iPhone, VoiceOver and fluent TH/EN/ZH review remain pending. Check the density of long date lists and the clarity of zero categories at narrow widths. A separate Daily review should consider replacing “ส่วนที่มาของพลังงาน ระบุไว้ว่า ‘ยังไม่แน่ใจ’” with “สำหรับเหตุผลที่รู้สึกมีพลังงานระดับนี้ เลือกไว้ว่า ‘ยังไม่แน่ใจ’”. This identifies the reason for the recorded energy state and preserves the selected uncertainty. Human Owner approval is required for that wording.

Classify the integrated work as a Language & Communication Patch. Recommend retaining the existing localized notice and acknowledgment. A separate gate should verify the combined candidate, apply provisional v2.6.7 and shell v0.1.40, then qualify a natural upgrade from public v0.1.39 with synthetic storage, provenance, acknowledgment and offline checks. The current public cache version must never serve different deployed assets.

## Round C · Integrated release preparation

**Ready for Human Owner release review — v2.6.7 · In Tune with Life · Language & Communication Patch · shell v0.1.40**

### Verified starting point

Clean main at b27e7364cacebcfcd2a038f746f66403fca96bb1 followed 8120189 and 6b81aa4, three commits ahead of origin/main. Both the tracking reference and the remote main resolved to cf4fa729388b247285318065785c686c1370e2a9. GitHub Pages run 36 succeeded at that commit. The public root, 44 named shell files and worker matched the corresponding Git bytes across 46 responses. The starting suite passed 364/364 on v2.6.6 and shell v0.1.39.

The title, Welcome, About, three locale labels, README and guides now identify the candidate. The worker changes only its shell version. The public deployment remains at v2.6.6. The existing TH/EN/ZH v2-6-4-care-and-clarity notice, dismissal and acknowledgment behavior remain in effect. No separate announcement is recommended. The local January 1–21, 2027 greeting expires on January 22. The notice and seasonal code matched the public commit.

### Final language decisions

Daily Reflection now refers to the reason for the recorded energy state. The compact forms retain their short separator and the original quoted selection. Historical framing remains date-specific. The English wording already refers to the reason and the Chinese wording explicitly refers to the energy state. Both remain intact. Full English and Chinese tone differentiation remains deferred.

**Daily · baseline**

> พี่ Toon คะ เมื่อมองบันทึกวันนี้ หนูเห็นว่า นอน 4.5 ชั่วโมง และบันทึกว่ารู้สึกมีพลังงานระดับ “ดี” ส่วนที่มาของพลังงาน ระบุไว้ว่า “ยังไม่แน่ใจ” ทั้งสองอย่างอยู่ด้วยกันได้ โดยไม่ต้องรีบหาคำอธิบายนะคะ 🩵

**Daily · candidate**

> พี่ Toon คะ เมื่อมองบันทึกวันนี้ หนูเห็นว่า นอน 4.5 ชั่วโมง และบันทึกว่ารู้สึกมีพลังงานระดับ “ดี” สำหรับเหตุผลที่รู้สึกมีพลังงานระดับนี้ เลือกไว้ว่า “ยังไม่แน่ใจ” ทั้งสองอย่างอยู่ด้วยกันได้ โดยไม่ต้องรีบหาคำอธิบายนะคะ 🩵

**Compact candidate**

> พี่ Toon สรุปจากบันทึก นอน 4.5 ชั่วโมง · พลังงาน “ดี” · เหตุผลที่รู้สึกมีพลังงานระดับนี้ “ยังไม่แน่ใจ” ทั้งสองอย่างอยู่ด้วยกันได้ โดยไม่ต้องรีบหาคำอธิบายนะคะ 🩵

**Historical candidate**

> บันทึกวันที่ 2026-12-29
>
> พี่ pnat คะ นอน 4.5 ชั่วโมง และบันทึกว่ารู้สึกมีพลังงานระดับ “ดี” สำหรับเหตุผลที่รู้สึกมีพลังงานระดับนี้ เลือกไว้ว่า “ยังไม่แน่ใจ” ทั้งสองอย่างอยู่ด้วยกันได้ โดยไม่ต้องรีบหาคำอธิบายนะคะ 🩵

The Thai Overview now identifies recorded water amounts and explicitly excludes zero. The same wording applies to equal and varied amounts. Missing, invalid, ambiguous and disputed observations follow the existing admission rules. English and Chinese retain their positive-water qualifiers. The detailed disclosure preserves its explicit definition. The displayed values describe entries and cannot establish physiological intake or need.

**Overview · baseline**

> พี่ Toon คะ จาก 7 วันที่บันทึกน้ำไว้มากกว่าศูนย์ เฉลี่ยวันละ 2,571 มล. โดยแต่ละวันบันทึกไว้ 1,000–4,000 มล. ค่ะ
>
> MHB เลือกช่วงเปรียบเทียบตามกิจกรรมที่บันทึกไว้ได้ 5 จาก 7 วันค่ะ ต่ำกว่าช่วง 2 วัน อยู่ในช่วง 1 วัน และสูงกว่าช่วง 2 วัน การเปรียบเทียบนี้ไม่ได้บอกว่าร่างกายต้องการน้ำเท่าไรนะคะ

**Overview · candidate**

> พี่ Toon คะ จาก 7 วันที่มีบันทึกปริมาณน้ำ (ไม่นับค่า 0) เฉลี่ยวันละ 2,571 มล. โดยแต่ละวันบันทึกไว้ 1,000–4,000 มล. ค่ะ
>
> MHB เลือกช่วงเปรียบเทียบตามกิจกรรมที่บันทึกไว้ได้ 5 จาก 7 วันค่ะ ต่ำกว่าช่วง 2 วัน อยู่ในช่วง 1 วัน และสูงกว่าช่วง 2 วัน การเปรียบเทียบนี้ไม่ได้บอกว่าร่างกายต้องการน้ำเท่าไรนะคะ

### Integrated evidence

- The 387 Daily cases matched B.1 before the edit. Afterward all plans, temporal framing, source signatures and root tuples matched. Exactly 27 readings changed, each through the authorized Thai substitution. The remaining 360 texts matched exactly. The matrix includes seven roots, six Thai tones, five temporal contexts, three languages, addressing variants, missing observations and quotations.
- All 1,080 Overview cases matched B.2 for selection, facts, coverage, trace including date details, relationships, limits and invitations. Exactly 96 Thai readings changed only in the water phrase. All 255 selected comparisons reconciled with the original classifications and denominators. All 45 rendered evidence panels matched. Overview open, expand, collapse and reopen preserved storage, reused the cached reading and invalidated on a changed selection.
- The final suite passed 366/366 with zero failures, skips or cancellations. The integrated selection passed 209/209. Two new tests cover Thai energy attribution and water coverage. Updated the phrase assertion and product and cache assertions. The first full run flagged two remaining v0.1.39 expectations in responsible sharing and sleep-first check-in. Both now assert v0.1.40. No assertions were relaxed. JavaScript syntax and whitespace checks passed. The earlier unexplained R3-B process failure remains a historical limitation.
- Slice A protected sleep and Mind Note after clear and import. Stale saves with and without retained readings produced zero unintended writes. The suite covered unknown provenance, invalidation, retention status and explicit replacement. Browser checks preserved the signed text on Profile and language changes and reload. Saving during reveal retained the full canonical text. Historical restoration appeared settled.

### Natural upgrade and offline use

Chrome 159 used a fresh synthetic context on a loopback origin. The server read the public Git assets first and then the candidate. Both workers cached 45 entries whose hashes matched their respective files. The new worker waited while two controlled clients continued to serve the old script. Closing one client left the worker waiting. Closing the last client allowed natural activation. Only the old MHB cache was removed. An unrelated cache and its sentinel survived.

The old app saved two readings, Manual Sleep & Recovery and Auto, plus a third date with saved observations and a generated draft. The nine observed localStorage values matched byte for byte after activation and both offline reloads. These were mindfulHealthDailyLog, three dated mindfulHealthBalance drafts, mhb_user_intention_profile_v1, mhb_awareness_preferences_v1, mindfulHealthLanguage, mindfulHealthTheme and mindfulHealthReleaseNotice. The Thai Profile, gentle tone, consent, root metadata, signed words, draft provenance and acknowledgment survived. There was no migration, forced activation, forced reload or storage clearing.

Offline navigation, historical Restore, explicit generation and Save on the third date, and Overview generation and evidence toggling passed. The two earlier readings retained their original words. SheetJS was unavailable in this offline context. Its external dependency remains outside the cached shell.

### Excel and browser qualification

SheetJS 0.20.3 serialized and parsed synthetic XLSX bytes in memory. On identical inputs, the public and candidate exports matched every cell, sheet order and column order across Daily_Log, Summary, Reflections, Field_Context, Field_Review, Column_Guide, AI_Context, User_Intention_Profile and Meal_Log. A separate round trip retained the new signed reading, multilingual legacy text, numeric values, root tuples, Profile choices and same-date Restore. Field_Context counted three known dates, one Auto, two Sleep & Recovery and one unknown. A conflicting duplicate date and a cancelled import each produced zero writes. The workbook carries saved text and root metadata. Draft provenance stays local. Native Microsoft Excel acceptance remains pending.

Chrome emulation covered Thai at 390 px dark and 320 px light with 125% text, Chinese at 390 px light with 125% text and reduced motion, and English desktop at 1280 px dark. Keyboard activation, named reading region, visible focus, Save description, disclosure state and 35-date evidence lists passed without horizontal overflow. The normal pulse remained 520 ms and reduced motion used 0 ms. January 1 and 21 showed the greeting. December 31, January 22 and January 1, 2028 hid it. The 24 paired captures use identical inputs and remain outside the repository.

### Human acceptance before publication

- On an isolated candidate, check Thai and Latin names, all Profile choices, uncertainty wording, the reveal and Save, then change Profile and language and restore the earlier reading. Review seven water dates and five comparisons with the 2/1/2 distribution. Expand the evidence and check the two missing-context explanations.
- Check VoiceOver order, enlarged text, keyboard focus and the long list on a physical iPhone. Review the Thai repetition of “รู้สึกมีพลังงานระดับนี้” and the zero qualifier with fluent readers. Review English and Chinese separately.
- For a browser-only preview, serve only the shell allowlist on a trusted local network. Use an isolated origin and synthetic records. A plain HTTP LAN preview cannot qualify installed offline behavior. Use a separate secure origin for installed testing.
- In native Excel, open a synthetic export, resave a separate copy and import it into an isolated candidate. Verify text, roots, date counts and Profile. Confirm that the conflicting-date fixture is rejected.
- After separately authorized publication, check natural update, retained records and acknowledgment, greeting visibility for the local date, then offline reopening. Keep production storage and the existing installation intact.

The complete release diff contains only the intended runtime, test and documentation files. The master workbook, dependencies, health records, storage snapshots and private browser artifacts are outside the diff. Publication requires Human Owner authorization.
