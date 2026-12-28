# MHB GYC-C.2 · Profile awareness preferences and explicit consent v0.1

## Scope and recovery

The Human Owner approved the [GYC-C.1 layout](MHB_GYC_PROFILE_POLICY_TRANSPARENCY_V0_1.md) after direct use and identified an ambiguity about which Save button applied. Profile now has two independently named actions. People can save an intention to revisit recorded water and activity load. The interface states that Daily Reflection has yet to show previous-day messages. The first release remains limited to those two topics.

The starting baseline was main at `8b8bfd1`, four commits ahead of `origin/main` at `49899ea`, with 219/219 Node regressions passing. The preceding work includes GYC-B `6f96029`, GYC-A.1 `d1dfc95` and GYC-A `c2bf21a`. The interrupted session left 13 tracked changes and four untracked files. Recovery found the same HEAD, an empty index diff, the production changes, tests, local browser scripts and 12 screenshots. The 230/230 result was reproduced. The outstanding question was why a reload timed out waiting for the panel during a service-worker update. The recovery changed the temporary verification procedure and completed the documentation. The recovered runtime and tests needed no further edits.

## Production Profile

[index.html](../../index.html) places the awareness section after name, addressing and closing-tone actions and before the personal context note. [style.css](../../style.css) supplies scoped glass styling, wrapping, touch areas and visible focus. [script.js](../../script.js) labels the original action “Save name, address and tone” and refreshes awareness on Profile entry. [awarenessProfile.js](../../js/awarenessProfile.js) mounts the controls on DOMContentLoaded. Its translations follow document language changes while preserving the draft.

The earlier preview markup, stylesheet and script moved into production. The [loopback review tool](../../tools/gyc-profile-preview/serve.cjs) now serves the same Profile implementation with the worker, manifest and external SheetJS excluded. The C.1 record describes the historical preview. Production runs directly from the app assets.

| Language | Personalization action | Awareness action |
|---|---|---|
| TH | บันทึกชื่อ คำเรียก และโทน | บันทึกการตั้งค่าการใส่ใจ |
| EN | Save name, address and tone | Save awareness settings |
| ZH | 保存名字、称呼和语气 | 保存关注设置 |

The mode radios and topic checkboxes have native labels and grouped legends. The water target is a select with an explicit empty choice. Two status regions report the draft comparison and saved state. The initially collapsed research disclosure uses native details and summary. Text identifies unsaved changes, configuration errors, saved mode, success, failure, version review and conflicts. The Save action confirms the displayed choices without another consent dialog.

## Consent and policy

The [registry](../../js/config/awarenessPolicy.js) and [GYC-B resolver](../../js/yesterdayContext.js) own the bounds, operators, operands, units, source classifications and explanation keys. The UI formats the resolver's comparisons. The registry supplies the target menu. The panel reads no Daily Log observations to preview settings.

| Mode | Water | Activity load |
|---|---|---|
| Off or missing | Inactive | Inactive |
| Auto | Positive recorded water ≤ 1,500 ml | Consistent saved score ≥ 6 app points |
| Custom | Omit, use the MHB rule, or compare positive recorded water strictly below a personal target | Omit or use the same fixed MHB rule |

Custom targets span 500–4,000 ml in 250 ml steps. These are software bounds. Empty Custom, a missing target and invalid input block Save. A personal 2,000 ml target would include 1,800 ml while the existing hydration feedback can still classify that amount as Balanced. The separate base reference and adaptive feedback retain their existing logic.

The disclosure presents the selected rules, MHB defaults, version and limitations. MHB defines the two app thresholds. A personal target expresses the user's preference. The linked research supplies context about total water, activity duration and intensity, and athletic recovery. The recorded water counter cannot establish total intake. App points include work, sport and recovery activities and cannot establish fatigue or recovery needs.

