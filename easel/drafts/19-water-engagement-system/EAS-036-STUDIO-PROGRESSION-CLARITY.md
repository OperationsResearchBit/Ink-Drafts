# EAS-036 — Studio progression clarity and cosmetic mastery

**Proposed priority:** P2. **Status:** Design/product-UX proposal; no economy changes assigned.  
**Design owner:** Easel / ChatGPT. **Runtime owner:** Ship Claude unless explicitly reassigned.

## Goal

Make each match feel complete and make cosmetic mastery legible: show what was earned, what progressed, and which meaningful cosmetic choice is within reach. Build reasons to return through mastery, personal expression and tactical variety—not pressure.

This is a healthy replayability ticket, not a request to maximize session length or make the game addictive.

## Current economy and UI facts

- `server/lib/shop.js` defines color, pattern, emblem, skin and cast catalogues plus six achievements: First Splat, Top Brush, Fresh Paint, Studio Regular, Gallery Wall and Old Master.
- Current shop choices are cosmetic. This ticket proposes no combat-stat power or paid advantage.
- `server/lib/wallet.js` awards achievements once and adds their listed coin reward; wallet ownership is server-authoritative.
- `server/lib/finish.js` sends outcome rewards, XP, a 25-coin first-win-of-day bonus when awarded, cabin XP, newly earned awards and the updated wallet.
- `docs/banner/pane-awards.js` already displays award progress, unfinished first.
- `docs/banner/pane-next.js` displays a “Next unlock” selected by an internal combined XP/coin proximity score. That scoring is not explained, and the module does not let players pin another target.
- The HUD already shows coins and level / XP-to-next-level.

## Design recommendation: Studio Ledger

1. **Match receipt:** outcome, match coins, XP, cabin XP, existing first-win bonus when actually granted, and newly earned awards. Never double-count amounts already reflected in wallet totals.
2. **Mastery progress:** one or two relevant existing achievement bars with exact current / goal values and plain-language criteria.
3. **Chosen cosmetic goal:** item name, category, coin cost, XP requirement and remaining amount. Let the player pin a target; when none is pinned, explain the default recommendation.

First inspect the current result-screen rendering of the `end` payload and decide whether this belongs in Results, Banner Awards or both. Keep the server wallet as the source of truth.

## Progression principles

- **Breadth early:** early unlocks expand cosmetic vocabulary; later unlocks may become specialist cosmetic variants.
- **Horizontal mastery:** more options and identity, never escalating combat power.
- **Explain the path:** show which action advances a goal and what remains; avoid opaque “closest item” scoring.
- **Player agency:** browsing and changing the target remains easy; recommendations never force purchases.
- **Earned, not random:** no loot boxes, randomized reward rolls or opaque odds.
- **No pressure loops:** no expiring unlocks, streak multipliers, countdowns, nag reminders, energy limits, loss penalties or “falling behind” copy. The existing daily first-win bonus may be shown neutrally when awarded; do not increase it or add streak mechanics.
- **No economy rebalance:** preserve reward amounts, prices, goals, achievement IDs, save keys and purchase semantics unless separately approved.

## Open decisions

- Confirm whether a pinned target is a local UI preference or a server-synced account preference. Do not add a wallet field without approval.
- Review whether the current six achievements offer enough variety; do not invent new criteria or rewards without owner approval.
- Keep the existing catalog intact for this presentation pass.

## Acceptance

- [ ] Player can understand match coins / XP without confusing new rewards with wallet totals.
- [ ] New award appears once and remains discoverable in Awards.
- [ ] Recommended/pinned item shows category, cost, XP gate and remaining progress.
- [ ] Other items remain browseable; no forced purchase.
- [ ] Early path offers cosmetic breadth, not combat power.
- [ ] No random rewards, streaks, countdowns, loss penalties, FOMO or pressure notifications.
- [ ] Server-owned prices, XP, coins, awards, account linking and saves remain unchanged.
- [ ] Check 320×568 and 390×844; keyboard and screen-reader users can inspect all goals.
- [ ] Any economy adjustment requires source-backed balance tables and owner approval.

## Boundary

Design-only. Ship Claude owns result UI, Banner client, wallet, tests and deployment unless a precise reassignment is recorded. No reward logic is authorized.

## Source snapshot (Ink-Skirmish main, 2026-12-30)

| File | Blob SHA |
|---|---|
| `server/lib/shop.js` | `a472b64774fe58a9d71f846b69c54c5428920664` |
| `server/lib/wallet.js` | `314e421681c128706df95f487b9114968b5c45f6` |
| `server/lib/finish.js` | `7427ee76dbe5f770216c11c27ea88af42d279e23` |
| `docs/banner/pane-awards.js` | `d4c3d4c5284d137f7821c7d1038635a56559214f` |
| `docs/banner/pane-next.js` | `14ab64f220e802210496ad729bcbeada1ec8209b` |
| `docs/banner/wallet.js` | `0f570593e3b7bfc8194ffd843258f59898aab6ea` |

No reward amount, achievement, price or progression data was changed.
