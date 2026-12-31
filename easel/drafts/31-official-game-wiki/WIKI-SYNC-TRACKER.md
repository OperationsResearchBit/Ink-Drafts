# Official Wiki synchronization tracker

**Task:** WIKI-002  
**Status:** active handoff — Grok owns public-page retrieval and scoped Wiki edits; Easel / ChatGPT owns source-grounded drafts, source checks and coordination.  
**Public-page driver:** Grok  
**Draft and source-review owner:** Easel / ChatGPT  
**Scope:** compare and synchronize the public player articles against the Easel source package. ChatGPT does not edit public Wiki pages directly.

## Purpose

Keep the Easel source package and the public GitHub Wiki aligned without assuming that a draft page was published unchanged. The public Wiki is the player-facing source; this folder is the editorial working copy and private review record.

## Current source baseline

- Current Ink-Skirmish `main` head fetched for this handoff: `352739a42ac0d7ab99182209d663204b05fa979e` (documentation-only head commit).
- Original broad source review baseline: `9172c9792612d0da8e34a6c92eb0e80856ed7bd3`.
- Battle Rules received a fresh targeted source review on 2026-12-31 against current `orders.js`, `resolve.js`, `rules.js`, `clean.js`, `config.js`, `link.js`, `war.js`, `strategy/affinity.js` and `docs/game/paths.js`. Other player articles have not been fully refreshed by this pass.
- Public Wiki landing page: https://github.com/OperationsResearchBit/Ink-Skirmish/wiki
- No live page body or confirmed page slug has been recorded in this tracker. The public content must be retrieved before claiming synchronization.

## Page-by-page comparison

| Public article expected | Easel source | Public body fetched? | Source recheck | Disposition |
|---|---|---:|---:|---|
| Home | `Home.md` | No | Pending | Compare navigation, game overview, objective labels and first-match explanation. |
| Getting Started | `Getting-Started.md` | No | Pending | Check current controls, entry points, match start and recovery-code wording. |
| Battle Rules | `Battle-Rules.md` | No — Grok pending | Refreshed 2026-12-31 for order storage, targeting, sides, clean strokes, capacity, abilities, styles, terrain/link pace and simultaneous capture vs sequential radio | Compare exact live body; apply only the WIKI-003 terminology/clarity edits if still needed. |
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
6. Prepare a page-specific proposed diff in Easel first. Grok may make public edits only within an explicitly scoped page handoff after comparing the live body; other articles require their own scoped handoff.
7. After publication, fetch the public page again and record the exact page URL, revision/commit evidence if available, and verified result.

## Acceptance criteria

- [ ] Every expected public article has an exact, retrievable URL and page body, or a documented retrieval blocker.
- [ ] Each article has a source recheck appropriate to its content and a recorded source commit.
- [ ] Differences and proposed corrections are recorded page by page.
- [ ] Internal editorial notes remain private.
- [ ] No article is marked synchronized without a post-publication read-back.
- [ ] No README or runtime files are changed as part of this task.

## Current blocker

The GitHub Wiki is known to exist, but ChatGPT's current GitHub file reader did not expose public Wiki page bodies. This is now assigned to Grok as the public-page driver. Until Grok records the exact article URLs, compares the live bodies and performs post-edit read-back, no page-by-page synchronization claim is made.

## Local draft-package check — 2026-12-31

A separate local structure review is recorded in [WIKI-DRAFT-STRUCTURE-REVIEW.md](WIKI-DRAFT-STRUCTURE-REVIEW.md). All eight expected player draft files are present; Home navigation and the reviewed cross-links target files in the package; internal editorial notes are distinguished from player articles. This is only a local package check. It does not resolve the public-page retrieval blocker, confirm live Wiki slugs, or refresh the detailed mechanics on every page.

**Review commit:** `0a164e9fdf477c28803ff28c7327e8079816aa36`.


## WIKI-003 — Battle Rules article source refresh and Grok edit handoff — 2026-12-31

**Status:** Easel source review and edit draft ready; public page comparison and any live edit remain with Grok.  
**Related:** WIKI-001 and WIKI-002.  
**Target:** The public **Battle Rules** article in the official Ink Skirmish GitHub Wiki. Grok must record the exact live article URL; do not infer its slug from `Battle-Rules.md`.

- **Easel source draft:** [Battle-Rules.md](Battle-Rules.md) — updated to use the official outcome label **Stalemate** consistently and to state clearly that all objective outcomes are calculated together before Field Radio narrates them one at a time.
- **Detailed handoff:** [WIKI-003-BATTLE-RULES-EDITOR-HANDOFF.md](WIKI-003-BATTLE-RULES-EDITOR-HANDOFF.md).
- **Fresh source baseline:** Ink-Skirmish `main` at `352739a42ac0d7ab99182209d663204b05fa979e`; targeted runtime files were fetched at this head. The handoff records the relevant file blob SHAs and the specific statements checked.

**Ownership:** ChatGPT / Easel owns the source-grounded edit draft and coordination artifact. Grok owns public Wiki retrieval, comparison, the scoped public Battle Rules edit if needed, and post-edit read-back. This register entry is a handoff record, not a claim that Grok has been directly messaged or that a public page was changed.

**Public change rule:** compare before editing. If the live article already contains both clarifications, make no edit. Otherwise change only the affected sentences, preserve the rest of the article, and fetch the page again after publication. Keep `EDITORIAL-ACCURACY.md` and all internal review notes private.

**Explicit exclusions:** no README change, no other Wiki article change under WIKI-003, no runtime/docs/server edit, no Pages/deployment change. README improvements remain ticketable as a separate draft/ticket when a concrete change is identified; this handoff creates no README scope.

**Validation:** targeted source review and Easel file read-back only. The public article body was not retrieved by ChatGPT; no public Wiki edit or synchronization is claimed.
