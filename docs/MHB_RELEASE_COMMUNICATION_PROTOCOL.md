# MHB Release Communication Protocol v0.1

This protocol applies to meaningful development and maintenance work in Mindful Health Balance. It helps agents assess user communication consistently. It does not grant authority to publish an announcement. The Human Owner retains final review and publication authority.

## Classify the change

| Classification | Examples | Default communication decision |
| --- | --- | --- |
| Internal Patch | Refactoring, tests, documentation, maintenance, or implementation with no meaningful user-facing effect | No announcement. Record the decision in the task report. |
| Experience Patch | A fix affecting everyday use, accessibility, instructions, or mobile usability | Assess whether users will notice or benefit enough to warrant an announcement. |
| Product Update | A new capability, changed workflow, data-continuity change, or important behavior change | Recommend an announcement. |

Changes that affect data integrity, privacy, or actions users need to take always receive an explicit communication assessment, regardless of classification. Describe verified behavior only. If the change is unresolved or not available in the running application, do not present it as released.

## Keep the three identifiers independent

- **Product version** identifies the public product release, currently `v2.5 — Back to Balance`.
- **PWA cache version** identifies the cached application shell in `sw.js`. Advance it when application-shell assets change, following existing tests and update safety.
- **Announcement ID** identifies one meaningful user-facing notice. It is configured as `releaseNotice.id` in `script.js`.

A cache revision or internal patch alone does not require a product-version change or a new announcement. Keep the announcement ID when the user-facing release information is unchanged. Use a new ID when publishing a distinct meaningful announcement. An acknowledged notice does not return because the cache version changed.

## Current implementation

`releaseNotice` in `script.js` holds one current ID and localized Thai, English, and Chinese content. Each language has a concise description and a `highlights` array. Keep highlights to three or fewer.

`initializeReleaseNotice()` establishes the current ID as a baseline for a first-time browser when both the notice key and saved language/theme preferences are absent. This avoids implying that a new user previously used MHB. `showWelcome()` compares the running announcement ID with the local `mindfulHealthReleaseNotice` value. If they differ, Welcome can show the notice. Got it and Dismiss both store the ID locally. They do not write personal records. Language and theme changes do not reset it. Storage is browser or installed-app local, not synchronized across devices.

About contains a collapsed notice that reads the same current `releaseNotice` content. It lets a user revisit the current announcement after dismissing it. The implementation holds one current announcement, not a browsable archive of prior IDs.

`js/pwa.js` only displays the existing waiting-worker status after an update is installed while an old worker controls the page. The release notice comes from `script.js` loaded by the active application. A downloaded but waiting worker must not cause the old application to announce its content. Preserve the current safe activation behavior and never force a reload during recording.

The first-use check is a local preference heuristic. Clearing browser data or switching to a fresh browser context can make an existing user look like a first-time user. Storage failures can also limit persistence. Do not describe the acknowledgment as an account-level preference or promise it will follow a person to another device.

## Standard lifecycle

1. **Development** — implement and describe only the authorized, verified behavior.
2. **Validation** — run the checks required for the task and identify what remains unverified.
3. **Release classification** — mark the task Internal Patch, Experience Patch, or Product Update. Consider data integrity, privacy, and required user actions explicitly.
4. **Communication decision** — recommend an announcement or explain briefly why one is not warranted.
5. **Prepare release notes when needed** — configure a fresh announcement ID and concise Thai, English, and Chinese content alongside the relevant approved change. Include no more than three short highlights per language.
6. **Human Owner review** — keep the proposed notice and release decision available for review. Do not imply approval or publication before it is granted.
7. **Commit and deployment** — follow the Human Owner’s release authorization and the project’s existing workflow.
8. **Post-deployment verification** — verify that the deployed app version contains the reviewed notice, the PWA update remains safe, and the notice behaves as expected.

Every meaningful task’s final report includes this compact assessment:

```text
Release classification: Internal Patch / Experience Patch / Product Update
User-facing impact: <short description>
Announcement recommended: Yes / No
Reason: <short reason>
Announcement ID: Existing / Proposed / Not applicable
Localized release notes: Prepared / Not required
Human approval: Pending / Approved / Not applicable
```

## Authoring policy

- Describe completed and verified changes in everyday language.
- Explain user benefit and any action the user must take.
- Localize in Thai, English, and Chinese using the existing gentle MHB voice.
- Keep the description short and use up to three concise highlights.
- Explain a material data limitation or changed user responsibility clearly.
- Avoid unsupported medical, privacy, security, or outcome claims.
- Keep acknowledgement optional and local. Do not add analytics, tracking, accounts, remote notifications, or external AI for release communication.

## Future announcement checklist

Before changing `releaseNotice`, confirm the user-facing change is implemented and verified. Choose a unique ID, prepare all three locales, keep the current About and Welcome surfaces aligned, and add focused tests for first use, repeat use, dismissal, locale changes, and personal-record preservation as relevant. Update PWA cache expectations only if cached application assets changed. Verify an old controlled client can finish its active session and that the new running version serves its announcement offline after shell installation.
