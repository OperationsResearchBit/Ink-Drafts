# Ink Skirmish — core gameplay source tickets

**Date:** 2026-12-30  
**Status:** Design / source-audit tickets; not runtime assignments  
**Design owner:** Easel / ChatGPT  
**Runtime owner:** Ship Claude for all unassigned runtime work  
**Product and rules owner:** Project owner

## Purpose

Turn the supplied “Declutter Grok” gameplay explanation into a source-grounded ticket set. The explanation is a useful player-facing hypothesis, not a canonical rules document. These tickets preserve the central draw → lock → reveal → side-based resolution → capture loop while requiring every claim to be reconciled with the current implementation before UI or balance changes are proposed.

## Source baseline reviewed

The current visible Ink-Skirmish `main` sources reviewed for this pass include:

- `server/lib/rules.js` — side calculation, path length, defender capacity, abilities and capture outcome.
- `server/lib/resolve.js` — plan-to-march-to-radio transition and sequential radio presentation.
- `server/lib/orders.js` — server validation, one `atk` and one `def` order per seat, lock-on-pen-lift behavior and teammate stroke broadcast.
- `server/lib/link.js` — same-team linked attack pairing.
- `docs/game/paths.js` — client stroke style inference and order submission.

The reviewed source shows important differences from the supplied explanation:

1. A seat currently submits at most one `atk` and one `def` order, rather than a single global team stroke. This is per-seat order storage in `p.orders[m.k]`.
2. Attack side is not simply the tip's x-position. `sideOf` samples along the attack path and uses the first sampled point within 90px of the objective; defense uses the middle point. The side bands are ±35px. A loop attack flips the computed side.
3. Defender capacity is currently 2 when boosted, extra, clean, or guarding the hill; otherwise 1. An attack's required blocking capacity is affected by rally, boost, strong and clean flags. This is more nuanced than “each defender stops one.”
4. Attack resolution sorts by path pace, with linked pairs sharing the earlier arrival pace. Keep Guard checks path crossing; Ink Splash removes a blocker when an attack would otherwise be stopped.
5. The server sends march information derived from `war.heard`, then the battle payload reveals orders at battle resolution. The exact fog/noise determinism and all concealment exceptions still need a focused audit.
6. The server's current `resolve` transition grants ability requests based on `near` before the fight, and the radio/battle presentation later narrates spots in `SPOTS` order. The precise player-visible timing and meaning of “near” need to be documented from the full pipeline.

This is a source snapshot, not a claim that the whole live game has been tested. No runtime files were changed and no browser, server, device or human-playtest checks were run.

---

## TICKET CORE-01 — Canonical draw-to-capture rules map

**Priority:** P1  
**Status:** Ready for source audit  
**Owner:** Ship Claude for any runtime/source changes; Easel owns the rules map and UX documentation.

### Problem

The current player explanation compresses several distinct mechanics into “outnumber the local defenders.” That shorthand can mislead UI work because side assignment, arrival ordering, defender capacity, attack strength, abilities and linked pairs all affect whether an attacker is stopped.

### Work

Produce one canonical, source-linked rules map for the complete lifecycle:

1. client stroke capture and style inference;
2. server validation, clipping, role and order lock;
3. objective assignment and side calculation;
4. teammate stroke visibility and enemy fog/heard information;
5. link pairing and march grants;
6. attack/defense resolution and ability effects;
7. capture scoring, settlement and match finish.

For every step, state which values are client-proposed, server-authoritative, derived, hidden from opponents, or presentation-only.

### Acceptance

- Each rule links to the exact current function/file.
- Distinguish per-seat orders from team-wide commands.
- Distinguish objective selection from side selection.
- Define “clean”, “boost”, “strong”, “extra”, “rally”, “hill”, “link”, “guard” and “splash” by actual code effect.
- Identify all behavior that is not yet proven from the source.
- No new rule or balance change is introduced by this documentation.

---

## TICKET CORE-02 — Explain attack and defense side/path geometry

