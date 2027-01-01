# Mindful Health Balance v2.6 — In Tune with Life

## Public Release Preparation v0.1

**Ready for Human Review · Target 2027-01-01 · Publication pending.** The clean starting point was main at `3d7885d09cace35465b80f89dfa95f0a18a530be`, parent `3c9b107`, seven commits ahead of local tracking ref `8351dec`. Baseline v2.5 — Back to Balance, shell v0.1.32, 328/328 tests. The [qualification record](MHB_V2_6_RELEASE_QUALIFICATION_V0_1.md) preserves the original BLOCKED finding. The [Excel correction](MHB_EXCEL_INTEGRITY_AND_REFLECTION_PREFERENCE_FOUNDATION_V0_1.md) resolved P1 for new imports with PASS WITH CONDITIONS. Earlier damaged associations still require original records for review.

## Product identity and human agency

**MHB-led AI Alignment · Your Life · Your Context · Your AI**

MHB organizes daily observations and reflections into user-owned context. Local deterministic readings and personal review work independently. Sharing is optional and manual. The user decides what to share, what it means and what to do. External AI services have their own privacy practices and MHB cannot guarantee their responses.

The document title, Welcome, About, README and guides identify the candidate. The technical shell is v0.1.33. The existing installation identity, navigation, local keys and reflection engine are retained. No new external AI calls, analytics or uploads.

## Onboarding insight and workflow

On 1 January 2027 one early user understood the physical and mental self-care scope and asked whether saving would overwrite yesterday. This is one qualitative observation. The Log & Excel heading now answers the question directly. The existing help route to About explains the file and device boundaries.

The Daily Log save path finds the selected date, confirms replacement and updates the requested layer. Another date adds a row. A generated reading remains exploratory until explicit Save. Export reads saved records and supported optional data. Replacing the downloaded file leaves local records untouched. Verify a dated copy before replacing an older backup. Manual import replaces the destination log after confirmation, with separate Profile consent. Ambiguous reflection associations stop before writes. Drafts, awareness settings and full meal details are outside workbook restoration.

## Greeting and notice

The existing Welcome logo introduces the product. The seasonal card follows the entry controls and precedes the update. Its blue and lavender surfaces use static light and dark styles. The card has no acknowledgment, timer or storage key. It appears whenever Welcome opens, including first visits and reopening from About. Begin Today stays available above the card. A later approved release can remove the `new-year-card` section, its style rules and four localized year keys, update the associated test and increment the shell. No automatic expiry.

**Product Update** under the [communication protocol](../MHB_RELEASE_COMMUNICATION_PROTOCOL.md). The combined TH/EN/ZH notice uses `v2-6-in-tune-with-life`. The existing renderer supports three highlights. The description introduces reflection, then the highlights address saved choices, protected import and optional AI. First visits establish the current notice baseline. Returning users with an earlier acknowledgment can see the update. Got it and Dismiss affect only the existing notice key. About retains the same text. Gentle Yesterday Context consent remains a separate Profile action.

## AI-readable workbook

The existing AI_Context Key/Value sheet now has 17 entries, including five new rows for the approach, date and evidence ownership, interpretation limits, optional sharing and human agency. The root entry distinguishes Auto, unknown and ambiguous cases. Field_Context keeps all 21 rows including the saved history summary. Column_Guide clarifies that `manual_picker` includes default Auto and cannot prove a click. Missing observations, default zero, derived scores, earlier text and generated readings require distinct treatment. Exploratory relationships cannot establish causation. The guidance does not control an external model.

> MHB provides structured context. AI supports interpretation. The human remains the owner of meaning, data and decisions.

## Verification

