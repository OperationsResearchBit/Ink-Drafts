# Official Wiki synchronization tracker

**Task:** WIKI-002  
**Status:** blocked — public page text not yet retrievable for a reliable comparison  
**Owner:** Easel / ChatGPT  
**Scope:** editorial comparison and synchronization planning only; no public Wiki edits are authorized by this tracker.

## Purpose

Keep the Easel source package and the public GitHub Wiki aligned without assuming that a draft page was published unchanged. The public Wiki is the player-facing source; this folder is the editorial working copy and private review record.

## Current source baseline

- Ink-Skirmish main commit inspected for the latest README capture summary: `6e2d578427e2dba380598660acc99d26b3144dc8`.
- Original broad source review baseline: `9172c9792612d0da8e34a6c92eb0e80856ed7bd3`.
- The follow-up review of `orders.js`, `resolve.js` and `rules.js` only revalidated the short capture summary. It did not refresh every page below.
- Public Wiki landing page: https://github.com/OperationsResearchBit/Ink-Skirmish/wiki
- No live page body or confirmed page slug has been recorded in this tracker. The public content must be retrieved before claiming synchronization.

## Page-by-page comparison

| Public article expected | Easel source | Public body fetched? | Source recheck | Disposition |
|---|---|---:|---:|---|
| Home | `Home.md` | No | Pending | Compare navigation, game overview, objective labels and first-match explanation. |
| Getting Started | `Getting-Started.md` | No | Pending | Check current controls, entry points, match start and recovery-code wording. |
| Battle Rules | `Battle-Rules.md` | No | Partial only | Recheck targeting, side calculation, clean strokes, capacity, abilities and result rules. |
| Fog and Information | `Fog-and-Information.md` | No | Pending | Recheck teammate visibility, enemy concealment, hints, hearing and ability reveal. |
| Abilities and Progression | `Abilities-and-Progression.md` | No | Pending | Recheck unlocks, request eligibility, dot records, rewards, awards and recovery guidance. |
| Terrain, Linking and Affinities | `Terrain-Linking-and-Affinities.md` | No | Pending | Recheck thresholds, affinity effects, link conditions and cabin rewards. |
| Multiplayer and Ladder | `Multiplayer-and-Ladder.md` | No | Pending | Recheck room rules, bot fill, rated-match eligibility, rating and tier names. |
| FAQ | `FAQ.md` | No | Pending | Compare each answer against current player-facing behavior and the other articles. |

## Required workflow

1. Retrieve the actual public Wiki page bodies. Record the exact URL and observed page title for each page; do not infer page slugs from draft filenames.
2. If a page cannot be retrieved, record the failure and keep that row blocked. A landing page or search snippet is not evidence of article contents.
3. Compare public text with its Easel source. Classify each difference as wording-only, stale/incorrect mechanic, missing content, navigation/link issue, or private/internal content leak.
4. Recheck every source-sensitive statement against current Ink-Skirmish main before proposing a correction. Use the narrowest relevant source modules and record the commit SHA and functions inspected.
5. Keep `EDITORIAL-ACCURACY.md` and this tracker private. Never copy internal source notes, speculative features or unapproved roadmap content into player articles.
6. Prepare a page-specific proposed diff in Easel first. Public Wiki edits require a separate explicit publish action and should be made only after the owner-approved editorial review.
7. After publication, fetch the public page again and record the exact page URL, revision/commit evidence if available, and verified result.

## Acceptance criteria

- [ ] Every expected public article has an exact, retrievable URL and page body, or a documented retrieval blocker.
- [ ] Each article has a source recheck appropriate to its content and a recorded source commit.
- [ ] Differences and proposed corrections are recorded page by page.
- [ ] Internal editorial notes remain private.
- [ ] No article is marked synchronized without a post-publication read-back.
- [ ] No README or runtime files are changed as part of this task.

## Current blocker

The GitHub Wiki is known to exist, but the available repository file reads in this pass exposed the Easel source package and not the public Wiki page bodies. Therefore no page-by-page comparison, public edit, or synchronization claim has been made. Resume once the public page content can be fetched reliably.

## Local draft-package check — 2026-12-31

A separate local structure review is recorded in [WIKI-DRAFT-STRUCTURE-REVIEW.md](WIKI-DRAFT-STRUCTURE-REVIEW.md). All eight expected player draft files are present; Home navigation and the reviewed cross-links target files in the package; internal editorial notes are distinguished from player articles. This is only a local package check. It does not resolve the public-page retrieval blocker, confirm live Wiki slugs, or refresh the detailed mechanics on every page.

**Review commit:** `0a164e9fdf477c28803ff28c7327e8079816aa36`.
