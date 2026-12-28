# MHB GYC-C.1 · Profile Awareness UI & Policy Transparency v0.1

Local development preview · Human Owner and NuTuenSai review pending

## Objective and scope

Let people try a choice, see which recorded observations it would highlight and inspect the reason for each comparison. The Human Owner limited the first release through GYC-C.2, GYC-D, GYC-E and deployment to **hydration and activity load**. The [GYC-A discovery](MHB_GENTLE_YESTERDAY_CONTEXT_DISCOVERY_V0_1.md) retains research on other topics. The [GYC-A.1 transparency contract](MHB_AWARENESS_POLICY_TRANSPARENCY_CONTRACT_V0_1.md#9-policy-transparency-ux) and [GYC-B engine](MHB_GYC_EVIDENCE_POLICY_ENGINE_V0_1.md) supply the current design and comparison definitions.

The starting tree was clean on main at `6f96029` (feat(mhb): add isolated yesterday evidence and awareness policy engine), three commits ahead of origin/main at `49899ea`. GYC-A.1 was `d1dfc95`, GYC-A was `c2bf21a`. The initial regression suite passed 213/213 and GYC-B passed 21/21. Product v2.5 — Back to Balance, shell v0.1.20, active notice `living-overview-introduction`.

## How to review

From the MHB root, start the dedicated local server.

```sh
node tools/gyc-profile-preview/serve.cjs
```

Open the printed loopback URL in a fresh private browser context for synthetic review. Choose a language and theme, begin, then open Profile. Scroll below the existing Save and Clear actions. Stop the server with Ctrl+C. The server selects an ephemeral port and serves only the generated preview page and its explicit local assets. The app itself retains its normal Profile behavior on that origin. Use synthetic values only. An ephemeral port alone does not guarantee fresh browser storage.

### Loading and PWA boundary

The preview files linked below are from GYC-C.1 at `8b8bfd1`. GYC-C.2 moved the markup, script and styles into the production app in `c89498d`.

The production [index](../../index.html#L13) loads deferred scripts and the [service worker](../../sw.js#L3) pre-caches a fixed shell. Registering a new script directly in the app could leave an older cached page or a missing offline dependency. There is no existing general-purpose Profile preview switch. The [local server](../../tools/gyc-profile-preview/serve.cjs#L9) builds a development copy of the actual page in memory and inserts the [panel](https://github.com/pnatlab/mindful-health-balance/blob/8b8bfd1b31cc5f3f3f457221edabe99c578b1e3e/tools/gyc-profile-preview/profile.html) before the context note. It loads the existing stylesheet, scoped preview CSS, app scripts, registry, engine and preview script in order. It omits the external workbook library, manifest and worker registration in this review page. The server restricts connections and workers, sets no-store and no-referrer, and serves no workbook or personal files. The ordinary app URL continues to use its existing entry point.

This approach allows direct review of the actual Profile layout, app localization and Save behavior without changing a published shell asset. The local server is a review tool. Offline verification covers controls and explanations after assets load. It does not establish offline startup or installed PWA behavior. A future approved release should register the dependencies in order, include them in the shell, advance the cache revision and test old-client continuity, waiting-worker activation and offline startup.

## Profile interaction

The compact glass section follows the name, address and closing-tone card and precedes the existing context note. This placement keeps Profile Save visibly associated with the existing fields. The notice states that the preview stays inactive and unsaved and resets to Off on reload. The section has a single Reset preview action. No consent or Save control is offered.

| Mode | Preview behavior |
|---|---|
| Off · ปิด · 关闭 | Initial state. Explains that ordinary Daily Reflection and Living Overview remain available. Auto rules can still be inspected. |
| Auto · อัตโนมัติ · 自动 | Two lines show recorded water above zero through 1,500 ml inclusive and activity load at or above 6 app points. Both identify MHB as the rule owner. |
| Custom · กำหนดเอง · 自定义 | Starts with neither topic selected. Empty resolves to inactive. Each topic has its own checkbox. Water reveals a choice between MHB’s rule and a personal target. Load uses the fixed app rule. |

The personal target selector starts blank. Its 15 options run from 500 to 4,000 ml in 250 ml steps. These are configuration bounds. The preview uses the strict below comparison. An empty or invalid target makes the whole Custom preview inactive, with a localized prompt and `aria-invalid`. The selection is never clamped or replaced. Switching modes retains temporary Custom choices within the page. Reset clears both switches, target, mode and disclosure. Reload starts a new Off draft. Changing language updates labels and explanations while preserving the draft.

For a synthetic 1,800 ml entry, the app’s existing Balanced band can coexist with a Custom comparison below 2,000 ml. Auto would stay quiet. The UI shows the selected comparisons without generating an observation or displaying a sample log.

## Registry, explanations and localization

[profile.js](https://github.com/pnatlab/mindful-health-balance/blob/8b8bfd1b31cc5f3f3f457221edabe99c578b1e3e/tools/gyc-profile-preview/profile.js#L91) reads the frozen registry and calls only `resolveAwarenessPolicy`. It supplies schema and policy versions, mode and the selected Custom options. The target menu uses the registry’s minimum, maximum and step. The summary and disclosure format the resolver’s operator, operand, unit, source and explanation keys. The separate water base comes from [getHydrationBaseTarget](../../script.js#L8525). Current status and adaptive guidance keep their existing calculations.

The optional native disclosure starts closed. It presents the selected Custom comparisons when applicable, followed by the published Auto rules and policy version. The water explanation relates the rule to MHB’s earlier-log cue and the low and rising bands. It explains that a record can be partial and excludes other drinks and food moisture. The activity explanation identifies the start of MHB’s high band and the contribution of work, sport and recovery selections. The score cannot measure fatigue, exercise intensity or recovery needs. A chosen target is attributed to the person and carries no individualized medical recommendation.

The three source entries are drawn directly from the [registry catalog](../../js/config/awarenessPolicy.js#L47). Each shows original title, organization, year and link, followed by localized context. EFSA’s 2010 water opinion discusses total water. WHO’s 2020 activity guidance uses time and intensity. The 2018 Kellmann et al. consensus discusses variation in athlete recovery. These sources explain limits of interpretation. MHB owns the thresholds. The links use their original URLs with no user data or added parameters. Opening the disclosure fetches nothing. External pages require connectivity.

The preview has a local TH/EN/ZH dictionary keyed by the engine’s explanation identifiers. It observes the app’s document language and formats numbers using that locale. The Thai closing preference has no role in the preview. The English copy uses “at or below”, “below” and “at or above” to preserve equality boundaries. Thai uses “ไม่เกิน”, “ต่ำกว่า” and “ตั้งแต่ … ขึ้นไป”. Chinese uses “不超过”, “低于” and “达到 … 或以上”. Source titles stay in their original language.

## Draft isolation

The preview controls are separate from [readProfileForm](../../script.js#L5094). Profile Save continues to read name, address and tone. The preview never passes choices to `saveUserIntentionProfile`, never reads Daily Log records and never calls the evidence evaluator, Daily composer or Overview composer. There is no awareness key, migration, activation, source trace, notification or Reflection strip. The selected settings describe a possible future policy only.

Existing [Profile saving](../../script.js#L5018) and [clearing](../../script.js#L5191) have their own behavior. A synthetic Save preserved name and tone while excluding awareness fields. Reset preview left the name, address and closing preview intact. Browser reload restored the synthetic saved name and reset the awareness controls. The existing app can still perform its usual initialization, language and theme writes. The isolation checks compare storage after initialization and before a deliberate Profile Save.

## Accessibility and verification

The [scoped styles](https://github.com/pnatlab/mindful-health-balance/blob/8b8bfd1b31cc5f3f3f457221edabe99c578b1e3e/tools/gyc-profile-preview/profile.css) reuse MHB glass, spacing, typography and theme colors. Radio and checkbox labels provide touch areas, with visible native checked states and keyboard focus. The mode group and Custom topics use fieldsets and legends. The preview uses a polite status region. Native details and summary expose disclosure state. Disabled topics hide their controls. There is no animation or automatic focus movement on mode changes. The controls remain in place while the result and optional fields expand below them.

Node v24.14.1 results were **6/6** new preview tests, **21/21** GYC-B, **109/109** combined focused tests and **219/219** full regression with zero skips. The focused and full totals include the new tests. The [synthetic tests](../../tests/gycProfilePreview.test.js) guarded record reads, generation and network use, validated every target step and rejected malformed values. They checked localized comparisons, source links, reset, Profile writes and production separation. JavaScript syntax, whitespace and documentation checks passed.

```sh
node --test tests/gycProfilePreview.test.js
node --test tests/yesterdayContext.test.js
node --test tests/gycProfilePreview.test.js tests/yesterdayContext.test.js tests/profileCapabilityAlignment.test.js tests/dailyReflectionInvalidation.test.js tests/livingOverview*.test.js tests/pwaFoundation.test.js
node --test tests/*.test.js tests/*.test.mjs
node --check tools/gyc-profile-preview/serve.cjs
node --check tools/gyc-profile-preview/profile.js
node --check tests/gycProfilePreview.test.js
git diff --check
```

**Browser review.** Headless Chrome 159.0.8154.113 on macOS with Playwright, fresh synthetic contexts, blocked service workers and reduced motion. The local server was exercised at 320 × 844, 390 × 844, 430 × 844 and 1280 × 900. Across three languages and two themes, 24 configurations each passed 10 states for 240 checks. These included Off, Auto, expanded Auto, empty Custom, app water rule, missing target, personal target, both topics, load alone and reset. Page and control checks found no horizontal overflow, console errors or page exceptions. The preview had no storage changes or new requests during offline interaction.

Mobile checks used simulated taps and native select option assignment. Desktop checks used keyboard focus, radio arrow navigation and Enter/Space on the disclosure. A second 120-state run at 320 and 1280 px checked accessible names, selected states, the Chrome accessibility tree’s expanded property, hidden source links and live language changes. Nine panel screenshots were captured outside the repository. Native mobile picker behavior, physical devices, Safari, installed PWA, assistive technology speech and human translation review remain open.

## GYC-C.2 dependencies

Keep the explicit choice and confirmation separate from existing Profile Save. Review the dedicated local preference schema, version validation, retained Custom choices, reset versus forget, failed writes, cross-tab conflicts, Profile deletion and confirmed log replacement before implementing persistence. A missing or incompatible choice must remain inactive. Review how to explain the local-only scope and backup limitations. Any live application of saved choices requires a separate activation decision and GYC-D integration. The first release stays within the two approved domains.

**Release communication.** Internal Patch — Profile configuration and transparency preview. The development tool offers a review experience with no production user action or data migration. No new announcement is recommended. Product v2.5 — Back to Balance, shell v0.1.20 and the existing TH/EN/ZH `living-overview-introduction` notice retain their current configuration. See the [release protocol](../MHB_RELEASE_COMMUNICATION_PROTOCOL.md) and [notice record](MHB_GENTLE_UPDATE_NOTICE_V0_1.md).
