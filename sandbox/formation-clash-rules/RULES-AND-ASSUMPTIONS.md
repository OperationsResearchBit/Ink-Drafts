# Rules and assumptions register

**Status: Draft — no historical or source verification performed.**

The source proposal describes formations, a combat-results table (CRT), hex movement, unit training, resource production, alliances, timed events, scenarios, local saves, and a canvas interface. It does not identify a target game, cite a rulebook, provide a CRT, or establish historical provenance. The values below therefore remain prototype defaults only.

| Area | Supplied/default value | Status | Decision needed |
|---|---:|---|---|
| Formation hits | worn at 3; broken at 6 | Provisional | Confirm intended damage steps and recovery rules. |
| Status shifts | shaken -1; disrupted -2 | Provisional | Confirm stacking and whether statuses expire. |
| Combat columns | 1–14 | Provisional | Supply actual CRT and column semantics. |
| Rifled weapon | range 3; assault bonus 0 | Provisional | Confirm range units and weapon categories. |
| Smoothbore weapon | range 1; assault bonus +1 | Provisional | Confirm assault modifier. |
| Movement | artillery disengage cost 3; road march +1 | Provisional | Define base movement points, terrain costs, and adjacency rules. |
| Unit stats | infantry 10/12/1; cavalry 14/8/3; artillery 20/6/1 | Provisional | Confirm meaning of attack/defense/speed. |
| Unit costs | infantry 80/20/5; cavalry 120/30/10; artillery 60/60/20 | Provisional | Confirm resource economy and training limits. |
| Base production | food 1.0, wood 1.2, iron 0.6, gold 0.3 per second per level | Provisional | Confirm tick cadence, level scaling, and offline production. |
| Initial resources/capacities | 500/500/200/50 and 2000/2000/1000/500 | Provisional | Confirm starting economy and storage rules. |
| Clash formula | random multiplier 0.75–1.25; winner/loser attrition multipliers 0.3/0.6 | Provisional | Replace with sourced combat resolution or approved design. |
| Alliances | alpha/beta pairing | Provisional | Confirm faction identities, membership limits, and pairing rules. |
| Events | faction war 48 hours; alliance duel 24 hours | Provisional | Confirm event lifecycle, tie policy, and reward rules. |
| Scenarios | historical, compact, sandbox, tournament | Provisional | Define scenario behavior and legal force composition. |
| Purchase timing | 1.25 through turn 1; 1.0 through turn 3; 0.8 later | Provisional | Confirm whether this is intended as a price multiplier. |
| Save format | version 1; key `game-save` | Provisional | Confirm compatibility and whether browser storage is appropriate. |
| Factions | `alpha` and `beta` | Provisional | Replace with approved faction IDs when known. |

## Engineering decisions made for this sandbox

These are defensive API decisions, not claims about the underlying game rules:

- Invalid numeric inputs and unknown identifiers are rejected instead of silently coerced.
- Spending and unit training are atomic with respect to the provided in-memory base/army state.
- Equal clash scores produce a draw with no attrition; zero-strength forces cannot win by default.
- An empty event deck returns and applies the documented fallback event.
- Faction-war ties return `winner: null`.
- Save/load is local browser storage only and tolerates an unavailable storage API.
- UI helpers are presentation-only and have no combat authority.

## Before any integration

1. Identify the actual target game/repository and its owner.
2. Supply authoritative rulebook/wiki/source links or approve a clearly labeled new ruleset.
3. Resolve the open values above and define missing rules such as CRT content, recovery, status duration, terrain costs, and tie behavior.
4. Have the owning runtime developer assess architecture and implement any desired integration independently.


## Tactics cards, skill checks and deck templates — provisional extension

All entries in this section are **provisional design values** supplied in a later proposal or introduced to provide a coherent testable helper API. No card text, cost, bonus, skill characteristic/rank, deck composition or check formula has been sourced or approved.

