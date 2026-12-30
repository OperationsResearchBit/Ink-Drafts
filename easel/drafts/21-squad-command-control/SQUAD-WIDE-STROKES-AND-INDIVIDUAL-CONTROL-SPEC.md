# Squad-wide strokes and individual squad command — design and implementation handoff

> **Phase 1 clarification (2026-12-30):** team-wide same-team Attack/Defense fan-out is the owner-confirmed scope. The final section “Phase 1 recipient model — current-source correction” supersedes earlier wording that treated Units Selection as the server-authoritative recipient roster.


**Status:** Proposed architecture; owner approval required for command semantics and Ship coordination required before runtime work.

## Product direction

Build two command layers, in this order:

1. **Role-wide squad stroke (default):** one Attack stroke distributes an order to every friendly squad/unit assigned to Attack/Attacker in Units Selection; one Defense stroke distributes an order to every friendly squad/unit assigned to Defense/Defender/Guard in Units Selection.
2. **Individual / selected-squad mode (opt-in):** tap one or more friendly squad dots, then draw a route to override the distributed order for only those selected squads.

A squad-wide command must be just as powerful as an individual order. It must preserve the full command vocabulary: target, approach/side, movement style, and later formation / behavior parameters. It is not a weak auto-follow shortcut.

## Command semantics

### Default squad-wide mode
- Attack stroke distributes an Attack order to every eligible friendly unit in the Units Selection Attack/Attacker role pool.
- Defense stroke distributes a Defense order to every eligible friendly unit in the Units Selection Defense/Defender/Guard role pool.
- Units Selection determines membership. Switching the active stroke tool chooses the corresponding preassigned pool; drawing does not reassign units.
- Phase 1 does not require tapping battlefield tokens. Individual/multi-select is a later opt-in override layer.
- The role pools are separate; Attack strokes never reach Defense-assigned units and Defense strokes never reach Attack-assigned units.
- The recipient set means the friendly role-assigned pool, not an automatic blanket overwrite of every seat on the same team. The project owner must confirm whether the role pool crosses human-seat boundaries; once its authoritative membership is defined, every member of that friendly pool receives the corresponding stroke.
- Current Units Selection source stores one selected unit type/index per role in client localStorage (`inkArmy`); it does not yet expose a server-authoritative list of individual squad IDs. Runtime implementation must map the selected role pools to canonical server-owned squad identities. Do not trust localStorage or client-supplied IDs as the authority.
- Derive target and tactical meaning using canonical rules, then create an order record for each squad with stable identity.
- Personality may change execution style, but not the shared command intent.
- Preview shows recipient count and which squads are assigned.

### Individual / multi-select mode
- Tap a friendly squad token to select it. Tap additional friendly tokens to add them to a multi-selection.
- Provide explicit deselect and clear-selection actions.
- Draw an order to affect only the selected set.
- Individual orders are overrides of the current squad-wide order, not a separate command system.
- A later global stroke must not silently erase individual overrides. Retain them and show their count; provide an explicit “apply to all / clear overrides” action.
- If selection is empty, a stroke uses squad-wide mode. Never silently reinterpret a missed tap as an individual order.

### Independent routes and formations
- Selected squads can receive distinct routes and objectives.
- Multi-selected squads can receive a shared route or destination while retaining individual IDs.
- Formation is a movement / spacing parameter: tight, spread, or paired.
- Formation must not change target, objective ownership, or attack/defense role.
- Reuse existing pair-link semantics where possible; do not create a second pair mechanic.

### Targeting vocabulary
Support these once the resolver can validate them:
- **Hunt:** pursue a selected visible enemy squad.
- **Intercept:** cut off an enemy route / approach.
- **Defend:** protect an objective or hold a selected defensive line.

Do not expose commands the server cannot resolve deterministically. Do not leak hidden enemy position or route data to clients.

## Personality model

Personality changes how a squad executes an order, not whether it obeys the order. Every personality must be useful and balanced under both global and individual commands.

| Personality | Execution tendency | Team interaction |
|---|---|---|
| Leader | Takes initiative, advances early, creates a route others can follow | Rally point / leads a paired push |
| Follower | Maintains cohesion and follows a leader or group route | Supports, pairs, avoids unnecessary separation |
| Aggressive | Prefers direct engagement and faster commitment | Presses openings, accepts greater exposure |
| Cautious | Preserves spacing, avoids unsupported engagement, prefers safer approaches | Screens, reinforces, holds when route becomes dangerous |