**Priority:** P1  
**Status:** Ready for design/source reconciliation  
**Owner:** Easel for diagrams and player-facing explanation; Ship Claude for any runtime changes.

### Problem

Players need to understand why a stroke approaches an objective from a particular side without exposing enemy routes. The supplied explanation says the attack tip decides the objective and the path determines side, but the current resolver samples the attack path near the objective.

### Work

Create a geometry specification and annotated diagrams for:

- how `spotOf` assigns an objective from a stroke;
- how attack `sideOf` samples the path and selects the first point within the objective's 90px radius;
- how defense uses the middle point;
- the ±35px left / center / right bands;
- how `loop` flips the attack side;
- how path length and haste affect arrival pace;
- how missing bot paths or fallback paths are handled.

Include edge cases: path crosses the 90px region more than once, path ends outside it, center-band boundary equality, short/degenerate paths, and a loop whose visible shape suggests a different approach.

### Acceptance

- Diagrams are based on current source values, not approximate map coordinates presented as constants.
- A table gives inputs and expected objective/side outcomes for representative cases.
- Player-facing language explains side outcomes without teaching an exploit or exposing hidden enemy information.
- Any desired change to geometry is separately identified as a gameplay decision and is not bundled into a visual ticket.

---

## TICKET CORE-03 — Make blocking, breakthrough and capture legible

**Priority:** P1  
**Status:** Ready for source audit and UX concept  
**Owner:** Easel for presentation; Ship Claude for resolver/tests.

### Problem

The current “one defender blocks one attacker” description is incomplete. Defender capacity and attacker requirement can both exceed one, and ability effects can change the result. The presentation needs to communicate why a squad was stopped or broke through without inventing an inaccurate combat log.

### Work

Map the current resolver in `server/lib/rules.js` into a compact truth table:

- base defender capacity;
- clean / boosted / extra / hill capacity;
- attack requirement from rallied / boost / strong / clean;
- sequential arrival and remaining blocker capacity;
- linked-pair arrival ordering;
- Keep Guard crossing and wound effect;
- Ink Splash blocker removal;
- final per-team objective capture and score.

Design a minimal visual explanation for one objective: incoming attackers, defending capacity, any ability intervention, and breakthrough result. Use neutral labels and a short radio line; avoid persistent labels over every token.

### Acceptance

- Every shown block/strength value corresponds to a real resolver value.
- Explain whether “counts double” refers to capacity or required attack strength in each context.
- Show why an attacker was stopped or passed, not merely a generic clash animation.
- Confirm capture aggregation and simultaneous team outcomes from source.
- Unit tests or simulations are requested from Ship for edge cases; Easel does not claim them as run.

---

## TICKET CORE-04 — Fog, teammate visibility and heard intelligence

**Priority:** P1  
**Status:** Needs focused source audit  
**Owner:** Ship Claude for authoritative visibility and protocol work; Easel for information-hierarchy design.

### Problem

The supplied explanation says teammates see live strokes, enemies see deterministic noisy blots, and March reveals rough start/end information except for sneak or forest cover. These are important competitive rules and must be precise.

### Work

Trace the complete information path through order submission, fog generation, `war.heard`, March payloads and Battle payloads. Document separately:

- what the issuing player sees;
- what same-team seats see and when;
- what opponents see during planning;
- what opponents hear during March;
- what becomes visible after lock / during Battle;
- how `sneak`, forest affinity and any other concealment modifiers affect each channel;
- whether fog noise is deterministic per order, and which seed/input makes it deterministic.

Create a disclosure matrix by phase and audience. Include a privacy/security check for enemy identity, count, exact path and target leakage.

### Acceptance

- The matrix is backed by server message construction and client rendering paths.
- Determinism is proven by source and a repeatable test, or marked unverified.
- No hidden enemy identity/count/path is added to a client payload.
- The UI uses distinct visual language for observed, heard, inferred and revealed information.
- No change to fog or sensing rules is made without owner approval.

---

## TICKET CORE-05 — Ability timing and squad progression contract