| Area | Supplied/example behavior | Status | Decision needed |
|---|---|---|---|
| Card types | quick, passive, hidden | Provisional | Define timing, visibility and legal play windows. |
| Action resource | Card costs spend `resources.action` | Provisional | Define action income, cap, carry-over, refresh timing and whether free cards can be played with no resource pool. |
| Quick cards | Effect resolves immediately and moves to discard | Provisional | Define exact timing and one-shot flag consumption. |
| Passive cards | Effect applied and card moves to field | Provisional | Define persistent effect calculation and removal/reversal when a card leaves play. |
| Hidden cards | Effect applies and card moves to field | Provisional | Define reveal conditions, trigger timing, response windows and discard rules. |
| Card catalogue | Feint, Volley, Rally, Patch Up, Reposition, Command, Overwatch, Focus Fire, Entrench, Sharpshooters, Supply Line, Discipline, Field Works, Scout Screen, Countercharge, Smoke Screen, Reserve Line, Flank, Ambush Fire, Quick Strike, Shield Wall | Provisional | Approve card set, exact text, targets, costs, caps and interactions. |
| Costs and bonuses | Action costs 0–3; example bonuses such as +1/+2/+3, heal 2, prevent one break | Provisional | Balance and define stacking, caps, duration and scope. |
| Targeting | Focus Fire uses selected target ID | Provisional | Define target identity, legality, visibility and invalidation when target leaves play. |
| Deck templates | Strike and Guard decks contain seven card IDs each | Provisional | Approve deck construction, duplicates, draw size, shuffle and discard recycling. |
| Skills | Leadership, Endurance, Discipline, Willpower, Scouting, Engineering, Medicine, Marksmanship, Brawling, Initiative, Logistics and Morale | Provisional | Approve characteristics, progression, rank advancement and skill list. |
| Skill ranks | Untrained, Trained and Expert with helper bonuses 0/1/2 | Provisional | Source or approve rank scale and advancement thresholds. |
| Contested skill check | Injected normalized rolls plus rank modifier; ties fail the acting check | Provisional | Define dice/roll distribution, characteristic contribution, opposed-check rules and tie policy. |

## Card/skill helper boundaries

The new helpers provide:
- Validated card/skill records.
- Action-resource checks and atomic card-effect application.
- Explicit draw/hand/field/discard zones.
- An injectable random source for deck shuffles and contested checks.
- Regression tests for affordability, effect failure atomicity, zone transitions, copies, invalid IDs and rank checks.

They do **not** provide the game rules that make the cards fully functional:
- One-shot attack/movement/defense flags are not consumed by a combat/turn resolver.
- Timed bonuses are not expired by a turn scheduler.
- Passive effects are not recalculated or reversed when cards leave play.
- Hidden triggers (being attacked, enemy entering a zone, preventing a break) are not connected to event/zone hooks.
- Draw bonuses, action-income bonuses, target marking, resource refresh and deck recycling are not applied by a match lifecycle.
- Skill checks are not connected to unit characteristics, training, scenario checks or authoritative combat.

Do not treat these helper APIs or numeric examples as a complete or approved card/skill system. FC-04 must resolve the rules; FC-05 must implement the authoritative effect/turn/trigger lifecycle; FC-06 must present target/hand/field/trigger states truthfully.


### Explicit card values and flags