- Node v24.14.1 passed 331/331 with zero failures, cancellations, skips or todos. Three additions cover greeting independence, AI context and same-date versus new-date Save. Existing release checks now target the new identity. Syntax checks and `git diff --check` passed. The earlier R3-B process exit remains unexplained.
- SheetJS 0.20.3 serialized and parsed actual synthetic XLSX bytes. All nine original sheet names and exact ordered headers matched. The three context sheets passed content checks. Four unique dates preserved signed text, metadata, legacy values, blank and zero sleep and multilingual content. Re-export retained three known dates and one unknown. Duplicate-date conflicts including ISO/serial aliases and cancellation produced zero writes. Blank duplicates and identical complete associations retained both rows. Historical Restore passed.
- Chrome 159 on isolated loopback covered Thai dark at 320 px, Chinese light at 390 px and English dark at 1280 px. Checked Welcome, About, Log & Excel, notice parity, old acknowledgment, first visit, dismissal, enlarged text, keyboard, reduced motion, Save and Restore, localized rejection, Profile and awareness independence. The initial harness checked the new card in an old client and attempted storage access on blank pages. The corrected harness used the actual client version and loopback origin and passed with page-error assertions enabled.
- Direct upgrade from committed public tracking baseline `8351dec` (v0.1.27) to the candidate v0.1.33 waited behind two controlled clients. Closing both activated the new worker naturally. Only the new cache remained. Nine synthetic storage keys and provenance survived. Two offline reloads, offline generation and retained-date midnight behavior passed. The test served the supported SheetJS asset locally. No production storage was used.
- README and the three user guides align the seven perspectives, Thai Daily tone and Overview ending, independent awareness, save and transfer instructions, optional sharing and privacy. The public app URL returned HTTP 200. Installation instructions retain Safari Share → Add to Home Screen and separate storage guidance. No public screenshot references or separate changelog were present. The README version history identifies the candidate.

## Acceptance before publication

1. pnat and NuTuenSai review the three languages, seasonal greeting, notice and ownership language.
2. On an isolated iPhone origin check Safari, enlarged text, VoiceOver order, date updates, explicit Save and the rejection message. Use a secure origin for installed PWA, offline reopening and upgrade acceptance.
3. Open and resave a synthetic workbook in Microsoft Excel. Check dates, signed text, context sheets and root counts. Reimport into an isolated destination and confirm the ambiguous workbook stops.
4. Confirm the approved delivery assets match the qualified candidate. Repeat the direct upgrade if the release changes. Publication requires separate owner authorization.

## Exact localized candidate copy

The shared greeting reads **MINDFUL HEALTH BALANCE**, **Happy New Year 2027**, **In Tune with Life** and closes with **With care,** followed by **pnat & NuTuenSai 🩵**.

### TH

**Welcome**

บันทึกชีวิตประจำวันอย่างมีความหมาย เพื่อกลับมาทบทวนตัวเอง และนำบริบทของคุณไปทำงานร่วมกับ AI ได้เมื่อคุณต้องการ

**New Year**

ขอให้ปีนี้เป็นปีที่คุณได้ใช้ชีวิตในจังหวะของตัวเอง

มีสุขภาพที่ดี มีเวลาพักผ่อน มีพื้นที่ให้ความรู้สึก และมีความสุขกับเรื่องธรรมดาระหว่างทาง

ไม่จำเป็นต้องเป็นตัวเองที่ดีขึ้นทุกวัน เพียงไม่ลืมดูแลตัวเองในแต่ละวันก็เพียงพอแล้ว

อย่าลืมดูแลตัวเองด้วยน๊าา ☀️🍵📘

**About**

MHB จัดข้อมูลที่คุณบันทึกและคำสะท้อนให้อยู่ในบริบทของแต่ละวัน คุณทบทวนได้ด้วยตัวเองโดยไม่ต้องใช้ AI หากอยากให้ AI ช่วยมองอีกมุม คุณเลือกได้ว่าจะส่งอะไรให้บริการใด ตรวจสอบความเป็นส่วนตัวก่อนแชร์ เพราะไฟล์อาจมีข้อมูลส่วนตัว MHB ไม่ควบคุมหรือรับประกันคำตอบของ AI ความหมาย ข้อมูล และการตัดสินใจเป็นของคุณ

