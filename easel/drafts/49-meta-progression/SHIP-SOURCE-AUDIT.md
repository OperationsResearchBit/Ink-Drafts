# META Hub — current runtime source audit

**Read-only audit date:** 2027-01-02  
**Ink-Skirmish main SHA inspected:** `44986c30a6becccc720695442d7dc21df189558a`  
**Purpose:** help Ship reuse current systems and avoid duplicated runtime paths. This is not a runtime path authorization; re-check `main` and active Ship work immediately before implementation.

## Current app entry and home menu

- `docs/index.html` sets the page mode and loads `docs/game/boot.js`.
- `docs/game/boot.js` loads `docs/game/files.js` and `docs/game/extra-files.js`; `docs/game/files.js` loads the current home, tutorial, campaign, ranking, account/banner and Army modules.
- `docs/game/home.js` draws the existing Home title/status and the Player vs ranked entry in the non-5v5 mode.
- `docs/game/homeextra.js` supplies four current home tiles: Campaign, Learn to play, Quick play (or 5v5 with friends) and Army. This is the live starting point for a Hub migration; the connected prototype is not integrated.
- The current layout is composed through existing `box(...)` helpers and fixed-coordinate style conventions. Ship must inspect the active page dimensions/CSS before transplanting the separate portrait prototype layout.

## Army and collection gate

- `docs/units/gate.js` sets `ARMY_GAMES = 3`; `armyOpen()` becomes true after three finished matches (or a query override used by test/dev flows).
- `docs/units/army-picker.js` shows a training-lock message until the gate opens. `docs/units/army-data.js` separately defines unit XP unlock thresholds and current attacker/defender selection.
- The home tile itself shows remaining match count while locked. Therefore the Army destination can be present in navigation without implying all selection/equip features are immediately available.
- The proposed Hub must not silently remove the three-match gate, invent an alternative gate, or hide the Army destination. Owner must decide whether locked Army remains a useful preview state and whether the current gate survives.

## Existing tutorial and campaign

- `docs/game/lessons.js` already has four short lesson dialogs and a first-battle coaching step; `docs/game/tutor.js` provides the first-order prompt. The proposed first-session sequence should audit and reuse them, not create a parallel tutorial framework.
- **Copy mismatch found:** the last lesson says “XP climbs the ladder and unlocks new fighters.” `docs/game/rank.js` says competitive ladder rating is separate from XP-based painter tiers, and `server/lib/ladder.js` maintains a separate competitive rating. Ship should correct the inaccurate player-facing copy as part of tutorial reconciliation after confirming the desired product wording.
- `docs/game/camp-menu.js` already displays Story Campaign — 8 chapters and Classic Campaign — 4 missions, with a switch between them. `docs/game/camp-res.js` uses `campKey` for local progress. The prior Ship campaign handoff records separate `inkCamp8` and `inkCamp` saves; keep that boundary unchanged.
- `server/test/campaign-menu.test.js` checks the active story/Classic menu counts and switching; `server/test/campaign.test.js` covers campaign rules. Extend, do not replace, these tests.

## Existing match result and progression

- `docs/game/msgs.js` handles the server `end` message, moves the UI to `done`, updates the local wallet and sends earned achievements to the banner toast.
- `docs/game/play.js` currently displays the result title, daily bonus/summary, coins, painter XP, Play again and Home. META-04 should improve clarity and the next action without assuming the result system is absent.
- `server/lib/finish.js` computes the match outcome, applies coins/XP and daily first-win bonus, records dot progression, awards achievements, settles ladder rating and sends the authoritative `end` payload. It uses an in-memory `r.finished` guard and saves affected wallets. Ship must inspect retry/restart semantics before promising stronger idempotency guarantees.
- `server/lib/wallet.js` and `server/lib/shop.js` already own wallet defaults, XP, coins, achievement grants and the existing reward catalog. Do not add a duplicate XP, coin, award or wallet system for META.

## Existing cosmetics, profile and awards

- `docs/banner/mount.js` currently exposes Options panes for play, banner, army, awards and account.
- `docs/banner/pane-awards.js` already renders achievement progress; `docs/banner/pane-acct.js` renders painter level, coins, XP and recovery-code guidance.
- `docs/banner/wallet.js` plus the banner modules handle owned cosmetic items and painter media. These are candidate source systems for Studio and Folio, not permission to add another shop or account system.
- Folio must never display the recovery code itself or move private recovery material into public/profile surfaces. Keep secure recovery in the existing Account flow.

## Existing competitive ladder and standings

