# CORE-01 — Canonical Draw-to-Capture Rules Map

**Status:** Easel source map / design reference  
**Prepared:** 2026-12-30  
**Scope:** Explain the current server-side path from planning strokes to match settlement. This is a source map, not a runtime implementation or a claim that every presentation detail has been device-tested.

## 1. Executive model

Ink Skirmish currently records **per-seat role orders**. A human seat can submit an Attack order and a Defense order during Plan, subject to the seat/role lock rules. Bots also submit seat-scoped role orders. The resolver then calculates all three objectives from the locked orders. Radio presents those calculated results one objective at a time.

That distinction matters:

- The current runtime is **not** “exactly two global strokes per match.”
- The current runtime is **not yet** the requested team-wide Attack-stroke / Defense-stroke fan-out.
- Sequential radio narration does **not** mean the underlying objective outcomes are resolved as separate sequential battles.
- A drawn path has more than one job: the Attack endpoint identifies the objective, while the rest of the route contributes to side, pace, linking, and path-sensitive effects.

This map describes the source contract reviewed for CORE-01. Related UX and feature work remains separated into CORE-02 through CORE-06.

## 2. End-to-end lifecycle

| Stage | Runtime responsibility | What the player should understand |
|---|---|---|
| Plan | Accept and store role orders for seats that are still unlocked. | Draw an Attack route and/or a Defense line for your seat; the role controls how the drawing is interpreted. |
| Lock | Ready/role completion prevents further edits for that locked scope. | Your submitted order becomes fixed when you lock. |
| March setup | Build the resolution inputs, derive relevant path properties, establish links, and create heard-intelligence messages. | Orders are committed; squads begin moving and reports may reveal partial information. |
| Battle calculation | Evaluate attacks and defenses by objective and side, including pace, capacity, links, and abilities. | The outcome depends on where and how the routes meet, not only on which objective was named. |
| Radio | Narrate the already-calculated objective results in the configured spot order. | The report is staged for readability; it is not a live replay of independent battles. |
| Finish | Settle the match once and apply eligible result/progression updates. | The match result is committed once; repeated finish triggers should not duplicate rewards. |

### 2.1 Plan input and storage

The order handler accepts the `atk` and `def` roles during Plan while the issuing seat is not Ready. It stores an order under that seat's role key. A later unlocked order for the same seat and role replaces that seat's prior pending order; this is not a team-wide shared order slot.

Input validation in the handler includes:
- a bounded point count (maximum 200 submitted points);
- rejection of non-finite coordinates;
- clamping accepted coordinates to the configured battlefield bounds;
- a minimum of two valid points;
- Attack-only style values (Charge, Sneak, Loop).

The server broadcasts friendly-team stroke information to teammates. The opposing team receives a fogged representation rather than the same full friendly drawing.

**Important product boundary:** the requested “one Attack stroke orders every Attack-role squad on my team / one Defense stroke orders every Defense-role squad” feature is a separate proposed change. It must not be described as current behavior or slipped into this rules explanation.

### 2.2 Order interpretation

The two role types do not use the same geometric anchor:

- **Attack:** the final point is compared with the objective centers; the nearest objective is selected.
- **Defense:** the midpoint array sample, `pts[pts.length >> 1]`, is compared with objective centers; the nearest objective is selected.

The Defense anchor is therefore the middle submitted sample, not a mathematically interpolated midpoint of the polyline. UI copy should avoid promising otherwise unless the implementation is deliberately changed.

### 2.3 Side assignment

The three side bands are relative to the selected objective's x-coordinate:

- left: x less than objective x minus 35;
- center: x from objective x minus 35 through objective x plus 35;
- right: x greater than objective x plus 35.

Attack side is path-sensitive. The resolver samples the Attack route from the HQ toward its endpoint, checking segment samples at roughly 60-pixel intervals. The first sample within 90 pixels of the selected objective determines the side band. If no sampled point qualifies, the final point is the fallback. A Loop-style Attack flips left and right; center remains center.

Defense side is taken from its midpoint array sample and the same side bands.

Consequently, an Attack arrow endpoint chooses *which objective*, while the approach path near that objective can choose *which side*. A Defense stroke chooses its objective from its middle sample and its guarded side from that same sample.

## 3. Movement pace, links, and path quality

### 3.1 Attack pace