**Log & Excel**

เติมข้อมูลได้ตลอดวัน บันทึกซ้ำจะอัปเดตเฉพาะส่วนที่บันทึกของวันที่เลือก บันทึกวันใหม่แล้วข้อมูลเมื่อวานยังอยู่

ส่งออกประวัติที่เก็บไว้เป็น Excel เพื่อทบทวนเอง หรือเลือกแบ่งปันกับ AI ที่คุณไว้ใจ ตรวจสอบไฟล์ก่อนแชร์

**Save, export and import help**

บันทึกได้หลายครั้งระหว่างวัน เมื่อบันทึกซ้ำ ระบบจะขอยืนยันและอัปเดตเฉพาะส่วนที่เลือกของวันนั้น วันอื่นยังอยู่เหมือนเดิม กดบันทึกลง Daily Log เพื่อเก็บข้อมูล อย่าพึ่งพาฉบับร่างเพียงอย่างเดียว

ไปที่ ภาพรวม → Log & Excel → Export Master Excel เพื่อส่งออกประวัติที่รองรับในเครื่องนี้ เก็บไฟล์พร้อมวันที่เป็นระยะ เปิดตรวจสอบไฟล์ใหม่ก่อนแทนที่ไฟล์สำรองเดิม การแทนที่ไฟล์ไม่เปลี่ยนบันทึกใน MHB

Excel ไม่ได้สำรองทุกอย่าง เช่น ฉบับร่าง การตั้งค่าการใส่ใจ และข้อมูลมื้ออาหารทั้งหมด

ย้ายข้อมูลเองผ่าน Log & Excel บนอุปกรณ์ปลายทาง ไม่มีการซิงก์อัตโนมัติ สำรองข้อมูลปลายทางก่อน เมื่อตรวจสอบตัวอย่างและยืนยัน การนำเข้าจะแทนที่ Daily Log ทั้งชุดโดยไม่รวมกับของเดิม โปรไฟล์ขอยืนยันแยกต่างหาก หากจับคู่คำสะท้อนไม่ชัดเจน ระบบจะระบุวันที่และหยุดก่อนเปลี่ยนข้อมูล

**มีอะไรใหม่ใน v2.6**

เลือกทบทวนได้ 7 มุมมอง NuTuenSai สะท้อนจากสิ่งที่บันทึกและช่วงเวลาที่คุณกดอ่าน ด้วยภาษาที่เป็นธรรมชาติและบอกความไม่แน่ใจไว้อย่างชัดเจน

- อ่านได้หลายครั้ง เก็บคำสะท้อนที่บันทึกสำเร็จล่าสุดของวันที่เลือกไว้หนึ่งมุมมอง Excel สรุปวันที่เก็บไว้ แยก Auto จากมุมมองที่เลือกเองเมื่อมีข้อมูลยืนยัน
- หากจับคู่คำสะท้อนย้อนหลังไม่ได้ชัดเจน ระบบจะหยุดนำเข้าและบอกวันที่ที่ต้องตรวจสอบ ไฟล์เดิมที่รองรับยังใช้ได้
- ทบทวนได้เองโดยไม่ต้องใช้ AI หากอยากให้ AI ช่วยอ่านบริบท คุณเลือกได้ว่าจะแชร์อะไร

### EN

**Welcome**

Record your daily life with meaning, revisit your experiences, and bring your own context to an AI of your choice whenever you wish.

**New Year**

May this be a year you get to live at your own pace.

Wishing you good health, time to rest, room for your feelings and joy in the ordinary things along the way.

You don’t have to become a better version of yourself every day. Taking a little care of yourself each day is enough.

Remember to take good care of yourself, too ☀️🍵📘

**About**

MHB organizes your observations and reflections by date. You can review them on your own, with no AI required. If you’d like another perspective, you choose what to share and with whom. Check the service’s privacy practices first. Your workbook may contain sensitive details. MHB cannot control or guarantee an AI’s answers. The meaning, data and decisions are yours.