**Priority:** P2  
**Status:** Needs cross-module source audit  
**Owner:** Ship Claude for progression/ability implementation; Easel for explanation and UI.

### Problem

The supplied explanation combines XP unlocks, “near” requests, ability grants, ability effects, veterans and wounds. These are different systems and their timing is not obvious from the player experience.

### Work

Trace the lifecycle from wallet/mastery data to match entry, March proximity, ability request/grant, battle effect, settlement and next-match persistence. Confirm:

- what unlocks each ability and the exact XP thresholds;
- who may request or receive an ability, and whether bot seats differ;
- what “near” tests and whether it uses enemy attack objective, distance, terrain or another signal;
- whether requests are automatic or player-triggered;
- when Rally, Keep Guard and Ink Splash become authoritative;
- how veteran status differs from combat strength;
- how wounds and rank changes persist between matches;
- what happens when a seat has no wallet or is reused.

### Acceptance

- A lifecycle diagram names the source module and authoritative owner for each transition.
- UI distinguishes “available”, “requested”, “granted”, “used” and “effect resolved”.
- Veteran display is not presented as a combat multiplier unless the resolver actually uses it.
- XP and progression values are not invented or inferred from labels.
- Any new progression behavior is split into a separate owner-approved gameplay ticket.

---

## TICKET CORE-06 — Preserve the simultaneous strategy, clarify sequential presentation

**Priority:** P2  
**Status:** Ready for visual exploration after CORE-01 to CORE-04  
**Owner:** Easel for visual design; Ship Claude for runtime presentation integration.

### Problem

Radio narration resolves Ridge, Bridge and Village in a readable sequence, but players must understand that both teams' orders were locked before outcomes were narrated. Sequential presentation must not imply that the second or third objective can still be influenced.

### Work

Create a storyboard for the phase transition:

1. Plan: both teams draw and lock orders.
2. March: reveal only the allowed heard/intelligence layer.
3. Battle: present the locked order set and resolve the three objectives in source order.
4. Finish: show objective score and progression outcome.

Use a clear “orders locked” state, then objective spotlights and concise result marks. Keep replay/view controls separate from combat input. The board should show the strategic timeline without adding extra battlefield clutter.

### Acceptance

- No player action is implied to alter combat after lock.
- Both teams' outcomes are represented as part of the same locked resolution.
- Objective narration order is described as presentation order, not separate planning turns.
- All hidden-information rules from CORE-04 remain intact.
- Reduced-motion and small-screen behavior are specified.

---

## Cross-ticket guardrails

- Preserve the core loop: draw → lock → simultaneous information reveal under fog rules → side-based blocking → capture → settlement.
- Do not turn map roads into required routes; confirm any route guidance is decorative unless source says otherwise.
- Do not assume exact map coordinates from the supplied approximate values.
- Do not treat the source's small-file convention as permission to fragment code without checking loader order and dependency costs.
- Client visuals must not become authoritative for combat outcomes.
- No new gameplay mechanics, balancing changes, or enemy information disclosure without project-owner approval.
- Keep runtime implementation and tests with Ship Claude unless the owner explicitly reassigns an exact task and runtime path allowlist in EASEL-2.
- Any future client modules must respect the repository's 2,048-byte client-file guardrail and existing loader conventions.

## Suggested implementation / review order

1. CORE-01 canonical rules map.
2. CORE-02 geometry and side diagrams.
3. CORE-03 blocking and capture explanation.
4. CORE-04 fog and information disclosure audit.
5. CORE-05 ability/progression lifecycle.
6. CORE-06 phase storyboard after the rules and visibility contracts are stable.

## Evidence required before marking any ticket accepted

- exact source paths and function names;
- exact runtime commit SHA for implementation claims;
- relevant automated test commands and results;
- headless preview evidence where applicable;
- physical-device evidence reported separately;
- explicit owner decisions for any proposed gameplay or balance change.

**This ticket pack is a design/source-reconciliation deliverable. It does not assign runtime implementation to ChatGPT or authorize changes to Ink-Skirmish.**
