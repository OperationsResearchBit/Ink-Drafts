# META-07 — Skill-card collection and ladder loadouts

**Status:** Design draft v1.0 — owner/rules review required  
**Ticket:** [Ink-Drafts #53](https://github.com/OperationsResearchBit/Ink-Drafts/issues/53)  
**Depends on:** META-01 (#47), META-03 (#49), CHAR-02 (#43), CHAR-04 (#45), SKILL #29–#34

## Collection purpose

Skill cards should let players express different decisions and learn the game's strategic vocabulary. Collection depth must not become a numerical arms race. A new player should be able to enter the ladder with a complete starter loadout; earned cards broaden choices, not eligibility.

## Ownership and acquisition

- Every card has a stable ID, clear category, effect description, timing/use window, cost and duration where relevant.
- The collection records owned/unowned state and the source of each unlock.
- Starter cards are granted directly and permanently.
- Tutorial and campaign milestones grant known cards or a choice from a curated set.
- Ladder and mastery milestones may grant additional cards through guaranteed paths.
- Random drops must not be the only route to a gameplay-relevant card.
- Unchosen starter cards remain earnable later.

Card IDs, effect values, rank caps and rarity labels must come from the CHAR catalog and approved rules, not be invented by the collection UI.

## Loadout design

- A loadout has a named preset, an explicit size limit and known card IDs.
- Show a readable summary of the loadout's play pattern, not a vague power score.
- Validate duplicate rules and compatibility against the approved resolver.
- Let players save multiple presets only if the core game supports switching them without confusion.
- Provide a starter/default preset that is always legal.
- Before ranked queue, explain any invalid loadout and offer a safe correction.
- Do not silently auto-replace a card or change the player's selected loadout.

## Card detail and compare

Every card detail should answer:
1. What does it do?
2. When can it be played or triggered?
3. What does it cost?
4. How long does it last and how does it end?
5. What is its counterplay or trade-off?
6. Is it owned, equipped or currently unavailable?

Compare cards by effect and timing, not by an opaque overall “power” score. Show interactions only when validated by SKILL synergy rules.

## Progression and competitive fairness

- All cards have a guaranteed gameplay acquisition route.
- Do not sell cards, card packs or competitive advantage for money.
- Avoid rarity-based stat scaling.
- Upgrades, if ever allowed, must be horizontal or tightly bounded and independently tested.
- Starter cards remain relevant at advanced levels through viable counterplay and sidegrade choices.
- Collection completion is not required for ranked eligibility.
- Duplicate handling is deferred to META-09; until approved, the acquisition system should prevent duplicates or provide an explicitly documented no-loss fallback.

## Dependencies and data contracts

Consume validated card definitions and immutable catalogs from CHAR-02. Consume effective rank/loadout validation from CHAR-03 and the atomic lifecycle contract from CHAR-04. Use SKILL tickets for counterplay, synergy, progression fairness and balance. Do not duplicate card schema or resolver behavior in this document.

## UX states

Empty/starting collection, new card reveal, owned card, unowned card with earn path, equipped card, card unavailable due to a rule, invalid loadout and offline inventory are all required. A reward reveal should link to card detail but never block Battle Again.

## Validation

Test starter loadout legality, every acquisition path, unchosen-card earn path, invalid IDs, duplicate entries, card removal, rank changes and loadout changes before queue. Use balance tests to ensure no card becomes mandatory and no small set dominates all viable builds. No collection simulation or playtest is claimed.

## Open decisions

- What is the loadout size and are there category limits?
- Are cards single-use, passive, reaction or a mix (per CHAR schema)?
- Can a player own multiple copies at all?
- How are cards unlocked in private/friendly modes?
- Is there a mastery track per card, and what does it award?

## Acceptance checklist

- [x] Collection, acquisition, loadout and detail contracts defined.
- [x] Starter loadout and guaranteed earn paths protected.
- [x] Competitive fairness and CHAR/SKILL dependencies explicit.
- [x] Duplicate economy deferred rather than guessed.
- [ ] Approve card schema and loadout limits.
- [ ] Validate collection comprehension and ladder balance.
