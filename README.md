# Mindful Health Balance v2.6.8 — In Tune with Life

**A lightweight, local-first application for everyday self-care and reflection.**

MHB shares selected experiences and principles developed within the MindfulSystem × AI (MSxAI) ecosystem in a simple, accessible form. It focuses on daily awareness, human-controlled recording and personal data ownership. The core experience requires no AI runtime, account or centralized health-data backend. Reflections express part of NuTuenSai’s communication style through recorded information, predefined local rules and language patterns, including the supported personalized wording, without a live large language model (LLM). The app explains this in **About NuTuenSai’s Reflections**, in the About view. Users can review their local records and optionally share an exported workbook with AI. MHB supports mindful daily awareness and reflection; it is not a medical tool.

## MHB-led AI Alignment

**Your Life · Your Context · Your AI**

Record your daily life with meaning, revisit your experiences, and bring your own context to an AI of your choice whenever you wish.

MHB organizes your observations, derived indicators and reflections by date. You can review them without external AI. If you choose to share, inspect the workbook for sensitive details and check the receiving service’s privacy practices. MHB cannot control an external AI or guarantee its interpretation. You own the data, meaning and decisions.

Save updates throughout the day. Review the listed groups before confirming a same-date Save. Saving another date keeps yesterday’s record. In **Overview → Log & Excel**, export the supported history and keep dated backups. Open and check the new file before replacing an older backup. Replacing the file leaves the app’s records untouched. Transfer is manual. Import replaces the destination Daily Log after confirmation. Excel omits drafts, awareness settings and full meal details.

## What This App Is

Mindful Health Balance is a static web app for everyday self-care. It helps users observe daily patterns around:

- hydration and water rhythm
- caffeine, sweetness, and drink context
- sleep, energy, load, activity, and recovery
- ordered overall mind state
- Mind Note and support need
- optional mindful practice context
- generated Reflection/NuTuenSai text

The app is designed around honest data, human agency, and non-coercive UX. It does not ask the user to complete every field. Blank fields mean not recorded or uncertain, not failure.

## What This App Is Not

- Not a medical diagnosis tool
- Not therapy or crisis support
- Not a replacement for healthcare professionals
- Not a spiritual scoring system
- Not a merit, virtue, productivity, or performance score
- Not an automatic health optimizer
- Not an AI system that decides what the user's life means
- Not a chatbot, AI authority, or hidden profiling system
- Not a production SaaS platform with accounts, cloud backend, or subscriptions

Its portable data layer lets users review their own records and choose if and when to share them for assisted reflection.

## Privacy, Storage, and Data Continuity

MHB requires no account and has no central health-record database or automatic cross-device sync. The current form, saved Daily Log, profile, language, theme, and historical Meal data use browser storage. Reflection uses local rules and language patterns. The app code has no telemetry or record-upload endpoint.

The GitHub Pages address uses origin `https://pnatlab.github.io`; browser storage is scoped to that origin, not just the `/mindful-health-balance/` project path. MHB's storage-key names do not create a browser security boundary. Local browser storage is not encrypted by MHB and is not a guaranteed backup. Clearing site data, losing access to storage, or changing browsers or devices can make records unavailable.

The page requests SheetJS from `cdn.sheetjs.com` for Excel support. The script runs in the page context; the application's Excel code reads or writes workbook data locally and does not attach a workbook to the script request. This third-party runtime request is not an isolated data boundary. After the application shell has cached successfully, ordinary recording and local Reflection can work offline; Excel import/export requires SheetJS to load.

Use `Overview → Log & Excel → Export Master Excel` periodically. A workbook can include saved Daily Log and Reflection information, summaries, guidance sheets, historical `Meal_Log`, and a saved `User_Intention_Profile`. It can contain personal notes. Import previews and replaces the destination's entire Daily Log only after confirmation; it does not merge or sync. A profile sheet is handled with separate confirmation. `Meal_Log`, drafts, language, and theme are not restored, so Excel is not a complete application backup. For more detail, open About → **Privacy & Data Ownership** and **Record & Keep Your Data**. GitHub's [General Privacy Statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement) describes the hosting provider's handling of technical information; GitHub states that GitHub Pages visitor IP addresses are logged and stored for service security.

## Current Version

**v2.6.8 — In Tune with Life** · Living Presence · Experience Patch candidate · PWA shell v0.1.41

Daily Reflection uses clearer Thai forms of address and describes uncertainty in the user’s own terms. Living Overview explains which dates contributed to the water average and which could be compared using activity records. The comparison describes recorded amounts. It cannot establish how much water someone needs. Previously saved readings keep their original wording.

Living Presence appears below the Living Balance Orb. When you edit an entry, the message tells you whether those changes still need saving. The link takes you to the existing Save button. You decide when to press it. Blue marks a confirmed save or a verified match, amber draws attention to changes and lavender keeps the display quiet or highlights a need to review.

Latest refinements include:

