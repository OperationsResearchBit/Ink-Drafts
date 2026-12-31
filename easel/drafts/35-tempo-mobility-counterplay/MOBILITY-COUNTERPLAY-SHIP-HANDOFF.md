# Mobility & Counterplay — Ship implementation handoff

**Status:** Engineering handoff draft; not a runtime assignment and not permission to edit during the 1.0 freeze.  
**Runtime owner:** Ship Claude. **Design / coordination:** Easel / ChatGPT. **Product decisions:** Project owner.  
**Parent:** [Tempo / Mobility / Counterplay design](TEMPO-MOBILITY-COUNTERPLAY-DESIGN.md).  
**Evidence:** [Round 0.1 experiment log](TEMPO-COUNTERPLAY-EXPERIMENT-LOG.md), [interactive lab](TEMPO-COUNTERPLAY-LAB.html).

## Executive direction

Build a more nimble unit through **one bounded redirection**, not a universal speed bonus. Make a predictable hard commit easier to stop with a well-read counter-line. Make a successful defensive read visible and ensure the player sees the reward already provided by the current defender progression rules before introducing any additional XP.

This handoff deliberately separates the mobility feature from the counterplay / feedback feature. They require different tests and should not be merged into one balance change.

## Current source contract to preserve

Checked against Ink-Skirmish runtime source baseline 940d66625bb62f054a25695d942f8d58bdaa7142:

- **server/lib/orders.js** currently accepts attack styles charge, sneak and loop, with a maximum 200-point stroke. The order is rejected after Ready or lock.
- **server/lib/rules.js** uses the Attack endpoint to choose the objective, the Defense middle sample to choose its objective, and route geometry for approach side and path length. Attackers resolve by path pace; linked pairs use the faster partner's pace.
- **server/lib/rules.js** already has same-objective / same-side defensive capacity. Keep Guard can catch the first opposing attack whose path crosses the glowing line.
- **server/lib/war.js** makes a stopped attacker lose a rank and become wounded. A defender whose did flag is set and whose objective is not lost can gain a rank; a defender whose objective is lost can lose a rank and become wounded.
- **server/lib/dots.js** grants 25 role-dot XP for each completed order. Do not add another progression payout until the existing rank-up and order XP are considered together.
- **server/lib/link.js** currently links one attack order per seat. Team-wide fan-out or per-squad movement must not accidentally create link bonuses from duplicated routes.
- **docs/units/army-data.js** stores a selected unit type/index in browser localStorage under a “Looks only” model; it is not an authoritative recipient roster or individual gameplay stat. Do not attach nimbleness to a client-supplied unit identity that the server cannot verify.

The source says the game currently resolves orders around objective / side / pace and defensive capacity. It does not currently implement a persistent individual-unit movement state machine with autonomous turns.

---

## MOBILITY-001 — One bounded nimble cutback

**Priority:** P2 · **Depends on:** Mission 0 release clearance; Mission 2 authoritative recipient / identity contract.  
**Proposed runtime owner:** Ship Claude. **Design owner:** Easel / ChatGPT.  
**Runtime status:** Held; no runtime path is assigned in this document.

### Goal

A nimble unit may make one bounded redirection while preserving the player's chosen objective and underlying order intent. The move can slip one committed single counter-line but should remain vulnerable to layered cover. Nimbleness reduces the cost of changing direction; it does not add flat attack strength or universal haste.

### Proposed rule contract

1. The player chooses the same objective / order intent as the baseline unit.
2. Nimble execution receives one redirection reserve per order. It can be used once, within a bounded angle / distance selected by Ship after geometry review.
3. A redirection adds a visible turn cost and a finite arrival delay; it is not free. In the sandbox, nimble cutback is slower than a direct dash but faster than a standard cutback.
4. The final route is resolved by the server. The client may preview the maneuver but cannot submit authoritative hidden enemy positions or bypass route validation.
5. The maneuver can slip a single prepared counter-line if its committed path no longer crosses it. Two-line layered cover can still stop it when the route enters a covered lane.
6. It cannot change the selected objective, create a second attack, repeat cutbacks, or issue post-Ready steering input.
7. It must remain deterministic for a fixed match seed, order, roster and state.
8. Keep the player's drawn order / destination visibly anchored. Render the executed cutback as a distinct secondary path or short-lived overlay; do not make the arrow look as though the player misdrew or overshot the objective.
9. At the moment the movement differs, show a short contextual cue beside the route, for example “Nimble: cutting left”. The cue explains execution, not a new player order; it disappears when no longer useful.

### Design / engineering questions for Ship

- Should the action be represented as a new accepted attack style or a separately validated maneuver field?
- Which authoritative unit / role identity owns the nimble trait after Mission 2? Do not use a cosmetic unit-type choice as authority.
- What is the maximum turn angle / displacement, and how is turn cost added to current path pace?
- Does route recalculation change the approach side? If yes, ensure the changed side is previewed and is explainable to the defender.
- How should an existing linked pair behave if only one member has the nimble capability? No copied or shared route may create an unintended second link.

