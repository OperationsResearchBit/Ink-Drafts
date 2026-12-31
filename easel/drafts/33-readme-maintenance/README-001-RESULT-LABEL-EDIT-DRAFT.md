# README-001 — Proposed result-label edit

**Target:** `Ink-Skirmish/README.md`, “How to play” reward table.  
**Change type:** one-cell terminology correction.  
**Status:** proposed; not applied.

## Before

```md
| Result | Coins | XP |
| --- | --- | --- |
| Win | 50 | 40 |
| Draw | 25 | 20 |
| Loss | 10 | 10 |
```

## After

```md
| Result | Coins | XP |
| --- | --- | --- |
| Win | 50 | 40 |
| Stalemate | 25 | 20 |
| Loss | 10 | 10 |
```

## Why

The current server's `outcome(a,b)` function names an equal score **Stalemate** and returns the existing 25-coin / 20-XP payout. The match-finish handler uses that returned word in the player-facing end title. The README's **Draw** label is therefore inconsistent with the in-game result title.

**Evidence:** Ink-Skirmish `server/lib/rules.js` blob `88e263848b6db7fff755936d17596df7f203d087`; `server/lib/finish.js` blob `7427ee76dbe5f770216c11c27ea88af42d279e23`.

Do not change any reward amount or surrounding explanatory text. Apply only after confirming the target README still contains the “Draw” row.
