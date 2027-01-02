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