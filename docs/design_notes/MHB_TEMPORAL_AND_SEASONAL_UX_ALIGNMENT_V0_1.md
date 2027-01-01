# MHB v2.6.1 — Temporal & Seasonal UX Alignment v0.1

## Discovery · 1 January 2027

The clean public baseline was main at `244af72e97145738077ce747f3f4f5a8aa039020`, matching local and live origin/main. Product v2.6 — In Tune with Life, shell v0.1.33, 331/331 tests. Pages reported success at 10:00:07 UTC. Production was verified with human acceptance pending. The owner authorized publication with physical-device, native Excel and fluent-language checks deferred.

At approximately 17:41–17:44 local time the Human Owner saw **ทบทวนวันนี้** on a physical iPhone. Auto, Hydration and Drinks appeared purple-blue. This observation covers those choices and that session. The code explains the stable appearance. The shared `.reflection-zen-button` supplies a fixed gradient with a dark-theme variant. The Daily `#generateReflection` sets size, foreground and halo. The picker changes the requested root and disclosure. Root changes have no Daily pigment mapping. The generation pulse animates the existing control. Living Overview uses `#readPeriod[data-focus]` and `#periodGlass` for focus colors and its own expanded state.

[R3-A](MHB_TEMPORAL_CONTEXT_ARCHITECTURE_V0_1.md) documented the shared gradient. [R3-B](MHB_TEMPORAL_REFLECTION_INTELLIGENCE_V0_1.md) retained it and introduced the local request context. `reflectionTemporalContext` gives a period only to current dates. `updateReflectionInvitation` applies ownership checks and selects the localized label. Entry, selection, visible resume, pageshow, focus and the existing minute callback refresh the invitation. Generation captures a separate frozen context at activation. Welcome originally showed the greeting whenever opened, with no calendar restriction. [Qualification](MHB_V2_6_RELEASE_QUALIFICATION_V0_1.md) and [release preparation](MHB_V2_6_PUBLIC_RELEASE_PREPARATION_V0_1.md) document the earlier Excel correction and independent greeting and notice.

## Daily visual ownership

The approved v2.6.1 direction supersedes R3-B's fixed Daily gradient. The available native button receives its existing localized invitation and `data-period` from the same ownership-checked key. This is presentation state on the button. The picker retains the human request and the semantic plan uses its existing evidence rules. An available historical or clearly retained earlier date uses the neutral palette and selected-date label. Future and unresolved requests remain disabled with the existing paused language. During generation the invitation and palette retain the activation context. A matching completed reading hides the button as before. The next available invitation uses the current context.

| Local period | Thai label | Highlight | Main tone | Minimum contrast in the label area |
| --- | --- | --- | --- | ---: |
| Morning 05:00–11:59 | สำรวจวันนี้ | #FFF3CF | #E9B66D | 9.26:1 |
| Daytime 12:00–16:59 | มองจังหวะวันนี้ | #DDF5FF | #75B8DD | 7.86:1 |
| Evening 17:00–20:59 | ทบทวนวันนี้ | #FFE4CF | #B99ACF | 6.99:1 |
| Night 21:00–04:59 | ค่อย ๆ ทบทวน | #C6C4F4 | #626FAF | 6.43:1 |
| Historical or paused | Date or paused action | #EEF3FB | #B9C6DC | 9.91:1 |

Both themes use the same opaque gradient and #101B34 foreground. A soft highlight and 28% shadow with 12% halo preserve the glass appearance. Night uses #939BD6 at 80% radius so the darker edge stays outside the text area. The contrast figures are conservative relative-luminance ratios against the darkest stop inside that radius for enabled labels. Chrome measured all text bounds within 71% of the radius at 125% text. The 220 ms halo and border transition respects reduced motion. Existing button sizing, generation pulse, accessible descriptions, keyboard activation and focus transfer remain in place.

## Seasonal display

The first v2.6.1 design used a 31-day January window: 2027-01-01 inclusive through 2027-02-01 exclusive. On 1 January 2027 the Human Owner approved a shorter 21-day window to express **21 Days of Mindful Living** as a symbolic invitation. It does not claim that habits form within 21 days, and it adds no user-facing challenge, tracking, streak, reminder or goal.

