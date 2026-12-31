# GameWave 19-second gameplay recording — Easel review

**Reviewed:** 2026-12-31  
**Asset:** Owner-uploaded `Screen_Recording_20261231_032022_GameWave.mp4`  
**Duration / capture:** approximately 19.3 seconds; vertical Android screen recording, 1080×2340 at approximately 59.6 fps.  
**Design owner:** ChatGPT / Easel  
**Status:** Concept-reference review. The recording is not treated as a production-build acceptance test or proof that the GameWave concept is already implemented in Ink Skirmish.

## What the recording demonstrates

Unlike the earlier three stills, this recording shows a complete short gameplay loop:

1. **Plan:** the player sees YOU 1, PLAN countdown and 1 ENEMY; the banner prompts an Attack stroke. The woodland map, Ridge / Bridge / Village objectives, HQ, Attack Arrow and Defence Line controls remain visible.
2. **Attack order:** a blue route is drawn from HQ toward Ridge, with the route visibly curling around the centre of the map and ending near the target. The command card identifies the Bridge route as LEFT · LOOP · STR 1 in a later state; do not infer from the still sequence alone that every visible path belongs to the same order.
3. **Defence order:** the player draws a short line across Bridge. The card reads Bridge · LEFT · 3 BLOCKS. The interface gives immediate textual confirmation of the chosen spot, side and blocking count.
4. **Reveal / March:** the phase changes to REVEAL; the banner says orders are locked and enemy ink is only visible as a smudge on the map. Red enemy marks appear, and Field Radio reports scouts marching toward Bridge.
5. **Battle / Radio:** the interface focuses objectives in sequence: Ridge, Bridge, then Village. The field radio narrates each outcome. At Bridge it reports: “Your loop strike breaks through on the right. Your loop strike on the left is thrown back.” This makes the route/side result tangible.
6. **Results:** the recording ends on DEFEAT, SKIRMISH 4, score 0–2, Ground held 0 of 3, XP earned +25, Coins +8 · 62 total, Commander rank Line Captain, and NEXT SKIRMISH.

## Strong design elements to preserve

- The player sees their own blue strokes persist on the map during planning and battle.
- Command cards translate a drawn gesture into a readable order summary: target, side, style/strength or block count.
- The phase change is explicit: PLAN → REVEAL → BATTLE → result.
- Enemy orders are represented as uncertain red ink during reveal, rather than exposing a fully readable opposing route in the planning phase.
- Field Radio gives objective-specific feedback, including a mixed outcome at Bridge. This is valuable because it explains why one side broke through while another was stopped.
- Sequential focus on Ridge, Bridge and Village gives the player time to interpret each spot's report.
- The result panel carries progression through a defeat, reinforcing that a lost match still has rewards.

## Design issues and opportunities observed

### 1. Preserve the order-summary cards as tactical feedback
The Bridge card's “LEFT · LOOP · STR 1” and “LEFT · 3 BLOCKS” are useful. Keep a stable hierarchy for objective, side and modifier. Ensure “STR 1” and “3 BLOCKS” have help text or consistent terminology so players understand whether the value is strength, capacity, or a derived preview.

### 2. Make reveal uncertainty legible
The reveal banner says enemy ink is only a smudge, but the recording shows a column/cluster of red marks. The art direction should distinguish uncertain enemy presence from exact route geometry. Avoid showing a precise enemy path before the rules allow it. The recording does not establish whether the marks are intentionally noisy, and this requires source/runtime confirmation.

### 3. Make the battle report connect to the map
The Bridge report is the strongest moment in the clip. Highlight the corresponding right-side breakthrough and left-side stop on the map as the radio sentence is spoken/read. Keep the explanation grounded in actual resolution data; do not animate an invented tactical event or suggest that radio order is combat resolution order.

### 4. Clarify objective status after each radio report
The Ridge and Village reports say no ink reached the objective; Bridge has a split outcome. Ensure objective marker state, team color and radio text agree. When the final result says Ground held 0 of 3, players should be able to reconcile that total with the three spot reports and score 0–2.

### 5. Improve small-screen text and control density
The recording is tall and narrow. The game content is readable at the sampled frames, but the lower command cards and Ready shelf take significant height during Plan. Keep a clear drawing region and prevent the host application's yellow “Post now” control from being mistaken for game UI. It is wrapper chrome, not part of the game.

### 6. Reward labels
The result shows “Coins +8 · 62 total” and “Commander rank Line Captain.” This is more specific than the earlier still, but the data contract still needs to establish that +8 is the match delta, 62 is the resulting balance, and Line Captain is commander progression rather than ladder tier. The recording alone cannot verify the underlying payload or persistence.

## Updated design tickets

### GW-03 — Battle / Radio transition and outcome-to-map correspondence
**Priority:** P1

The recording supplies the missing battle reference. Build the design around the observed Plan → Reveal → Battle → Results progression. Use per-objective focus and Field Radio narration, and tie each report to a visible map cue: no arrival, breakthrough, or stopped attack. Preserve the distinction between simultaneous rule resolution and sequential narration.

**Acceptance additions:**
- The Bridge split report is represented as two distinct side outcomes without implying the whole objective was simultaneously won and lost.
- The map highlight identifies the same objective and sides named by the report.
- Reveal marks communicate uncertainty and do not expose exact enemy route information prematurely.
- Each of Ridge, Bridge and Village receives a consistent report / visual state.
- Motion-reduced mode communicates the same outcome sequence without relying on animated movement.

### GW-04 — Result and progression card
**Priority:** P2

Use the recorded defeat panel as the reference layout, with score 0–2, Ground held 0 of 3, XP +25, Coins +8 / 62 total and Commander rank Line Captain as sample content only.

**Acceptance additions:**
- Match reward delta and post-match balance are visibly distinct.
- “Commander rank” is verified against the progression source and not confused with ladder rating.
- “Ground held 0 of 3” is reconciled against the three objective outcomes and final result payload.
- Score and ground-held count are both explained if they represent different things.
- Sample values from the recording are not hard-coded as gameplay defaults.

### GW-05 — Complete mobile flow
**Priority:** P2

Add this recording as the target journey storyboard: draw Attack, draw Defence, inspect order summaries, Ready, Reveal enemy ink, hear Field Radio, follow spot-by-spot Battle, view result, then Next Skirmish. Validate portrait and landscape layouts, including the actual safe area of the game surface.

**Acceptance additions:**
- Capture screenshots or video at each phase, with device and viewport identified.
- The host app's “Post now” button and ChatGPT chrome are explicitly excluded from game UI evaluation.
- Confirm whether the final Next Skirmish action starts a new match, advances a campaign, or rematches.

## Source and verification boundaries

This review describes visible recording content only. It does not validate the recording against live server events, exact rule calculations, replay determinism, audio timing, accessibility, or physical-device performance beyond the fact that the submitted file is a phone screen recording.

Current Ink Skirmish source remains a design constraint, not a claim that this GameWave sequence is already implemented. The existing rules map and concept brief remain authoritative for the current-source comparison.

No runtime files changed. No tests were run. This review is a design artifact for Easel and does not assign runtime implementation to Easel.
