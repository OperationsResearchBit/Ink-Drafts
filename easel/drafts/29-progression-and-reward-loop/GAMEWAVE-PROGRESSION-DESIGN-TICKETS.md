# GameWave progression, collection and reward-loop design tickets

**Prepared:** 2026-12-31  
**Reference:** Owner-supplied design-element table covering main-screen layout, level-by-level climb, card upgrading and reward pacing.  
**Status:** Easel design tickets for Ink Skirmish / GameWave concept adaptation. Industry terms are reference patterns, not instructions to copy another game's UI, economy or monetization.

## Design intent

Translate four familiar mobile-game patterns into an Ink Skirmish progression experience:

1. Bottom navigation that is easy to use one-handed in portrait.
2. A visible climb through levels, milestones and unlock gates.
3. A duplicate/shard upgrade loop that makes collection growth understandable.
4. A paced reward system that supports return play without coercive timers or opaque paid randomness.

**Product guardrails:** progression must remain understandable; spending must be optional; reward odds and costs must be disclosed before purchase; no misleading scarcity, hidden odds, pay-to-win advantage, or punishment for missing a daily check-in. Any paid economy, premium currency, randomized paid reward, or real-money purchase requires explicit owner approval and legal/platform review before implementation.

## GW-12 — Main-screen bottom-navigation hub

**Industry reference:** Bottom-nav hub / Clash-style mobile UI  
**Priority:** P1  
**Owner:** Easel design; Ship runtime

**Problem:** Players need a persistent, thumb-reachable way to move between the core game destinations without losing the battlefield identity or crowding the portrait screen.

**Design task:**
- Define a compact bottom navigation with a small number of primary destinations (proposed: Battle, Progress, Collection, Rewards, Profile; validate labels and count with the owner).
- Give the current destination a clear selected state and accessible text label; do not rely on icon color alone.
- Reserve the central/primary action for entering or resuming a match where appropriate.
- Account for device safe areas, small screens, keyboard/screen-reader navigation and landscape behavior.
- Define notification badges only for meaningful, actionable events; avoid persistent red-dot pressure.
- Keep the nav separate from in-match planning controls so it cannot accidentally interrupt an active match.

**Acceptance criteria:**
- Primary destinations are reachable with one thumb in portrait at 320×568 and 390×844.
- Every icon has a visible or accessible label and a clear selected state.
- The nav does not cover game content, match controls or device safe-area regions.
- Active-match navigation has a defined confirmation/resume behavior and does not silently discard orders.
- A prototype includes empty, notification and selected-tab states.

**Open decisions:** Confirm destination names/count, whether Battle is the default landing screen, and which tabs are available before/after onboarding.

## GW-13 — Level-by-level climb and unlock road

**Industry reference:** Trophy Road / ranked ladder  
**Priority:** P1  
**Owner:** Easel design; Ship runtime

**Problem:** Players need to see what progress means, what they have earned, and what the next milestone unlocks. A trophy-style climb must not blur account progression, commander rank, match score and competitive rating into one ambiguous number.

**Design task:**
- Design a vertical or stepped progression road with current position, next milestone, completed rewards and future unlock previews.
- Distinguish player level/XP, commander rank, trophy/ladder rating, chapter progression and match score wherever more than one exists.
- Show unlock requirements in plain language and identify whether progress is earned through play, achievements, collection or another verified source.
- Include a clear state for locked, available-to-claim, claimed, and currently equipped/unlocked content.
- Avoid making future rewards look guaranteed when they are conditional or randomized.

**Acceptance criteria:**
- A player can identify their current progression track, current position and next milestone at a glance.
- Each milestone states its exact requirement and reward type.
- Locked rewards show the condition needed to unlock them; unavailable or unimplemented rewards are not presented as live.
- Competitive rank and account/commander level are visually and textually distinct.
- The road supports first-time, mid-progression, max-level and season-reset states if seasons are approved.
- No progression value or unlock condition is invented for the mockup; sample data is labelled illustrative.

**Open decisions:** Define whether the climb is XP-based, trophy-based, chapter-based or multiple separate tracks; confirm reset rules, season cadence and reward ownership.

## GW-14 — Card collection and duplicate-to-upgrade economy

**Industry reference:** Duplicate-card / shard meta  
**Priority:** P1  
**Owner:** Easel design; Ship runtime; owner approval required for economy rules