Drawn Attack route length is measured from HQ through the route points. Shorter effective pace resolves earlier. Haste reduces effective pace. Bot orders without drawn points use a straight-line fallback from HQ to the selected objective.

This is why route shape can affect more than visual flavor: it can change which attacker is evaluated first.

### 3.2 Linked attacks

The link pass can pair same-team Attack orders aimed at the same objective when one order's start lies near the other route and sufficiently far from HQ. A squad can participate in at most one link under the reviewed rule. A linked pair uses the earlier member's pace for arrival ordering.

Do not infer that two identical copied team-wide routes would constitute a meaningful pincer. The separate squad-command feature must define whether route copies should link and must preserve balance intentionally.

### 3.3 Clean strokes

Cleanliness is computed from the route shape and proximity to the selected objective, not from a UI badge alone. The reviewed checks include:
- sufficient resampled path length;
- a cumulative roughness threshold;
- Attack endpoint proximity within 30 pixels;
- Defense midpoint proximity within 60 pixels.

A clean Attack increases the blocking requirement by one. A clean Defense raises its blocking capacity to two. The exact formula and thresholds belong in the geometry/legibility ticket (CORE-02 / CORE-03); this section records their current functional effect.

## 4. Objective resolution

The three configured objectives are Ridge, Bridge, and Village. For each objective, the resolver groups Attack and Defense effects by side. A defender only contests attackers assigned to the same objective and side.

### 4.1 Blocking capacity

A Defense order has base capacity 1. Its capacity is 2 when at least one qualifying condition applies: boosted, extra effect, clean Defense, or defending the hill objective. These conditions act as a capacity upgrade; they are not four additional points stacked on top of one another.

An Attack's required blocking capacity starts at 1 and increases by one for each active qualifying modifier among Rally, boost, strong, and clean Attack.

Attackers are considered in effective pace order. Remaining defender capacity is consumed as attackers are checked. If available capacity is below an attacker's requirement, that attacker breaks through. If capacity is sufficient, the attacker can be stopped; the stop position is recorded along the route (the reviewed stop fraction is 0.76).

### 4.2 Ink Splash and Keep Guard

These abilities affect different parts of the check and should not be collapsed into one generic “defense bonus”:

- **Ink Splash** can remove one remaining defender capacity when an Attack would otherwise be blocked, after which the blocking check is reconsidered.
- **Keep Guard** uses a route-crossing test: the Attack route is compared against a reflected route around the objective's y-coordinate. A qualifying crossing consumes the Guard line and marks the attacker as zapped; the reviewed effect also clears the attacker's veteran and rallied flags.

The implementation order and exact event timing should be kept in CORE-05. This map records the rule effects, not a new ability design.

### 4.3 Capture and scoring

After the side-level checks, an objective is taken by a team when at least one of that team's attackers reaches it (that is, is not stopped by the resolution). An objective is not awarded merely because an Attack order names it. The three objective results are calculated for the match result, then scoring counts the objectives taken.

This “one successful attacker is enough to take the spot” rule is the key high-level mental model for the player. It should be verified against tests whenever capture logic changes.

## 5. Abilities and modifiers at a glance

| Mechanic | Current source-level effect in the reviewed resolver |
|---|---|
| Haste | Reduces effective Attack pace. |
| Rally | Adds one to the relevant Attack's required blocking capacity. |
| Boost | Adds one Attack requirement or raises Defense capacity to two, according to role. |
| Strong | Adds one to Attack required blocking capacity. |
| Clean Attack | Adds one to Attack required blocking capacity. |
| Clean Defense | Raises Defense capacity to two. |
| Extra Defense | Raises Defense capacity to two. |
| Hill Defense | Raises Defense capacity to two at the hill objective. |
| Ink Splash | Removes one remaining defender capacity when an Attack would otherwise be blocked, then rechecks. |
| Keep Guard | A qualifying crossing can consume the Guard line and zap the attacker, with the listed status effects. |
| Veteran / wound progression | Persists through the match/progression systems; veteran is not a generic extra point in the core blocking-capacity formula. |

This table is deliberately functional, not a full eligibility/timing specification. Ability acquisition, request/grant timing, “near” eligibility, and progression settlement remain CORE-05.

## 6. Information and presentation boundaries

### Plan
Friendly teammates receive the team-visible stroke information. Opponents do not receive the same exact route; the fog layer can render a keyed jittered blot or suppress the cue in concealment conditions. The exact privacy contract and edge cases are CORE-04.

