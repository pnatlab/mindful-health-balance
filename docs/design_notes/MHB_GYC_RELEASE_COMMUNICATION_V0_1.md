# MHB GYC-E.3 · Gentle Yesterday Context release communication v0.1

**Product Update Communication — Gentle Yesterday Context.** Prepared locally for Human Owner and NuTuenSai review. The release candidate has not been deployed. Physical-device acceptance remains open.

## Accepted baseline

The starting tree was clean on main at `b09c407`, seven commits ahead of `origin/main` at `49899ea`. The full Node regression passed 244/244. Product v2.5 — Back to Balance used shell v0.1.23 and the `living-overview-introduction` notice.

The Human Owner and NuTuenSai accepted the preliminary desktop experience and the [GYC-E.2 refinement](MHB_GYC_FINAL_EXPERIENCE_REFINEMENT_V0_1.md). The accepted scope covers hydration and activity load, explicit local consent, personal water targets, evidence explanations, the compact Reflection strip and clearer Profile and sparse-day wording. The [surface](MHB_GYC_REFLECTION_SURFACE_V0_1.md) and [preference record](MHB_GYC_PREFERENCE_PERSISTENCE_CONSENT_V0_1.md) document the implementation and consent boundaries.

## Exact notice text

The [release notice](../../script.js) uses ID `gentle-yesterday-context-introduction`. Welcome and About share the title, description and three highlights. The copy leads with the user's choice and keeps thresholds, examples and storage details in the guides. The Chinese title uses a natural invitation to look back. Existing localized acknowledgment and dismissal controls remain in place.

### TH · การใส่ใจจากวันก่อน

บันทึกวันก่อนอาจช่วยให้เราสังเกตจังหวะของวันนี้ได้มากขึ้น

- ค่าเริ่มต้นคือปิด หากต้องการเปิด ให้เลือกอัตโนมัติหรือกำหนดเองในโปรไฟล์ แล้วกดบันทึกการตั้งค่าการใส่ใจ
- โหมดกำหนดเองให้คุณเลือกดูน้ำที่บันทึก คะแนนโหลดกิจกรรมของ MHB หรือทั้งสองอย่าง และตั้งเป้าหมายน้ำได้
- เหนือคำสะท้อนรายวัน คุณจะเห็นบันทึกที่ตรงเกณฑ์จากวันก่อนวันที่เลือก กด “ทำไมจึงแสดงข้อความนี้?” เพื่อดูที่มา

### EN · Gentle Yesterday Context

Yesterday’s notes can help you notice your pace today.

- Off by default. In Profile, choose Auto or Custom, then select Save awareness settings.
- In Custom, choose recorded water, MHB activity load points, or both. Set your own water target if you like.
- Above Daily Reflection, see matches from the saved log for the day before your selected date. Open “Why am I seeing this?” for details.

### ZH · 轻轻回看前一天

回看昨天的记录，也许能帮你留意今天的节奏。

- 默认关闭。想开启时，在个人设置中选择自动或自定义，再点击“保存关注设置”。
- 自定义模式下，可选择饮水记录、MHB 活动负荷评分或两者，也可以自己设定饮水目标。
- 每日反思上方会显示所选日期前一天已保存且符合条件的记录。展开“为什么显示这些内容？”即可查看依据。

## Acknowledgment and consent

The [existing Welcome and About markup](../../index.html) and rendering lifecycle are unchanged. A fresh browser with no notice, language or theme preference establishes the current ID as its baseline. A returning browser with `living-overview-introduction` can see the new notice on Welcome. The daily session rule still determines when Welcome opens. About keeps the current notice in a collapsed disclosure.

**Got it** and **Dismiss** store only the current ID under `mindfulHealthReleaseNotice`, hide the notice and return focus to Begin Today. Changing language or theme does not reset acknowledgment. The notice remains readable in About. Storage restrictions can limit acknowledgment persistence.

Awareness remains independent under `mhb_awareness_preferences_v1`. Acknowledgment never grants consent. Missing preferences remain Off. Existing compatible GYC-D consent remains effective. The dedicated Profile Save is the only confirmation path. Earlier C.2 choices still require review and explicit confirmation.

## Public documentation

[README](../../README.md), the [English guide](../../USER_GUIDE_EN.md), [Thai guide](../../USER_GUIDE_TH.md) and [Simplified Chinese guide](../../USER_GUIDE_ZH.md) explain the dedicated Save, Off, Auto and Custom, personal water targets, explanations, pausing and forgetting. They distinguish clearing personalization from deleting the entire saved Profile.

