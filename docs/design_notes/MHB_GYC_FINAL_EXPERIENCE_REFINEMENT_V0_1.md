# MHB GYC-E.2 · Final experience and communication refinement v0.1

## Review and scope

The Human Owner accepted the desktop placement and compact hierarchy of [GYC-D](MHB_GYC_REFLECTION_SURFACE_V0_1.md) after using the production runtime with synthetic records. The review identified repetitive status messages, a dense consent paragraph, an ambiguous mode label and a sparse-day reading that implied the body might be better suited to rest.

The starting worktree was clean on main at `ee658f9`, six commits ahead of `origin/main` at `49899ea`. The full Node suite passed 241/241. Product v2.5 — Back to Balance used shell v0.1.22 and the TH/EN/ZH `living-overview-introduction` notice. There were no pending release communication edits.

The change is limited to [Profile copy and status presentation](../../js/awarenessProfile.js), [Profile markup](../../index.html), [spacing and line breaks](../../style.css) and three localized sparse-day messages in [script.js](../../script.js). The [GYC-B engine](MHB_GYC_EVIDENCE_POLICY_ENGINE_V0_1.md) and [C.2 storage contract](MHB_GYC_PREFERENCE_PERSISTENCE_CONSENT_V0_1.md) remain authoritative.

## Profile before and after

The new status announces the action or problem first and the effective mode on a separate line. The second line comes from the resolved saved snapshot. The selected radio and rule preview describe the draft. A clean saved configuration needs only the effective mode. A successful Save appears after the existing readback check. Failure, conflict or incompatibility retains its own guidance.

| Locale | Before · unsaved Auto | After · unsaved Auto |
|---|---|---|
| TH | ยังไม่บันทึก · ปิด · มีการแก้ไขที่ยังไม่ได้บันทึก | ยังไม่ได้บันทึกการเปลี่ยนแปลง<br>การตั้งค่าที่ใช้อยู่: ปิด |
| EN | No settings saved · Off · Unsaved changes | Unsaved changes<br>In use: Off |
| ZH | 尚未保存设置 · 关闭 · 有未保存的更改 | 有未保存的更改<br>当前生效：关闭 |

| Locale | Before · saved Custom | After · saved Custom |
|---|---|---|
| TH | บันทึกไว้ · กำหนดเอง · บันทึกการตั้งค่าการใส่ใจแล้ว | บันทึกการตั้งค่าแล้ว<br>การตั้งค่าที่ใช้อยู่: กำหนดเอง |
| EN | Saved mode · Custom · Awareness settings saved. | Settings saved.<br>In use: Custom |
| ZH | 已保存的模式 · 自定义 · 关注设置已保存。 | 设置已保存。<br>当前生效：自定义 |

The atomic status region retains its existing accessible role. Missing settings show a short invitation and effective Off. A legacy choice stays inactive pending review and Save. Invalid Custom explains the missing topic or target in the preview and blocks Save. A failed write reports the error beside the last confirmed mode. A cross-tab conflict preserves the draft and identifies the effective mode from storage. Discard adopts the latest state. Forget removes the saved choices.

## Consent and hierarchy

Before, a general introduction preceded one bold paragraph covering activation, evidence, placement and local storage. For example, English displayed “Choose what you’d like to notice before reading your Daily Reflection.” followed by “Saving Auto or Custom lets MHB show matching Daily Log entries from the calendar day before your selected date in Daily Reflection. These settings stay in this browser and are excluded from Excel.”

The revised header uses two short paragraphs and a quieter local-storage note. The entire explanation remains associated with the mode group and Save. The mode labels changed from รูปแบบการดูบันทึก, Review mode and 回顾方式 to the following.

