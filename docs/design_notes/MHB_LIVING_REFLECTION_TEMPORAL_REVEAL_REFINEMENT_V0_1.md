# Living Reflection · Temporal Reveal Refinement v0.1

## Observation and discovery

On January 2, 2027 the Human Owner described the iPhone reading as appearing all at once and recalled a gentler transition. The deployed v2.6.5 checkout at 4031706ffde8361ec0f9bf25f30d81a85b6ee9e9 was clean and matched live main. Pages run 35 succeeded. Public HTML, script, CSS and worker matched the committed blobs. The preceding release was 891ef238c1734629aac71a526d8aeab839c95e82.

The original 8ad8040 Zen interaction already used an 850 ms pulse, 120 ms reduced delay, 220 ms container fade and 360 ms paragraph fades staggered by 120 ms up to 540 ms. The read-only and integrity work retained paragraph rendering. The v2.6.5 diff relocated retention text, leaving the timing and eligibility code intact. The change removed a visual interruption above the words. Its contribution to the owner's perception is uncertain.

Chrome showed one fading block for the short reading. Two longer paragraphs started just 120 ms apart. The old renderer recreated spans on routine updates and applied is-revealed whenever a reading was present. Reloading a saved reading produced two or three animations. These are reproducible presentation behaviors. The precise cause of the iPhone experience remains open.

## Decision and timing

The explicit Orb still captures one complete signed reading before the pulse. The existing cancellation and ownership checks precede publication. Shorten the pulse to 520 ms and use a 220 ms identity entrance. A 520 ms eased opacity and soft vertical gradient reveal each intact paragraph. The second starts 140 ms later, with a 280 ms cap. This keeps the full reveal within 1,320 ms from activation under configured timing. Short and two-paragraph cases settle at 1,040 and 1,180 ms respectively, compared with 1,210 and 1,330 ms previously. The existing pulse gives way earlier to the reading. Reduced motion uses zero configured delay and no reveal animation.

The complete text and original blank-line separators enter the DOM together. The layout reserves each paragraph's full height during its fade. There is no character splitting, incremental generation, new timer or persisted motion flag. Thai combining marks, Chinese text, English punctuation and emoji retain their original text. Browser mask support determines the gradient effect. Opacity provides a fallback.

Only the successful explicit completion path requests motion while Reflection is visible. Refresh, reload and restore render settled text. Ordinary status updates do not restart it. Root changes, navigation, visibility changes and preference changes settle motion. Clear and invalidation remove the reading through the existing paths. Save uses the complete reading even during animation. Earlier-source warnings and review remain immediately available. The v2.6.5 retention line stays by Save. The text has no per-character live region. Existing focus handling, generation status and Save descriptions remain in place.

## Browser evidence

The local LivingReflection266.html gallery pairs 12 animated captures from Chrome 159 on an isolated loopback origin. The GIFs use sampled compositor frames and a final hold for review. Timing below comes from requestAnimationFrame samples near keyboard activation, independent of GIF playback. The Thai dark example has two paragraphs and 258 UTF-16 code units. The light example contains 57. The long Thai paragraph space stayed at 186 px throughout the reveal.

| Case | First complete reading in DOM, baseline / candidate | Candidate settled |
|---|---|---|
| Thai short · light · 390 px | 870 / 531 ms | 1,069 ms |
| Thai long · dark · 390 px | 865 / 541 ms | 1,213 ms |
| Thai reduced · dark · 320 px, 125% text | 129 / 16 ms | 16 ms |
| English long · light · 390 px | 866 / 529 ms | 1,201 ms |
| Chinese long · dark · 320 px, 125% text | 864 / 536 ms | 1,209 ms |

The first complete DOM sample measures availability. The animation continues visually after that point. The candidate showed zero text animations after restore. The complete DOM text matched the canonical reading in all languages. No horizontal overflow occurred in these samples.

## Qualification and release

The 353-test baseline grew to 356/356, with zero failures, skips or cancellations. All 81 focused Daily Reflection tests passed. New checks cover explicit reveal, mid-reveal Save, reduced motion and Unicode separators with capped staggering. Existing tests cover dates, invalidation, restored provenance, retained status and Slice A protections. JavaScript syntax and git diff whitespace checks passed.

Chrome also saved the full reading while motion was active. Root switching, navigation, repeated rendering, language and appearance changes, simulated visibility changes and Clear settled presentation. P0 and P1 left synthetic browser storage unchanged. The first lifecycle script attempted to activate the hidden Orb for a matching root. The corrected replay chose a different root before each new request.

The direct v0.1.38 to v0.1.39 upgrade waited across two controlled clients, activated naturally after closure and removed the earlier cache. Nine synthetic storage values matched through two offline reloads, including historical records, draft provenance and acknowledgment. Offline About, generation and Save passed.

Experience Patch during Observation & Stabilization. Recommend v2.6.6 — In Tune with Life and shell v0.1.39 because v0.1.38 is public. Keep the existing TH/EN/ZH Product Update v2-6-4-care-and-clarity and its acknowledgment. No separate announcement recommended.

Physical iPhone Safari, installed PWA and VoiceOver review remain pending. Check the feel of short and long Thai readings, larger text, switching roots, interruption, reduced motion, focus and whether the complete reading is spoken coherently. The Chrome evidence covers browser rendering and keyboard operation.
