# Phase 1 handoff — squad-wide stroke fan-out

**Status:** Easel design / implementation handoff only. No runtime assignment is made by this document.  
**Design owner:** ChatGPT / Easel  
**Runtime owner:** Unassigned; coordinate with Ship Claude and the project owner before implementation.  
**Prototype:** [Squad command control board](SQUAD-COMMAND-CONTROL-BOARD.html)  
**Parent specification:** [Squad-wide strokes and individual control](SQUAD-WIDE-STROKES-AND-INDIVIDUAL-CONTROL-SPEC.md)


## Owner clarification — team-wide Attack / Defense fan-out (2026-12-30)

This is a team command, not a command limited to the issuing seat. One Attack stroke orders every eligible friendly Attack-role squad on the issuing team; one Defense stroke orders every eligible friendly Defense-role squad on that team. Eligible human-controlled and bot-controlled seats are included. The opposing team is never included.

- **Squad Attack:** one stroke distributes the same Attack instruction to every eligible friendly Attack-role recipient on the issuing team.
- **Squad Defense:** one stroke distributes the same Defense instruction to every eligible friendly Defense-role recipient on the issuing team.
- **Role isolation:** Attack never creates a Defense order; Defense never creates an Attack order.
- **No battlefield tap-selection in Phase 1.** Individual selection, multi-selection and independent routes remain later opt-in capabilities.
- **One real order per recipient:** the server writes a separate order record into each eligible recipient seat's matching role slot. Each recipient participates independently in resolution, replay, history and results; this is not a visual-only shared line.
- **Command parity:** each recipient gets the same route, target interpretation, style and command strength as the original stroke.
- **Team boundary:** recipient seats belong to the issuing team, not only the issuing player. No opposing seat receives an order.

### Important correction: Units Selection is not the recipient roster

The latest runtime source does not support describing Units Selection as a server-authoritative list of individual Attack/Defense squad IDs.

- **docs/units/army-data.js** defines selectable unit types and stores **army.atk** / **army.def** as selected type indexes in browser localStorage under **inkArmy**. Its source comment calls the selection “Looks only”; **unitFor(k)** resolves the unit type shown for a role.
- **army-fields.js**, **army-shelf.js** and **vault-card.js** change those per-role type choices. They do not send a recipient list or team membership to the server.
- A match has five seats per team. Each seat stores role-keyed **atk** and **def** orders; human wallet squad history is also keyed by role.
- Bots currently choose one role/order per bot seat when a match starts. Do not assume a bot seat is active in both roles.

Keep the product rule as team-wide role fan-out, but have the server derive eligible same-team recipients from authoritative match/seat role membership. Do not use localStorage type indexes, client-supplied IDs, or the issuing seat alone as authority.

### Current runtime source contract

Refreshed against Ink-Skirmish main at commit 4c3d3f9a1dbc8a205ac9dff3cf9a74b862750a79 (2026-12-30):

| Source | Current behavior | Phase 1 consequence |
|---|---|---|
| server/lib/seat.js | Seats 0–4 are Team 0; seats 5–9 are Team 1. | Team scope is the issuing team, up to five seats. |
| server/lib/match.js | Empty seats are filled with bots; Bots.plan then chooses a bot role order. | Human and bot seats both matter; do not automatically grant a bot a second role. |
| docs/units/army-data.js | army.atk / army.def are local unit-type indexes; no recipient list is sent. | Unit-type choice is not recipient authority. |
| docs/game/paths.js | Sends one message with role, points, style and pen-lift/lock state. | Keep one client gesture; do not send arbitrary recipient IDs. |
| server/lib/orders.js | Stores the issuing player's role order; mates(...) broadcasts a visible stroke to teammates. | The teammate stroke is visual only, not order fan-out. |
| server/lib/rules.js and server/lib/resolve.js | Resolution enumerates role orders from every seat and builds march/replay from per-seat records. | Preserve one independent seat-role record per recipient. |
| server/lib/war.js | Human squad progression/wounds are stored by wallet and atk/def role. | Keep each order attached to the correct seat/token and role. |
| server/bots.js | Each bot seat currently receives one chosen role order. | Respect the bot's active role; do not create a second role by assumption. |
| server/lib/link.js | Attack orders can link when one route begins near another friendly route. | Copied identical paths must not accidentally create a linked pair. |