| Locale | Mode label | Exact header copy |
|---|---|---|
| TH | รูปแบบการใส่ใจ | MHB ดูเฉพาะ Daily Log ที่บันทึกไว้ในวันก่อนวันที่เลือก<br>บันทึกโหมดอัตโนมัติหรือกำหนดเองเพื่อแสดงรายการที่ตรงเกณฑ์ในคำสะท้อนรายวัน<br>เก็บการตั้งค่าในเบราว์เซอร์นี้เท่านั้น ไม่รวมใน Excel |
| EN | Awareness mode | MHB checks only the saved Daily Log for the day before your selected date.<br>Save Auto or Custom to show matching entries in Daily Reflection.<br>Settings stay in this browser. Excel excludes them. |
| ZH | 关注模式 | MHB 只查看所选日期前一天已保存的 Daily Log 记录。<br>保存自动或自定义模式后，每日反思会显示符合条件的记录。<br>设置仅保存在此浏览器中，Excel 文件不包含这些设置。 |

The dedicated Save remains independent of name, addressing and closing tone. The permission field, storage key, version, retained Custom choices, error handling and cross-tab checks are unchanged. The original C.2 choices still require confirmation. The policy disclosure retains all three research references.

## Sparse-day evidence audit

Both `buildReflectionFromSignals` and `buildReflectionDisplayFromSignals` call `buildLowDataNuTuenSaiReflection`. With no meaningful current input, `getPreviousLogContinuityCue` examines up to three earlier saved rows from `getPreviousLogContext`. These can span gaps. With a meaningful but thin current input, the separate `thinData` path applies. The rhythm opening comes from the date-gap context. None of these choices uses GYC visibility.

| Communication key | Existing trigger | Wording decision |
|---|---|---|
| `lowDataReflection.previousLoad` | A score ≥ 6, a recognized high label, a run detail or a qualifying sport in any of the earlier rows. This cue takes priority over water. | Earlier activity is context. Even a sport entry with a score of 3 can trigger this branch. The evidence cannot establish present physiological strain or suitability for rest. |
| `lowDataReflection.previousWater` | Positive recorded water ≤ 1,500 ml when no earlier load cue wins. | Keep the water topic and remove the suggestion to begin with water. A partial record cannot establish a present need. |
| `lowDataReflection.previousSleep` | Earlier sleep below six hours or the existing low-sleep fallback after load and water checks. | Keep the sleep topic and remove the suggested recovery rhythm. |

Only these three message keys changed in TH, EN and ZH. Each gives a brief optional invitation to add one observation. The no-data, thin-data, mind, drinks and generic branches retain their own logic and wording. The root, greeting, addressing, Thai closing and signature pipelines retain their existing behavior. No change to evidence selection, scoring, policy or generation was required.

## Captured Daily Reflection before and after

The browser used one synthetic record on the exact preceding day with 1,250 ml water and 6 load points, an empty current form, the Auto root and default Profile. The GYC strip displayed both facts. The following are the generated readings, with the rhythm opening on a separate line.

**TH · before**

> สวัสดีค่ะพี่ วันนี้เรากลับมาอ่านต่อจากเมื่อวานได้เลยค่ะ<br>วันนี้ยังมีข้อมูลใหม่ไม่มาก จากวันที่บันทึกไว้ก่อนหน้า ร่างกายอาจยังเหมาะกับการเริ่มจากการพักมากกว่าการเร่งเพิ่มงาน ลองเติมน้ำ การพัก หรือภาวะใจของวันนี้เท่าที่จริงก็พอค่ะ 🩵

**TH · after**

> สวัสดีค่ะพี่ วันนี้เรากลับมาอ่านต่อจากเมื่อวานได้เลยค่ะ<br>วันนี้ยังมีข้อมูลไม่มาก บันทึกกิจกรรมก่อนหน้าเป็นเพียงบริบท ถ้าอยากเติมอะไร ลองเริ่มจากสิ่งที่สังเกตได้ตอนนี้สักอย่างนะคะ 🩵

**EN · before**

> Welcome back. We can continue from yesterday and begin with what is here today.<br>There is not much recorded for today yet. The previous log can gently remind us to leave room for recovery, but it cannot speak for today. Add water, rest, or an inner state when ready. 🩵

**EN · after**

> Welcome back. We can continue from yesterday and begin with what is here today.<br>There’s little recorded for today. Earlier activity entries offer context. If you like, add one thing you notice now. 🩵

**ZH · before**