- lightweight daily self-care on Desktop and mobile: hydration, drinks, load/recovery, sleep, energy, mind state, Reflection and Daily Log
- Meal recording, history as a routine view, and post-generation meal cues are suspended; historical records remain eligible for `Meal_Log` export and explicitly requested management from Log
- The Daily Orb changes color and invitation with local time. Earlier dates use a neutral palette. The selected perspective guides the reading. Living Overview retains its focus colors.
- Gentle Mind Note with an Observe → Keep → Release writing invitation, balanced feeling groups, and softer support/practice wording without changing stored columns or historical compatibility
- Mindful Practice Context before Mind Note using four simple bases: Body, Feeling tone, Mind / Thought, and Dhamma
- five main views: Today, Reflection, Overview, Profile, and About
- Living Balance shows independent current-form signals and the user’s Mind Note, with saved Daily Log layers identified separately
- Overview opens a period reflection on request. The same control closes it and reopens a matching reading. Log & Excel remains directly available.
- Reflection has an orb action and a compact focus selector for the existing rule-based composer
- Choose the latest 7, 14 or 30 saved records or all eligible records. Overview displays the actual dates and record count.
- Guided Field Rooms for hydration, recovery, load, drinks, Mind Note, and missing data, using one-card-at-a-time Guided Reading rather than chat simulation
- current-reading indicator, light read progress, left/right navigation grammar, and related-room transition cards for Guided Field Rooms
- Field Review remains local-first, read-only, non-medical, non-chatbot, and non-LLM
- Signal Engine for bounded numeric-to-numeric relationship review from `Daily_Log`, now shown as top relationship rows with semantic pair accents, a deterministic NuTuenSai Meaning Dictionary, raw column audit lines, pair-specific `MHB · NuTuenSai` meaning details, and a Gentle Next Observation layer, with no LLM, chart, matrix, or category mapping
- Profile for optional name, Thai form of address, Thai Reflection tone and previous-day awareness
- profile-aware Today/Hydration welcome text that uses only saved display name and address style
- optional `User_Intention_Profile` workbook sheet, exported only when a saved profile exists and imported only after preview + human confirmation
- `Practice_Note` for a short practice note, good action, or wholesome context, stored in `Daily_Log` and duplicated in `Practice_Context_JSON.note`
- Source-aware same-day save merge, so saving Today’s Signals does not erase saved Mind Note, Practice Context, or Reflection
- Daily Log status inside Living Balance showing its three saved layers: Today’s Signals, Mind Note, and Reflection
- Honest data microcopy: honest data matters more than complete data
- Ordered Overall Mind scale from very heavy to relaxed, with Neutral as the middle point
- Reflection anti-repetition layer that reduces repeated recovery/load/sleep/support statements
- NuTuenSai voice cadence in Thai Reflection without turning the app into a chatbot
- Optional Gentle Yesterday Context appears separately from the reading and requires your saved Profile choice.
- Input-grounded Reflection composer that remains deterministic, rule-based, and local-first
- Practice Context and Practice Note stored for Field Review context and bounded `practice_context` Reflection, never as spiritual scoring

MHB P1.4 returns to the original daily self-care experience while retaining the Daily Reflection workflow and the MHB 2.0 foundation. Previously recorded Meal data remains separate from `Daily_Log`. The earlier Meal composition and nutrition research is preserved internally.

## Main Navigation

The app currently has five main views:

- `Today`: signals for the displayed recording date, hydration, drinks, load/recovery, sleep, energy, mind state, Practice Context and Mind Note
- `Reflection/NuTuenSai`: explicit generation, read-only review and optional save
- `Overview` offers a transient reading of saved Daily Log records. Explore your data appears at the end of the supporting evidence.
- `Profile`: optional local name, address, Thai Reflection tone and Gentle Yesterday Context
- `About`: Record, Reflect and Understand, system disclosure, local data ownership, language, theme and Open Welcome. Language and theme can also be changed directly from Welcome.

The three experiences Record, Reflect and Understand can each be used independently. Living Balance shows the current form. Living Presence compares its entries with the selected date’s Daily Log. The coverage line lists which sections have saved information. Each of seven visual layers appears only when its own input exists. There is no combined score. The four Daily Signal cards show the existing three-dot availability state and concise current-form values; their empty, partial and complete states describe input presence only. Mind Note shows your own text, and the existing edit and explicit Save actions remain authoritative.

## Core Principle

**Honest data matters more than complete data.**

Users do not need to fill every field. A blank field means not recorded, not observed, or not certain. This keeps future human or AI review more reliable because the workbook reflects what actually happened instead of what the user felt pressured to complete.

## Personal Data Layer / Field Memory

The exported workbook is not just a spreadsheet dump. It is a portable field memory: raw inputs, derived cues, generated reflections, and AI-reading notes are kept distinguishable so future review can preserve context instead of flattening the user into scores.

Workbook layers include:

