# Ink Skirmish — Grok mechanics explanation: source reconciliation

**Prepared:** 2026-12-30  
**Review owner:** ChatGPT / Easel  
**Runtime source reviewed:** `OperationsResearchBit/Ink-Skirmish` `main`, latest inspected commit `7b1ba077c6bb83eaf989152aaf592a6b60d865c4`  
**Purpose:** Separate accurate high-level explanation from source-verified mechanics and simplifications. This is a design/research artifact, not a runtime change or approval to change gameplay.

## Executive read

Grok's explanation captures the central loop well: draw orders during planning, keep enemy intent obscured, reveal after lock, resolve attacks against side-specific defense, then narrate the three objectives. Several details need correction before the explanation is treated as canonical. Most importantly, attack side is not simply the endpoint's side; defense side uses the middle *sample* in the submitted point array; clean strokes do not apply one universal “double” multiplier; and capture is more layered than “outnumber local defenders.”

## Verified map and timing

The server config defines HQ at `[360,690]` and three spots:
- Ridge: `[170,350]`
- Bridge: `[360,500]`
- Village: `[550,350]`

The server's `PLAN` default is 40 seconds and `STEP` default is 2,600 ms. The map's road geometry is separately defined in `ROADS`; the resolver uses objective assignment and stroke geometry rather than requiring players to trace those roads.

## Order geometry and side calculation

### Attack objective
The server derives the attack objective with `spotOf('atk', pts)` in `server/lib/orders.js`. The client sends points, style and pen-lift/lock state; the server validates/caps points and clamps them before storing the order.

### Attack side
`server/lib/rules.js` starts at HQ and samples each segment at 60 subdivisions. The first sampled point within 90 px of the chosen objective determines the side. The side band is based on horizontal offset from the objective: less than -35 = left (0), greater than +35 = right (2), otherwise center (1). If no sampled point comes within 90 px, the final point's horizontal offset is used.

Therefore the attack side is **not generally the endpoint's side**. A stroke that passes close to the objective can establish its side before its endpoint; the geometry and the first near-objective approach matter.

### Defense side
The defense side is calculated from `pts[pts.length >> 1]`, the middle *array sample*, not the geometric halfway point along the full stroke. Its x-offset from the objective is mapped through the same ±35 px bands. A highly unevenly sampled stroke can therefore have a different array midpoint from its geometric midpoint.

### Loop, length and arrival
- An attack with style `loop` flips side 0↔2 after the side calculation; center remains center.
- Arrival pace is drawn path length multiplied by `1 - haste`.
- Attackers are sorted by this pace. Linked attackers use the minimum pace of their linked pair, so the pair shares an arrival rank.
- The drawn route is not merely decoration: it contributes to side, length/arrival and link geometry.

## Blocking and capture

The current `capture()` implementation is more nuanced than “outnumber the local defenders”:

