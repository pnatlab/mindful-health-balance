# MHB P1.7 — Inclusive Activity & Load Coverage

## Intent and baseline

On `main`, baseline `8659ca04263788350380777405d5c179736bf544`; product `v2.5 — Back to Balance`, cache `v0.1.9`, Meal disabled by default, and 106/106 baseline tests passed. The goal is to let people record work and exercise that do not match the existing named options without asking for more detail or changing the established Load model.

## Registry and weight evidence

The source registry is `activityOptions` in `script.js:3533`. The `group` field separates work, sports, and recovery; `calculateLoadScore()` adds the selected options’ `score` values. Rest and recovery options are in the separate recovery group and are excluded from the category averages.

| New stable key | Existing category scores used | Mean | Stored score | Reflection treatment |
|---|---:|---:|---:|---|
| `otherMeaningfulWork` | 1, 1, 3, 2, 3, 3, 3, 2 | 18 / 8 = 2.25 | 2.25 | Light when selected alone (`< 3`); generic activity load, with no occupation or work-type inference. |
| `otherPhysicalActivity` | 3, 3, 2, 3, 4, 2 | 17 / 6 = 2.833333… | 17 / 6 | Light when selected alone (`< 3`); generic activity load, with no sport type or intensity inference. |

The score values use the exact arithmetic mean in JavaScript number precision, matching `calculateLoadScore()`’s existing direct numeric addition. The UI may format a displayed value by its existing locale formatter; no new rounding rule or threshold was introduced. Existing activity scores, load thresholds (light below 3, medium 3–<6, high ≥6), recovery rules, and multi-selection sum are unchanged.

Both options use `general_activity_load` and the `general_activity` root. Localized reflection wording stays neutral and says the number is a rule-based estimate, not the user’s felt effort. No root-specific copy identifies a profession, work characteristics, exercise type, duration, intensity, or body condition.

## Data and consumer compatibility

The options are appended to their existing group lists and use the existing toggle buttons and multi-select state. Their stable identifiers and Thai canonical labels pass through the same current form, Daily Log `Activities` value, normalization, Local Field Review, and workbook `Activities` column. There is no schema, storage-key, migration, Reflection rule, Excel contract, or historical-record rewrite. Previously stored selections keep their existing values.

The existing generic activity anchor displays the user’s selected localized name; the new root/type wording is deliberately neutral. Living Balance and Load Summary continue to use the existing Load score and activity values. Meal and Meal Vision remain disabled.

## Verification

- Full Node suite: 110/110 passed (106 baseline plus four focused tests in `tests/inclusiveActivity.test.js`).
- Focused tests verify exact category means, all three labels, neutral generic reflection roots, unchanged existing activity scores, disabled Meal default, selection/deselection, multi-selection with an existing run, no Daily Log write before explicit Save, and synthetic Daily Log import/export preservation.
- Existing suite continues to cover Daily Log save/update, activity normalization and workbook column behavior. The schema remains unchanged.
- Local launcher checks pass. PWA cache advances from `v0.1.9` to `v0.1.10`; no browser storage clearing or forced activation was added.
- **NOT VERIFIED:** Browser-emulated selection, save/import-export, responsive layout, and application-level PWA update. The existing browser was on a local `file:` URL, which the browser-use URL policy blocked for navigation. Automated tests still cover registry behavior, persistence contracts, and the Service Worker update lifecycle. Physical-device verification is not claimed.

## Limitations

The catch-all choice cannot describe the character or felt intensity of a particular activity. Its mean is a neutral default estimate, not a measurement of fatigue or health. Exercise-specific running details remain available only through existing controls. No personal workbook or health records were used.
