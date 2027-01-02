# META progression — owner decision brief

**Purpose:** close the product/rules decisions that currently prevent the Ship backlog from becoming Ready. This is a recommendation brief, not an approval record. All numerical thresholds, reward values and gameplay effects remain unapproved unless separately confirmed by the owner.

## Decision 1 — Home Hub destination model

**Recommendation:** approve the five-destination model already used by the connected prototype:

| Destination | Owns | Must not own |
|---|---|---|
| **Army** | Commander identity, skill-card collection, loadout choices | Ranked standings or cosmetic editor |
| **Road** | Trophy milestones and ranked progression presentation | Account XP or campaign lesson state |
| **Battle** | Persistent primary action, tutorial/campaign continuation, mode entry and match launch | A second collection dashboard |
| **Studio** | Cosmetic painter media, banner and line appearance | Gameplay loadout or card effects |
| **Folio** | Profile, awards and settings | Public/private credential or recovery secrets |

**Team treatment:** do not add a sixth persistent destination in the first slice. Put team/party formation in a contextual Army entry point, with ready-party state reflected beside the Battle action. META-06 must confirm the full flow.

**Why:** the model is already represented by META-11 and gives each destination a non-overlapping job while protecting the central Battle CTA.

**Blocks:** Ink-Skirmish #12; exact Road and Team details in #15 and META-06.

## Decision 2 — What the Battle button does

**Recommendation:** keep one stable bottom control; change its label/subtitle and action by player state, never its position:

- New player: launch the first approved practice lesson.
- Player with an unfinished chapter: continue that chapter.
- Eligible returning player: enter the last selected eligible mode; provide a concise mode-switch affordance inside the Battle journey.
- After a completed match: Battle Again returns to the same eligible mode, unless a campaign Continue step is pending.
- Party ready: same control launches the agreed party queue; party state is informational, not a second primary button.

**Open owner choice:** should eligible returning players enter the last-used mode directly or see a compact Play Now / Player vs mode sheet? The current EAS-015 mode-separation work must be the source of truth for mode eligibility.

**Blocks:** Ink-Skirmish #12 and #14.

## Decision 3 — First-session lesson path and ladder eligibility

**Recommendation:** teach only mechanics verified in the current game source; use short playable lessons rather than exposition. Candidate topics in META-03 are selection/group control, drawing/placing game orders, interpreting public board feedback and visibility limits, commander abilities, and reading/contesting game objectives. Order and inclusion must be checked against the current implementation before copy is finalized.

**Owner choices needed:** mandatory vs skippable lessons; what completion is required before unranked play; what minimum competence (if any) is required before Player vs; whether the existing campaign is recommended or required before ranked entry.

**Preservation requirement:** use the existing eight-chapter campaign and its independent `inkCamp8` progress. Preserve the four Classic missions and `inkCamp` save unchanged.

**Blocks:** Ink-Skirmish #13.

## Decision 4 — First earned skill choice and reward contract

**Recommendation:** keep the first release deterministic and small. Every player starts with a complete viable loadout; a first skill-card choice follows the relevant learning milestone; later cards broaden expression rather than create an escalating paid/grind power ladder. Do not add currencies, duplicates, chests or timers to the first release.

**Owner choices needed:** approve the initial earn source and starter card options after CHAR/SKILL contracts are reviewed; approve whether the first choice is granted at tutorial completion or campaign completion; approve the authoritative match-result/reward source and idempotency contract.

**Implementation constraint:** the client must never display a reward as granted before an authoritative confirmation. A repeated match result must not duplicate a grant.

**Blocks:** Ink-Skirmish #13 and #14; CHAR #42–#46 and SKILL #29–#34 owner review.

## Decision 5 — Trophy Road and ranked ladder

**Recommendation:** keep two clearly labelled tracks on Road:

- **Ranked standing:** current verified tier/rating and placement state from the existing authoritative ladder system.
- **Trophy Road:** a separate, visible sequence of guaranteed milestones and rewards.

