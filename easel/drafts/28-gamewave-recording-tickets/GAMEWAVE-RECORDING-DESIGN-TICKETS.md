# GameWave recording — focused design tickets

**Prepared:** 2026-12-31  
**Reference:** Owner-supplied 19.3-second vertical GameWave concept recording, `Screen_Recording_20261231_032022_GameWave.mp4`.  
**Status:** Easel design tickets for concept adaptation. These are not claims about current production defects or shipped behavior.

## Scope and relationship to existing work

The earlier GameWave concept pack (GW-01–GW-05) defines the broad planning, tutorial, battle transition, results and mobile journey. This follow-on pack isolates the concrete interaction and information-design questions visible in the recording so they can be designed and reviewed independently.

- GW-01–GW-05 remain the parent concept tickets.
- GW-03 owns the broad Battle / Radio transition; GW-08 below specifies the event-to-map correspondence within it.
- GW-04 owns the broad result card; GW-10 specifies result-field meaning and trust.
- GW-05 owns the end-to-end mobile journey; GW-11 specifies vertical composition and host-wrapper separation.
- No ticket authorizes runtime changes, changes to combat rules, or a team-wide command model.

## GW-06 — Make order-summary cards explain the drawn command

**Priority:** P1  
**Owner:** Easel design; Ship runtime

**Observed in recording:** After drawing, the command summaries show values such as `Bridge · LEFT · LOOP · STR 1` and `Bridge · LEFT · 3 BLOCKS`.

**Problem:** The summaries are valuable tactical feedback, but the meaning and status of `STR 1` and `3 BLOCKS` are not self-evident. The player should understand what was selected and whether a number is an input, derived preview, capacity, or final result.

**Design task:**
- Establish a stable field order: objective, side, order/style, then any numeric strength/capacity information.
- Give each numeric field a concise label or contextual help.
- Visually distinguish player-drawn intent from server-resolved outcome; do not present a preview as a guaranteed result.
- Keep the card compact enough to leave a useful drawing area in portrait.
- Preserve separate Attack and Defence vocabulary.

**Acceptance criteria:**
- A first-time player can explain what each displayed field means without guessing.
- The card clearly distinguishes selected route/style from predicted or resolved strength/capacity.
- Long objective names and all supported styles fit the narrow layout without clipping.
- A design review includes Attack and Defence examples and a small-screen state with both orders visible.

**Dependencies / open questions:** Confirm the authoritative source and semantics of each numeric field before finalizing copy. The recording alone does not establish whether `STR 1` is a base value, modifier, or derived value.

## GW-07 — Show uncertain enemy presence without revealing an exact route

**Priority:** P1  
**Owner:** Easel design; Ship runtime

**Observed in recording:** During REVEAL, the banner says enemy ink is only visible as a smudge; red enemy marks appear on the map.

**Problem:** A cluster of marks can be read as a precise route or exact squad positions even when the intended information is uncertain.

**Design task:**
- Define a visual language for uncertain enemy presence: approximate area, confidence, age, or direction only when supported by actual information.
- Keep exact route geometry concealed until the game rules permit it to be shown.
- Differentiate friendly confirmed orders, uncertain enemy traces, and confirmed enemy sightings.
- Pair the reveal banner with a visual example that makes the uncertainty understandable without requiring a paragraph.

**Acceptance criteria:**
- A player can identify which marks are their own confirmed orders and which are uncertain enemy information.
- The red marks do not imply a precise route, unit count, or location unless the underlying data authorizes that information.
- The same visual grammar works in portrait and landscape and remains distinguishable without relying on color alone.
- Design documentation lists what information each mark is allowed to encode.

**Dependencies / open questions:** Ship must confirm the actual reveal payload and fog rules. The recording does not prove whether the red marks are noisy, sampled, or exact.

## GW-08 — Connect each Field Radio report to the exact map outcome

**Priority:** P1  
**Owner:** Easel design; Ship runtime

**Observed in recording:** Battle focuses Ridge, Bridge and Village in sequence. The Bridge report says: “Your loop strike breaks through on the right. Your loop strike on the left is thrown back.”

**Problem:** The narration is informative, but the player needs a clear visual link between the sentence, the objective, and the specific side outcome. A single objective can contain different side outcomes; showing one undifferentiated win/loss state would lose the important information.

**Design task:**
- Define a repeatable radio beat: identify objective → identify side/outcome → show corresponding map cue → settle to the resulting objective state.
- For a split outcome, show right-side breakthrough and left-side stop as separate tactical events under the same objective.
- Keep the text, highlight, side marker and final objective state synchronized.
- Provide a reduced-motion presentation that preserves the same information.
- Do not imply that combat resolves in the order the radio narrates it.

**Acceptance criteria:**
- Every radio sentence points to the same objective and side shown on the map.
- A split outcome can be understood without interpreting the entire objective as both captured and lost.
- Sequential narration is clearly presentation sequencing, not sequential combat simulation.
- All three objective reports use the same visual grammar.
- The final settled map state agrees with the authoritative outcome data.

**Dependencies / open questions:** Confirm the available resolution events and whether side-specific outcomes are exposed to the client. The design must not invent events absent from the authoritative result.