| Card ID | Cost (actions) | Placeholder effect | Status |
|---|---:|---|---|
| `quick-strike` | 1 | next attack +1 | Provisional |
| `feint` | 1 | ignore target defense bonus on next attack | Provisional |
| `volley` | 2 | next attack +3 | Provisional |
| `rally` | 1 | refund 1 action | Provisional |
| `patch-up` | 1 | heal 2, capped at max health (default max 10 in helper) | Provisional |
| `reposition` | 1 | movement +1 this turn | Provisional |
| `command` | 0 | draw +1 | Provisional |
| `overwatch` | 2 | defense +1 and retaliation +1 until next turn | Provisional |
| `focus-fire` | 2 | selected target's incoming attacks receive +2 this turn | Provisional |
| `shield-wall` | 1 | defense +1 while in play | Provisional |
| `entrench` | 2 | defense +2 while in play | Provisional |
| `sharpshooters` | 3 | accuracy +2 while in play | Provisional |
| `supply-line` | 2 | action income +1 at turn start | Provisional |
| `discipline` | 1 | immune to Shaken | Provisional |
| `field-works` | 3 | defense +3, movement -1 | Provisional |
| `scout-screen` | 2 | enemy attack accuracy -1 while in play | Provisional |
| `countercharge` | 1 | retaliation damage +2 on attack trigger | Provisional |
| `smoke-screen` | 1 | opponent next attack penalty -2 | Provisional |
| `reserve-line` | 2 | prevent the first break once this turn | Provisional |
| `flank` | 2 | next attack +2 and ignore terrain penalties | Provisional |
| `ambush-fire` | 1 | deal 2 damage when an enemy enters your zone | Provisional |

### Explicit skill list and rank values

| Skill ID | Characteristic | Rank | Status |
|---|---|---|---|
| `leadership` | fellowship | trained | Provisional |
| `endurance` | toughness | trained | Provisional |
| `discipline` | willpower | trained | Provisional |
| `willpower` | willpower | untrained | Provisional |
| `scouting` | perception | trained | Provisional |
| `engineering` | intelligence | untrained | Provisional |
| `medicine` | intelligence | untrained | Provisional |
| `marksmanship` | agility | trained | Provisional |
| `brawling` | strength | trained | Provisional |
| `initiative` | agility | trained | Provisional |
| `logistics` | intelligence | expert | Provisional |
| `morale` | willpower | trained | Provisional |

Helper rank bonuses are untrained 0, trained 1 and expert 2. These values, the normalized roll range [0,1], and the rule that ties fail the acting check are provisional code examples, not approved or sourced rules.


## Fictional personality catalogue — CHAR-01 provisional extension

The disconnected sandbox now includes a small fictional personality model. These are presentation/identity examples and non-tactical game-scoring descriptors only. They are not sourced rules, not approved balance values, and not an Ink-Skirmish production contract.

### Bounded trait vocabulary

- `curious`
- `expressive`
- `methodical`
- `collaborative`
- `adaptable`
- `patient`

Each personality may declare zero or more unique traits from this vocabulary. Unknown traits and duplicate traits are rejected.

### Modifier keys and combination policies

| Modifier key | Per-record range | Combination policy | Status |
|---|---:|---|---|
| `match_score` | 0–2 | Additive; contributions sum without a shared cap. | Provisional |
| `teamwork_score` | 0–2 | Capped; contributions sum up to a combined cap of 2. | Provisional |
| `style_mastery` | 0–2 | Mutually exclusive; combining more than one contribution is rejected. | Provisional |

All values and combination policies require rules-owner approval. These modifiers do not affect attack, defense, movement, combat, hidden information, scouting, medical or operational logistics. They are deliberately limited to abstract public scoring/identity progression.

### Example fictional styles

- **Curious Cartographer** — curious/adaptable; illustrative style-mastery contribution.
- **Patient Archivist** — patient/methodical; illustrative match-score contribution.
- **Expressive Host** — expressive/collaborative; illustrative teamwork-score contribution.

The model validates lowercase kebab-case IDs, trimmed/bounded display text, optional trait/modifier arrays, exact modifier record shape, finite key-bounded values and duplicate trait/modifier keys. The catalogue rejects duplicate IDs and exposes frozen records/list snapshots rather than its backing map.

### Implementation boundary

The model and catalogue are isolated under `src/core/personality.js` and `src/core/personality-catalog.js`. Focused tests live in `tests/personality.test.js`. No existing combat, card, skill, runtime, server, deployment, telemetry, README or public Wiki module is changed by CHAR-01.


## Fictional skill-card catalogue — CHAR-02 provisional extension

