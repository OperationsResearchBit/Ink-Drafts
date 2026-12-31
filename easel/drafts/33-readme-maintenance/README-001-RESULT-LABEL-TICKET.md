# README-001 — Align the README draw-result label with the game

**Status:** Easel edit draft ready; root README edit is not performed by Easel.  
**Prepared:** 2026-12-31  
**Target:** `OperationsResearchBit/Ink-Skirmish/README.md` — result/reward table under “How to play”.  
**Driver:** Project owner / explicitly designated README editor.  
**Design and source-review owner:** Easel / ChatGPT.

## Issue

The README reward table currently labels the tied result **Draw**. The current server outcome function sends the player-facing title **Stalemate** when both teams capture the same number of objectives. The README therefore uses a different result label from the game.

## Source evidence

Current fetched Ink-Skirmish source:

- `server/lib/rules.js`, blob `88e263848b6db7fff755936d17596df7f203d087`: `outcome(a,b)` returns `['Stalemate',25,20]` when scores are equal.
- `server/lib/finish.js`, blob `7427ee76dbe5f770216c11c27ea88af42d279e23`: sends the returned word as the match-end title (`title:`${word}: ...``).
- README blob reviewed: `342c90cf2db4185b2efaec9362792d11379aaebb`.

This is a terminology-only correction. No payout value is proposed to change.

## Proposed edit

In the existing table, change only the result label:

| Result | Coins | XP |
| --- | ---: | ---: |
| Win | 50 | 40 |
| **Stalemate** | 25 | 20 |
| Loss | 10 | 10 |

Keep the surrounding sentence “You must draw at least one order to earn rewards.” unchanged.

## Scope and guardrails

**Proposed target write:** only the single result-label cell in the root README table.  
**Easel write allowlist:** this ticket, its companion edit draft, and the EASEL-2 coordination register under `Ink-Drafts/easel/`.  
**Out of scope:** all runtime files, other README sections, public Wiki pages, payout logic, balance changes, and deployment.

This is a proposal, not authorization for Easel to edit the root README. The project owner may apply it or assign the exact README edit to another driver.

## Acceptance criteria

- [ ] The editor confirms the README still says **Draw** before editing.
- [ ] Only that result label changes to **Stalemate**; 50/40, 25/20 and 10/10 remain unchanged.
- [ ] The edited README is fetched back and the resulting commit is recorded.
- [ ] No runtime, Wiki, payout or unrelated README content changes.
- [ ] If the README already says **Stalemate**, record a no-op and do not create a cosmetic commit.

## Validation

Easel verified the current wording against the fetched server outcome and finish modules. No README edit, runtime test, browser test or deployment was performed as part of this ticket.
