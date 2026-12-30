# MHB Sleep-first Daily Check-in UX Patch v0.1

30 December 2026 · v2.5 — Back to Balance · Local candidate

## Human Owner observation and design rationale

The Human Owner observed on an iPhone on 30 December 2026 that Today → Body & Mind could follow a less natural order when recording after waking. Sleep was last, after Energy, Energy Cause and Mind. Put Sleep first so the person can record the overnight observation before noticing and declaring today's current energy, possible causes and mind state.

Sleep is earlier context. The user continues to decide Energy and Energy Cause. The patch adds no data, health advice, or reflection policy.

## Implementation

Moved the complete existing Sleep choice group to the first position inside #todaySignalStateDetail. Its hours input, unit, localized numeric example, derived category and explanation, and three manual category choices moved together. Energy follows Sleep, Energy Cause follows Energy, and Mind follows Energy Cause. The DOM now defines the same visual, reading and keyboard focus order.

No JavaScript, state model, classification logic, persistence, Reflection, Overview, Living Balance or workbook behavior changed. The numeric hours control remains a text input with inputmode="decimal" from the Numeric Input UX Hotfix. A manual Sleep category and Energy selection stay independent.

index.html is cached by the service worker, so sw.js advances the shell from v0.1.25 to v0.1.26. Product identity stays v2.5. The existing Gentle Yesterday Context notice and ID remain active.

## Verification

The actual starting repository was clean at 1b26624 (fix(mhb): improve numeric input clarity and decimal editing). origin/main and the GitHub main ref resolved to the same commit. The supplied regression baseline of 252/252 passed before this patch.

| Verification | Result |
| --- | --- |
| Focused DOM and shell regression | 2/2 |
| Full Node suite: node --test tests/*.test.js tests/*.test.mjs | 254/254, zero skips |
| Chrome at 320, 390 and 430 px | Sleep → Energy → Energy Cause → Mind in DOM and screen position. No horizontal overflow. |
| Chrome at 1280 px | Same order and no horizontal overflow. |
| TH, EN and ZH in light and dark themes | All locales and both themes checked across mobile and desktop sizes. |
| Keyboard navigation | Tab from Sleep hours reaches the manual Sleep choices, Energy, Energy Cause and Mind in DOM order. |
| Touch interaction | The manual Sleep category responds to touch emulation at 320 px. |
| Decimal entry and classification | Sequential key presses for 7.5 retain the value and derive the existing sleep category. |
| Independent state selection | Energy and Mind choices persist when hours change. Energy Cause stays empty until explicitly selected and remains unchanged during later Sleep edits. |
| Draft, save and restore | Synthetic 7.5-hour entry survives reload and Daily Log restore with Energy, Mind and explicitly selected Energy Cause preserved. |
| Browser errors | No console errors or page exceptions during the browser matrix. |
| PWA update lifecycle | Chrome kept v0.1.25 active while the v0.1.26 worker waited. After the last old tab closed, the new worker activated. Offline reopening preserved the synthetic draft, existing notice acknowledgment and awareness consent. |

The mobile screenshots are [before, Thai light at 390 px](/Users/peeranatmuangsamrit/.codex/visualizations/2026/12/29/01a2c270-5257-7f60-8f75-7f230bf61526/before-th-light-390.png) and [after, Thai light at 390 px](/Users/peeranatmuangsamrit/.codex/visualizations/2026/12/29/01a2c270-5257-7f60-8f75-7f230bf61526/after-th-light-390.png). Additional candidate screenshots cover Thai light at 320 px, Thai dark at 390 px, English light at 430 px, Chinese dark at 390 px, English dark at 1280 px, and Chinese light at 1280 px.

These are Chrome desktop browser runs with mobile viewport and touch emulation. They do not verify physical iPhone behavior. Human Owner should check the order and decimal entry on the physical iPhone in Safari and the installed PWA, then review the screenshots. Human Owner and NuTuenSai review remain pending.

## Release assessment

Classification: **Experience Patch — Sleep-first Daily Check-in**.

User-facing impact: Sleep appears first in Today → Body & Mind, ahead of Energy. Existing inputs and choices retain their behavior.

Announcement recommended: **No**. The change only reorders the existing check-in and requires no user action. Announcement ID: existing gentle-yesterday-context-introduction, unchanged. Localized release notes: not required. Human approval: pending.

The working tree remains local and unstaged. No personal workbook or health records were modified.
