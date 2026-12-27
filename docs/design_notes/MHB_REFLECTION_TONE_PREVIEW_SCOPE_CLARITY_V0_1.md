# MHB U3.3-B · Tone preview and scope clarity

Human Owner and NuTuenSai approved Option A following [U3.3-A](MHB_REFLECTION_TONE_POLICY_DISCOVERY_V0_1.md). The aim is to let people hear the optional Thai closing before saving a preference. The baseline was clean at `a6c956c` with 190 passing tests and shell v0.1.19.

## Profile experience

Profile previously showed the Thai greeting alone. The same glass card now shows that greeting and the selected endings. The optional selector spans the card width. Its linked helper explains the scope, timing and the meaning of Concise in Thai, English and Simplified Chinese. The two polite live regions announce greeting and closing changes separately. Name and address affect the greeting. The generated Daily reading already uses the address in its opening, so the closing needs no name.

The discovery found that all five explicit choices add text. Concise adds 26 Unicode code points in each named Daily example, including the paragraph break and signature placement. The main reading retains its observations, evidence and qualifications. The choice controls only the ending.

These are the exact Thai Profile samples for the six states. The labels identify each destination. The Default explanation represents the absence of an additional ending.

```text
ค่าเริ่มต้นไม่เพิ่มข้อความปิดท้าย

รายวัน · พอเห็นจังหวะวันนี้เท่านี้ก็ได้ค่ะ ค่อย ๆ กลับมาดูแลตัวเองทีละช่วงนะคะ 🩵
ภาพรวมช่วงเวลา · ค่อย ๆ อ่านเท่าที่อยากอ่านก็พอนะคะ

รายวัน · วันนี้อ่านได้เท่านี้พอค่ะ🩵
ภาพรวมช่วงเวลา · เท่านี้ก่อนนะคะ

รายวัน · จากข้อมูลที่บันทึกไว้ วันนี้อ่านได้ประมาณนี้ค่ะ 🩵
ภาพรวมช่วงเวลา · หนูอ่านจากบันทึกที่เลือกไว้เท่านี้ค่ะ

รายวัน · วันนี้อ่านด้วยกันได้เท่านี้ก่อนก็พอค่ะ ไม่ต้องรีบสรุปทุกอย่างในรอบเดียวนะคะ 🩵
ภาพรวมช่วงเวลา · เราแวะดูด้วยกันเท่านี้ก่อนก็ได้ค่ะ

รายวัน · วันนี้เห็นจังหวะหนึ่งได้เท่านี้ก็พอค่ะ ความหมายสุดท้ายยังอยู่กับผู้บันทึกเสมอ 🩵
ภาพรวมช่วงเวลา · ความหมายของช่วงนี้ยังเป็นของคนที่บันทึกเสมอค่ะ
```

English and Chinese display a localized Default explanation or a prompt to switch to Thai for the selected preview. The selector remains available for a future Thai reading. The existing Thai greeting preview remains visible in each locale.

## Implementation and continuity

- `index.html` links the selector to its description with `aria-describedby`. `style.css` reuses the existing theme colors and preview treatment, wraps long text and preserves line breaks.
- `script.js` connects the tone change event to `renderIntentionProfileScaffold`. Form restoration, clearing and translation refresh use the same renderer. `getIntentionTonePreview` reads the unsaved select, normalizes it and uses `buildPersonalizedReflectionClosing` with `ensureReflectionSignature` for Daily. The existing `thaiStyle` in `js/livingOverviewReflection.js` now exposes the Overview closing through the module API. Identical messages would share a single sample. The current five pairs differ.
- Preview reads form controls and uses pure formatting. Save retains the existing local profile key, schema, canonical values and aliases. The six states are blank, `gentle`, `concise`, `data_first`, `friendly` and `mindful`. Existing Profile reset and workbook rules apply.
- Daily generation still requires the Orb. A preference edit leaves the generated display, full text, source and version 1 provenance intact across reload. A user can clear and generate again to use a new preference. Relevant changed source saves retain their existing invalidation behavior. Historical rows keep their saved text.
- Overview checks the saved profile in its existing identity on refresh, including in English and Chinese. A changed identity clears the prior reading. The user chooses when to read again. The evidence builder, attention rules, invitation and cache contract retain their existing roles.

## Unnamed Daily paragraphs

The formatting difference was incidental. With a blank name, Default returned the original body. Selecting a tone sent the same body through address formatting, which split on every line break, trimmed and deduplicated lines, and rejoined them as paragraphs. This could also suppress repeated text.

`personalizeReflectionOutput` now takes a direct path for unnamed profiles. It preserves the original body and appends the selected closing with the existing separator, guarding against an identical closing already present. Named profiles retain the address path. This applies to new compact and full outputs without a provenance migration or historical rewrite.

In the anonymous comparison, 30 strings changed layout across the mixed, limited and activity scenarios. Each of five explicit choices affected both Daily outputs. Normalizing line breaks confirmed identical words. The sparse scenario and all Overview strings matched their earlier versions. The new tests also cover repeated lines.

## Verification

- Node v24.14.1. Focused Profile, Daily invalidation, Overview, PWA and responsible sharing tests passed 89/89. Full `node --test tests/*.test.js tests/*.test.mjs` passed 192/192 with two added tests and zero skips. JavaScript syntax checks and `git diff --check` passed.
- Reused the synthetic U3.3-A setup with date 2026-11-01, auto root and four scenarios. Compared the reading spans, saved `Reflection_Text` and Overview text against the discovery appendix. All 72 named Thai strings matched exactly. All 144 named English and Chinese strings matched the baseline code at `a6c956c`. The Thai previews matched each generated closing. The harness checked frozen Daily provenance, restored selection and Overview invalidation after a profile change.
- The Profile test covered six tones, three address styles, two name states and three languages with storage reads blocked during preview and unexpected generation configured to throw. It verified zero writes and checked restoration and clearing.
- Headless Chrome 159.0.8154.113 with isolated Playwright contexts exercised 144 combinations at 390 × 844 and 1280 × 900 across both themes, all locales, two name states and six tones. Profile screenshots for Default and Concise were inspected across widths, locales and themes. The selector measured 44 px high. Page, card, selector and preview checks found zero horizontal overflow. There were zero console errors or page exceptions. Storage snapshots matched before and after preview.
- Mobile checks used simulated taps and native select option assignment. Desktop checks used Tab focus and native select option assignment when the headless menu did not advance with arrow keys. A separate English desktop run selected all six options by keyboard type-ahead using distinct prefixes. Physical iPhone, Safari, native menu interaction, screen readers and installed PWA behavior remain open for device review. The browser harness blocked service workers and served shell files locally with isolated storage.

## Release and future review

Experience Patch for Profile clarity. Product v2.5 — Back to Balance uses shell v0.1.20. The existing `living-overview-introduction` announcement remains localized in TH/EN/ZH. The guidance appears at the point of choice, with no required user action or change to data ownership. A separate announcement is unnecessary. Human Owner and NuTuenSai review is pending.

U3.3-C could evaluate the distinction between gentle and friendly, the mindful label and the usefulness of an additional closing on sparse days. U3.4 could assess a separate opt-in for presentation detail, with explicit tests for preserved claims, uncertainty and agency. Both remain future decisions.
