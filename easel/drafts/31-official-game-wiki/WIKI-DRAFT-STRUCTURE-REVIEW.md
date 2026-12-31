# Wiki draft structure and editorial consistency review

**Review date:** 2026-12-31  
**Scope:** local Easel draft package only  
**Status:** local structure pass; not a public Wiki verification and not a fresh full mechanics audit.

## Files present

The package contains all eight player-facing draft pages listed by its package index:

- `Home.md`
- `Getting-Started.md`
- `Battle-Rules.md`
- `Fog-and-Information.md`
- `Abilities-and-Progression.md`
- `Terrain-Linking-and-Affinities.md`
- `Multiplayer-and-Ladder.md`
- `FAQ.md`

The internal `EDITORIAL-ACCURACY.md`, package `README.md` and this review are maintenance documents, not player pages.

## Navigation and cross-reference checks

- Home links to all seven supporting player articles.
- Getting Started links to Battle Rules and Fog and Information.
- Battle Rules links to Abilities and Progression.
- FAQ links to Battle Rules and Fog and Information.
- The internal package index lists all eight player pages and separately labels Editorial Accuracy Notes as private.
- Draft links use the local `.md` filenames. Before publication, convert them to actual Wiki page links only after confirming the public page slugs.

No missing local target was identified in the page navigation reviewed.

## Editorial consistency notes

1. **Terminology:** The pages consistently distinguish Attack, Defense, objective, approach side, defender capacity, commander ability and dot rank. Preserve these terms rather than switching casually to squad/unit terminology where the mechanics are dot/order based.
2. **Order count:** The FAQ and Battle Rules both describe one Attack and one Defense order per player per match. Keep this phrasing consistent when editing.
3. **Veteran wording:** The FAQ and progression page agree that veteran status is a record/presentation cue, not base capture strength.
4. **Fog phases:** Getting Started and Fog and Information distinguish planning visibility from march cues and post-lock ability presentation.
5. **Recovery code safety:** Getting Started, progression and FAQ all warn that the recovery code is private. Keep that warning prominent and never include real codes or examples that look like credentials.
6. **Source-sensitive claims:** The detailed numerical and conditional claims in Battle Rules, Progression, Terrain/Linking and Multiplayer/Ladder remain subject to page-specific source refresh. The targeted README capture recheck did not revalidate those topics.

## Issues not resolved by this local review

- Whether the public Wiki contains these same eight pages.
- Whether public titles, page slugs and navigation match the draft filenames.
- Whether public pages contain edits not represented in the Easel package.
- Whether all balance-sensitive values remain current in the live game.
- Whether player-facing instructions match current mobile/browser UI affordances.

These require retrieval of the public page bodies and a fresh source check. Do not mark WIKI-002 complete based on this local review.

## Acceptance result

- [x] Eight expected player draft files are present.
- [x] Home navigation targets the seven supporting draft pages.
- [x] The reviewed cross-links point to draft pages listed in the package.
- [x] Private editorial notes are distinguished from player-facing content.
- [ ] Public Wiki pages retrieved and compared.
- [ ] Page-specific mechanics refreshed against current main.
- [ ] Public corrections published and read back, if required.