Rules:
- Traits must be inspectable and legible, not hidden random penalties.
- No personality ignores a valid player order or silently changes its target.
- Global and individual orders carry the same intent and tactical parameters; personality modifies execution within bounded rules.
- Leadership must be contextual and limited; followers need deterministic leader selection and reassignment.
- Cautious behavior must be proactive and useful, not simply slow or passive.
- Aggressive behavior must not become a free strength multiplier.
- Show interactions such as following, leading, supporting, screening, pairing, or holding.
- Preserve deterministic replay using stable match seed, squad identity and match state, not wall-clock randomness.

## Runtime architecture required

Units Selection currently defines the Attack/Attacker and Defense/Defender unit-type roles in docs/units/army-data.js, docs/units/army-fields.js and docs/units/army-shelf.js. The current client stroke code in docs/game/tap.js replaces the previous order of the active role (tool) and pushes one pen object. docs/game/paths.js sends one order payload with tx({t:'order', k, pts, style, done}). The current server resolver in server/lib/rules.js flattens seat.orders as one order per role; server/lib/link.js likewise assumes one attack order per seat. Therefore this is an end-to-end change, not a drawing-loop tweak.

Conceptual order record (exact wire shape belongs to Ship review):

    {
      squadId: "stable-id",
      role: "atk" | "def",
      scope: "all" | "selected",
      route: [[x, y], ...],
      target: { kind: "spot" | "squad", id: "..." },
      intent: "attack" | "defend" | "hunt" | "intercept",
      formation: "tight" | "spread" | "paired",
      style: "charge" | "sneak" | "loop" | null,
      override: false
    }

Do not assume current NAMES are permanent unique squad IDs. Confirm the actual army / dot identity lifecycle before using them as keys.

Required layers:
1. Client input distinguishes Attack-role-wide and Defense-role-wide strokes; Units Selection supplies the role assignment. Later selected-squad overrides remain a separate layer.
2. Client preview shows recipients, routes, selection and override state.
3. Wire protocol sends stable squad IDs and validated command intent.
4. Server validates ownership, membership, order count, route bounds, target visibility / legality, and role.
5. Resolver executes each squad order while preserving existing spot/side/crossing/clean-stroke behavior where compatible.
6. Bot / teammate orders migrate to the same per-squad representation.
7. Replay / serialization stores all squad orders and deterministic personality decisions.
8. UI / accessibility communicates selection, assignment, personality and formation without relying on color alone.

## Migration and compatibility

- Preserve atk / def stroke vocabulary and current attack-tip / defense-midpoint target semantics as the first migration baseline.
- Preserve clean-stroke calculation, side / flank rules, defender blocking, rally / guard / splash abilities, and current link pairing unless separately approved.
- Normalize old single-order clients at the server boundary or explicitly bump the protocol version. Do not silently break older clients.
- Enforce per-player order limits. Global stroke fan-out should be server-derived rather than trusting arbitrary client squad IDs.
- Keep server authority over squad identities and hidden information.

## Phased delivery

### Phase 1 — squad-wide stroke fan-out
- One attack stroke creates an order for every eligible friendly attacker.
- One defense stroke creates an order for every eligible friendly defender.
- Each generated order preserves stroke intent, target, route/style parameters and squad identity.
- Preview indicates recipient count and distribution.
- Bots / teammates use normalized per-squad records.
- Tests cover 1, 2, 3+ squads; both roles; missing / inactive squad; route edges; clean / unclean paths; and order replacement.

### Phase 2 — optional individual and multi-selection
- Optional tap-to-select one or more individual squads; explicit clear selection. This is not the Phase 1 recipient definition.
- Selected stroke affects only selected squads.
- Show override badges and recipient count.
- Support independent routes and objectives.
- Add selection, serialization and replay tests.

### Phase 3 — formations and target intents
- Tight / spread / paired formation.
- Hunt / intercept / defend target intents with server-side legality.
- Test hidden-information boundaries, route conflicts and balance.

### Phase 4 — personality and team behavior
- Stable personality traits and deterministic behavior.
- Leadership / follower cohesion and reassignment.
- Aggressive pressure and cautious screening / support.
- Personality operates identically under global and individual orders.
- Replay parity and counterplay tests.

## Acceptance criteria