### Candidate source / test scope for Ship review

- Read: server/lib/orders.js, server/lib/rules.js, server/lib/resolve.js, server/lib/link.js, server/lib/config.js, server/lib/clean.js.
- Candidate implementation paths after explicit assignment: the corresponding server order / resolution modules only. No path in this handoff is presently authorized for a write.
- Tests to extend or add: focused order-style validation, route geometry / side, direct vs standard vs nimble arrival pace, one-redirection limit, single-line slip, layered-cover stop, linked-pair behavior, replay determinism.
- Balance matrix: 2v2 and 5v5, both sides, all three objectives, direct / flank / cutback, linked / solo, every existing commander ability, terrain layouts, trained / new profiles and random-seed repeatability.

### Acceptance criteria

- Two units with matched order intent and destination differ only in the approved maneuver property.
- A nimble cutback has one bounded turn and an explicit time / exposure trade-off.
- The drawn destination remains visible and unchanged; the executed route difference is separately signalled with a short contextual cue.
- A single counter-line can be slipped when the redirected path no longer crosses it; layered cover can still counter it.
- A direct dash remains the fastest option and can be punished when correctly read.
- No global haste or strength bonus appears; no hidden information is disclosed.
- Existing capture, clean-stroke, link, fog, rank / wound and post-lock no-input rules remain intact.
- Deterministic replay and the full authoritative 2v2 / 5v5 balance suite pass.

---

## COUNTERPLAY-001 — Counter-read feedback and fair reward

**Priority:** P2 · **Depends on:** Mission 0 release clearance; Mission 1 source behavior trace.  
**Proposed runtime owner:** Ship Claude. **Design owner:** Easel / ChatGPT.  
**Runtime status:** Held; no runtime path is assigned in this document.

### Goal

A defender should understand that a read succeeded, see which lane / objective was protected, and recognize the existing progression reward. Avoid adding a second permanent punishment or duplicate reward before the current defender rank system is understood.

### Proposed rule / feedback contract

1. Distinguish a same-side objective block from a Keep Guard crossing-line catch in the battle explanation.
2. Show a concise, sound-off event such as **COUNTER READ · Bridge · LEFT APPROACH** only when the authoritative resolver records a real stop. The exact label is subject to owner copy review.
3. Link the event to the corresponding objective and defensive order. Do not reveal hidden route detail to the opposing player before the normal post-lock reveal.
4. Show the actual existing defender progression result when the defense succeeds: current war.settle can award a rank when the defender's did flag is set and the opposing team did not take that objective.
5. Do not award a new coin, currency or additional XP in the first implementation. First test whether the existing defender rank-up is visible and meaningful.
6. If the owner later approves extra mastery credit, cap it at one successful read per defender per match. A second blocked attacker or overlapping line cannot farm another payout.
7. Keep the current no-live-input-after-Ready rule. Counterplay is planned and resolved automatically.

### Candidate source / test scope for Ship review

- Read: server/lib/rules.js, server/lib/resolve.js, server/lib/war.js, server/lib/finish.js, server/lib/dots.js, server/lib/near.js.
- Candidate implementation paths after explicit assignment: the battle-event / result projection and narrowly scoped server result fields. No path in this handoff is presently authorized for a write.
- Tests: regular same-side defender block; Keep Guard crossing-line stop; attacker slips line; objective is lost despite a defensive action; defender already wounded; repeated attackers; overlapping guards; at-most-one counter credit if later enabled; no extra credit against bots / repeated identical patterns; no hidden path or identity leakage.

### Acceptance criteria

- Players can explain why the counter worked without sound.
- A successful counter is shown only when the server confirms a stop.
- Existing rank-up and wound / rank-loss rules remain the only progression / attrition effects in the first pass.
- No duplicate XP, coins or counter credits are granted.
- The counter result appears in the correct battle / results sequence and does not clutter the map.
- Automated tests and a human sound-off comprehension check pass.

---

## Shared release / ownership gate

The current release checklist still requires physical-phone, two-client 5v5 and live full-match evidence. Server Tests and deployment workflows passed on runtime baseline 940d666, but that does not complete the release gate. Until the project owner clears the 1.0 combat freeze:

- Ship may review this handoff and return estimates / risk notes.
- Easel may refine the disconnected model, design and tests.
- No runtime edit is implied by this document or by its candidate path lists.
- Before a runtime task starts, record its exact task ID, exact write allowlist, owner, tests, rollback plan and Ship coordination notice in EASEL-2.md.
- Do not overlap Ship's active Quick Play stabilization or other owned files.

**No runtime files were changed for this handoff.**


## Presentation note from Bridge lesson feedback

The open cautious-vs-bold issue includes player feedback that a unit apparently pushing through a marked Bridge destination can look like an accidental overshoot. Any future movement divergence must keep the player's endpoint / order line anchored at the objective and attach a transient cue such as “Nimble: cutting left” or “Bold: pushing through” beside the affected route. This is a clarity requirement for any approved execution change; it does not assert that these behaviors exist in the current resolver.
