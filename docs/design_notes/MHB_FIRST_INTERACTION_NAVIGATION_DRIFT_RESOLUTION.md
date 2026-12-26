# First interaction navigation drift

26 December 2026 · MHB v2.5 — Back to Balance · **Pass with conditions**

The Human Owner reported that after opening or returning to the installed iPhone PWA, a first water tap could update the amount and appear to move to another section, sometimes Mind Note. Later taps generally worked. The starting tree was clean on `main` at `dacf8d8` with shell `v0.1.12` and 116/116 Node tests passing.

## What reproduced

On an isolated localhost project path, Chrome touch emulation at 390 × 844 reproduced **movement during a successful tap**. Select Hydration in the Daily Signal Cockpit and tap +250 as the button comes into view, before the scroll finishes. The trace recorded pointer and click targets, focus, view, Today step, active signal, scroll position, render calls and draft writes. Only synthetic records were used.

| Scenario | Before | After |
| --- | --- | --- |
| Tap near the end of the scroll | +250 succeeded once. In one run `scrollY` moved from 841 to 860 and the button moved up 20 px. | +250 succeeded once. The scroll position stayed fixed and the button moved at most 1 px. |
| Tap earlier in the scroll | In one run `pointerdown` and `pointerup` hit +250 but the browser delivered the click to Reset as controls moved. `scrollY` moved from 790 to 860. | The same fast sequence delivered the click to +250 at 390 × 844 and 375 × 812. |
| Wait for scrolling to finish, then tap | One increment and stable scroll. | One increment and stable scroll. |

The successful moving taps retained Today, step 1 and Hydration. Focus moved naturally to the tapped button. No transition to Mind Note was reproduced. The separate Reset case shows why movement during a tap matters even when the user sees a valid value change.

## Cause and repair

In [script.js](../../script.js), the cockpit click calls `setActiveTodaySignal()` and then `scrollToActiveSignalDetail()`. The mobile path queued a frame and started a smooth scroll to the panel. That scroll could continue through the next water interaction. A late callback also looked up the current signal rather than the one that scheduled it. The water click itself only updates the amount, runs `syncUI()` and persists the draft.

Hydration selection now places the panel immediately on mobile, using the existing start alignment. Other signal selections retain their motion preference and use the panel captured at selection time. A hidden panel is skipped. This keeps a pending scroll for a previous selection from targeting Hydration. Desktop still skips automatic detail scrolling.

## Other paths checked

- Startup loads a date-specific draft or eligible saved row and binds the water controls once. The first tap after startup, a warm reload and a tab switch each produced one click and one draft write. The button remained in place in the DOM. This differs from the [Meal Save issue](MEAL_SAVE_FIRST_CLICK_BUG_RESOLUTION.md), where replacing the button prevented click delivery.
- `setActiveView()` owns main navigation. Opening Today can select step 2 when Mind Note input exists. The step buttons and note editor also select it explicitly. A water tap did not call those paths. The [Living Balance](MHB_LIVING_BALANCE_VISUAL_EXPERIENCE_V0_1.md) preview and glass refreshed with the recorded value.
- Visibility, focus, focusin, pointerdown and keydown refresh the recording date. No application `pageshow` navigation handler was found. Browser history return and tab switching kept the first tap stable. The theme and orb timers update presentation. At simulated midnight a clean form advanced to the new date. A dirty draft held its date until the save choice. Rollover can reset Today to step 1 and Hydration under the existing date policy.
- Clearing a visible save or restore status changed document height in the baseline. Chrome compensated with a 34–60 px scroll adjustment while the tapped button stayed within 1 px of its original position. This differs from the observed movement of the button during smooth scrolling.
- [js/pwa.js](../../js/pwa.js) displays waiting status. In the update check, the old page kept its active form until the client closed. The next offline launch used `mhb-app-shell-v0.1.13` with the same synthetic draft and Daily Log.

## Verification and limits

The [focused regression](../../tests/firstInteractionNavigation.test.js) failed on the original mobile path because it queued a frame instead of completing the scroll at selection. All four focused cases passed after the change. The full suite passed **120/120**, including date rollover, Excel import/export fixtures, integrity checks, historical records and Service Worker lifecycle tests.

Chrome checked 320 × 568, 375 × 812, 390 × 844, 768 × 1024 and desktop 1280 × 900. On the shortest display the water controls required a manual scroll into view. Across these layouts the first +250, repeat +500 and Reset kept the viewport stable. The +750 control also passed at 390 × 844. The UI offers Reset to zero as its only downward adjustment. Offline checks covered Mind Note and back, activity selection, explicit Save, Reset, Restore and reload. A freeze simulation timed out on touch input. Switching tabs produced observable visibility and focus events for the resume check.

The patch covers `script.js`, `sw.js`, `tests/firstInteractionNavigation.test.js`, the cache assertions in `tests/pwaFoundation.test.js` and `tests/responsibleSharing.test.js`, this record, the design index and the context bundle. The release assessment is an Experience Patch. The correction requires no user action and the iPhone symptom still needs confirmation, so the existing announcement remains appropriate.

## Physical iPhone acceptance

1. In an isolated installation with synthetic data, open Today, select Hydration and tap +250 immediately. Repeat after waiting for the panel to settle. Check the amount, glass, Living Balance, selected step and button position.
2. Repeat after backgrounding the app, with a saved row and an unsaved draft. Try returning from Mind Note, then opening Hydration. Check the first tap and subsequent +500, +750 and Reset.
3. Reopen offline. Verify draft retention, explicit Daily Log save and Restore. Check that earlier rows remain intact.
4. If the symptom recurs, record the screen with synthetic data and note whether the selected step actually becomes Mind Note or only the preview moves into view. Record the preceding action and whether the tap followed a cockpit selection. The next diagnostic is a local Safari Web Inspector trace of the event targets, Today step, focused element and visual viewport offset for that sequence.
