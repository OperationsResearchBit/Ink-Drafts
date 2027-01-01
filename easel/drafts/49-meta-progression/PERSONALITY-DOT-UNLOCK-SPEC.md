# META-08 — Personality and dot-type gameplay unlocks

**Status:** Design draft v1.0 — owner/rules review required  
**Ticket:** [Ink-Drafts #54](https://github.com/OperationsResearchBit/Ink-Drafts/issues/54)  
**Depends on:** META-01 (#47), CHAR-01 (#42), CHAR-03 (#44), SKILL #29–#34

## Product purpose

Personalities and dot types are long-term identity unlocks. They should make a player's collection feel authored and recognizable while preserving fair match outcomes. Each unlock must have a clear gameplay or presentation purpose; do not pad the catalog with near-identical names and icons.

## Personality model

A personality is a fictional game-character identity with:
- a distinct name, short voice/description and visual motif;
- a small, bounded set of approved traits;
- any explicitly approved game-only modifier or card compatibility;
- a clear explanation of what changes and what stays the same.

Personality must not imply real-world temperament, military role, occupational suitability or player capability. Avoid stereotypes and trait labels that judge the player. Personality selection should be reversible and previewable.

## Dot-type model

A dot type is a distinct game token identity or play-style expression. Its purpose must be explicit: visual readability, alternate interaction pattern or approved horizontal game choice. It cannot be a strict numerical upgrade or a disguised rarity tier. Distinguish dot type from personality and skill card in the UI.

If dot types affect game rules, each needs a documented trade-off and counterplay, approved by the rules owner and covered by balance tests. If they are presentation-only, say so plainly and do not imply competitive advantage.

## Unlock sequence

- Provide a complete starter personality and starter dot type at first launch.
- First additional personality is a guaranteed campaign milestone.
- First additional dot type is a guaranteed later campaign or Trophy Road milestone.
- Further options come from known campaign, ladder or mastery milestones.
- Show the exact earn path and allow preview before unlock.
- A player can defer selection; earned choices remain available.
- No option is exclusive to paid purchase, random chest or limited-time event.

All thresholds and catalog sizes remain provisional.

## Catalog quality bar

Every proposed personality/dot type must pass:
1. **Distinctiveness:** meaningful identity or choice, not a renamed clone.
2. **Readability:** recognizable at small token size and with color-independent cues.
3. **Fairness:** no uncounterable or strictly superior option.
4. **Explainability:** one-sentence effect/identity summary.
5. **Source alignment:** IDs, traits and modifiers match CHAR catalogs and approved SKILL rules.

Prefer a small set of memorable options over a large generic list.

## UI states

Show locked, earned, selected, preview and unavailable states. Locked items display a concrete earn path. Selected items are clearly identified in the pre-match/loadout view. Do not use misleading “legendary” scarcity labels or countdowns.

## Validation

Check visual distinction at actual game-token scale, color-blind accessibility, name comprehension, trait/rank interactions and match balance. Test that changing identity does not corrupt card ownership or loadout state. No catalog implementation or visual test is claimed.

## Open decisions

- Are dot types presentation-only or rules-affecting?
- Does personality change only trait/card rank compatibility, or also public match presentation?
- Can personality and dot type be changed freely between matches?
- Which first unlock milestone best supports the tutorial/campaign journey?

## Acceptance checklist

- [x] Personality and dot-type purposes are distinguished.
- [x] Guaranteed gameplay unlock paths are specified.
- [x] Fairness, accessibility and anti-filler quality bar defined.
- [x] CHAR/SKILL dependencies explicit.
- [ ] Approve catalog size and whether dot types affect rules.
- [ ] Validate readability and player understanding in match context.