1. Orders are assigned sides and transient combat flags are reset.
2. Rally marks same-team attackers at the same objective as rallied.
3. Each defense order starts with one block, or two when its order has `boost`, `extra`, `clean`, or is at the hill objective.
4. Attackers are processed in arrival order (linked pairs share the pair's earliest pace).
5. Keep Guard can consume a guard line when an attacker crosses it, wound the attacker and remove its veteran/rally edge.
6. An attacker’s required block capacity starts at one and increases for rally, boost, strong and clean. Defenders can stop attackers only when they are opposing, assigned to the same objective, on the same side, and still have block capacity.
7. Ink Splash can remove one defender's remaining block capacity for the first blocked attacker on the ability owner's team.
8. An attacker is stopped only when the available matching-side defense capacity meets its required amount. A team takes an objective if at least one of its attackers is not stopped there.

**Clean is not a universal “double strength” switch.** A clean defense order contributes two block capacity instead of one. A clean attack order adds one to the attacker's required capacity. The radio line says “counts double,” but the underlying rule is role-specific and should be described that way when precision matters.

## Fog and information

- Teammates receive live stroke messages through the team broadcast.
- Enemy clients receive fog blots, not the submitted point arrays. The blots are cached per order key, so repeated redraws with the same seat/order-kind/objective/side/style reuse the same noise pattern during that match.
- A forest-affinity player can affect whether forest-covered attacks are hidden.
- March hearing reports rough, jittered start/end positions for eligible enemy attacks; sneak and forest-cover rules can suppress those reports.
- The current Ship report says there is no proximity sensing or direct squad targeting. Objectives are the targets. The later “near” system is an owner-only words-only warning that an enemy is attacking the same objective, subject to sneak/forest hearing rules; it does not reveal enemy identity, count or path.

Do not describe the fog as a universal deterministic transform of the entire drawn path. It is a keyed cached blot construction using objective, side and style, with random jitter generated when the cache entry is first created.

## Abilities, veterans and progression

- Commander ability availability is based on XP levels in `server/lib/war.js`: Keep Guard is the fallback/level-one ability, Rally unlocks at level three, Ink Splash at level five.
- After orders lock, `resolve.js` calls `near()` and may grant a request to a human seat. The request is attached to the seat's defense order later in the battle setup; bot handling differs.
- Keep Guard consumes a line when crossed and wounds/removes veteran/rally edge from the attacker.
- Rally marks friendly attackers at the same objective as rallied, increasing their required block capacity.
- Ink Splash removes one defender's remaining capacity when a same-team attack is blocked.
- Human squad rank/wound persistence is tracked per attack/defense role in wallet state. It is not a permanent individual dot identity system. The six-dot shelf report says those entries are catalog indices stored locally and do not affect battle.

## Match sequence: accurate framing

1. **Plan:** players draw attack and defense orders, see teammates' strokes, and ready. Default planning timer is 40 seconds.
2. **Lock / March:** the resolver prepares affinity and links, computes rough heard information, checks near-objective warnings/ability requests, and broadcasts the march phase.
3. **Battle / Radio:** the server marks veterans, shares link veteran state, applies boosts/temper/affinity, calls the capture resolver, reveals orders and outcome flags, then narrates Ridge, Bridge and Village in sequence.
4. **Finish:** settlement updates squad rank/wounds and player progression, pays rewards, and records the match once.

The three-objective radio sequence is presentation order. The capture resolver computes the objective outcomes together before the sequential radio beats are sent.

## Architecture boundary

The source split supports the broad architecture description:
- `server/lib/rules.js`: capture math and side/path helpers.
- `server/lib/orders.js`: server validation and order storage.
- `server/lib/resolve.js`: phase transition, setup, capture invocation and reveal/radio orchestration.
- `server/lib/link.js`: paired arrival/link behavior.
- `server/lib/war.js`: fog, heard information, veteran/wound state.
- `docs/game/paths.js`: client drawing style and order transmission.

The “tiny files under 2 KB” claim is not treated as a verified architectural invariant by this review. File sizes and module boundaries vary; the meaningful guarantee is responsibility separation, not a universal size limit.

## Design implications

1. Make the first near-objective attack approach and the defense stroke's effective midpoint legible in feedback, without exposing enemy details early.
2. Explain that path length affects arrival and path geometry affects side; do not teach players that the endpoint alone decides side.
3. Explain clean strokes by role: clean defense adds block capacity; clean attack raises the force needed to stop it.
4. Present “outnumbering” as a beginner shorthand only. Advanced explanations should mention same-objective/same-side remaining capacity, arrival order, links and abilities.
5. Preserve hidden-information boundaries. Teammate strokes may be visible; enemy paths remain hidden until lock/reveal.
6. Keep sequential battle narration clearly framed as playback of already-computed outcomes.

## Open verification limits

This was a source review, not a live match or browser/device test. The current source was fetched from GitHub `main`; no runtime files were changed and no server test suite was run as part of this review. The user-provided Grok text is treated as a hypothesis to compare, not as authoritative source.