**Log & Excel**

Update your entries throughout the day. Saving again updates that part of the selected date. Saving a new date keeps yesterday’s record.

Export your saved history to Excel for personal review. If you’d like an AI to help, check the file first and choose what to share.

**Save, export and import help**

Save as often as you like. When you save again, MHB asks you to confirm and updates only the part you’re saving for that date. Other dates stay intact. Use Save to Daily Log to keep your entries. Drafts can be lost.

Go to Overview → Log & Excel → Export Master Excel to export the supported history stored here. Keep dated backups regularly. Open and check the new file before replacing an older backup. Replacing a file leaves your MHB records untouched.

Excel leaves out some local data, including drafts, awareness settings and full meal details.

Transfer manually through Log & Excel on the other device. Devices do not sync automatically. Back up the destination first. Review the preview before confirming. Import replaces the entire destination Daily Log without merging. Profile has its own confirmation. If a reflection cannot be matched safely, MHB shows the affected dates and stops before changing your data.

**What’s new in v2.6**

Choose from seven perspectives. NuTuenSai now reflects on what you recorded in the context of when you ask, with more natural language and room for uncertainty.

- Read as often as you like. Keep the last reflection you successfully saved for each date. Excel counts saved perspectives, separating Auto from manual choices when the record supports it.
- MHB stops an import and shows the dates to check when earlier reflections can’t be matched safely. Supported older workbooks still work.
- Review your history on your own. If you want help from an AI, you decide what to share.

### ZH

**Welcome**

用心记录日常，回顾自己的经历。需要时，你可以把自己的生活背景分享给你选择的 AI。

**New Year**

愿新的一年，你能按自己的节奏生活。

愿你身体健康，有时间休息，有空间安放自己的感受，也能在一路走来的平凡小事中找到快乐。

你不必每天都成为更好的自己。每天记得照顾好自己，就已经足够了。

别忘了好好照顾自己呀 ☀️🍵📘

**About**

MHB 按日期整理你的观察和回顾。你可以自己翻阅，无需使用 AI。想听听另一种看法时，由你决定分享什么、分享给谁。工作簿可能包含敏感信息，请先了解对方的隐私政策。MHB 无法控制或保证 AI 的回答。记录的意义、数据和决定权都属于你。

**Log & Excel**

一天中可以随时补充记录。再次保存只更新所选日期的相应部分。保存新一天的记录会保留昨天的内容。

将已保存的历史记录导出到 Excel，方便自己回顾。想请 AI 帮忙时，先检查文件，再决定分享哪些内容。

**Save, export and import help**

一天中可以多次保存。再次保存时，MHB 会请你确认，只更新所选日期本次保存的部分，其他日期保持不变。请用“保存到 Daily Log”保留记录，草稿可能丢失。

前往 概览 → 记录与 Excel → 导出 Master Excel，导出本机保存的受支持记录。建议定期保存带日期的备份。先打开并核对新文件，再替换旧备份。替换文件不会改变 MHB 中的记录。

Excel 无法备份所有本地数据，例如草稿、关注设置和完整的餐食详情。

在另一台设备的“记录与 Excel”中手动导入，设备之间不会自动同步。请先备份目标设备的记录。查看预览并确认后，导入会替换目标设备的整个 Daily Log，不会合并。个人资料单独确认。若无法安全匹配回顾，MHB 会列出相关日期并在更改数据前停止导入。

**v2.6 新变化**

你可以从七个角度回顾生活。NuTuenSai 会结合记录和你发起回顾的时间，用更自然的语言表达，也会保留不确定之处。

- 可以多次阅读，每个日期保留最后一次成功保存的回顾。Excel 统计保留的角度，有明确记录时会区分自动模式和手动选择。
- 无法安全匹配历史回顾时，MHB 会停止导入并列出需要核对的日期。原先支持的旧工作簿仍可使用。
- 无需 AI 也能自己回顾。想请 AI 帮忙时，由你决定分享什么。