**Problem:** Duplicate items can create a satisfying collection and upgrade loop, but players must understand what a duplicate becomes, how many are required, what an upgrade changes, and whether the system creates unfair power or monetization pressure.

**Design task:**
- Define the collection card anatomy: name, role/type, rarity if approved, current level, upgrade effect and acquisition source.
- Design a transparent duplicate conversion: duplicate copy, shard/material, or direct progress toward a specific upgrade. Do not mix these models in one UI without clear explanation.
- Show current amount, required amount, progress-to-upgrade and any currency/material cost before confirmation.
- Show the exact gameplay effect of an upgrade and whether it changes balance, matchmaking or competitive eligibility.
- Provide a safe overflow/maximum-level behavior so excess duplicates are not silently wasted.
- Include a collection view, card detail view, upgrade confirmation and upgrade-complete state.

**Acceptance criteria:**
- Players can tell whether they own a card, a duplicate, shards or upgrade materials.
- Upgrade requirements and costs are visible before the player commits.
- The confirmation screen states the exact before/after level and gameplay effect.
- Duplicate conversion and overflow behavior are deterministic and documented.
- No card can be upgraded accidentally by a single ambiguous tap.
- Competitive fairness is addressed: paid acquisition must not create an unapproved direct competitive advantage.
- The design works with zero duplicates, partial progress, enough materials, max level and overflow cases.

**Open decisions:** Confirm whether Ink Skirmish uses cards at all, what a card represents, whether duplicates convert to shards, upgrade caps, progression effects and economy sources. This ticket does not approve loot purchases, premium currency or card power changes.

## GW-15 — Reward pacing, chests and return-play schedule

**Industry reference:** Gacha chest / loot-box timer  
**Priority:** P2  
**Owner:** Easel design; owner approval required for randomized or paid rewards

**Problem:** Reward pacing can give players clear short- and long-term goals, but timers and randomized rewards can become confusing or coercive if availability, contents or expiry are unclear.

**Design task:**
- Explore a transparent reward schedule with earned match rewards, milestone rewards and optional timed free rewards as distinct categories.
- If chests are used, show unlock duration, queue capacity, current timer, claim state and exact contents/odds before opening where rewards are randomized.
- Prefer deterministic reward tracks or disclosed reward pools; never imply a guaranteed item when the outcome is random.
- Ensure missed days do not erase earned progress or impose a catch-up penalty.
- Avoid streak-loss pressure, fake urgency, forced notifications and timers designed to block ordinary play.
- Define how rewards behave offline, after app restart, when a timer completes while the app is closed, and when inventory is full.
- Keep paid randomized rewards out of the default concept unless separately approved.

**Acceptance criteria:**
- Players can distinguish earned rewards, free timed rewards, milestone rewards and any paid offer.
- Timer start, duration, completion and claim behavior are explicit and consistent across restart/offline states.
- Reward contents and probabilities are disclosed before any randomized opening; if no random reward exists, the UI does not use misleading gacha language.
- A missed daily visit does not remove previously earned rewards or reset unrelated progression.
- No timer blocks entry to a match or core game functionality.
- Free and paid paths, if both approved, are clearly labelled and never conflated.
- Accessibility review covers countdown announcements, reduced motion and non-color status cues.

**Open decisions:** Decide whether chests exist, whether rewards are deterministic or randomized, whether any paid offer is contemplated, timer durations, queue limits, duplicate overflow and offline timer authority. No monetization or randomized paid reward is approved by this ticket.

## Cross-ticket flow and design dependencies

Recommended player journey:
1. **Hub:** bottom navigation makes Battle, Progress, Collection and Rewards discoverable.
2. **Climb:** the progression road explains the next meaningful milestone.
3. **Collect:** a reward adds a card/item or a clearly labelled material.
4. **Upgrade:** the collection shows duplicate/shard progress and an explicit upgrade confirmation.
5. **Return:** the reward area communicates earned and available rewards without penalizing absence.

Before runtime work, Ship should map each proposed screen to existing account, progression, inventory and reward data. Missing data models, persistence, server authority and economy rules must be raised as separate implementation/product decisions rather than inferred from the visual reference.

## Ownership and evidence

Easel owns these design tickets and acceptance criteria. Ship Claude retains runtime implementation and testing unless the project owner explicitly assigns exact runtime paths in `EASEL-2.md`.

No runtime paths are assigned by this pack. No Ink-Skirmish runtime files changed. No tests, browser/device checks or player research were performed. All sample content and layouts are concept proposals, not approved production systems.