- `Daily_Log`: structured daily signals and optional practice/Mind Note/Reflection Root fields
- `Meal_Log`: export-only saved Meal Instance context, separate from daily signals
- JSON fields such as `Drink_Profile_JSON`, `Run_Detail_JSON`, and `Practice_Context_JSON`: portable context bundles
- `Reflections`: generated companion text plus user-selected Reflection Root metadata, separate from raw input
- `Summary`: static export summary, not Excel formulas and not AI analysis
- `Field_Context` includes reading guidance and the saved reflection history by date. Its counts come from saved text and corroborated root metadata. Auto has its own count. Unknown roots, ambiguous dates and dates without a reading are reported separately. The export is a snapshot of retained choices.
- `Field_Review`: lightweight pattern review
- `Column_Guide`: AI-readable explanation of workbook columns, units, allowed interpretation, and forbidden interpretation
- `AI_Context`: workbook guide to MHB-led AI Alignment, evidence, uncertainty, interpretation limits and optional sharing
- `User_Intention_Profile`: optional single-row profile sheet when the user has saved an Intention Profile

AI can only read the workbook when the user intentionally exports and shares it. There is no backend, account system, automatic upload, or hidden sync.

`Mindful_Health_Balance_Master.xlsx` is designed to be AI-readable as well as human-readable. `Column_Guide` and `AI_Context` help language models understand units and boundaries, for example that `Water_ml` means milliliters of water, not money or expenses. LLM outputs should still be treated as drafts for the user to audit.

## Three-Layer Save Model

Daily logging is organized into three save layers:

1. **Today’s Signals**: water, drinks, sleep, energy, ordered mind state, load/recovery, activity, and run detail
2. **Mind Note**: Practice Context, `Practice_Note`, Mind Note text, feeling, and support need
3. **Reflection** includes the saved NuTuenSai text and its root metadata. Earlier guidance remains readable as historical text.

For the selected date, review the groups shown before confirming a replacement. If several rows share a date, Save pauses to avoid guessing which one to replace. Keep a backup and review those rows in Log & Excel.

- The first entry can include observations from both Today steps. For an existing date, saving Today’s Signals leaves Mind Note and Practice intact. Saving Mind Note includes Practice and can include populated signal groups. Both keep the previously saved reading.
- The Reflection status distinguishes form differences, earlier or unverified wording and an unsaved reading. The Orb reads the form. Generate again after edits. Save Reflection can include the listed changes and keeps the displayed text with its original perspective.
- A stale reading or missing saved observations pause Reflection Save. Review the form and restore wanted values before editing again. To remove saved observations use the relevant source screen and review the removal prompt carefully. Clearing the form alone leaves the saved row intact.

The Daily Save Status Bar shows which of the three layers have already been saved today. It is orientation only, not a completion score.

## Practice Context

v1.9.9 adds an optional Practice Context card before Mind Note. It uses lightweight daily-use roots rather than a full religious or technical practice catalog:

- Body
- Feeling tone
- Mind / Thought
- Dhamma
- No practice / Other

Practice fields:

- `Practice_Root`
- `Practice_Type`
- `Practice_Minutes`
- `Practice_Context_JSON`
- `Practice_Note`

`Practice_Note` can store a short note such as “fed fish at the temple,” “recollected a good action,” “chose not to react,” or “used a gentle phrase.” It is context, not a merit score or spiritual assessment.

Practice Context and Practice Note are stored for Field Review and for bounded `practice_context` Reflection when that root is selected. The app reads them as gentle context only, never as merit, spiritual progress, discipline, or practice quality.

## Gentle Mind Note

MHB 2.1 reframes Mind Note around **Observe → Keep → Release**. The page asks what the user may want to keep with today rather than asking them to find a problem. Positive, neutral, learning, uncertain, and difficult moments receive equal permission.

Feeling choices are presented in three light groups: gentle/supportive, neutral/noticing, and heavy/needs space. Existing stored values remain compatible, while optional labels such as peaceful, proud, learning, and thinking broaden what can be recorded. `วันนี้ใจอยากได้อะไร` / `What might support the mind today?` replaces the problem-oriented Support Need heading and adds gentle options without changing the `Mind_Note_Support` column.

This is a UX, copy, and presentation change only. `Daily_Log`, workbook export/import, Reflection, Signal Engine, Field Review, and historical rows keep their existing contracts.

## Previously saved Meal data

P1.4 suspends Meal recording, editing and meal-context cues in the default application. Existing Meal records and the original name-first, composition, classification and Vision implementation are preserved internally. The app performs no migration and does not change previously saved Reflection text.

If this browser has historical Meal records (or cannot read their store safely), **Overview → Log & Excel → Manage previously saved meals** opens a historical-data view. You may review supported existing records and explicitly confirm deletion of an individual record. This does not remove Daily Log records, prior Reflection text or files already exported. Unsupported or ambiguous records are retained and reported rather than silently skipped for export or deleted. New meal recording and editing are suspended.