- `server/lib/ladder.js` is server-authoritative: starting rating 1,000, K=32, floor 100, five placement games and tiers Recruit / Field Captain / Commander / Marshal / Grand Strategist. `eligible()` only rates Player vs rooms with real humans on both sides and excludes invite-code rooms.
- `docs/game/pvp.js`, `docs/game/pvp-hub.js` and `docs/game/pvp-view.js` already provide Player vs entry, current standing, public standings, sort tabs and ranked queue action. `docs/game/rank.js` adds concise rank information to the non-5v5 lobby.
- `server/lib/standings.js` returns a deliberately limited public row: position, nickname, rating, tier, rated-game count and gain over stored recent history. `server/test/standings.test.js`, `server/test/ladder.test.js` and `server/test/ladder-rules.test.js` protect these boundaries.
- EAS-015 already owns Player vs / unranked Play Now separation and public standings. META Road must use these verified paths and not add another Elo formula, ladder queue or public leaderboard.

## Source-backed risks for Ship

1. **Army visibility vs three-match gate:** the five-tab prototype makes Army appear immediately available, while live Army selection is gated after three finished matches. Keep navigation discoverable and present a truthful locked/preview state unless the owner explicitly changes the gate.
2. **XP vs rating copy:** the tutorial currently conflates them. Correct wording and keep painter XP, campaign progress, Trophy Road and competitive rating distinct.
3. **Campaign reuse:** preserve separate `inkCamp8` and Classic `inkCamp` state; existing campaign code/tests are already present.
4. **Mode routing:** current Campaign, Learn to play, Quick play, 5v5 invite and Player vs routes are separate. Decide Battle tap behavior without silently merging Play Now, Player vs or private invite-room rules.
5. **Result/reward semantics:** an authoritative end payload already exists. Reuse it and verify result persistence/idempotency before attaching additional grants.
6. **Studio/Folio ownership:** current banner customization, awards and Account/Recovery panes exist. Reframe/reuse them; do not create duplicate catalogs or expose recovery secrets.
7. **Trophy Road vs ladder:** current ranked rating/standings are implemented, but a distinct Trophy Road milestone model is not present in the reviewed files. Owner must approve its progression measure and reward contract before data or thresholds are wired.

## Candidate source paths (inspection hints only; not an allowlist)

| Slice | Existing paths to inspect first | Existing tests to consider |
|---|---|---|
| Hub / Battle nav | `docs/game/home.js`, `homeextra.js`, `files.js`, `boot.js`, `style.css`, `pvp.js`, `pvp-hub.js` | client module/entry regression tests |
| Tutorial / campaign | `docs/game/lessons.js`, `tutor.js`, `camp-menu.js`, `camp-play.js`, `camp-res.js`, `units/gate.js` | `server/test/campaign-menu.test.js`, `campaign.test.js` |
| Results / progress | `docs/game/msgs.js`, `play.js`, `banner/wallet.js`, `server/lib/finish.js`, `wallet.js` | `server/test/wallet.test.js`, relevant finish/rules tests |
| Road / ranking | `docs/game/rank.js`, `pvp.js`, `pvp-hub.js`, `pvp-view.js`, `server/lib/ladder.js`, `standings.js` | `server/test/ladder.test.js`, `ladder-rules.test.js`, `standings.test.js` |

Ship must pick the minimal actual files after checking current `main`, retained queue ownership and open PRs. This table is not permission to edit any listed path.

## Review conclusion

The runtime already has meaningful foundations for tutorial, campaign, Army unlock, cosmetic customization, awards, match results and ranked standings. The new work is chiefly an information-architecture integration and a distinct Trophy Road progression model—not a greenfield game shell. Ship should implement one vertical slice at a time, preserving existing save, wallet, queue, privacy and rating behavior. No runtime changes or tests were made in this audit.
## CI baseline for the inspected runtime SHA

For the inspected Ink-Skirmish `main` commit `44986c30a6becccc720695442d7dc21df189558a`, GitHub Actions reports:

- [Server tests](https://github.com/OperationsResearchBit/Ink-Skirmish/actions/runs/53277985558): success.
- [Deploy to itch.io](https://github.com/OperationsResearchBit/Ink-Skirmish/actions/runs/53277985486): success.

This is baseline CI for the existing commit, not proof that the proposed META UI is implemented, visually correct, or tested on devices. The separate `node quality/easel/test.js` guard is tracked independently in [Ink-Skirmish #11](https://github.com/OperationsResearchBit/Ink-Skirmish/issues/11); a green Server tests workflow alone does not satisfy that same-SHA release gate.