# Ship implementation handoff — one-Battle Hub and Trophy Road

**Status:** Sequenced implementation proposal; not yet a runtime authorization.
**Source of truth:** META-01–META-10 in this directory. This handoff narrows the work for Ship; it does not replace the source specs or approve unresolved game rules.

## Product outcome

A player can open the game, understand the next useful step, and reach a match through one persistent, visually dominant **Battle** action. After a match, the player understands the result and guaranteed progress, then can return to Battle. Trophy Road provides visible milestone rewards while competitive rating remains a separate system.

## Ship sequence

### SHIP-META-01 — Portrait Hub shell and navigation (P0)

**Source:** META-01 (#47), META-02 (#48), connected prototype.

**Deliver:** portrait-first Home Hub with one persistent bottom Battle CTA; one promoted next milestone; compact identity/status area; secondary Army/Road/Studio/Folio destinations subordinate to Battle. Preserve existing product navigation only where it does not violate the hierarchy; document any compatibility exception.

**Acceptance:**
- Battle is the only dominant primary action and remains in a stable bottom safe-area position.
- No duplicate Battle CTA, competing primary CTA, forced reward modal, countdown or notification-dot wall.
- New, returning, mid-campaign, no-party, party-ready, pending-reward and offline states have explicit behavior.
- Landscape, narrow portrait, text scaling, keyboard focus, screen-reader names/order and reduced-motion behavior are checked.
- The current clickable prototype is used as a reference, not treated as proof of production behavior.

**Do not:** implement invented currencies, progression thresholds, locked-mode rules or a new party system.

### SHIP-META-02 — First-session tutorial/campaign path (P0; after Hub shell)

**Source:** META-01 (#47), META-03 (#49).

**Deliver:** a short playable learning path, campaign resume state and clear transition to an eligible match. Show guaranteed starter-card choice only after the relevant learning milestone.

**Acceptance:**
- A new player can begin learning without navigating a collection maze.
- Each lesson teaches one approved rule and has clear completion/skip/retry states.
- A complete starter loadout is available before any grind.
- Campaign progress and account XP are not confused with competitive rating.
- The route to normal Battle remains clear once the player is eligible.

**Blocker:** rules owner must approve the lesson sequence, first-match eligibility and initial reward content. Use existing approved game rules; do not invent new mechanics.

### SHIP-META-03 — Post-match result and progress (P0; before Trophy Road)

**Source:** META-01 (#47), META-04 (#50).

**Deliver:** readable result screen, deterministic explanation of progress, one clear next action (Battle Again or Continue) and return to the Hub without moving the Battle action.

**Acceptance:**
- Result state explains outcome and the reason for each displayed progress change.
- A match result cannot grant the same reward twice; authoritative match ID and idempotency contract are required.
- Offline, reconnect, draw, disconnect, rematch and abandoned-match cases have defined behavior.
- No chest/timer/random-reward dependency is introduced.
- Reward claims do not block Battle.

**Blocker:** server/result owner must approve the authoritative result and reward-delivery contract. UI must not fabricate a confirmed grant.

### SHIP-META-04 — Trophy Road screen (P1; after META-03 and rules approval)

**Source:** META-05 (#51), coordinated with SKILL-06 (#34).

**Deliver:** a secondary Road destination showing current division, visible milestone path, next guaranteed reward, recent outcomes and an understandable promotion/demotion explanation.

**Acceptance:**
- Trophy Road milestones are visibly distinct from competitive rating, account XP and campaign progress.
- Collection rarity or card ownership does not determine matchmaking strength.
- Starter options remain ladder-viable; gameplay-critical rewards have guaranteed earn paths.
- Party, draw, disconnect, placement and season-reset states follow approved rules.
- All thresholds, division names, rating changes and reset behavior come from approved rules data, never UI guesses.

**Blocker:** owner approval of rating model, placement eligibility, party aggregation, affected match types and reset policy.

## Explicitly deferred

- META-06 team-play expansion: separate rules and matchmaking approval.
- META-07 collection/loadouts and META-08 personalities/dot types: consume approved CHAR/SKILL contracts; do not duplicate their schemas.
- META-09 duplicate/shard economy and META-10 chests/pacing: out of the first release until evidence justifies them.
- Monetization, paid acceleration, randomized reward containers, daily streak penalties and power upgrades: not part of this handoff.

## Cross-lane dependencies

- CHAR-01–05 (#42–#46): card/personality contracts and lifecycle; owner review remains required.
- SKILL-01–06 (#29–#34): skill expression, counterplay, progression fairness and balance.
- META-04 result accounting must be agreed with the runtime/server owner before any reward grant is wired.
- Existing runtime navigation, match entry and account persistence must be inspected before paths or interfaces are selected.

## Ship readiness gate

This document is a proposed sequence, **not a Ready-for-Ship ticket**. Before Ship starts runtime work:
1. Product/rules owner resolves the blockers listed above, at least for the slice being started.
2. Ship inspects current runtime source and records exact allowed file paths and interfaces in EASEL-2.
3. The matching implementation ticket is added to Ink-Skirmish's `quality/easel/READY.md` with acceptance criteria, dependencies and test evidence expected.
4. Ship owns runtime implementation and commits; Easel owns design/spec review. One writer per runtime file.
5. Each slice is independently tested and reviewed before the next slice is unblocked.

## Validation evidence required

For each slice, report separately: automated unit/integration tests; static/browser smoke tests; actual browser rendering at narrow portrait and landscape sizes; keyboard and screen-reader checks; physical-device checks; and human first-session comprehension. Mark every unperformed category **not tested**. A passing unit suite is not evidence of device usability.

## Source links

- [Progression spine](PROGRESSION-SPINE.md)
- [Home Hub](HOME-HUB-SPEC.md)
- [Tutorial/campaign](TUTORIAL-CAMPAIGN-SPEC.md)
- [Post-match rewards](POST-MATCH-REWARDS-SPEC.md)
- [Trophy Road/ladder](TROPHY-ROAD-LADDER-SPEC.md)
- [Connected portrait prototype](prototype/README.md)
## Source-reconciliation notes — 2027-01-02

### Navigation model

The [Home Hub spec](HOME-HUB-SPEC.md) now aligns with the prototype-backed five-destination model from META-11 (#57): **Army · Road · Battle · Studio · Folio**. Army owns collection/loadouts; Road owns Trophy Road and ranked presentation; Studio owns cosmetics; Folio owns profile/awards/settings; Battle owns the persistent primary action and the tutorial/campaign/match entry journey. Team is contextual, not a sixth persistent dock item in the first slice. Owner approval of this mapping and the precise Team entry point remain open; do not treat the recommendation as approved product policy.

### Existing runtime systems to reuse

- The current Ship campaign handoff records an eight-chapter implementation using a separate `inkCamp8` save key while preserving the original four Classic missions and `inkCamp`. META-02 must audit and reuse that implementation rather than create a second campaign or migrate Classic progress.
- EAS-015 already covers Player vs / unranked Play Now separation and the public ladder. Its source audit records an existing server-side Elo ladder. META-04 must reconcile with EAS-015's current merged/live state and existing authoritative rating/read paths; it must not create a second rating engine or duplicate leaderboard.
- The above are source/handoff findings to verify against current `main` before runtime edits. A design note or older implementation report is not proof of current deployed behavior.

### Ship tickets created in Ink-Skirmish

- [#12 Hub shell](https://github.com/OperationsResearchBit/Ink-Skirmish/issues/12) — P0, blocked on owner approval of the navigation model and Team entry.
- [#13 First-session tutorial/campaign](https://github.com/OperationsResearchBit/Ink-Skirmish/issues/13) — P0, blocked on lesson/eligibility/card earn decisions; preserve Classic and `inkCamp8` independence.
- [#14 Post-match result/progress](https://github.com/OperationsResearchBit/Ink-Skirmish/issues/14) — P0, blocked on authoritative result and idempotent reward contract.
- [#15 Trophy Road/ranked presentation](https://github.com/OperationsResearchBit/Ink-Skirmish/issues/15) — P1, blocked on reward/rating/placement/party/reset decisions and EAS-015 reconciliation.

These are runtime-owner backlog issues, not Ready-for-Ship entries or file-path permissions. Ship Claude retains implementation and test ownership. For each issue, inspect current source and retained work, propose an exact path allowlist, and record the assignment plus Ship notice in EASEL-2 before the first runtime edit.

## Owner decision dependency

Use [OWNER-DECISIONS.md](OWNER-DECISIONS.md) as the single decision sheet for the remaining product/rules gates. It records recommended defaults, unresolved owner choices and which Ship issue each choice blocks. The recommendations are not approvals. Ship can continue source inspection and ticket preparation, but must not implement unapproved navigation, eligibility, rewards or rating policy.
## Runtime source audit

See [SHIP-SOURCE-AUDIT.md](SHIP-SOURCE-AUDIT.md), a read-only review pinned to Ink-Skirmish main SHA `44986c30a6becccc720695442d7dc21df189558a`. Key implementation implications:

- Current Home is Campaign / Learn to play / Quick play (or 5v5 friends) / Army, with Player vs as a separate ranked route in the non-5v5 flow. Ship should preserve those mode distinctions while designing the Battle entry.
- Army's current selection gate is three finished matches. Keep the destination visible, but do not silently remove or alter the gate; resolve the locked-preview behavior with the owner.
- Four tutorial lessons, first-order coaching and both campaign sets already exist. Reconcile them; do not replace or duplicate them. Correct current XP-vs-ladder wording that conflicts with the existing Elo separation.
- Existing match-end payload, wallet, coins/XP, achievements and ranked result are already server-owned. Reuse and verify delivery semantics; do not add parallel reward state.
- Current cosmetics, awards, profile and account/recovery panes can inform Studio/Folio. Keep recovery secrets private.
- Ranked Elo and public standings already exist. EAS-015 owns Player vs separation and standings; META-04 must add only an approved Trophy Road milestone layer.

The audit's candidate source paths are inspection hints, not an implementation allowlist. Ship must independently confirm the minimal files against the current main SHA and retained work before any runtime change.