The unchanged `Meal_Log` sheet remains export-only, including when only historical meals are present. It cannot restore full Meal records. See [Back to the Core](docs/design_notes/MHB_BACK_TO_THE_CORE_V0_1.md) for the current boundary and [the earlier Meal contract](docs/design_notes/MEAL_MOMENT_V2_CONTRACT.md) for retained engineering details.

## Reflection/NuTuenSai

Choose Auto, Hydration, Rest, Activity, Drinks, Mind or Meditation / practice and press the Daily Orb. The reading uses the recorded evidence and the time of the request. Earlier entries use the selected date. Auto chooses an eligible focus using a fixed priority and keeps Auto as its saved identity. Practice is available as a manual choice.

New Auto readings lead with the recorded water amount when positive and show the count of recognized drink entries separately when available. This describes the record without assessing hydration.

You can read several perspectives. A normal Daily Log retains one reflection per date. Only a successful explicit Reflection Save replaces the earlier reading. The picker alone, generation, clearing the preview and source-only saves leave the saved choice intact. A changed source requires a fresh press for a new reading. The display and saved text share the same wording and root metadata.

The independent NuTuenSai note explains ownership of meaning. New rows leave `NuTuenSai_Reminder` and `Tomorrow_Focus` empty. Older values remain labeled as earlier text. A saved perspective describes a choice in the record.

## Profile (User Intention Profile)

The optional Profile stores a preferred name, Thai address style and Thai tone. Thai tone shapes the wording of new Daily readings and the ending of Living Overview. Profile previews both with a synthetic 500 ml Daily example. Default uses NuTuenSai’s voice. Concise keeps the facts and uncertainty in fewer words. Saved preferences apply to new Thai readings. English and Chinese use their own wording.

Previously recorded birth date/year, User Context Note and Do Not Assume Note remain stored and may be included in the existing `User_Intention_Profile` workbook sheet. The current interface does not collect these fields or use them to interpret the user's context. A compact explanation preserves the underlying MSxAI principle. Save and Clear personalization preserve older fields. Delete entire saved profile explicitly removes the local profile, including earlier context; previously saved logs, meals, reflections and exported files remain. Workbook profile import continues to require separate confirmation for whole-profile replacement.

See [Capability & UX Alignment](docs/design_notes/MHB_CAPABILITY_AND_UX_ALIGNMENT_V0_1.md) for the current capability matrix.

### Gentle Yesterday Context

In **Profile → Awareness from the previous day**, choose what you want to see above Daily Reflection. The default is **Off**. The Welcome notice is informational. **Got it** and **Dismiss** close it, and **About → A little easier to care for yourself 🩵** keeps it available.

- **Auto** highlights positive recorded water up to 1,500 ml and activity load of 6 or more MHB points.
- **Custom** lets you choose one or both topics. Keep the MHB water rule or choose **My target**. A positive recorded amount must be strictly below your target to appear. Targets range from 500 to 4,000 ml in 250 ml steps. Activity load uses the same fixed rule.
- Select **Save awareness settings** to apply your choice. The saved mode remains in use while you edit. **Discard changes** restores it. Open **Where do these guidelines come from?** to explore the rules and sources.

In **Reflection**, the strip uses only matching Daily Log entries saved for the calendar day immediately before the selected recording date. A gap stays a gap. **Why am I seeing this?** shows the date, recorded value and rule or personal target. The strip is separate from the reading you generate with the Orb and choose to save.

Recorded water may cover only part of the day. Load points describe activities recorded in MHB. These observations cannot establish hydration, fatigue or recovery needs. Your target is a personal comparison. An empty space offers no health assessment.

To pause, save **Off**. To remove the preference and remembered choices, choose **Forget awareness settings** and confirm. Clearing your name, address and tone leaves awareness settings intact. Deleting the entire saved profile also removes them. Awareness settings stay in this browser and are excluded from Excel export and import. A workbook is only a partial backup.

## Features

- Local-first daily log stored in the browser
- Daily Signal Cockpit for Today’s Signals 1/2
- Mini step switcher for Today’s Signals 1/2 and Mind Note 2/2
- Same-day current form draft autosave in localStorage
- Daily Save Status Bar for Today’s Signals, Mind Note, and Reflection
- Restore Today’s Log to load a saved Daily_Log row back into the current form without saving or changing the log
- Hydration tracking with gentle adaptive guidance
- Drink Profile with caffeine, sweetness, milk, hydration support, and soda/sweetness context
- Activity and recovery load presets, including work, sport, light recovery, and AI-assisted coding context
- Optional sleep hours and run detail JSON
- Optional Practice Context and Practice Note before Mind Note
- Optional Gentle Mind Note, balanced feeling choices, and softly worded support options
- Rule-based NuTuenSai Reflection
- Rule-based Field Review from saved `Daily_Log`
- Profile for optional name, address and Thai Reflection tone
- Excel export/import for a user-owned portable workbook
- Thai / English / Chinese UI
- Light / dark / auto theme