> 欢迎回来。我们可以接着昨天，从今天记录的内容继续读。<br>今天记录的内容还很少。之前的记录可以轻轻提醒我们为恢复留一点空间，但不能代替今天。准备好时，先写下饮水、休息或内在状态的一点就可以。 🩵

**ZH · after**

> 欢迎回来。我们可以接着昨天，从今天记录的内容继续读。<br>今天的记录还很少。之前的活动记录可以作为参考。如果愿意，可以写下此刻留意到的一件事。 🩵

The compact strip remains above the heading. It already labels the score as app points, identifies the MHB range and explains the limits of the score in its disclosure. The strip carries the numeric facts. The new sparse-day body mentions the topic without repeating the values. The existing rhythm greeting can still refer to yesterday. The invitation in the strip and the invitation to record a detail are independently optional.

## Verification

Node v24.14.1 used synthetic data. The [status tests](../../tests/gycAwarenessPreferences.test.js) now check the exact two-line state after a draft, failure, Save and conflict. The [Daily tests](../../tests/dailyReflectionInvalidation.test.js) cover high numeric load, label-only evidence, sport below the high threshold, water, sleep, the three-row limit and current-day inputs. They verify generated and displayed text, reload, provenance and unchanged historical rows.

| Suite | Passed |
|---|---:|
| GYC-B engine | 21/21 |
| GYC-C.1 Profile | 6/6 |
| GYC-C.2 consent and status | 12/12 |
| GYC-D surface | 11/11 |
| Daily Reflection invalidation and provenance | 24/24 |
| Combined focused regression | 200/200 |
| Full Node regression | 244/244 |

The totals overlap. The full command was `node --test tests/*.test.js tests/*.test.mjs`. No failures or skips. JavaScript syntax, whitespace and documentation link checks passed.

Playwright drove headless Chrome 159.0.8154.113 on macOS with fresh loopback contexts, synthetic records, reduced motion and an external SheetJS stub. The four configurations were 390 × 844 TH light, 320 × 844 EN dark, 430 × 844 ZH light and 1280 × 900 EN light. Twenty-four screenshots outside the repository capture the dirty Profile, saved Custom and sparse Reflection before and after. The filename pattern is `e2-<before|after>-<locale>-<width>-<dirty|saved|reflection>.png`.

Mobile checks used emulated touch. Desktop checks used keyboard radio navigation, visible focus and pointer interaction. The browser exposed the labeled Save action and both status roles. Checks covered Off, Auto, Custom, incomplete selection, missing target, failed Save, incompatible consent, cross-tab conflict, Discard, Forget, independent Save actions, GYC disclosure and three research links. No horizontal overflow or unexpected console errors appeared.

Separate browser checks preserved the generated reading, provenance, Living Overview cache and serialized log through awareness changes. The existing Profile and Reflection regressions covered addressing, closing tone, source invalidation and Excel boundaries. The browser used no live workbook. No personal records or workbook template were accessed.

## Shell and release handoff

The cached HTML, CSS and JavaScript changed. [sw.js](../../sw.js) advances one revision to **v0.1.23** with the same 45 assets. Chrome verified v0.1.22 control during the wait and an old-shell reload. Closing all controlled pages allowed natural activation. The first new navigation and two offline reloads matched all 27 local HTML, CSS and script responses byte for byte. The old generated text and provenance survived the upgrade. Explicit clearing and regeneration displayed the revised copy. Existing compatible awareness consent remained effective.

**Experience Patch — Profile clarity and evidence-bound Reflection wording.** Product v2.5 — Back to Balance keeps the TH/EN/ZH `living-overview-introduction` notice. No new announcement is recommended for this refinement. GYC-E.3 can prepare the broader release communication for review. A later change to a cached notice asset needs its own shell revision under the [release protocol](../MHB_RELEASE_COMMUNICATION_PROTOCOL.md).

Physical iPhone, Safari, installed PWA and VoiceOver speech checks remain open. Review the two-line status, source-date clarity, larger text and disclosure focus on device. Further work on the wider composer, remaining sparse-day cues, visual redesign and public guides belongs to separate review. Human Owner and NuTuenSai approval remains pending.
