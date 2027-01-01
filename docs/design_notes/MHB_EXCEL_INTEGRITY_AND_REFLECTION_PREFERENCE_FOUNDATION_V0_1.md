# MHB Excel Integrity & Reflection Preference Foundation v0.1

## Decision · 1 January 2027 (UTC+07)

**A1 PASS · A2 PASS · A3 PASS · Overall PASS WITH CONDITIONS.** The original [BLOCKED qualification](MHB_V2_6_RELEASE_QUALIFICATION_V0_1.md) remains the record of the failure. The corrected candidate passes targeted requalification. pnat decides whether to proceed to Public Release Preparation. NuTuenSai reviews communication, UX and alignment.

The clean starting point was main at `3c9b107` (qualification), parent `03fa6d9` (voice and guidance), six commits ahead of local tracking ref `8351dec`. Node v24.14.1 passed 321/321. Product v2.5 — Back to Balance, active notice `gentle-yesterday-context-introduction`, starting shell v0.1.31. The candidate uses v0.1.32. All work used isolated synthetic data.

## A1 · Reproduction and independent gate

With SheetJS 0.20.3, generate separate readings on 2026-12-29, export their rows together, serialize to XLSX and import the bytes through the app. A has 2,000 ml and Thai Hydration. B has 900 ml, 4.5 hours, Good, Not sure, work and rest, with Chinese Auto. The original date lookup overwrote A with B. Both rows imported with B's reading and root. Restore paired A's 2,000 ml with B's Chinese reading. The workbook has no record identifier and no contractual positional join.

The corrected import stops before confirmation, lists 2026-12-29, and preserves every destination value. The same result holds with B's date encoded as Excel serial 46385. Instrumentation recorded zero writes and zero confirmations, including with an incoming Profile. The before/after storage snapshots matched for the log, reflections and provenance, draft, Profile, awareness settings, meals and acknowledgment. Cancelling a valid replacement produced one confirmation and zero writes. Profile cancellation after a separately authorized log replacement still applies to Profile only.

Two of four focused tests failed against the baseline. The four passed with the guard, followed by 125 focused tests, 325 full tests and the byte checks before A2/A3. Final hardening also checks unfamiliar root identifiers before normalization and rejects repeated association headers in Reflections.

## Import rules

`importMasterExcel` validates the Daily_Log header, dates and numeric inputs. `planReflectionImport` groups both sheets by normalized calendar date and compares the cleaned text and four root fields before normalizing rows. It accumulates all ambiguous dates before any write. A safe plan continues through the original replacement confirmation, guarded log write and separate Profile decision. Reflections contributes only the existing reflection fields. No identity comes from row order, matching prose or a root alone.

| Input | Result |
| --- | --- |
| Unique date, compatible fields, missing older metadata or Daily_Log alone | Accept. Preserve supported legacy text and blank metadata. |
| Duplicate date with empty reflection fields | Accept and retain all rows. |
| Duplicate date with uniform Daily_Log payload and equally many identical complete Reflections payloads, with no disagreement between sheets | Accept. Each possible pairing gives the same result. |
| Conflicting text, root, label, source or declaration within a date, including a conflict between sheets | Reject the import and identify affected dates. |
| One reading for several rows, extra reading, mixed blank and populated entries, or unmatched reading | Reject. A single reading cannot be copied across a group. |
| Nonempty reflection with invalid date or duplicate association header | Fail workbook validation. |

The comparison includes inline legacy Reflection text. A repeated date with differing inline payloads also fails conservatively. A date with no Reflections payload keeps its uniform inline values. A valid pair may fill absent fields. Unsupported root identifiers remain subject to the existing normalization after comparison. Uniform associations cannot prove the original authorship of historical text. Previously corrupted files require checking against original records. The guard cannot reconstruct lost associations.

## A2 · What survives a Save

`saveCurrentDailyLog` finds the first matching date, asks before replacement, and merges only the chosen layer. For a normal log, a valid explicit Reflection Save replaces that date's retained text and root together. A generation, picker change, clock change or draft write alone leaves the log intact. Partial saves preserve the saved layer even when a source correction retires the preview. A stale preview cannot replace a valid reading. A refused replacement or failed log write leaves the committed choice intact. Historical duplicate rows remain separate and the existing first-match Save and Restore behavior still applies.

In the lifecycle test, saving Hydration gave one Hydration date. Generating Sleep, cancelling and failing a write left Hydration intact. Saving Sleep twice gave one Sleep date and zero Hydration dates. Changing sleep to eight hours and saving observations cleared the preview while retaining Sleep. Saving Auto on another date gave two known dates. Reload, export and import retained those choices.

`savedReflectionRootHistory` derives a snapshot from saved rows at export. Invalid dates are ineligible. A valid date without nonblank text counts once under dates without a reflection. A repeated date with any reading counts once as ambiguous, including identical duplicates. The remaining dates need a supported `Reflection_Root` and corroborating `Reflection_Root_Label`, `Reflection_Root_Source` and `Reflection_Root_Declaration` from one supported locale. Missing, inconsistent or unfamiliar tuples count as unknown. Exact historical wording changes can therefore reduce known coverage. The canonical key selects the bucket. No text interpretation or current picker fallback is used.