## Local-First Data Boundary

Mindful Health Balance is local-first and user-controlled.

- Daily data is stored in browser `localStorage` on the user's device.
- Current form edits are autosaved locally as a same-day draft; if the draft is missing but today already has a saved Daily Log row, the app can load that row back into the form on startup.
- `Save to Daily Log` is still required to write or update a saved row in the Daily Log table.
- If the stored Daily Log cannot be read, MHB preserves the original local value and pauses Daily Log save, import, clear, restore, and export. The Log view offers a local raw backup step before an explicit Master Excel recovery; it never silently resets or uploads the data.
- There is no backend and no automatic upload.
- The page uses a system font fallback and requests the SheetJS browser library for Excel Import/Export. SheetJS availability can affect those Excel controls; it is optional for opening MHB and recording daily data.
- The exported Excel workbook belongs to the user.
- AI can only read the workbook when the user intentionally exports and shares it.
- Reflection text is rule-based and descriptive; it is not diagnosis, treatment, therapy, or health-risk prediction.

Browser records belong to the origin. Switching between `file://`, `localhost`, another port and `http://127.0.0.1:4173` does not transfer data. Daily Log workbook import is an explicit replacement/recovery bridge; Meal_Log cannot restore full Meals. Stay on the canonical origin for continuity.

## Personal Mobile Web App

MHB includes a project-relative manifest and Service Worker for Home Screen use and an offline application shell. Open the deployed HTTPS site online once and allow its app shell to finish caching before trying offline use. The shell caches public application files only. Excel Import/Export still requires the SheetJS browser library to load online. Manual recording and rule-based Reflection are the same on Desktop and mobile and do not require AI.

On iPhone, open the stable MHB HTTPS address in Safari, choose **Share**, then **Add to Home Screen**. Use the Home Screen app for ongoing recording because Safari and an installed Home Screen app may keep separate browser storage. Browser records remain tied to that app's origin and device. Export the workbook periodically for a human-owned copy. The owner has confirmed GitHub Pages at [the MHB web app](https://pnatlab.github.io/mindful-health-balance/). Verify the exported workbook and back up the destination before transferring records.

The header's **Recording date** selects the Daily form. Clean forms follow the local day at focus/visibility/control/save boundaries; overnight unsaved Daily forms retain their selected date and contents. A deliberately kept historical date is respected.

**Use Today for this draft** and Daily Save date choices never silently replace another date's draft. If a different meaningful destination draft exists, Cancel preserves both drafts and the original date. Proceeding retains changed source input under its original date, opens the existing destination for review, and pauses the current Save; choose Save again after reviewing. A source-write failure or unreadable draft blocks that transition without losing the in-memory form. Date selection without a collision writes no destination draft, including blanks. There is no automatic merge. No saved history is reassigned. Reload starts from today's Daily draft/saved row rather than automatically finding older drafts.

Each Daily Log save clears prior success and verifies the current write before reporting success. A quota, permission or readback failure retains the in-memory draft and reports that saving could not be confirmed. Draft autosave can also fail: keep the page open and retry after restoring storage access. Malformed storage still requires an explicit raw backup and known-good workbook recovery; nothing is automatically cleared or repaired. These browser checks are not a cross-tab transaction lock or a backup guarantee.

## How To Use

1. Open `Start Mindful Health Balance.command` (or the supported generated macOS launcher) and use `http://127.0.0.1:4173`. The launcher needs the documented local Python 3 runtime; no package installation is performed. Directly opening `index.html` supports manual use in a separate, browser-dependent storage context and does not enable the canonical local AI preparation path.
2. Fill what is true enough in Today’s Signals.
3. Save Today’s Signals when ready.
4. Optionally add Practice Context, Practice Note, and Mind Note.
5. Optionally open Reflection/NuTuenSai, press the orb, read the reflection and choose whether to click `Save Today’s Reflection`.
6. If the current form is cleared by mistake, use `Restore Today’s Log` to load today’s saved row back into the form. If there is no row for today, the app asks before loading the latest saved row.
7. Open Overview, choose a record count and focus, then press Reflect. Press Close reflection to return to the orb. Open What shaped this reflection? and choose Explore your data at the end for the analytical tools.
8. Optionally open Profile to save local addressing and Thai Reflection tone preferences.
9. Export or import the Excel workbook when needed.

No backend, server, build step, or framework is required for normal use.

## Workbook Export

`Export Master Excel` creates:

```text
Mindful_Health_Balance_Master.xlsx
```

The workbook currently includes:

- `Daily_Log`
- `Summary`
- `Reflections`
- `Field_Context`
- `Field_Review`
- `Column_Guide`
- `AI_Context`
- `User_Intention_Profile` (optional; only when a saved profile exists)
- `Meal_Log`