- A single attack stroke mechanically and visibly commands every eligible friendly attacker.
- A single defense stroke mechanically and visibly commands every eligible friendly defender.
- Global commands have the same command strength and available intent parameters as individual commands.
- No squad is silently omitted; ineligible squads are explained in preview / result.
- Individual and multi-selected strokes affect exactly the selected squads.
- Squad-wide and individual orders coexist with clear override semantics.
- Personality creates readable differences without disobeying player intent.
- Leader / follower / aggressive / cautious interactions are deterministic, balanced and visible.
- Replay, pause, speed changes, reconnect and serialization preserve orders and behavior.
- No hidden enemy information is exposed through targeting previews or client state.
- Keyboard and touch can select, multi-select, issue and cancel orders; touch sizing and focus requirements are met.
- Server validation and resolver tests pass; browser evidence covers 320px and 390px portrait plus landscape.

## Coordination / ownership

The current Easel register identifies Ink Skirmish issue #5 (“Cautious vs. bold units on the same route”) as Ship Claude-owned. This larger command architecture includes personality but must not overwrite or duplicate that task. Ship should retain issue #5 and confirm whether it can be extended to the personality phase. The squad-wide / per-squad order model is a separate cross-cutting runtime project and needs explicit owner / file-level assignment before implementation.

Relevant inspected sources:
- docs/game/tap.js: active-role stroke creation and replacement.
- docs/game/paths.js: single order send and stroke style derivation.
- docs/game/strokes.js: plan / battle drawing and previews.
- docs/game/pick.js: screen-to-sheet pointer coordinate conversion.
- server/lib/rules.js: one order per role per seat; attack / defense resolution.
- server/lib/link.js: current pair linking assumes one attack order per seat.
- server/lib/clean.js: canonical clean-stroke calculation.
- server/lib/config.js: current spot and squad name constants.

**Evidence boundary:** source-grounded design handoff only. No runtime files were changed and no browser/device test was run.


---

## Phase 1 recipient model — current-source correction (2026-12-30)

This section supersedes earlier wording that described Units Selection as a server-authoritative list of squad recipients or left the Attack/Defense team boundary undecided.

### Owner-confirmed team scope

- One Attack stroke commands every eligible friendly Attack-role squad on the issuing team.
- One Defense stroke commands every eligible friendly Defense-role squad on that team.
- The fan-out includes eligible human and bot seats where that role is active. It never includes the opposing team.
- Attack and Defense remain separate; a stroke affects only its matching role.
- Phase 1 uses no battlefield tap-selection. Individual and multi-select commands remain later opt-in features.

### What the live Units Selection currently means

The Army UI stores an Attack and Defense unit-type index in browser localStorage. The source labels this choice “Looks only”; it does not send a server-authoritative list of recipient squad IDs. The match has five seats per team, with per-seat role-keyed order storage. Bots currently choose one role order per seat at match start. The server must derive eligible recipients from authoritative match/seat role membership, not localStorage, and must not assume every bot seat has both roles active.

For Phase 1, use **match seat + role** as the per-match recipient key. Write an independent order record for each eligible recipient. Do not invent persistent squad IDs that the current resolver and wallet history do not have. A later individual-dot feature may require a separate identity model.

### Order precedence proposal — owner approval required before runtime

The current handler blocks a seat after Ready and blocks replacement of a role order after that role is locked. A team-wide command needs an explicit cross-seat precedence rule.

Recommended behavior for review: the latest team-wide stroke replaces pending orders for the matching role on same-team seats that have not pressed Ready; Ready seats remain immutable. The server returns applied/skipped counts and reasons. This recommendation is not an approved gameplay rule.

### Resolver constraints

- Preserve per-seat/per-role order records so the existing resolver, march messages, wallet progression and result history identify recipients.
- Bots receive the group order only when their server-owned active role matches; do not silently create a second bot role.
- Identical paths from one fan-out must not trigger link.pairs as though they were independently drawn linked strokes.
- Test the additional same-target Attack orders under existing combat rules; do not weaken group orders to hide the balance effect.
- Generate fog and teammate confirmation from server-side recipient decisions; never expose enemy IDs, paths or hidden information.

See [Phase 1 team-wide fan-out source reconciliation](PHASE-1-TEAM-WIDE-FANOUT-SOURCE-RECONCILIATION.md) for exact source contracts and test matrix.