The six manual keys are `hydration`, `sleep_recovery`, `load_activity`, `drinks_caffeine_sweetness`, `mind_state` and `practice_context`. Auto has its own `auto` count even when its internal focus is Sleep. The common `manual_picker` source cannot establish whether someone deliberately clicked the default Auto option. Counts describe retained choices only. No percentages, interaction tracking, inference, adaptive attention or additional storage.

The existing two-column Field_Context accommodates twelve additional rows after its original guidance. A localized guide introduces the known date total, seven canonical counts, unknown dates, ambiguous dates and dates without a reading. Summary remains a single record and Reflections retains its nine columns. The derived rows are recomputed from saved data after import.

| Synthetic sample | Known | Auto | Hydration | Sleep | Load | Drinks | Mind | Practice | Unknown | Ambiguous | Without |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Actual XLSX, then re-export | 3 | 1 | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 0 | 0 |
| Mixed metadata and duplicates | 7 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 3 | 2 | 1 |

## A3 · Meaning and behavior

The secondary message below the heading explains the value of saving. A separate two-line description immediately precedes and describes the Save button through `aria-describedby`. The historical variant replaces the reference to today with the selected date. The wording specifies successful Save and selected date to cover failed writes and historical use. The editing guidance, navigation, independent note, picker, Orb and read-only reading remain available.

| Language | Meaning | Behavior |
| --- | --- | --- |
| TH | เลือกมุมมองที่อยากทบทวนในวันนี้ เมื่อบันทึกสะสม คุณจะเห็นว่าตัวเองมักเลือกใส่ใจเรื่องใดในชีวิต | สะท้อนได้หลายครั้ง เก็บไว้วันละหนึ่งมุมมอง<br>ระบบจะเก็บเฉพาะ Reflection ที่คุณกดบันทึกสำเร็จล่าสุดของวันที่เลือก |
| EN | Choose a perspective to reflect on today. Over time, your saved reflections can help you notice what you tend to focus on. | Reflect as often as you like. Keep one reflection per date.<br>Only the last reflection you successfully saved for that date is kept. |
| ZH | 选择今天想回顾的角度。随着记录积累，你可以逐渐看见自己常关注生活中的哪些方面。 | 可以多次回顾，每个日期保留一份。<br>系统只保留你为该日期最后一次成功保存的回顾。 |

## A4 · Targeted requalification

- Actual SheetJS XLSX serialization, parsing and app import preserved all nine original worksheet names, header names and order against the earlier synthetic workbook. Daily_Log, Summary, Reflections, Field_Context, Field_Review, Column_Guide, AI_Context, User_Intention_Profile and Meal_Log retained their contracts. Four unique dates retained signed TH/ZH/EN readings, manual and Auto metadata, empty guidance and historical guidance including spaces. Sleep included blank, zero and 4.5 hours. A Daily_Log-only legacy file with serial 46387 restored as 2026-12-31 with zero hours and original text. Explicit Restore returned the Thai Hydration reading. The export remains an exchange file with separate Profile consent and no restoration of meals or drafts.
- Automated Chrome 159 on isolated loopback used a local copy of the supported SheetJS dependency. The 320 px Thai dark and 390 px Chinese light touch layouts and 1280 px English dark keyboard layout passed. Checks covered 125% text, bounds, accessible names and focus, both messages, root switching, Save, Restore, Profile tone/address, language, source edits, retained date and localized rejection through the file input with zero storage writes. An initial harness timeout came from a worksheet mock intercepting the file import. Restoring SheetJS before the file check allowed the complete matrix to pass.
- Controlled v0.1.31 clients retained their runtime while v0.1.32 waited. Closing both allowed natural activation, leaving only the new shell cache. Nine synthetic storage keys and saved provenance survived. Two offline reloads, offline generation and pending midnight rollover passed. No forced activation or storage clearing. The earlier direct v0.1.27 → v0.1.31 evidence is inherited.
- Four new import and three new lifecycle/history/copy tests bring the total to 328. The focused group passed 184/184 including integrity, semantic, temporal, communication, Excel, Profile, sharing and PWA tests. Serial and parallel runs of `node --test tests/*.test.js tests/*.test.mjs` passed 328/328 each, with zero failures, cancellations, skips or todos. Serial used `--test-concurrency=1`. Syntax checks and `git diff --check` passed. The historic R3-B process failure remains unexplained.

## A5 · Release and acceptance

README and the TH/EN/ZH guides now distinguish exploratory readings, successful Save, partial edits and explicit Restore. They explain ambiguity, the Field_Context snapshot, Auto and earlier guidance. Older composer and continuity instructions were retired from the current workflow. Public Release Preparation still owns the product identity, release history, combined localized notice and seasonal card.

This is a **Product Update** candidate under the [communication protocol](../MHB_RELEASE_COMMUNICATION_PROTOCOL.md). Users will see a protective stop for unsafe workbooks, a clearer Save choice and a new export summary. Recommend explaining these in the combined release notice after approval. Keep the active TH/EN/ZH notice and v2.5 identity during review.

Before public acceptance, repeat the direct public-shell upgrade to the final release, check native Excel with synthetic files, and run the [physical iPhone, installed PWA and VoiceOver checklist](MHB_V2_6_RELEASE_QUALIFICATION_V0_1.md) with the two new messages and rejection path. Fluent review remains open. Native Excel and physical-device results are pending. No release approval or deployment follows from these automated checks.