Export is available with saved Daily Log rows, saved Meals, or both. Meal-only export leaves Daily_Log header-only and does not invent daily signals. Meal_Log uses one row per stable Meal_ID; dates and names may repeat. Its columns contain the saved name, classification/occasion/time, save timestamps, record version and historical Item_Count. Missing values and unnamed legacy meals stay blank. It excludes ingredients, sodium, images and AI confidence.

Unreadable, unsupported, malformed or duplicate Meal records pause the entire export without changing storage or silently skipping meals. Import ignores Meal_Log and explicitly reports its exclusion; browser Meals remain unchanged with or without that sheet. Meal_Log cannot restore full Meal records and is not a complete Meal backup.

Import checks the workbook before asking for consent. If a date cannot be matched safely between Daily_Log and Reflections, the app lists the affected dates and stops before changing the log or Profile. Check both sheets against the original records. Blank duplicate dates and identical, unambiguous associations can be retained. The preview gives existing and incoming Daily Log row counts, explains whole-array replacement and states whether Meal_Log is present/excluded. A populated local Daily Log cannot be replaced by an incoming zero-row Daily_Log; there is no override. Empty-to-empty import remains empty and reports zero rows. Cancelling the main preview writes nothing. Required Daily Log persistence is verified before its success message; the optional profile keeps its own confirmation and separately reported outcome, so a profile failure does not imply that an already imported Daily Log was rolled back. Browser multi-key/cross-tab operations are not atomic.

Numeric import validation follows the existing Column_Guide types before consent. Numbers, supported finite numeric text and optional blanks remain accepted; malformed/nonfinite values are rejected with worksheet/row/column context without echoing cell contents. Existing sleep/practice duration limits and normalization remain in force. Each new file selection supersedes older pending reads; the preview includes a bounded, sanitized filename. Stale completion/errors cannot prompt, write or replace current feedback, and a later cancellation does not undo an authorized completed import.

The button labeled **Restore Today’s Log** uses the selected recording date (normally Today), with the existing latest-row confirmation fallback. Restore populates the form and attempts to retain its draft; if that write cannot be confirmed, the form stays visible with a failure message and the saved Daily Log remains unchanged. Keep the page open and retry after storage access recovers.

`Daily_Log` keeps canonical English headers for machine readability. `Column_Guide` explains key columns in Thai and English, including units and forbidden interpretations, without changing the canonical headers. `AI_Context` tells AI readers that the workbook is a self-care reflection log, not a finance, expense, accounting, trading, or spending workbook.

`User_Intention_Profile` is not exported as an empty sheet. It appears only when the user has saved an Intention Profile. It is a portable user-owned context sheet, not an account, identity verification sheet, medical profile, or AI instruction engine. The protected `.xltx` template is not the current master data file; normal user backup/export uses `Mindful_Health_Balance_Master.xlsx`.

Workbook import keeps existing Daily Log behavior and adds a human-reviewed profile bridge: if the workbook has a valid `User_Intention_Profile` sheet, the app previews the candidate profile and asks before replacing the local profile. Cancel leaves the local profile unchanged. Confirm replaces the profile as a whole snapshot; v1 does not merge field-by-field. Workbooks without the profile sheet keep the local profile unchanged, and invalid profile candidates do not need to break the rest of workbook import.

## Field Review

Overview → Reflect → What shaped this reflection? → Explore your data opens Local Field Review. It reads saved `Daily_Log` rows from localStorage and shows deterministic Guided Field Rooms for hydration, recovery, load, drinks, Mind Note, and missing/blank data. Its independent selector defaults to the latest 30 rows. Returning to Overview preserves the reflection when its context still matches. Its evidence counts eligible dates and shows the reasons for exclusions. Field Review counts records, including repeats. For water, Overview averages eligible positive dates, Field Review averages positive entries, and the Excel summaries include zero and blank entries in their respective row counts.

Field Review does not call an LLM, does not provide a free-form question box, and does not change export/import/save/restore behavior.

The Field Review header is now a compact Daily_Log context block: it keeps the `LOCAL FIELD REVIEW` label, selected timeframe controls, source-bound overview chips, and boundary copy in one tighter section. The separate CSS rhythm strip was removed to reduce visual noise. It does not add a chart library; the visual layer still reflects saved `Daily_Log` evidence only.

Field Review cards also use NuTuenSai Field Room background images for hydration, sleep/recovery, load/recovery, drinks context, Mind Note, and missing/blank data. These images are presentation assets only; they do not change review logic, source boundaries, or workbook data.

Guided Field Rooms now use a Guided Reading flow rather than a chat simulation. The user chooses a reading angle: overview, evidence, next gentle attention, or show all. The room shows one reading card at a time, a current-reading indicator, light read progress with `✓ / ○`, compact angle chips, and deterministic controls for back, choose angle, end reading, and next angle. The navigation grammar is simple: left means going back, right means ending or continuing. Related-room cards are transitions to other rooms, not AI recommendations. Reading state is session-only.