Do not introduce a second rating formula or expose an internal matchmaking value as a reward currency. Do not invent division thresholds, reward cadence or season resets in UI code. Use EAS-015 as the runtime owner for Player vs / unranked Play Now separation and public standings.

**Owner choices needed:** Trophy Road progress measure; reward list and earn rules; placement eligibility; party-rating presentation; season/reset behavior; which match outcomes advance the Road.

**Blocks:** Ink-Skirmish #15 and EAS-015 reconciliation.

## Decision 6 — Validation required before release

Approve the evidence gate for every slice:

- Automated unit/integration and regression tests on the release candidate SHA.
- Browser-rendered checks at 320, 360, 390 and 430 CSS px portrait widths plus landscape.
- Actual keyboard/focus walkthrough and screen-reader/assistive-technology check.
- Representative physical phone/tablet check, including safe areas and text scaling.
- First-session comprehension check with new players.

Record each category independently. A passing unit suite or CSS breakpoint assertion is not evidence of rendered fit or device accessibility.

## Decision record

| Decision | Recommended default | State |
|---|---|---|
| Five-destination Hub | Army · Road · Battle · Studio · Folio | Owner approval pending |
| Team placement | Contextual from Army; party-ready status near Battle | Owner approval pending |
| Battle routing | New tutorial → continue campaign → last eligible mode; compact switch control | Owner choice pending |
| Lesson path / ranked gate | Source-verified, playable, skippable where safe | Owner/rules approval pending |
| First card earn / result contract | Deterministic, fair starter options, server-confirmed grants | Owner/rules/server approval pending |
| Trophy Road progress / seasons | Separate track; verified ranked data; no invented thresholds | Owner/rules approval pending |
| Release evidence | Automated + browser + assistive-tech + device + human comprehension | Release gate pending |

## Linked Ship backlog

- [#12 Hub shell](https://github.com/OperationsResearchBit/Ink-Skirmish/issues/12)
- [#13 tutorial/campaign](https://github.com/OperationsResearchBit/Ink-Skirmish/issues/13)
- [#14 results/progress](https://github.com/OperationsResearchBit/Ink-Skirmish/issues/14)
- [#15 Trophy Road](https://github.com/OperationsResearchBit/Ink-Skirmish/issues/15)

**Important:** these four issues are backlog handoffs only. They are not marked Ready for Ship and do not authorize runtime paths. Ship Claude must inspect current runtime source and retained work, then record exact task/path permissions and validation scope in EASEL-2 before the first runtime edit.
## Verified current runtime baseline

See the [read-only Ship source audit](SHIP-SOURCE-AUDIT.md), pinned to Ink-Skirmish main SHA `44986c30a6becccc720695442d7dc21df189558a`. The owner decisions should account for these current facts:

- Existing Army access/selection is gated after **3 finished matches** (`ARMY_GAMES = 3`); the destination can remain visible with a truthful training-lock/preview state. Changing this gate requires owner approval.
- Four short tutorial lessons already exist. The final lesson copy currently conflates XP and ladder; the current ranked code separates them. Correct the copy as part of onboarding integration.
- Home currently exposes separate Campaign, Learn to play, Quick play/5v5 friends and Army entries; Player vs is a separate ranked path in the non-5v5 home flow. Battle routing must preserve mode semantics.
- Campaign already has four Classic missions and an eight-chapter Story set with separate save keys. Preserve both.
- Server match results already include authoritative outcome, coins, XP, bonuses, achievements and ladder updates. Reuse these; verify persistence/retry semantics before adding rewards or claiming stronger idempotency.
- Cosmetics, awards and account/recovery panes already exist. Studio/Folio should reorganize existing controls, not create duplicate catalogs or expose recovery secrets.
- Server-side ranked Elo and public standings already exist and are covered by tests. Trophy Road is the missing distinct milestone layer; it needs its own approved progression measure and reward rules, not another rating model.