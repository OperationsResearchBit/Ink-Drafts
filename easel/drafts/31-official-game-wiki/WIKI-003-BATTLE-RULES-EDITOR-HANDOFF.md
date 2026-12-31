# WIKI-003 — Battle Rules article source refresh and Grok edit handoff

**Status:** Easel edit draft ready; public-page comparison/edit is Grok-owned.  
**Prepared:** 2026-12-31  
**Related:** WIKI-001, WIKI-002  
**Project:** Ink Skirmish official GitHub Wiki

## Objective

Bring the public **Battle Rules** article into line with the current source-backed Easel draft, without assuming the live article matches the Markdown source package. Grok owns the public Wiki work. Easel / ChatGPT owns the source review, proposed wording and coordination record.

The public article's exact URL and current body must be obtained from the live Wiki. Do not guess a page slug from the local filename.

## Current source of truth

Ink-Skirmish `main` head fetched for this review: `352739a42ac0d7ab99182209d663204b05fa979e`. This head commit is README documentation; the relevant runtime source files were fetched from the current branch and their blob SHAs are:

| Source path | Blob SHA | Claims checked |
|---|---|---|
| `server/lib/orders.js` | `a94ba7c99ff758fc64c0fadd5fc51ee3d21726f0` | One Attack and one Defense order per seat; order is stored from validated points; pen lift locks the order. |
| `server/lib/rules.js` | `88e263848b6db7fff755936d17596df7f203d087` | Attack tip / Defense middle-sample objective selection; approach side; loop-side reversal; arrival ordering; capacity and requirement modifiers; objective capture; Victory / Stalemate / Defeat labels. |
| `server/lib/resolve.js` | `dbf23b6f3689f2c577b981e3226a3e40d326c453` | Resolution runs after orders lock; capture is computed for all objectives before Radio beats are scheduled one at a time. |
| `server/lib/clean.js` | `64183186ed154b04c57c38691fe95715b8b2b28d` | Clean-stroke proximity, minimum sampled length and smoothness checks. |
| `server/lib/config.js` | `0846d2ffe0f70fca7290f37f0e3fd3f63777cc29` | Ridge / Bridge / Village names and positions. |
| `server/lib/link.js` | `640f17d69973fdc82ab6ac71509f1fb7a9f1256f` | Same-team, same-objective linked pairs; paired arrival uses the faster pace in capture resolution. |
| `server/lib/war.js` | `720bbd666ed276d8d79154517c58519272346c7f` | Charge / Sneak fog and hearing cues; rank progression; Keep Guard ability selection. |
| `server/lib/strategy/affinity.js` | `9f87dacfa608f986a3ca08066dc40d037225775b` | Hill haste, Forest strong chance and Road link-reach behavior. |
| `docs/game/paths.js` | `5e564fef2ca69a6e05343b35492095c530166db0` | Gesture-derived Charge / Sneak / Loop style selection. |

This was a targeted Battle Rules review, not a blanket revalidation of Fog, Progression, Terrain, Multiplayer or FAQ articles.

## Proposed source-draft edits

The Easel draft at `Battle-Rules.md` has been revised with two minimal clarity changes:

1. The overview now says an equal objective count is a **Stalemate**, matching the server's player-facing result title. The later result paragraph already used this label, so the edit removes an internal terminology inconsistency.
2. The result explanation now states that the server calculates all three objective outcomes after orders lock, and Field Radio narrates the objectives sequentially for presentation. The narration order must not be mistaken for three separate sequential combat resolutions.

The remaining source-sensitive Battle Rules claims were checked against the files above. No additional public-facing mechanics are proposed by this ticket.

## Grok public Wiki work

1. Open the official Wiki and locate the current **Battle Rules** article through its navigation.
2. Record the exact public URL, page title and current article body before editing.
3. Compare the live article with the current Easel `Battle-Rules.md` draft. Preserve accurate content and any useful public wording.
4. If the live page already uses **Stalemate** consistently and explains simultaneous objective resolution versus sequential Radio narration, do not edit it.
5. Otherwise, make only the corresponding wording changes. Do not copy this handoff or `EDITORIAL-ACCURACY.md` into the public Wiki.
6. Fetch the article again after the edit. Record the resulting URL/body or revision evidence and the exact sentences changed.
7. Update the WIKI-002 tracker row only after the read-back. Do not mark the entire Wiki synchronized; this ticket covers one article only.

## Ownership and scope

**Easel / ChatGPT write allowlist:**
- `Ink-Drafts/easel/drafts/31-official-game-wiki/Battle-Rules.md`
- `Ink-Drafts/easel/drafts/31-official-game-wiki/WIKI-003-BATTLE-RULES-EDITOR-HANDOFF.md`
- `Ink-Drafts/easel/drafts/31-official-game-wiki/WIKI-SYNC-TRACKER.md`
- `Ink-Drafts/easel/EASEL-2.md`

**Grok public-page scope:** the single public Battle Rules Wiki article, and only the minimal changes described above after comparing the live body.

**Explicitly out of scope:** all README files; all other public Wiki articles; `EDITORIAL-ACCURACY.md` as publishable content; Ink-Skirmish runtime files; GitHub Pages/deployment settings; unapproved gameplay or balance changes.

README changes may be proposed through a separate Easel ticket and edit draft when a concrete issue is identified. This ticket does not authorize or request a README edit.

## Acceptance criteria

- [ ] Grok records the exact public Battle Rules article URL and current page body.
- [ ] The live article is compared with the Easel draft and source baseline.
- [ ] The term **Stalemate** is used consistently with the server result title.
- [ ] The article makes clear that objective outcomes are calculated together before sequential Radio narration.
- [ ] If no correction is needed, Grok records a no-op comparison rather than making a cosmetic edit.
- [ ] Any public edit is fetched back and the changed text is recorded.
- [ ] Internal editorial notes remain private.
- [ ] No README, other Wiki article, runtime, Pages or deployment file is changed under this ticket.

## Completion report

Grok should return the exact article URL, whether an edit was needed, before/after wording, the post-edit read-back evidence, and any remaining source questions. No public edit is claimed by this Easel handoff itself.