The current window is local calendar date `2027-01-01` inclusive through `2027-01-22` exclusive. January 1–21 show the existing greeting. December 31, January 22 onward and later years hide it. The selected record date is independent. `localCalendarDate` provides the date; no UTC date parsing is used. The card uses the native hidden state and display none outside the window. Welcome entry and the existing visible resume check immediately. The existing minute callback handles an open foreground page, so normal scheduled refresh can lag the boundary by up to one minute. A hidden page defers the check until resume. This remains deterministic and offline, with no extra timer, network request, acknowledgment, storage or recurring campaign.

## Verification

- 109 focused checks and 333/333 full tests passed, with zero failures, cancellations, skips or todos. Two new tests cover the seven roots and seasonal window. Existing pulse, midnight, invalidation, GYC and provenance checks include palette assertions. Syntax and whitespace checks passed.
- Chrome 159 checked 320 px Thai dark, 390 px Chinese light and 1280 px English dark layouts. All seven roots shared each period's computed gradient in each layout. Label names, keyboard focus, 125% text, reduced motion and historical and paused states passed. Bangkok, Los Angeles and New York checks crossed local midnight with differing UTC dates. A live simulated timezone change refreshed the invitation. January 2028 stayed hidden.
- Isolated v0.1.33 → v0.1.34 upgrade waited behind two clients. Closing both allowed natural activation and old cache cleanup. Nine synthetic storage keys including notice acknowledgment, GYC consent and reading provenance survived. Two offline reloads retained the January greeting. Offline generation, retained-date midnight behavior and February expiry passed.
- The same synthetic records were exported using the public commit and the working candidate. SheetJS 0.20.3 parsed identical cell values across all nine sheets, including text, root metadata and saved counts. Import, Restore and ambiguous-date rejection passed. This is automated workbook verification.

## Release and limits

Experience Patch candidate under the [release protocol](../MHB_RELEASE_COMMUNICATION_PROTOCOL.md). Keep the existing TH/EN/ZH Product Update `v2-6-in-tune-with-life` and prior acknowledgments. No additional announcement is recommended. Product v2.6.1 — In Tune with Life uses shell v0.1.34. The v2.6 publication history remains intact.

No changes to reflection reasoning, root priority, evidence, signatures, provenance, storage, Excel schema, preference counting, GYC or Living Overview behavior. No new analytics, AI integration, activity taxonomy or seasonal framework. The Human Owner and NuTuenSai should review color recognition and readability on physical iPhone. Installed PWA, VoiceOver, native Excel and fluent-language acceptance remain pending. The earlier R3-B process exit remains unexplained.

## Seasonal final adjustment · 1 January 2027

The greeting policy update retains product v2.6.1, the unreleased candidate shell `v0.1.34`, all greeting copy and visual design, and the active notice `v2-6-in-tune-with-life`. The original 31-day policy remains recorded above as the first candidate decision. The current implementation and localized user guidance use January 1–21 by local device date. The 21-day rationale is design context only.

### Requalification evidence

- Focused `node --test tests/gentleUpdateNotice.test.js tests/pwaFoundation.test.js tests/temporalReflection.test.js`: 24/24 passed. Coverage includes Dec 31, Jan 1, Jan 21, Jan 22, Feb 1 and Jan 1, 2028; Los Angeles and Bangkok local-date boundaries; the existing foreground minute refresh; a visibility resume; and no notice, consent or storage change from expiry.
- Full `node --test tests/*.test.js tests/*.test.mjs`: 335/335 passed, with zero failures, cancellations, skips or todos. `node --check` passed for the runtime and changed test file. `git diff --check` passed.
- Repeated the isolated direct upgrade from commit `244af72` / shell `v0.1.33` to the working candidate / shell `v0.1.34`. The new worker waited while the old client remained open, activated naturally after clients closed, and cleaned up the old cache. The synthetic storage snapshot and reflection provenance stayed intact. Two offline reloads and offline reflection generation passed; the greeting was visible in January and hidden at the local January 22 boundary while offline.
- Shell remains `v0.1.34`: public `origin/main` is still `244af72` with shell `v0.1.33`, while local HEAD `8213f2c` is the one unreleased candidate commit ahead. A read-only request to the production `sw.js` also returned `v0.1.33`. This adjustment updates the candidate before publication and does not add a cache revision on top of the not-yet-deployed `v0.1.34` candidate.

These are automated synthetic results. They do not complete the previously pending physical iPhone, installed-PWA, VoiceOver, native Excel or fluent-language acceptance.