## GW-09 — Reconcile objective reports, map markers and the final ground-held count

**Priority:** P1  
**Owner:** Easel design; Ship runtime

**Observed in recording:** Ridge and Village report that no ink reached the objective; Bridge reports a split breakthrough/stop; the result panel says `Ground held 0 of 3` and score `0–2`.

**Problem:** Players need to understand how three local reports combine into the final objective count and score. The clip does not establish the scoring formula, so the interface must explain the result without inventing one.

**Design task:**
- Define the settled marker states for captured, contested, defended, untouched, or other states actually supported by the rules.
- Show a clear end-of-battle objective summary for Ridge, Bridge and Village.
- Explain the distinction between score and ground held if they are separate metrics.
- Ensure intermediate radio highlights do not leave stale or contradictory marker colors.
- Provide a compact reconciliation from the three objective states to the final result panel.

**Acceptance criteria:**
- A player can trace each objective's final state from its radio report to the final summary.
- The `Ground held` count equals the number of objectives counted by the authoritative result field.
- Score and ground-held count have distinct labels or help text when their meanings differ.
- Mixed side outcomes at one objective are represented consistently with the final objective-level state.
- Zero-held, partial-held and all-held examples are included in the design review, using only verified rule outcomes.

**Dependencies / open questions:** The recording alone does not define the score formula or the exact relationship between side breakthrough and objective capture. Obtain the authoritative result contract before approving final copy.

## GW-10 — Make result rewards and commander progression unambiguous

**Priority:** P2  
**Owner:** Easel design; Ship runtime

**Observed in recording:** The defeat panel shows `XP +25`, `Coins +8 · 62 total`, and `Commander rank Line Captain`, alongside `DEFEAT`, `SKIRMISH 4`, score `0–2`, and `Ground held 0 of 3`.

**Problem:** The panel combines match outcome, match reward deltas, a cumulative currency balance and a progression label. These should not be mistaken for interchangeable values.

**Design task:**
- Label XP and coin amounts as earned this match.
- Label 62 as the resulting coin balance only if confirmed by the data contract.
- Establish whether Line Captain is commander progression, a rank, a title, or another progression field; do not imply it is ladder rating without evidence.
- Define behavior for zero rewards, reward changes, missing progression data and long rank names.
- Keep the primary Next Skirmish action visually dominant without obscuring result information.

**Acceptance criteria:**
- Match deltas and cumulative balances are visually distinct.
- Every displayed value maps to an authoritative result or progression field.
- Commander progression is not confused with competitive ladder/rating.
- Win, defeat and draw variants use the same information hierarchy where supported.
- Sample values from the recording are never hard-coded as defaults.

**Dependencies / open questions:** Confirm reward payload fields, persistence timing, balance semantics, rank source and Next Skirmish destination. The recording is visual evidence only, not proof of the data contract.

## GW-11 — Protect the vertical gameplay composition and exclude host-app chrome

**Priority:** P2  
**Owner:** Easel design; Ship runtime

**Observed in recording:** The gameplay is presented in a tall Android viewport. During Plan, the two command cards and Ready shelf consume a substantial lower portion of the screen. A yellow “Post now” control and ChatGPT/host chrome are also visible outside the game surface.

**Problem:** The game needs a reliable drawing region and clear phase controls on a narrow screen. Host-app controls must not be mistaken for game UI or included in game layout acceptance.

**Design task:**
- Define safe-area and viewport boundaries for the actual game surface.
- Keep HQ, objective landmarks and active drawing routes visible while the command shelf is present.
- Specify whether command cards collapse, scroll, or use a compact state on short screens; do not hide the primary action.
- Keep Ready reachable and visually distinct from the host wrapper.
- Document game-owned UI separately from embedding app/browser chrome.

**Acceptance criteria:**
- Plan, Reveal, Battle/Radio and Results each have a defined narrow-portrait layout.
- The drawing region remains usable with both order summaries visible.
- No game control is obscured by the game's own safe-area handling.
- Screenshots identify the game viewport and separately identify external host chrome.
- Layout checks include 320×568, 390×844 and a landscape reference; physical-device validation is reported separately from emulation.

**Dependencies / open questions:** Confirm the target embedded viewport and safe-area insets. The recording's external “Post now” and ChatGPT elements are explicitly out of game scope.

## Cross-ticket handoff and evidence

Recommended design order:
1. GW-06 order-summary semantics.
2. GW-07 reveal uncertainty.
3. GW-08 radio-to-map correspondence.
4. GW-09 objective/result reconciliation.
5. GW-10 result/progression data labels.
6. GW-11 vertical composition and host boundary.

Before runtime implementation, Ship should map each ticket to existing client/server payloads and report which fields and events are authoritative. Any missing gameplay event or data field is a separate product/rules decision, not a visual-design assumption.

**Ownership:** Easel owns these tickets and design acceptance criteria. Ship Claude retains runtime implementation and testing. No runtime paths are assigned to ChatGPT by this pack.

**Validation performed:** review of the supplied GameWave concept recording and existing Easel GameWave concept/review documents. No Ink-Skirmish runtime files changed; no automated tests, browser checks, physical-device tests or human-playtests were run for this ticket pack.