The disconnected sandbox now includes a declarative skill-card schema and a small fictional catalogue. Card data is validated and frozen; this module does not execute effects or mutate match state. All ranks, costs, amounts, and lifecycle semantics below are provisional examples and require rules-owner approval.

### Bounded skill tags and ranks

Tags: `creativity`, `focus`, `collaboration`, `adaptability`, `reflection`, `craft`.

Ranks: 1, 2, 3. Card cost: integer 0–3. Each card may contain one to three declarative effect descriptors. These numeric bounds are schema limits for the prototype, not approved balance.

### Categories, timing and removal

| Category | Trigger | Duration | Removal semantics |
|---|---|---|---|
| `action` | `on_play` | `instant` | `discard_after_resolution` |
| `passive` | `while_equipped` | `equipped` | `revert_on_unequip` |
| `reaction` | `before_public_score` | `next_event` | `discard_after_trigger` |

The schema requires the timing triple associated with the category; unsupported combinations are rejected. The future resolver must implement the declared semantics atomically and must not infer extra behavior from card names or descriptions.

### Declarative effect vocabulary

- `score_delta`: bounded integer amount from -2 to 2.
- `grant_token`: one `reroll` or `palette` token.
- `set_status`: set one public fictional status (`inspired`, `uncertain`, `celebrated`).
- `clear_status`: clear one of those same public fictional statuses.

Unknown effect kinds, unknown token/status values, malformed descriptor keys and unsupported fields are rejected. There are no arbitrary functions, callback strings, hidden-information effects, combat or injury effects, scouting, medical treatment, real-world supplies, formations or operational orders. Card IDs are limited to 64 lowercase kebab-case characters. Skill-tag and effect arrays are validated densely, so sparse JavaScript arrays cannot skip element validation.

### Sample catalogue

| Card | Category | Cost | Rank | Illustrative effect |
|---|---|---:|---:|---|
| Margin Note | Action | 1 | 1 | Public score +1 |
| Shared Palette | Action | 2 | 2 | Gain one palette token |
| Second Draft | Reaction | 1 | 1 | One reroll token at the next public score event |
| Steady Gallery | Passive | 2 | 2 | Inspired status while equipped; revert on unequip |
| Fresh Perspective | Action | 1 | 1 | Clear uncertain status |

These examples are deliberately about public score, harmless creative-choice tokens and fictional public status flags. They do not define the resolver or authoritative match rules.


## Personality-to-skill affinity and loadout presets — CHAR-03 provisional extension

CHAR-03 connects the fictional personality and skill-card catalogues through a deterministic, explainable affinity table. This is a customization/variety layer only. The effective affinity rank is **display-only** and has `competitivePowerImpact: false`; it must not change card effects, scoring outcomes or competitive strength. The +1 affinity display and rank cap are provisional.

### Trait-to-tag mapping

| Personality trait | Compatible skill tags |
|---|---|
| `curious` | `creativity` |
| `expressive` | `creativity`, `collaboration` |
| `methodical` | `focus`, `reflection` |
| `collaborative` | `collaboration` |
| `adaptable` | `adaptability` |
| `patient` | `focus`, `reflection` |

A card receives one display-only affinity rank when at least one personality trait matches one of its skill tags. Multiple matching traits are listed in the explanation but do not stack additional rank. Effective display rank is capped at 3. No match leaves the base display rank unchanged.

### Named presets

- `open-sketch`: Margin Note, Second Draft, Fresh Perspective.
- `shared-studio`: Shared Palette, Steady Gallery, Margin Note.
- `quiet-practice`: Steady Gallery, Fresh Perspective.

The provisional maximum loadout size is five cards. Caller-supplied empty loadouts are valid; unknown IDs, duplicates and over-limit lists are rejected. Presets are immutable snapshots of known card IDs.

### Boundary

The resolver returns frozen records with base rank, display-only effective rank, adjustment amount and matched trait/tag explanation. It does not mutate either catalogue and does not execute card effects. No paid power, account progression, hidden information, real-world occupational suitability or operational task assignment is modeled.


## Skill-card resolver lifecycle — CHAR-04 provisional extension

