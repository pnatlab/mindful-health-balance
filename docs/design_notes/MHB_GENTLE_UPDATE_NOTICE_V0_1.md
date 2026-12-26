# MHB Gentle Update Notice v0.1

26 December 2026 · Mindful Health Balance v2.5 — Back to Balance

## Design intention

Returning users can see a brief update on their next Welcome visit. Begin Today and personalization come first. The card offers two actions, Got it and Dismiss. Both hide it and return keyboard focus to Begin Today. About offers the same text in a collapsed section below the product version.

The first announcement explains the existing same-day Excel transfer guide from `2cdf615`. It points to Today → Restore Today’s Log and the reminder about replacing the form. The app provides the same guidance in Thai, English and Simplified Chinese.

## Release identity and local state

| Purpose | Value | Source |
| --- | --- | --- |
| Product identity | v2.5 — Back to Balance | About and localized version labels |
| Offline application assets | `mhb-app-shell-v0.1.12` | `sw.js` |
| Current announcement | `same-day-restore-guide` | `releaseNotice` in `script.js` |

At startup, `initializeReleaseNotice()` checks for an existing theme or language preference before startup writes the theme. When both preferences and the notice key are absent, it treats the visit as new, uses a neutral greeting and records the current ID as the starting point. This heuristic can classify a browser with cleared preferences as new.

On each `showWelcome()`, the running page compares its ID with `mindfulHealthReleaseNotice` in localStorage. A mismatch makes the card eligible. Starting without reading leaves it eligible next time. Welcome itself retains its existing daily session behavior. Choosing either notice action stores only the ID. Language and theme switches preserve it. About always offers the current announcement.

The key belongs to the current browser or installed web app's storage context. It contains one public string. Notice handling reads preferences and this key only. Clearing site data resets the baseline. If storage writes fail, dismissal lasts for the open page. A read failure hides the card and About remains available.

## PWA lifecycle

The existing `#pwaUpdateNotice` reports a waiting worker. The Welcome card reads content from the running `script.js`, already part of the cached shell. A waiting worker leaves active recording alone. The browser activates the update after old clients close. The next Welcome visit can then present the new content offline.

## Publishing a future announcement

1. Check the completed user-facing change against the running application. Select a short description and up to three highlights in each language.
2. Replace the `th`, `en` and `zh` content in `releaseNotice` and choose a fresh stable ID. Use the existing localized button labels. About displays the latest entry.
3. For routine technical deployments, retain the current ID and content. For changed shell assets, advance the cache in `sw.js` and update the cache expectations in the PWA and responsible-sharing tests.
4. Run `node --test tests/*.test.js tests/*.test.mjs`. Check a fresh browser and a returning browser with the previous ID. Confirm that the waiting worker leaves editing intact and that both dismissal and offline About access work after activation.

## Validation

- Baseline `main` at `2cdf615`, clean, cache `v0.1.11`. Node passed 112/112 before and 116/116 after, including four new tests for first use, both actions, reopening, new IDs, preferences, localization and synthetic records.
- Isolated Chrome on a localhost project path exercised the waiting worker, offline activation and reopening. The active Today form retained a synthetic draft. Daily Log and draft storage matched before and after. About opened offline after acknowledgment.
- Chrome checked the Welcome card at 320, 390, 768 and 1280 CSS pixels across three languages and two themes. All 24 combinations fit horizontally and both buttons measured at least 44 × 44 CSS pixels. Space acknowledged the notice and moved focus to Begin Today. A separate 390 × 844 touch run verified Dismiss and reopening. Some touch commands timed out in the combined run.
- Physical iPhone and installed Safari verification remain pending. A short screen may require scrolling to read the card below the primary actions.