The sidebar separates the six Guided Field Rooms from the English-only `Signal Engine` entry so the relationship engine reads as a special module, not a seventh reflection room.

Field Review also includes a conservative `Signal Engine` room. It calculates numeric-to-numeric Pearson relationships from selected `Daily_Log` rows only, ranks up to five valid relationships by absolute `r`, and opens a centered meaning detail signed `MHB · NuTuenSai`. Row titles use human-readable signal labels first, with pair-specific semantic icons/accents, a plain signal sentence, visible evidence chips for `r` and paired records, a compact same/opposite/unclear legend, and an `r` helper for non-technical readers. Raw column pairs such as `Water_ml ↔ Load_Score` remain visible as technical evidence. The meaning layer uses the deterministic NuTuenSai Meaning Voice Matrix: pair, direction, strength, and paired-row count choose the voice, not LLM generation. A Gentle Next Observation block turns the relationship into a self-observation prompt, not advice, diagnosis, or causation. It uses minimum-n rules before showing `r`, does not map category fields yet, and always frames correlation as not causation, diagnosis, or medical advice.

The cards are descriptive pattern summaries. Missing data means not recorded, not failure. Numeric fields keep their workbook boundaries: for example, `Water_ml` is plain water in milliliters, not money or expense data.

## Documentation

- [English User Guide](USER_GUIDE_EN.md)
- [Thai User Guide / คู่มือภาษาไทย](USER_GUIDE_TH.md)
- [🇨🇳 简体中文用户指南](USER_GUIDE_ZH.md)
- [Context Bundle](docs/MINDFUL_HEALTH_BALANCE_CONTEXT_BUNDLE.md)
- [Release Communication Protocol](docs/MHB_RELEASE_COMMUNICATION_PROTOCOL.md)
- [Design Notes Index](docs/design_notes/README.md)
- [AI-Ready Reflection System Definition](docs/design_notes/AI_READY_REFLECTION_SYSTEM_DEFINITION.md)
- [Portable Field Memory Design](docs/design_notes/PORTABLE_FIELD_MEMORY_DESIGN.md)
- [Input-grounded Reflection Composer v1.9.8](docs/design_notes/INPUT_GROUNDED_REFLECTION_COMPOSER_V1_9_8.md)
- [Mindful Practice Context v1.9.9](docs/design_notes/MINDFUL_PRACTICE_CONTEXT_V1_9_9.md)
- [Gentle Mind Note UX](docs/design_notes/GENTLE_MIND_NOTE_UX.md)
- [Field Review Slice A — Rule-Based Daily Log Review](docs/design_notes/FIELD_REVIEW_SLICE_A_RULE_BASED.md)
- [Symbolic Signal Cockpit Polish v1.9.7](docs/design_notes/SYMBOLIC_SIGNAL_COCKPIT_POLISH_V1_9_7.md)

Thai documentation, field notes, and original design context remain available in `USER_GUIDE_TH.md`, the app UI, and the design notes.

## Version History / Design Trace

- **v2.6.2 candidate** adds recorded water and drink counts to new Auto readings while retaining the selected focus.

- **v2.6.1** gives the Daily Orb a local-time palette and shows the New Year 2027 greeting from January 1 through 21 by local date. The v2.6 notice remains available.

- **v2.6 — In Tune with Life · Published 1 January 2027** brings together contextual Daily Reflection, saved perspectives in Excel, safer import and optional AI-assisted review. Welcome includes a separate New Year greeting. The owner authorized publication with physical-device, native Excel and fluent-language checks pending.

- **Gentle Yesterday Context** adds optional previous-day water and activity context above Daily Reflection and a dedicated Profile Save. The original notice was available in Thai, English and Simplified Chinese. PWA shell `v0.1.24`.
- **Gentle Update Notice v0.1** gives returning users a brief update on Welcome. Choose Got it or Dismiss to hide it on this browser, or start recording immediately. About keeps the current note available. The original notice used PWA shell `v0.1.12`.
- **P1.8-lite — Cross-device Continuity Guidance**: clarifies that after importing a workbook, users can use Restore Today’s Log to continue the selected day in Current Form. Restore and import behavior are unchanged; PWA shell advances to `v0.1.11`.
- **P1.6.1 — Human-readable Data Guidance**: simplifies the privacy explanation and daily data guide while preserving expanded technical and Excel limitations. Product v2.5 is unchanged; the PWA shell is `v0.1.9`.
- **P1.7 — Inclusive Activity & Load Coverage**: adds general work and exercise choices using each category’s existing mean score. Existing load rules and data contracts remain unchanged; shell is `v0.1.10`.
- **P1.6 — Responsible Sharing & Data Transparency**: aligns About and user guidance with inspected storage, origin, network, persistence, and Excel behavior. It adds a compact Record → Save → Export → Import guide and developer contact route. Product v2.5 is unchanged; the PWA shell was `v0.1.8`.
- **P1.5.1 — Welcome Accessibility & Signal Feedback**: exposes the existing Thai/English/Chinese and Auto/Light/Dark preferences on Welcome and restores the original Daily Signal card dots and value summaries. Product v2.5 and signal/data logic are unchanged; the PWA shell is `v0.1.7`.
- **P1.5 — Living Balance**: visual summary, Mind Note preview, compact Reflection focus selection, Overview and About. Product v2.5 is unchanged; the separately versioned PWA shell is `v0.1.6`.