The isolated resolver uses immutable state snapshots and declarative effect descriptors from CHAR-02. It does not call the legacy callback-based `tactics-cards.js` API and does not provide server authority, persistence, networking or production integration.

### State and ownership

A resolver state contains one owner ID, an action resource, public score, reroll/palette token counts, three public fictional status flags, hand/field/discard card-ID zones, active passive status records, processed command IDs and processed public-event IDs. Each catalogue card ID represents one physical copy in this prototype state and may occupy only one zone. The state factory and every successful transition return deeply frozen snapshots.

Play requires matching owner, card in hand, main play window and sufficient action resource. Failed validation/effect attempts return the original snapshot and do not charge resources or change zones. Replayed command IDs are successful no-ops after owner validation.

### Category lifecycle

| Category | On play | Later lifecycle |
|---|---|---|
| Action | Deduct cost, resolve public score/token/status-clear effects, move card to discard. | Instant; no persistent effect remains. |
| Passive | Deduct cost, install reversible public status flag, move card to field. | Explicit unequip restores the status value recorded before installation and moves card to discard. |
| Reaction | Deduct cost and arm card in field; no effect fires immediately. | The next public score event applies its public score/token effect and consumes the card to discard. Event IDs prevent duplicate application. |

The resolver intentionally supports only the schema's safe subset: action cards may adjust public score, grant a token or clear a public status; passive cards may set reversible public statuses; reaction cards may adjust public score or grant a token on the next public score event. Unsupported category/effect combinations fail atomically. There are no target-bearing effects, hidden information or visibility bypass.

### Idempotency and limits

- Processed command IDs prevent a repeated play or unequip from charging/applying twice.
- Processed public-event IDs prevent the same public score event from consuming a reaction twice.
- Public score and token arithmetic is checked for safe-integer overflow before a new snapshot is returned.
- Passive status ownership is unique while equipped; an existing active passive cannot be silently overwritten.
- No randomness is used, so resolver behavior is deterministic.

These lifecycle semantics and limits are prototype rules, not approved game rules. The resolver is a testable disconnected adapter, not evidence that the legacy callback card helpers have become a complete playable system.

## Skill-card resolver lifecycle — CHAR-04 provisional extension

The isolated resolver consumes the frozen CHAR-02 card catalogue and uses a separate immutable snapshot state. It does not call the older callback-based tactics-card API.

- Action/passive cards are played in the `main` window. Reaction cards must be armed in the `before_public_score` window and bound to one explicit public event ID; a different event does not trigger them.
- Action costs use the existing `resources.action` integer convention. Successful action/reaction cards move to discard after resolution/trigger; passive cards move to field and are removed through an explicit unequip operation.
- Passive public statuses retain a previous boolean value and restore it on unequip. Only one active passive may own a given status at a time; this is a provisional simplifying rule.
- Command IDs and public event IDs make repeat requests idempotent. A repeated ID does not charge or apply an effect again. Input state is never mutated; failed validation/effect/overflow returns the original snapshot.
- Current descriptors have no target fields. The resolver rejects unsupported target fields rather than inventing target semantics or exposing hidden state.
- The resolver currently supports public score deltas, bounded fictional tokens, public status clearing and reversible passive status setting. It is not a complete authoritative game lifecycle or production rules engine.
- State/card/token/history bounds and all timing/cost/effect values are provisional engineering safeguards, not approved game balance.
## CHAR-04 / CHAR-05 consolidated resolver bounds and open decisions — 2027-01-02

### Provisional numeric and structural inventory

