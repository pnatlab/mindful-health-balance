# MHB Numeric Input Clarity & Mobile Decimal Input Hotfix v0.1

29 December 2026 · v2.5 — Back to Balance · Local candidate · PASS WITH CONDITIONS

The starting tree was clean. Local main, origin/main and GitHub main all resolved to `21f941d`. The baseline passed 245/245 tests. All browser and storage checks used synthetic data in isolated sessions. Human Owner and NuTuenSai review remain pending.

## Human observation and reproduction

In production on a physical iPhone, the Human Owner read the empty running duration examples 1 and 50 as entered values. Entering 8.5 km was difficult even though the keyboard offered a decimal separator.

The empty controls had bare numeric placeholders (5.0, 1, 50) and empty values. The three examples lacked any textual cue. The same ambiguity occurred in sleep hours and practice duration. The drink amount example includes a unit. The dormant custom meal multiplier uses an actual value.

Chrome at a 390 px viewport reproduced the editing failure. Sequential key presses produced the following values in the running distance control and the current draft.

| Key | Before, visible and draft | After, visible | After, draft | After, caret |
| --- | --- | --- | --- | --- |
| 8 | 8 | 8 | 8 | 1 |
| . | 8 | 8. | empty | 2 |
| 5 | 58 | 8.5 | 8.5 | 3 |

The original number input already had `inputmode="decimal"` and `step="0.1"`. Both input and change called `updateRunDetailFromForm`. The handler converted the browser value to a number, synchronized the form and saved the draft. `updateRunDetailUI` assigned the normalized value back to the existing control on each pass. The decimal point disappeared even though focus stayed on the field. The original input had no blur or composition handling. The same sequence with sleep hours lost the point after 6 and rejected 65 as out of range. These are confirmed desktop failures. The exact sequence of events on the physical iPhone remains unobserved.

## Editing contract

- The six numeric placeholders now mark examples with เช่น, e.g. or 例如. The running examples are 8.5, 1 and 50. The smaller text uses the theme's secondary text color at full opacity. Labels remain associated with the controls. The examples exist only in the placeholder attribute.
- Running distance and sleep hours use text inputs with decimal keyboards. The browser owns the editing string, selection and caret. Composing input waits for composition end. A complete value updates the existing numeric state immediately. A valid blur displays the normalized value. An unfinished edit stays available for correction after blur.
- The parser accepts digits, a dot with fractional digits, or a comma with one or two fractional digits. It trims outer whitespace and accepts .5 and ,5. The comma limit avoids interpreting 1,234 as a decimal. Grouping, mixed separators, signs, exponents and trailing separators are rejected.
- The existing JavaScript normalization enforces 0–100 km and 0–16 sleep hours, with two-decimal rounding. The old native step hints of 0.1 and 0.25 did not govern the app's save path. The existing stored precision allows 12.75 km.
- Empty input remains optional. A nonempty incomplete or invalid decimal has an empty numeric value in the draft and blocks Daily Log Save with localized feedback. The raw text exists only in the control and is lost on reload. A completed numeric draft survives reload. Reset, restore and replacement of the current date's form clear old editing text.
- Running hours and minutes retain native integer controls with bounds 0–10 and 0–59 and a combined maximum of 600 minutes. The display preserves the user's separate entries when their total matches the state. A blank companion stays blank while editing. Restore splits the saved total into hours and minutes. Invalid duration suppresses pace and blocks Save.
- Pace still rounds total seconds per kilometer to the nearest second. 3,600 / 8.5 rounds to 424 seconds, displayed as 7:04/km. Missing, zero, invalid and partial inputs produce an empty pace. The existing JSON representation stores numeric distance, total minutes and derived pace. Historical numeric strings remain readable.

## Verification

| Check | Result |
| --- | --- |
| `node --test tests/numericInput.test.js` | 7/7 |
| Numeric, PWA, notice, sharing and Reflection invalidation suites | 53/53 |
| `node --test tests/*.test.js tests/*.test.mjs` | 252/252, zero skips |
| Chrome 159 on macOS | Six runs covering TH, EN and ZH in both themes, at 390, 430 and 1280 px. Touch emulation on mobile and mouse on desktop, with sequential keyboard input. |
| macOS WKWebView | Nonpersistent 390 px local page. Native text insertion one character at a time preserved focus, values and caret offsets 1, 2 and 3. Thai dark examples were visible. Pace displayed 7:04/km. |
| Chrome worker upgrade | v0.1.24 served the old tab and its reload while v0.1.25 waited. Closing the last controlled tab allowed activation. Offline reopening preserved the synthetic draft, profile, log, awareness consent and notice acknowledgment. The restored 8.5 km and 60 minutes showed 7:04/km. Sequential editing to 12.75 worked offline. |

Chrome checks included 0 → 0. → 0.5 and 12 → 12. → 12.75, selection and replacement, backspace, middle edits, clearing, comma entry, invalid values, save and restore. Multi-character insertion used the browser's keyboard insertion API. Native clipboard paste remains a device check. The synthetic tests also cover composition, draft reload, malformed input, legacy JSON and protection of a previously saved run.

The review screenshots are external PNGs. The paired Chrome captures are `before-th-light-390.png` and `after-th-light-390.png`, with `before-typed-th-light-390.png` showing 58 and `after-pace-th-light-390.png` showing the completed run. Additional captures cover English dark at 430 px, Chinese light at 1280 px and Thai dark in macOS WebKit.

## Release assessment and acceptance

Experience Patch under the [release communication protocol](../MHB_RELEASE_COMMUNICATION_PROTOCOL.md). The Numeric Input UX Hotfix improves everyday entry and prevents incomplete values from overwriting a saved run. No new announcement is recommended. Users need no migration or setup. The existing `gentle-yesterday-context-introduction` notice retains its TH/EN/ZH content. The examples and validation feedback are localized in all three languages. Cached HTML, CSS and JavaScript required the shell increment to v0.1.25. Product identity, storage formats and worker lifecycle remain as before.

Physical iPhone acceptance is open. In Safari and the installed PWA, use a synthetic session to check the keyboard's separator, 8 → 8. → 8.5, editing in the middle, native paste, focus after tapping duration, 1 hour and 0 minutes, and restoration after Save. Check example clarity in both themes and VoiceOver labels. Human Owner and NuTuenSai retain review authority. The working changes remain local and unstaged.
