# Phase 1 handoff — squad-wide stroke fan-out

**Status:** Easel design / implementation handoff only. No runtime assignment is made by this document.  
**Design owner:** ChatGPT / Easel  
**Runtime owner:** Unassigned; coordinate with Ship Claude and the project owner before implementation.  
**Prototype:** [Squad command control board](SQUAD-COMMAND-CONTROL-BOARD.html)  
**Parent specification:** [Squad-wide strokes and individual control](SQUAD-WIDE-STROKES-AND-INDIVIDUAL-CONTROL-SPEC.md)

## Goal

The first milestone is deliberately small: one Attack stroke commands every eligible friendly attacking squad; one Defend stroke commands every eligible friendly defending squad. The stroke should no longer feel like it controls only one dot.

One player gesture must fan out into a distinct, authoritative order record for each recipient. This is not merely a visual effect in which several tokens follow a shared line. Every recipient must participate in the existing resolution, replay, squad history and result systems as an actual order.

The board uses three illustrative friendly tokens to make the interaction testable. It is not a statement about the current match roster or a connected game preview.

## Phase 1 behavior

1. **Attack:** a single completed Attack stroke creates an Attack order for every eligible friendly attacker in the command scope.
2. **Defend:** a single completed Defend stroke creates a Defend order for every eligible friendly defender in the command scope.
3. **Per-squad identity:** the server derives the recipient set and writes one squad-specific record per recipient. The client must not be trusted to supply arbitrary squad IDs or team membership.
4. **Equal command strength:** a group stroke preserves the same target, route intent, style options, validation and resolution strength that an individual stroke receives. Fan-out must not weaken or simplify the command.
5. **Target semantics remain stable:** preserve the current Attack target-at-tip and Defend target-at-middle-sampled-point behavior unless a separate owner-approved design changes it. The current resolver uses the middle array sample (pts[pts.length >> 1]), not geometric half-distance interpolation.
6. **Visible confirmation:** show the number of recipients and make omissions visible with a reason (for example, unavailable / already locked). Do not imply success for a squad that did not receive an order.
7. **Server authority:** the server validates role, phase, recipient eligibility, limits, locks and team membership, and determines the final recipient set.
8. **Replay parity:** the fan-out and each generated order must survive serialization, replay, pause, speed changes and reconnect without creating duplicate or missing orders.

## Important source finding: this is a server order-model change

Source snapshots were inspected from Ink-Skirmish main at b9a822ecc5925fd99c4df90b5ef47dc78b7a8a3c. The latest commit itself changes only docs/game/rank.js; the order-related files below retain these observed contracts.

| Source | Current behavior | Phase 1 implication |
|---|---|---|
| docs/game/tap.js (3eaf962) | The planning pointer creates/replaces one local stroke for the active role (tool). | The client currently drafts one role stroke, not a list of squad orders. |
| docs/game/paths.js (5e564fe) | sendOrder sends {t:'order', k, pts, style, done}. | No recipient IDs or fan-out scope are sent. |
| server/lib/orders.js (a94ba7c) | Validates a stroke and writes p.orders[m.k]; then calls mates(..., p) to broadcast the stroke visually to teammates. | The teammate broadcast is not an order assignment. Fan-out must be implemented authoritatively here or in a clearly separated server order service. |
| server/lib/room5.js (86c67a8) | A 5v5 room contains ten seats, each with its own player connection. | A same-team fan-out can cross seat/player boundaries. This is a gameplay authority decision, not a UI-only detail. |
| server/lib/rules.js (88e2638) | Resolution flattens each seat's orders; each seat can contribute an Attack and/or Defend record. | Resolver and order storage currently assume per-seat role orders. |
| server/lib/link.js (640f17d) | Pair linking reads one orders.atk per seat. | Linking must continue to operate on the generated per-squad records, not collapse a group order into one shared seat record. |
| server/lib/war.js (720bb66) | Veteran / wound progression is stored per player wallet and role (atk / def). | Generated orders must retain the correct recipient seat and token so XP, wounds and rewards remain attached to the right squad. |
| server/bots.js (e15e97c) | Bots choose orders per bot seat and role, using team-level counts. | Define whether group strokes can replace bot orders; do not accidentally suppress bot planning or count a generated order twice. |

### Recipient authority must be explicit

The player request is interpreted here as **team-wide role fan-out to every eligible friendly squad**. The current code does not yet encode that authority: one connection owns its own p.orders.atk / p.orders.def, and each seat may represent a separate human or bot.

Before runtime implementation, Ship and the project owner must settle and record these cases:

- Does a group stroke replace the same-role order of every same-team seat, including a human teammate's order, or only the issuing player's commandable units?
- Are bots included in the recipient set, and does a player stroke replace their current bot order?
- How are already-ready / locked seats handled: excluded with a visible reason, or does an authorized group command unlock them?
- What is the authoritative squad identity when a seat has both an Attack and a Defend role?

The default safe technical rule is: **the server computes the complete eligible recipient set; client fan-out is never authoritative; locked orders are not silently overwritten.** Any exception needs explicit product approval and tests. This preserves the requested “all eligible friendly squads” behavior without inventing a cross-seat override rule.

## Required tests for the first runtime slice

- 1, 2, 3 and full-roster recipient counts for both Attack and Defend.
- One stroke creates exactly one order per eligible squad, with no duplicated recipients.
- Every generated order preserves the original points, resolved spot, style and lock state.
- Attack still resolves its target from the tip; Defend still resolves from the middle sampled point (index pts.length >> 1), not geometric half-distance interpolation.
- Missing, disconnected, inactive, bot, ready and locked seats follow the agreed recipient policy.
- A group command has the same combat strength and available parameters as the equivalent individual order.
- Existing link-pair behavior works across generated Attack orders; no squad can be paired with itself.
- Role-specific squad XP, wounds, veteran status, abilities and results attach to the correct recipient.
- Team-only stroke broadcasts remain visual and do not disclose enemy orders or hidden positions.
- Replay, reconnect, pause and playback speed preserve every generated order exactly once.
- The client shows the applied-recipient count and does not show a squad as ordered when the server rejected it.

## Explicitly later phases

- **Phase 2:** tap-to-select individual dots, multi-select, independent routes, and per-squad overrides.
- **Phase 3:** tight / spread / paired formations and Hunt / Intercept / Defend target intents.
- **Phase 4:** leader / follower / aggressive / cautious interactions and contextual behavior cues.

Do not fold these into the first runtime slice. In particular, existing issue #5 — Cautious vs. bold units on the same route — remains Ship Claude-owned. The later personality phase must coordinate with that issue rather than duplicate or silently broaden it.

## Ownership and validation boundary

The current Easel register still marks the command-control architecture as a design handoff with no runtime assignment. The visible Ship queue has no separate squad-fan-out task; issue #5 is specifically a Ship-owned personality tutorial. This handoff does not assign paths to ChatGPT or Ship, and it does not authorize runtime changes.

**Evidence:** source inspection only. No runtime files, server behavior, tests, assets, deployment or production data were changed. The HTML board is a local-only interaction concept; it does not send orders or connect to the live game. No browser/device/human-playtest acceptance is claimed.
