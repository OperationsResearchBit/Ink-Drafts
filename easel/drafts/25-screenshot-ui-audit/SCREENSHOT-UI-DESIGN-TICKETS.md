# GameWave concept translation tickets — planning, tutorial and results

**Prepared:** 2026-12-30 · **Owner:** Easel / ChatGPT · **Runtime owner:** Ship Claude unless reassigned  
**Reference:** Three owner-supplied mobile screenshots identified by the owner as a GameWave gameplay concept from a Grok prompt. These are concept references, not screenshots of current production UI.

## Concept-review boundary

The Android recent-apps screen, GameWave badge, ChatGPT Preview header and yellow “Post now” button belong to the surrounding app, not Ink Skirmish; they are excluded. The screenshots communicate a proposed gameplay experience, not a defect report against the current runtime.

The latest runtime `main` inspected is `1b268b4fa955f0f9ea0b1b16c1be511bf493acb0`. `docs/game/paths.js`, `docs/game/strokes.js`, the current Ship ticket queue and ticket-check report were inspected. Ship retains runtime work; no overlapping screenshot-specific ticket was found in the visible queue. Uncommitted local work cannot be ruled out.

## Concept translation notes

- Planning banner says the Attack tip chooses target and side. Current rules: endpoint chooses the objective; approach path near the objective determines Attack side.
- The concept tutorial's Clean / Charge shorthand needs source-accurate copy: Clean Attack and Clean Defense have different effects; Charge is a pace/style modifier, not generic double strength.
- “Shortest strokes march first” is a simplification: Haste and linked-pair ordering can affect effective pace.
- Result panel is visually clear, but “Ground held”, XP, Coins/total and “Commander rank” need field-to-label validation; the screenshot cannot prove their source fields.
- Portrait layout places the map, side guides, objective labels, HQ, two command cards and Ready shelf in a tight vertical stack.

---

## UI-035 — Make the planning instruction geometrically accurate

**Priority:** P1 · **Surface:** Planning map · **Type:** Clarity / responsive layout

**Problem:** The concept phrase “The tip picks target & side” conflates objective selection and side selection. Shorter routes usually arrive sooner, but effective pace can be modified by Haste and linked attacks share the earlier member's pace.

**Direction:**
- Suggested banner: **“Aim the tip at a spot. Your approach chooses the side.”**
- Secondary hint: **“Shorter routes usually arrive sooner.”**
- Preserve the clear Attack Arrow / Defence Line distinction and keep objective-name plaques above order ink and squad marks.
- Give HQ a stable lane above the bottom controls. Keep left / centre / right guides legible but visually secondary.
- Do not imply the requested team-wide Attack/Defense fan-out is live; current protocol remains per-seat.

**Acceptance:**
- Copy distinguishes objective from side and qualifies arrival pace.
- At 390×844 and 320×568 portrait, objective labels, markers, HQ, both drawing affordances and Ready are visible and non-overlapping.
- At 844×390 landscape, drawing controls remain reachable without obscuring useful drawing space.
- Verify with Attack and Defense strokes present.
- No changes to targeting, side calculation, pace, links or combat.

**Evidence:** before/after screenshots at all three viewports; separate headless and physical-device results.

---

## UI-036 — Correct and simplify the “Orders in Two Strokes” tutorial

**Priority:** P1 · **Surface:** Tutorial overlay · **Type:** Tutorial accuracy

**Problem:** The concept copy says Attack tip x-position picks the side; Clean and Charge “double”; and attackers break through only where no defender holds their side. These are misleading simplifications.

**Direction:**
1. **Attack arrow:** “Aim the tip at a spot. The route near the spot chooses your approach side.”
2. **Defence line:** “Draw across a spot. The line’s middle sample chooses the spot and the side you guard.”
3. **Resolve:** “Routes arrive in pace order. Defenders can stop attacks on the same side; attacks break through when remaining guard capacity is not enough.”
4. **Styles:** Charge is faster / easier to hear; Sneak is concealed / quieter; Loop can flip the Attack side.
5. **Clean:** explain separately that clean Attack raises the capacity needed to stop that attacker, while clean Defense raises that line's blocking capacity.

Keep it concise and scannable. Check the actual tutorial module before proposing a new “More detail” interaction.

**Acceptance:**
- Copy matches current server rules and CORE-01.
- Attack tip vs approach-path side and Defense midpoint-sample semantics are distinct.
- Clean Attack and clean Defense are explained separately; Charge is not called double strength.
- Readable at 320×568 and 390×844 without hiding “Back to the Map”.
- Keyboard/focus, screen reader, reduced motion and 44px touch-target requirements are preserved.
- No combat changes.