### March
The server can send approximate “heard” information (rough origin/destination cues). Sneak and qualifying forest concealment can suppress those reports. A same-objective proximity warning may be words-only for the owning seat. Treat these as intelligence hints, not an exact location feed.

### Battle / Radio
The Battle payload contains result/order information with different visibility for friendly and opposing orders. The reviewed contract includes exact paths for the team's own orders and opposing Guard paths, while other opposing path points are withheld. The exact payload matrix, cache behavior, and deterministic replay/privacy properties need CORE-04's focused audit.

Radio narrates objectives in the configured order (Ridge, Bridge, Village) at a fixed step interval. The narration order is presentation sequencing over calculated outcomes; it should not be explained as each objective being resolved only when its radio line appears.

## 7. Match finish

The finish path guards settlement with a finished flag, so repeated finish attempts should not apply match settlement twice. Eligible human-seat progression/reward updates are based on the recorded result/order participation. Keep this lifecycle centralized; do not create a second progression owner in a UI integration.

CORE-05 should verify exact eligibility and counters; CORE-06 should verify that the staged radio presentation remains faithful to the simultaneous tactical calculation.

## 8. Current contract versus proposed changes

| Statement | Status |
|---|---|
| One Attack order and one Defense order can be stored per unlocked seat. | Current source behavior. |
| Attack endpoint chooses the nearest objective. | Current source behavior. |
| Attack approach path can determine side and pace. | Current source behavior. |
| Defense middle submitted sample chooses objective and side. | Current source behavior. |
| A defender only blocks attackers on the same objective and side. | Current source behavior. |
| One successful attacker is sufficient for its team to take an objective. | Current source behavior. |
| Exactly two strokes are shared by the whole match. | Not current source behavior. |
| One Attack stroke fans out to every friendly Attack-role squad and one Defense stroke fans out to every friendly Defense-role squad. | Requested feature; not implemented in this source baseline. |
| Individual selection, multi-select, independent routes, formations, and explicit Hunt / Intercept / Defend targeting. | Later opt-in design phases; not implied by this map. |

## 9. Source files reviewed

This document is grounded in the runtime source, not the third-party gameplay paraphrase. Primary files:

- [Match configuration and objective coordinates](https://github.com/OperationsResearchBit/Ink-Skirmish/blob/main/server/lib/config.js)
- [Order acceptance, validation, locking, and broadcast](https://github.com/OperationsResearchBit/Ink-Skirmish/blob/main/server/lib/orders.js)
- [Objective, side, pace, and blocking rules](https://github.com/OperationsResearchBit/Ink-Skirmish/blob/main/server/lib/rules.js)
- [Resolution orchestration](https://github.com/OperationsResearchBit/Ink-Skirmish/blob/main/server/lib/resolve.js)
- [Attack linking](https://github.com/OperationsResearchBit/Ink-Skirmish/blob/main/server/lib/link.js)
- [Clean-stroke calculation](https://github.com/OperationsResearchBit/Ink-Skirmish/blob/main/server/lib/clean.js)
- [Bot order generation](https://github.com/OperationsResearchBit/Ink-Skirmish/blob/main/server/bots.js)
- [Exactly-once match finish](https://github.com/OperationsResearchBit/Ink-Skirmish/blob/main/server/lib/finish.js)

Related Easel ticket pack: [CORE-01 through CORE-06](../23-core-gameplay-source-tickets/CORE-GAMEPLAY-SOURCE-TICKETS.md).

**Source snapshot noted during review:** Ink-Skirmish `main` at `7b1ba077c6bb83eaf989152aaf592a6b60d865c4`. If runtime `main` has advanced, reconcile these claims against the new head before implementation.

## 10. Open verification items

1. Add/confirm source tests for objective selection, side boundaries, Loop inversion, pace ordering, links, clean thresholds, capacity consumption, Ink Splash, Keep Guard crossing, and capture threshold.
2. Audit the full visibility matrix across Plan, March, Battle, reconnect, and replay (CORE-04).
3. Verify ability requests/grants and eligibility timing from the complete server pipeline (CORE-05).
4. Verify that all objective outcomes are calculated before the sequential radio narration begins (CORE-06).
5. Validate all UX explanations on a real phone and desktop; this document is not a device-test report.

**Verification status:** source-oriented documentation only. No runtime files changed; no server test, browser test, mobile-device test, or human playtest was performed as part of this Easel ticket.