| Item | Current sandbox value/contract | Status / decision owner |
|---|---:|---|
| Personality modifier contribution | Per-record 0–2 | Provisional; approve range and semantics. |
| Combined `teamwork_score` | Capped at 2 | Provisional; confirm shared cap. |
| Skill-card rank | 1–3 | Provisional; approve rank scale. |
| Skill-card action cost | 0–3 | Provisional; approve resource costs. |
| Skill-card ID length | Maximum 64 characters | Engineering validation bound; approve/change if naming contract requires. |
| Skill-card descriptor effects | 1–3 descriptors per card | Provisional schema bound. |
| Public score delta | Integer -2 through +2 per descriptor | Provisional effect bound. |
| Token grant | Exactly 1 `reroll` or `palette` token per descriptor | Provisional effect bound; resolver token totals must remain safe integers. |
| Personality affinity | +1 display rank for one or more matches, applied once | Provisional; no competitive power impact. |
| Effective affinity rank | Capped at 3 | Provisional display cap. |
| Skill loadout | Maximum 5 cards | Provisional collection/loadout limit. |
| Action resource | Non-negative safe integer | Engineering validation; no income/refresh rule is defined here. |
| Public score | Safe integer, may be negative | Engineering validation; no score ceiling or win condition is defined here. |
| Token totals | Non-negative safe integers | Engineering validation; no economy cap/expiry beyond current resolver behavior is approved. |

### Resolver lifecycle rules and unresolved questions

- **Card identity:** current state zones contain unique catalogue `cardId` values. One state belongs to one `ownerId`; a second physical copy of the same catalogue card is not representable. Decide whether physical instance IDs and duplicate copies are needed before broadening the model.
- **Action timing:** action and passive cards play in `main`; reaction cards are armed in `before_public_score` and bound to one exact public event ID. Confirm whether this is the intended player-facing timing.
- **Reaction duration:** the matching public event consumes the reaction and moves it to discard. A non-matching event does not consume it. Confirm whether an event-bound reaction can be cancelled or expire without that event.
- **Passive status policy:** one passive may own a given public status at a time; unequip restores the boolean value captured at equip. Confirm whether same-status stacking, overlapping claims or action-driven status changes should be supported.
- **Action status behavior:** current action resolver supports `clear_status`; `set_status` is reserved for reversible passive cards. Confirm whether this restriction is intentional.
- **Reaction effect subset:** current resolver permits public score deltas and token grants for reactions; it does not permit status effects. Confirm or revise.
- **Idempotency:** repeated command IDs and event IDs are no-op duplicates. The command ledger stores IDs, not payload fingerprints, so a reused command ID with a different payload is also treated as a duplicate rather than explicitly reported as a conflict. Decide whether payload-level conflict detection is required.
- **Targets:** no current skill-card descriptor has a target. Unknown `targetId` fields are rejected. No target selection, visibility, hidden-information or opponent-state access is implemented.
- **Failure atomicity:** validation/effect/overflow failure returns the original frozen snapshot. There is no persistence or server authority; callers own snapshot replacement.
- **Physical lifecycle:** action cards discard after play, passive cards remain equipped until explicit unequip, and reaction cards discard after their bound event. No turn scheduler or automatic passive expiry is defined.

These are explicit sandbox contracts and unresolved design decisions, not approved live-game rules. The full CI pass proves code/test consistency only.

## CHAR-01–05 consolidated provisional values and validation inventory

This inventory consolidates every numeric/schema/lifecycle value introduced by the personality and skill-card lane. **None of these values or semantics are approved balance rules.** They exist to make the disconnected prototype deterministic and testable.