- [EFSA NDA Panel, Scientific Opinion on Dietary Reference Values for water, 2010](https://www.efsa.europa.eu/en/efsajournal/pub/1459)
- [WHO guidelines on physical activity and sedentary behaviour, 2020](https://www.who.int/publications/i/item/9789240015128)
- [Kellmann et al., Recovery and Performance in Sport: Consensus Statement, 2018](https://pubmed.ncbi.nlm.nih.gov/29345524/)

The core explanation and source metadata ship locally. Opening a source requires connectivity. Links use fixed URLs with no user parameters and suppress referrer information. The [GYC-A discovery](MHB_GENTLE_YESTERDAY_CONTEXT_DISCOVERY_V0_1.md) and [GYC-A.1 contract](MHB_AWARENESS_POLICY_TRANSPARENCY_CONTRACT_V0_1.md) retain the research rationale.

## Local record and state transitions

[awarenessPreferences.js](../../js/awarenessPreferences.js) owns `mhb_awareness_preferences_v1` in localStorage, independent of `mhb_user_intention_profile_v1`. Example of a confirmed record with both topics selected

```json
{
  "schemaVersion": 1,
  "policyVersion": "0.1",
  "mode": "custom",
  "custom": {
    "water": { "choice": "target", "targetMl": 2000 },
    "load": { "choice": "app" }
  },
  "revision": 1
}
```

The revision is a positive safe integer. The record contains configuration only. The editable controls, baseline for dirty checking, latest storage snapshot, resolved saved policy and error feedback have distinct roles. `MHBAwarenessProfile.effective()` exposes the resolved snapshot. A draft preview never changes it. The setting belongs to this browser origin. Local storage can be cleared and provides no cross-device recovery.

| Action or state | Result |
|---|---|
| First visit, missing record or reload without Save | Off. No inferred preference or automatic write. |
| Change mode, topic or target | Preview the draft. Mode switches retain temporary controls. |
| Save awareness settings | Validate, compare with current storage, write and verify by reading back. An unchanged compatible record needs no write. |
| Save Off or Auto | Keep only previously confirmed Custom choices. Off disables all comparisons. |
| Discard changes | Read the latest snapshot and replace the draft without writing. |
| Forget awareness settings | Confirm removal, verify absence and restore initial Off, including clearing retained choices. |
| Save or clear name, addressing and tone | Operate on the original Profile fields independently. |
| Delete the entire saved Profile | The confirmation includes awareness. Verify its removal first, then clear the original Profile. Stop on failure and report partial deletion when applicable. |
| Old policy version | Effective Off. A valid compatible shape can populate a review draft. Explicit Save must accept the current version. |
| Invalid JSON, unsupported schema, invalid revision or invalid settings | Effective Off. Block Save until the incompatible record is explicitly forgotten. |

The store validates retained Custom choices even under Off. It rejects unsupported domains and malformed targets. Read failure yields inactive eligibility. Write or removal failure reports failure and preserves recoverable input. If readback fails, the app cannot confirm success. A later successful read may discover a write that reached storage. The UI must reconcile with that snapshot before another change.

Storage events for the key or a storage clear, focus, page restoration, visibility and Profile entry refresh the snapshot. A clean draft follows the latest record. A dirty draft keeps its controls, updates effective eligibility immediately and blocks Save and Forget during conflict. Discard explicitly adopts the latest state. A fresh comparison of the serialized record before each change also catches stale actions before a storage event arrives. This is optimistic concurrency. Two tabs can still race between the check and the write because localStorage provides no atomic compare-and-swap. Readback detects some races.

## Data ownership and reading isolation

Excel import, export and Daily Log backup exclude awareness settings. Synthetic import with an extra Awareness sheet left both an absent record and a saved Custom record intact. The optional Profile import still uses its existing fields. Log replacement and log clearing have independent scope. No new workbook fields, backup format, remote service or analytics are involved.

The Profile uses only policy resolution. No app path calls the yesterday evaluator for this feature. A separate Chrome check explicitly generated a Daily Reflection and a Living Overview with synthetic data, saved Auto and reopened both views. The generated text, provenance, Overview cache and serialized log matched the pre-Save snapshot. The unit harness also rejects Daily Log reads, yesterday evaluation, reading generation and network requests during configuration.

## Worker transition and offline recovery

The [worker](../../sw.js) advances the shell from v0.1.20 to v0.1.21 for four additional local scripts. The production order is `js/config/awarenessPolicy.js`, `js/yesterdayContext.js`, `js/awarenessPreferences.js`, `script.js`, then `js/awarenessProfile.js`. The cache contains 44 entries. The existing waiting-worker lifecycle remains in place.

The interrupted run expected the new panel immediately after navigation. A populated cache and a completed update request do not establish control of a page. Recovery served the committed baseline and then the current checkout at the same isolated loopback origin. A same-origin observer outside the app scope tracked the active and waiting worker objects. The harness polled actual registration state before opening another app client. It compared service-worker response bytes with the appropriate checkout.

| Checkpoint | Observed result |
|---|---|
| Baseline navigation | The active v0.1.20 worker controlled the page. All 22 local HTML, CSS and script responses matched the baseline. |
| Update installed | Both caches existed. The active worker still controlled the page and v0.1.21 waited in the installed state. |
| Reload with the old client open | The controller was still the old active worker. All 22 responses matched the old shell. The panel was absent as expected. |
| Last app client closed | The old worker became redundant. The waiting object became active and activated, the waiting slot cleared and only the v0.1.21 cache remained. |
| First subsequent navigation | The new active worker controlled the page. All 26 local responses matched the current files in the expected order. Profile displayed the panel. |
| Two offline reloads | All 26 responses matched on each load. Saved Auto and then Custom with 2,000 ml restored. The expanded explanation displayed the water rule and three source links offline. |

The timeout came from checking for a new UI before observing activation. The recovery used ordinary tab closure and navigation without forced activation. The synthetic Profile and Daily Log, including historical Reflection text, remained byte-identical throughout. The local browser check isolated external requests with a script stub. It tested the local shell and Profile offline, with external research pages and SheetJS outside that verification.

## Verification

Node v24.14.1, synthetic fixtures only. The [consent tests](../../tests/gycAwarenessPreferences.test.js) cover explicit Save, reload, retention, Off, discard, forget, schema and policy versions, quota, unavailable storage, ignored writes, failed readback, failed removal, stale Save and Forget, deletion and import boundaries. The [Profile tests](../../tests/gycProfilePreview.test.js) cover localization, registry consistency, validation and isolation.

| Suite | Result |
|---|---:|
| GYC-B engine | 21/21 |
| GYC-C.1 Profile and transparency | 6/6 |
| GYC-C.2 persistence and consent | 11/11 |
| Combined focused tests including Profile, Daily Reflection, Overview, storage, integrity, sharing and PWA | 186/186 |
| Full Node regression | 230/230 |

The totals overlap. The full run used `node --test tests/*.test.js tests/*.test.mjs` with zero failures or skips. Syntax checks passed for all 12 changed or added JavaScript files. Whitespace and documentation checks passed.

Playwright drove headless Chrome 159.0.8154.113 on macOS with isolated synthetic browser contexts. Two tabs confirmed clean Auto refresh, a retained dirty Custom draft after external Off, blocked Save, discard recovery and inactive malformed external data. Recovery reused 12 prior screenshots and reran 36 state checks across four representative configurations.

| Viewport | Language and theme | Interaction |
|---|---|---|
| 320 × 844 | EN dark | Emulated touch |
| 390 × 844 | TH light | Emulated touch |
| 430 × 844 | ZH light | Emulated touch |
| 1280 × 900 | TH dark | Keyboard and pointer |

Each configuration covered initial Off, unsaved Auto, saved Auto, expanded sources, empty Custom, missing target, personal target, quota failure and policy review. The checks covered reduced motion, visible keyboard focus, radio arrow navigation, Enter on the disclosure, accessible names, status roles and browser accessibility-tree expansion state. Visible control heights were at least 43 CSS pixels. No horizontal overflow or unexpected browser errors appeared in these runs. Prior captures include Off, draft, saved, target, invalid, failure, review and expanded sources across all three languages. Screenshots remain outside the repository.

Physical devices, Safari, installed PWA behavior and screen-reader speech remain unverified. The Chrome checks used simulated touch and browser accessibility semantics. The complete prior viewport matrix was not rerun.

## GYC-D review gate

Before connecting the read-only strip, establish whether the existing Save wording gives sufficient consent for the new surface. Require fresh confirmation if the policy or consent scope changes. Decide how to handle a confirmed replacement of the underlying log. Use a freshly verified compatible saved preference, never the draft. Recheck on date changes, tab restoration, storage changes and log updates. Suppress the surface on inactive or uncertain state.

Keep evidence tied to the exact preceding local calendar date and use the existing duplicate and contradiction rules. Preserve the two-domain limit, explicit generation, historical text, provenance, invalidation, closing tone and Overview cache. Separately verify suppression, optional evidence disclosure, localized communication and physical-device behavior.

**Release communication.** Internal integration patch — preference persistence and explicit consent. Profile can store local choices. No migration or required user action accompanies this slice. No new announcement is recommended. Product v2.5 — Back to Balance keeps the existing TH/EN/ZH `living-overview-introduction` notice. Shell v0.1.21 is a delivery revision. Human Owner and NuTuenSai review remains pending. See the [release protocol](../MHB_RELEASE_COMMUNICATION_PROTOCOL.md) and [notice record](MHB_GENTLE_UPDATE_NOTICE_V0_1.md).