**Evidence:** screenshots at 320×568 and 390×844; keyboard/focus check; five first-time players answer what chooses objective, side, and what Clean / Charge do before receiving explanation.

---

## UI-037 — Make result rewards and rank unambiguous

**Priority:** P2 · **Surface:** Defeat / Skirmish 3 · **Type:** Results hierarchy

**Problem:** The concept result card has a strong hierarchy, but “Ground held 0 of 3”, “XP earned +25”, “Coins +8 · 38 total” and “Commander rank Scout” mix match deltas, cumulative totals and progression state. The screenshot cannot establish what each field means. “Commander rank” could be confused with team ladder rating/tier.

**Direction:**
- Preserve Defeat and score as the primary result.
- Separate “Coins earned” from “Coin balance” if both are shown.
- Verify what “Scout” represents before changing its label; distinguish commander progression from ladder tier if applicable.
- Use “Objectives held” only if it accurately matches the authoritative result payload.
- Clarify whether “Next Skirmish” advances a campaign, starts another Quick Play match, or rematches. Copy must match navigation.
- Keep score sides identifiable when the player has not seen the prior battlefield.

**Acceptance:**
- Every number maps to an authoritative result field and is identified as delta, total or current state.
- Commander progression is not confused with team Elo / ladder tier.
- Next action's destination is explicit and accurate.
- Long rank names and large values fit at 320×568 and 390×844.
- Result renders settled server values; no local reward recomputation or duplicate deltas on reconnect/repeated finish.

**Evidence:** field-to-label mapping and screenshots for win, defeat, tie if supported, zero/three objectives, and long rank/coin values. Include reconnect/duplicate-finish check if result view changes.

---

## UI-038 — Validate the complete mobile planning-to-result flow

**Priority:** P2 · **Surface:** Plan → tutorial → result · **Type:** Responsive integration QA

**Problem:** The concept references show isolated moments. They do not establish that opening/closing the tutorial preserves draft orders, Ready remains reachable, or result content fits across viewports. Do not mistake the host app's “Post now” area for Ink Skirmish safe-area chrome.

**Direction / test flow:** Open Plan; draw Attack and Defense; open tutorial; return; verify both drafts; press Ready; complete match; inspect result; activate Next Skirmish.

**Acceptance:**
- Tutorial open/close does not clear or alter orders.
- Ready remains reachable and its locked state is clear after activation.
- No game content is hidden by system bars, notch, keyboard or in-app-browser chrome.
- Typography, spacing, contrast and command hierarchy remain consistent.
- Capture 320×568, 390×844 and 844×390 emulated screenshots; report physical Android check separately.
- Report any standalone Chrome vs Facebook/in-app-browser difference without claiming host-wrapper validation unless performed.

**Evidence:** annotated screenshot set or short recording, viewport/browser/device, and emulated vs physical designation.

---

## Shared guardrails

- These are concept-adaptation tickets, not bug tickets against the live/current game. The supplied GameWave screenshots are the target experience reference.

- Easel owns these design tickets; Ship Claude owns runtime implementation and tests unless the owner explicitly reassigns exact paths in EASEL-2.
- No runtime path assignment or permission to edit `docs/`, `server/`, loaders, payloads or navigation is created by this pack.
- Do not change combat rules to make existing copy true.
- Keep team-wide Attack/Defense stroke fan-out separate; “two strokes” in the screenshot does not mean it has shipped.
- Screenshots are design evidence, not proof of current deployment.
- No automated tests, browser renders, physical-device, screen-reader or human-comprehension checks were performed in this Easel pass.

## Sources checked

- Ink-Skirmish `docs/game/paths.js` and `docs/game/strokes.js`.
- `server/lib/rules.js`, `resolve.js`, `orders.js`, `link.js`, `clean.js`, summarized in [CORE-01 rules map](../24-core-01-canonical-rules-map/CANONICAL-DRAW-TO-CAPTURE-RULE-MAP.md).
- `quality/easel/SHIP-CLAUDE-TICKETS.md` and `quality/SHIP-CLAUDE-TICKET-CHECKS.md`.
- Runtime snapshot: `1b268b4fa955f0f9ea0b1b16c1be511bf493acb0`.

**Verification:** GameWave concept review plus targeted source/queue inspection only. No runtime files changed and no test/browser/device acceptance is claimed.