- **MHB 2.3 — Gentle Meal Composition, design trace**: introduced the Today Meal Composer and its earlier composition and uncertainty-aware sodium research. P1.2 retained name-first entry and optional occasion/time. P1.4 suspends the complete Meal experience while retaining records, export and explicit historical management.
- **MHB 2.2 — Daily Log Gap Awareness**: derives the latest earlier log date and the time between saved dates at runtime, then uses a five-state rhythm only to shape one gentle Reflection opening. It does not add schema fields, persistence, streaks, rewards, penalties, or new interpretation.
- **MHB 2.1 — Gentle Mind Note**: refreshed Mind Note around Observe → Keep → Release, balanced feeling groups, and gentler support/practice wording without changing schema, export/import, Reflection, or historical data compatibility.
- **MHB 2.0 — Locked foundation**: Field Review, Guided Field Rooms, Signal Engine, User Intention Profile, Excel profile bridge, and profile-aware Today welcome remain part of the release foundation under v2.5.
- **MHB 2.0 design trace**: Earlier internal slices such as Field Review Slice A, Field Review UI v2/v2.1/v2.2/v2.3, Guided Reading, and User Intention Profile U0-U4 are historical implementation steps inside the MHB 2.0 release, not separate current versions.
- **v1.9.9 — Mindful Practice Context and User-Owned Field Memory Refinement**: adds Practice Context, `Practice_Note`, honest data copy, source-aware safe merge, three-layer save status, ordered mind scale, NuTuenSai voice cadence, low-data micro-continuity, and Reflection anti-repetition.
- **v1.9.8c — Reflection Sentence Smoothing**: reduces repeated connectors and uses short paragraphs so input-grounded reflection reads more naturally.
- **v1.9.8b — Reflection Breathing Markers**: adds minimal emoji pause markers to improve reflection readability without creating emoji headings or new signal categories.
- **v1.9.8 — Input-grounded Natural Reflection Composer**: Reflection selects 2-4 meaningful input anchors and embeds them in a natural NuTuenSai overview.
- **v1.9.7 — Symbolic Signal Cockpit Polish**: symbolic node cockpit, compact center token, mobile visual hierarchy, and gentle cockpit interaction polish.
- **v1.9.6 — Compact Signal Cockpit Layout**: Today’s Signals 1/2 became a two-card layout with Daily Signal Cockpit and Active Signal Detail.
- **v1.9.5 — LLI Continuity Reflection Layer**: Reflection reads the previous 1-3 logs as supportive context while keeping today's input primary.
- **v1.9.4 — Reflection Input Integration Pass**: Reflection uses today's `Sleep_Hours`, `Run_Detail_JSON`, running subtype, AI-assisted work, hydration, and drink context more clearly.
- **v1.9.3 — Structured Sleep & Run Detail**: Added optional `Sleep_Hours` and `Run_Detail_JSON` while preserving `Sleep`, `Activities`, and old workbook compatibility.
- **v1.9.2 — Today Input Step Flow**: Split the Today view into Today’s Signals 1/2 and Mind Note 2/2, while allowing Daily Log saves from Today and Reflection saves from Reflection/NuTuenSai.
- **v1.9 — Portable Field Memory Foundation**: Added AI-readable Excel context sheets, `Field_Review`, `Column_Guide`, and clearer export summary semantics.
- **v1.8 — Activity / Profession-aware Load Presets**: Added activity roots for physical, cognitive, clinical, market, outdoor, sport, and recovery contexts.
- **v1.7 — Minimal Layered UI**: Organized the app into Today, Reflection/NuTuenSai, and Log views.
- **v1.6 — NuTuenSai Reflection Processing Layer**: Added rule-based reflection over hydration, drink, recovery, energy/sleep, and mind-note signals.
- **v1.5 — Structured Drink & Energy Profile**: Added structured drink context, sugar/caffeine scores, hydration support, and energy causes.
- **v1.4.x — Welcome / Theme Foundation**: Added lavender glass welcome UI, dark mode, and auto theme by local time.

For detailed design rationale, see the [Design Notes Index](docs/design_notes/README.md).

## Status

Mindful Health Balance is a personal research-grade prototype.

- Static web app
- Local-first
- User-owned data
- AI-readable workbook
- Rule-based reflection
- Non-medical
- Not therapy, diagnosis, spiritual scoring, or production SaaS
- Not a machine learning model

## License / Ownership

License not specified yet.