### Recipient identity and unresolved precedence

For Phase 1, use **match seat + role** as the canonical per-match recipient key. Do not invent persistent squad IDs that the current resolver and wallet model do not have. A future individual-dot feature may require a separate identity model.

Two runtime contracts need to be explicit:

1. **Active role membership:** identify which same-team seats actually field an Attack or Defense squad. Human seats have role-keyed squad state; bot seats currently receive one bot-planned role. Represent these consistently without creating an extra bot squad.
2. **Ready / locked precedence:** the current handler rejects orders from a Ready seat and blocks replacement of a locked role order. Recommended proposal: a team command may replace pending same-role orders on same-team seats that have not pressed Ready; Ready seats remain immutable. Return and display applied/skipped counts and reasons. This is a recommendation for owner approval, not an approved gameplay rule.

### Resolver and balance guardrails

- Clone order and point objects per recipient; do not share mutable objects across seats.
- Preserve Attack target-at-tip and Defense target-at-middle-sample semantics, clean-stroke calculation, side/flank behavior, defender blocking, abilities and per-seat history.
- Tag same-fan-out records (or give the linker equivalent context) so link.pairs does not treat identical copied routes as player-drawn links.
- Test concentrated same-target Attack fan-out against existing defense/capture logic. Do not weaken group orders to conceal its balance effect; any balance adjustment is a separate owner-approved decision.
- Keep fog server-generated per recipient. Never reveal enemy raw order paths or hidden identity.

## Goal

One Attack stroke commands every eligible friendly Attack-role squad on the issuing team. One Defense stroke commands every eligible friendly Defense-role squad on that team. The player should not need to draw the same instruction once per friendly squad.

A single gesture produces an independent authoritative order in every eligible recipient seat's matching role slot. The server derives recipients from the match roster and active role membership. The UI confirms actual applied counts and explains skipped seats.

## Phase 1 behavior

1. One Attack stroke fans out to all eligible friendly Attack-role recipients on the issuing team.
2. One Defense stroke fans out to all eligible friendly Defense-role recipients on the issuing team.
3. The client sends only role and stroke data; the server determines same-team recipients.
4. Every accepted recipient gets a separate seat-role order preserving route points, resolved spot, style, lock state and recipient identity.
5. Group orders retain individual-order command strength and available parameters.
6. Bot role membership follows an explicit server-side rule; no second bot role is created by assumption.
7. The interface shows applied recipients and skipped reasons (for example, Ready or locked).
8. Fan-out survives serialization, replay, pause, speed changes and reconnect exactly once.

## Required tests for the first runtime slice

- For both roles, test no eligible recipients, one recipient and the full five-seat friendly team; cover human-only, mixed human/bot and bot-only recipient sets.
- One stroke creates exactly one order per eligible squad, with no duplicated recipients.
- Every generated order preserves the original points, resolved spot, style and lock state.
- Attack still resolves its target from the tip; Defend still resolves from the middle sampled point (index pts.length >> 1), not geometric half-distance interpolation.
- Missing, disconnected, inactive, bot, ready and locked seats follow the agreed recipient policy.
- A group command has the same combat strength and available parameters as the equivalent individual order.
- One fan-out does not create accidental link pairs from identical copied paths; independently drawn links still work and no squad can be paired with itself.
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

This is a source-grounded design handoff only. The current visible Ship queue contains no team-wide squad-command fan-out ticket; issue #5 remains the distinct Ship-owned Cautious-vs-Bold personality tutorial. No runtime task is assigned to ChatGPT by this document. Runtime ownership and exact path allowlists must be agreed with Ship and recorded in EASEL-2 before any runtime edit.

**Evidence:** source inspection against Ink-Skirmish main 4c3d3f9a1dbc8a205ac9dff3cf9a74b862750a79. No runtime files, server behavior, tests, assets, deployment or production data were changed. The HTML board is a local-only concept and does not send orders or connect to the live game. No browser/device/human-playtest acceptance is claimed.