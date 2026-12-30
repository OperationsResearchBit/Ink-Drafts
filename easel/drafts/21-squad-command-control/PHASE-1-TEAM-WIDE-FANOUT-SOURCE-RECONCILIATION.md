# Phase 1 — team-wide fan-out source reconciliation

**Status:** design/source audit only; no runtime task assigned.
**Reviewed runtime main:** 4c3d3f9a1dbc8a205ac9dff3cf9a74b862750a79 (2026-12-30).
**Related artifacts:** [Phase 1 handoff](PHASE-1-SQUAD-WIDE-STROKE-HANDOFF.md) · [Parent specification](SQUAD-WIDE-STROKES-AND-INDIVIDUAL-CONTROL-SPEC.md) · [Interactive board](SQUAD-COMMAND-CONTROL-BOARD.html)

## Owner direction translated into runtime scope

- One Attack stroke orders every eligible friendly Attack-role squad on the issuing team.
- One Defense stroke orders every eligible friendly Defense-role squad on that team.
- The fan-out includes eligible human and bot seats; it never includes the opposing team.
- The role determines the recipient lane. Attack does not create Defense orders, and Defense does not create Attack orders.
- Phase 1 does not require tapping individual battlefield tokens.

## Current source contract

| Source | Observed contract on reviewed main | Implication |
|---|---|---|
| server/lib/seat.js | Ten seats: 0–4 Team 0; 5–9 Team 1. | One team has up to five seats. |
| server/lib/match.js | Empty seats are filled with bots; Bots.plan chooses one order role per bot seat. | Do not automatically give a bot both roles. |
| docs/units/army-data.js | army.atk and army.def are unit-type indexes in localStorage inkArmy; its comment says “Looks only”. | This is not the recipient roster or server authority. |
| docs/units/army-fields.js, army-shelf.js, vault-card.js | Change selected unit type by role in localStorage. | They do not send recipient membership to the server. |
| docs/game/paths.js | One message contains role, points, style and pen-lift/lock state. | Keep one gesture; no client-supplied recipient IDs. |
| server/lib/orders.js | Stores p.orders[m.k] for the issuing seat; mates(...) broadcasts the stroke visually to teammates. | Teammate broadcast is not an order assignment. |
| server/lib/rules.js and server/lib/resolve.js | Resolution enumerates each seat's role orders and builds march/replay from per-seat records. | Preserve distinct seat-role records. |
| server/lib/war.js | Human rank/wound/veteran state is stored by wallet and atk/def role. | Keep recipient order tied to seat/token and role. |
| server/bots.js | Each bot seat currently receives one chosen role order. | Respect active bot role; do not create a second role by assumption. |
| server/lib/link.js | Attack routes may link when a route begins near a friendly route and both target the same spot. | Identical fan-out copies must not create unintended pair bonuses. |

## Recipient model and identity

Use **match seat + role** as the Phase 1 per-match recipient key. The server derives eligible recipients from the match roster and authoritative active role membership. Each accepted recipient gets a separate role order object containing the same route and derived target. The client sends only the role and stroke data.

Do not create a permanent squad-ID subsystem for Phase 1: the resolver, wallet history and order storage are already seat/role-oriented. A later individual-dot feature may require a separate identity model.

### Active-role membership

Human seats have role-keyed orders and role-keyed progression. Bot seats currently receive one role selected by the bot planner. Ship must identify the smallest server-owned role-membership rule for fan-out, especially for bots, before runtime implementation.

### Ready / locked precedence

The current handler rejects an order from a Ready seat and blocks replacement of a locked role order. A team-wide stroke needs an explicit rule for teammates who already placed/locked the same role.

**Recommended for owner review:** replace pending same-role orders for same-team seats that have not pressed Ready; keep Ready seats immutable; report applied and skipped counts with reasons. This recommendation is not yet an approved gameplay rule.

## Resolver and balance constraints

1. Clone order and point objects per recipient; never share mutable objects across seats.
2. Preserve Attack target-at-tip and Defense target-at-middle-sample semantics, clean-stroke calculation, side/flank rules, defender blocking, abilities and per-seat history.
3. Tag same-fan-out orders or provide equivalent linker context so copied paths do not become intentional link pairs.
4. Test concentrated same-target Attack fan-out against existing defense/capture logic. Do not weaken group orders to hide the balance effect; balance changes need separate owner approval.
5. Keep fog server-generated per recipient. Never expose enemy raw paths or hidden identity.
6. Preserve all generated orders exactly once in march, replay, reconnect and playback.

## Required test matrix

- Attack and Defense fan-out independently, including no-recipient, one-recipient and full five-seat cases.
- Human-only, mixed human/bot, multiple-human and bot-only team rosters.
- Active role, opposite role only, absent/inactive role, and bot planner choosing the other role.
- New order, pending order, pen-lift-locked order, Ready seat and repeated team-wide strokes.
- Exactly one distinct seat-role order per recipient; no duplicate or opposing-team recipient.
- Target semantics, style, clean stroke, side/flank and defensive blocking remain correct.
- No same-fan-out auto-link; independently drawn link behavior remains.
- Correct fog visibility, teammate preview/acknowledgment, XP/wounds and bot behavior.
- Replay, reconnect, pause and playback speed preserve every recipient exactly once.
- Balance simulations for concentrated Attack fan-out and mixed Attack/Defense fan-out.

## Ownership boundary

The visible Ship queue has no team-wide squad-command fan-out ticket. Issue #5 remains the separate Ship-owned Cautious-vs-Bold personality tutorial. This audit does not assign the runtime task to ChatGPT. Runtime ownership, exact path allowlist, test owner and Ship coordination must be recorded in EASEL-2 before implementation.

No Ink-Skirmish runtime files were changed and no runtime tests were run during this audit.