| Area | Provisional value / rule | Meaning and unresolved decision |
|---|---|---|
| Personality display name | 1–48 characters | UI/schema bound; approve final naming policy. |
| Personality description | 1–180 characters | UI/schema bound; approve final text limit. |
| Personality traits | Six labels: curious, expressive, methodical, collaborative, adaptable, patient | Bounded fictional vocabulary; owner must approve labels and trait meaning. |
| Personality modifier per-record range | 0–2 | Non-negative example bounds; owner must approve. |
| `match_score` | Additive, no shared cap | Contributions sum; approve whether this key should exist. |
| `teamwork_score` | Additive, combined cap 2 | Provisional cap; approve semantics. |
| `style_mastery` | Mutually exclusive | A second contribution is rejected; approve exclusivity. |
| Skill-card tags | Six labels: creativity, focus, collaboration, adaptability, reflection, craft | Bounded fictional vocabulary; approve mappings. |
| Skill-card rank | Integer 1–3 | Provisional base rank scale. |
| Skill-card cost | Integer 0–3 | Provisional action-resource cost. |
| Effects per card | 1–3 descriptors | Schema limit; approve if multi-effect cards are needed. |
| `score_delta` | Integer -2 to +2 | Public score only; provisional effect bound. |
| `grant_token` | Exactly one token per descriptor | Token types are reroll and palette; both are fictional, non-premium game tokens. |
| Public statuses | inspired, uncertain, celebrated | Public flags only; approve vocabulary and semantics. |
| Categories/timing | Action/on_play/instant/discard; Passive/while_equipped/equipped/revert on unequip; Reaction/before_public_score/next_event/discard after trigger | Category-specific timing triples; owner must approve windows and expiry. |
| Trait affinity | +1 display rank for one or more matches; multiple matches do not stack; display rank cap 3 | `rankUse: display_only`; no competitive power impact. Approve or remove. |
| Loadout presets | open-sketch (3 cards), shared-studio (3), quiet-practice (2) | Named sample presets; approve names and card lists. |
| Loadout size | Maximum 5 cards; empty loadout allowed | Provisional UI/rules limit. |
| Resolver action resource | Non-negative safe integer | Uses `resources.action`; approve cost and refresh rules separately. |
| Public score/tokens | Safe-integer arithmetic | Overflow rejects the whole transition. |
| Reaction binding | One specific `publicEventId` per armed reaction | Reaction fires only on the matching public event, not any later event. |
| Passive expiry | Explicit unequip restores the pre-install public status value | No turn timer is implemented; approve lifecycle semantics. |
| Idempotency | Caller-supplied command IDs and public event IDs | Replays do not charge/apply twice; conflicting command-ID reuse is rejected. |
| Randomness/tie behavior | None in this lane | No random roll, contested check or tie rule is implemented by CHAR-01–05. |

### Validation record — 2027-01-02

- **Native GitHub Actions run #89:** Node.js **v24.24.0**; `npm run check` passed all **36** `node --check` commands; `npm test` passed **102/102 tests, 0 failed**.
- Run evidence: https://github.com/OperationsResearchBit/Ink-Drafts/actions/runs/53273561726
- The earlier 79/79 isolated-harness result is superseded by this native full-sandbox CI run. Local execution in the model container was not used as the pass evidence.
- No browser/device testing applies to these data/rules modules. No human playtest, owner rules approval or production integration is claimed.
- Latest cross-catalog syntax-check list: [package.json](./package.json). The test command remains Node's built-in test runner and auto-discovers the `*.test.js` files.

### Cross-lane boundary and unresolved choices

The CHAR resolver does not upgrade or replace the older callback-based `tactics-cards.js` helpers. The new declarative schema and resolver are separate. The current effect subset deliberately excludes target-bearing effects, hidden information, combat, movement, injury, medical, scouting, weapons, operational orders and real-world supplies. If target-based or broader effects are ever proposed, they require a separate owner-approved schema/rules change and visibility-safe tests.

Owner/rules approval is still required for every numeric bound, modifier key, trait/tag mapping, card name, card cost, rank, effect amount, token/status vocabulary, preset, reaction window, passive restoration behavior and loadout limit. Passing sandbox checks establishes engineering behavior only, not balance or production readiness.


### Latest native CI confirmation — 2027-01-02

- GitHub Actions [run #91](https://github.com/OperationsResearchBit/Ink-Drafts/actions/runs/53273687774) completed successfully on current test/code head `133d717e8674c8c0b5601a2ba670c1ecc5dfe7c3`.
- The preceding full run #89 explicitly reported Node.js v24.24.0, all 36 syntax checks passing and 102/102 tests passing. Run #91 confirms the final test cleanup still passes.
- The current integration test has 10 cases. All CHAR values remain provisional and require owner approval.