The instructions describe the exact preceding calendar date, including a 1 January example in the guides. Missing dates stay empty. Positive recorded water up to 1,500 ml and activity load from 6 app points use MHB rules. The personal water comparison is strictly below the declared target. Recorded amounts may be partial. A score cannot establish fatigue or recovery needs. A hidden strip conveys no health assessment.

The strip stays separate from the generated reading. Browser-local awareness settings are excluded from Excel. A log import changes the evidence available for comparison and preserves the user's settings. Excel is a partial backup.

## Verification

Node v24.14.1, synthetic data only. The [notice suite](../../tests/gentleUpdateNotice.test.js) covers first use, both dismissal paths, language and theme changes, earlier IDs, localized content and preservation of confirmed Custom consent. The existing engine, Profile, Reflection, Overview, storage, PWA and sharing suites cover the surrounding behavior.

| Suite | Passed |
|---|---:|
| Notice | 6/6 |
| GYC-B engine | 21/21 |
| GYC-C.1 Profile | 6/6 |
| GYC-C.2 preferences | 12/12 |
| GYC-D surface | 11/11 |
| Combined focused regression | 206/206 |
| Full Node regression | 245/245 |

The totals overlap. The full run used `node --test tests/*.test.js tests/*.test.mjs` with zero failures or skips. JavaScript syntax, whitespace and documentation link checks passed.

Playwright drove headless Chrome 159.0.8154.113 on macOS with isolated loopback contexts and a stub for external SheetJS. No personal data or master workbook was accessed. The browser compared the Welcome and About titles and bodies, verified the named Welcome region, three list items, both buttons and the expanded state of the native About disclosure. Mobile checks used emulated touch. Desktop checks included keyboard focus and Enter. No horizontal overflow or unexpected console errors appeared.

| Viewport | Locale and theme | Action | Awareness after acknowledgment |
|---|---|---|---|
| 320 × 844 | EN dark | Dismiss | Off |
| 390 × 844 | TH light | รับทราบ | Off |
| 430 × 844 | ZH dark | 关闭通知 | Saved Auto |
| 1280 × 900 | EN light | Got it | Saved Auto |

All four returning contexts started with the prior notice ID. After acknowledgment, language changes, reopening Welcome and reload preserved suppression. About remained available. The synthetic log and Profile stayed byte-identical. Reflection showed the strip only with confirmed Auto. A separate fresh context established the first-visit baseline without enabling awareness. Nine screenshots were captured outside the repository using the `e3-<locale>-<width>-<welcome|about>` naming pattern, plus a desktop Welcome card.

## Worker and offline verification

The cached [script](../../script.js) changed, so [sw.js](../../sw.js) advances one revision to v0.1.24. The 45-entry asset list and natural activation behavior remain intact.

An isolated local origin served the committed baseline and then the candidate. The active v0.1.23 worker retained control while v0.1.24 waited. A reload still showed the previous notice configuration. Closing the last app client allowed the waiting worker to activate. An observer outside the app scope confirmed that the old worker became redundant and only the new cache remained.

The first navigation after activation ran offline. Welcome showed the new notice, and acknowledgment preserved the existing Auto consent. Two further offline reloads retained the acknowledgment and made the notice available in About. All 27 local HTML, CSS and script responses matched the expected checkout byte for byte at each stage. The saved Profile, Daily Log, generated text and provenance survived. Auto and a subsequently saved Custom target both worked offline.

## 2026 closing checkpoint

- **GYC-A and A.1** established exact-date evidence, independent attention choices and transparent policy. Research on other domains remains available for separate review.
- **GYC-B** implemented deterministic water and load evidence and policy resolution. **GYC-C.1 and C.2** provided the Profile preview, dedicated Save, local persistence, review, withdrawal and conflict handling.
- **GYC-D** added the optional read-only strip and required renewed confirmation for earlier configuration-only choices. **GYC-E.1** provided an isolated synthetic review environment. **GYC-E.2** refined consent copy, status hierarchy and sparse-day communication. **GYC-E.3** prepares the public explanation and localized notice.
- The implementation and communication candidate are complete locally. The release decision and production deployment await Human Owner and NuTuenSai review. Physical iPhone, Safari, installed PWA and VoiceOver speech checks remain open. Review larger text, source-date clarity, focus stability, offline reopening and possible repetition with sparse-day readings.
- Further domains, broader communication personalization and visual redesign remain deferred. Browser storage remains local and subject to clearing. Simultaneous tab edits still have the existing localStorage race window.

The [release communication protocol](../MHB_RELEASE_COMMUNICATION_PROTOCOL.md) governs publication and post-deployment checks. The product identity remains **v2.5 — Back to Balance**. The shell revision and notice ID serve independent purposes.
