# Tempo, Mobility & Counterplay — post-1.0 gameplay design

**Status:** Proposed design exploration only. No combat rule is approved, no runtime task is assigned, and no existing balance decision is being reversed.  
**Driver:** Easel / ChatGPT for design and coordination. **Runtime owner:** Ship Claude unless the project owner explicitly reassigns an exact task.  
**Timing:** Post-1.0. The current release gate freezes combat rules except evidence-backed balance changes and lists new terrain rules, multi-lane tug-of-war and deeper bonds as out of scope.

## 1. Product intent

The requested direction is:

- **Nimble units:** deliberate movement, quick changes of direction, readable feints and responsive execution.
- **Punishing bad plays:** unsupported pushes, predictable routes and attacks into prepared defenses carry a clear, understandable cost.
- **Rewarding counterplays:** reading the opponent, setting a counter-line, protecting a vulnerable lane and timing an interception feel better than simply drawing the shortest route.

The target is not a generic speed increase. It is a richer exchange of **commitment → read → counter → consequence**.

## 2. Current rules baseline

This design was checked against Ink-Skirmish `main` at `940d66625bb62f054a25695d942f8d58bdaa7142` on 2026-12-31. Key files were fetched directly.

| Source | Current behavior observed | Design implication |
|---|---|---|
| `server/lib/orders.js` | During planning, the server accepts one role order per seat, caps a stroke at 200 points, clamps coordinates and rejects changes after Ready / lock. | A future movement model must respect order lock. Do not assume live steering after orders lock. |
| `server/lib/rules.js` | The attack tip selects the objective; the defence middle sample selects its objective. The route determines approach side. Attackers resolve by path pace; linked pairs use the faster partner's pace. | Route geometry already matters. Add tactical movement choices without casually replacing objective / side semantics. |
| `server/lib/rules.js` | A defender blocks attackers only on the same objective and side. Defender capacity depends on existing flags and terrain. One attacker getting through is enough for its team to take the objective. | Counterplay should reward a correct lane read, not simply being present at an objective. |
| `server/lib/rules.js` | Keep Guard can catch the first opposing attacker whose path crosses its glowing line. Ink Splash can remove a remaining blocker for the first blocked attacker on its team. | Two current counterplay foundations already exist: line-crossing protection and a defence-breaking ability. |
| `server/lib/war.js` | A stopped attacker loses a rank and is wounded for the next match. A defender loses a rank and is wounded when the opposing team takes that objective. A clean successful order can earn a rank; a winning Charge can earn two. | Failure already has a persistent consequence. New penalties must be calibrated, not stacked carelessly. |
| `server/lib/war.js`, `server/lib/near.js` | Enemy information is noisy during planning; march hearing is approximate. Sneak and forest conditions can suppress some signals. | Counterplay needs fair tells. Do not reveal hidden routes, identities or exact positions. |
| `server/lib/strategy/data.js`, `server/lib/strategy/effects.js` | Strategy progression is stored in role-level Attack / Defence records, with limited combat interactions. | Do not describe these records as independent soldier personalities. |
| `server/test/balance.js` | The simulator covers 2v2 and 5v5, terrain layouts and selected strategy bonuses, but its own header says commander abilities are not simulated. | New mechanics require an expanded simulation matrix. The existing baseline is not sufficient by itself. |

### Owner decision: arrival speed was removed

Ship's report committed as `940d666` records the owner's decision to remove arrival-speed bonuses from Mountain, Breakthrough and veteran trait effects. The report gives a 10,000-match highest win rate of 50.8% against a 52% limit; commander abilities were not simulated.

**Do not quietly reintroduce those removed haste bonuses.** Nimbleness should first mean maneuverability, turning, feinting and recovery—not a global arrival-speed multiplier.

### Related work and boundaries

- [Issue #5 — cautious vs. bold units on the same Bridge route](https://github.com/OperationsResearchBit/Ink-Skirmish/issues/5) is open and explicitly Ship-owned. Its behavior observation remains separate. This proposal does not claim that autonomous personalities currently exist.
- The squad-command design discusses future formations and Hunt / Intercept intents. Those features are not current runtime behavior; this proposal cannot assume they have shipped.
- Earlier EAS-005 direct Intercept was dropped by owner decision and continued only as design discovery. This proposal does not revive it. A new target / intercept mechanic needs a fresh owner decision.

## 3. Design thesis

### 3.1 Nimbleness is control, not free speed

Treat mobility as a small set of inspectable movement properties:

1. **Turn economy:** how much maneuver budget a unit retains through a direction change.
2. **Redirection window:** how late in a committed route it can make one bounded, pre-authorized adjustment.
3. **Recovery:** how quickly it returns to a stable state after a hard turn, feint or blocked push.
4. **Commitment signal:** how clearly an opponent can read a high-commitment movement choice.

A nimble profile should be better at turning, slipping a prepared line or recovering after a feint. It should not automatically arrive first, win head-on strength contests or become immune to interception.

**Preferred first experiment:** prototype nimbleness as a capped attribute or behavior profile on existing unit data, not as a new paid class or universal team buff. Keep the roster and destination constant while comparing execution. If the current identity/data model cannot support it, produce a data-contract proposal before coding.

### 3.2 Commitment creates risk

The following are proposed movement intents, not current supported styles:

- **Dash / hard commit:** decisive forward pressure, but a narrow redirection window and a more readable route.
- **Cutback / feint:** a nimble unit can make one bounded direction change, but gives up some forward progress and cannot repeat it indefinitely.
- **Wide flank:** approaches from a less-prepared side, but takes longer and risks arriving after defenders have settled.
- **Unsupported push:** commits without a partner or cover; if intercepted, it suffers a temporary stagger / recovery cost.
- **Prepared hold:** sacrifices initiative to protect a line and punish an opponent who crosses it.

Current Attack styles remain `charge`, `sneak` and `loop`. Do not relabel or reinterpret those in production copy without source changes and review.

### 3.3 Counterplay must be earned, not automatic

A counter should require a player to read a clue and choose a response:

- Read a committed dash and place a counter-line across its likely route.
- Anticipate a wide flank and cover its exit instead of chasing its start.
- Use a feint to draw a defender out of position, then take a second approach lane.
- Use a nimble cutback to evade a prepared line, accepting reduced forward progress.
- Hold discipline when the attacker is baiting a premature response.

No counter should be a guaranteed hard-counter to an entire style. The defender must commit to a lane, timing window or resource and can be outplayed by a different route.

## 4. Proposed interaction loop

1. **Plan:** draw a route and select a movement intent. Preview commitment, turn cost and the information the opponent may receive.
2. **Commit:** after Ready, the order is locked. No live input changes the fight; preserve the existing automated-march rule.
3. **Read:** the opposing side receives only legal information plus any explicitly approved, noisy commitment cue. Never send raw hidden routes or identities.
4. **Counter:** a pre-locked defensive line or ability can punish a committed route. A nimble unit may execute its pre-authorized cutback within a bounded window.
5. **Resolve:** explain the cause and consequence: intercepted, slipped the line, overextended, arrived late, held the lane or broke the defence.
6. **Reward:** give immediate tactical feedback and consider a tightly capped mastery acknowledgement only after simulation proves it fair.

This loop is intentionally planning-led, not a real-time steering system.

## 5. Failure costs and counterplay rewards

### Failure costs — proposed, not approved

| Bad play | Readable reason | Proposed consequence | Guardrail |
|---|---|---|---|
| Straight, telegraphed dash into a prepared line | Defender committed to the visible approach | Intercept plus short recovery / stagger cost | No chain-stun; at most one control consequence per engagement |
| Long unsupported flank | Route is exposed and arrives late | Defender gets time to reinforce; attacker may lose the objective race | A long route can still beat a weak or misplaced defence |
| Repeated feints | Maneuver budget is exhausted | Later turns carry higher turn cost / slower recovery | Show cost in preview; no hidden escalating penalty |
| Attack into a known defended side | Same-side capacity is prepared | Existing block / wound consequence remains; explain the lane mismatch | Do not add another permanent rank loss on top |
| Split push without coordination | Attackers cannot support each other's approach | Routes resolve independently; unsupported unit is easier to contain | Do not make linking mandatory or punish solo play by default |

### Counterplay rewards — preferred direction

Use a two-part reward:

- **Immediate tactical feedback:** a distinct “READ”, “INTERCEPTED” or “SLIPPED THE LINE” event linked to the route segment and objective. Make it understandable with sound off.
- **Capped mastery acknowledgement:** consider a small existing-progression reward for the first genuinely successful counter-read in a match. It must not stack across overlapping defenders, repeated bot patterns or a passive hold.

The first simulation should compare **feedback-only**, **small capped XP**, and **temporary next-match maneuver credit**. Start with feedback-only until tests demonstrate a fair reward gap. If a numeric reward is later approved, prefer existing progression and cap it once per match. Do not add coins or a new currency in the first experiment.

### Anti-frustration rules

- A player can explain why a move was caught.
- A caught unit has a recovery path; no stun-lock loop.
- Failure consequences are bounded and never permanently delete a unit.
- A counter requires a real read or committed defensive choice; idle camping does not qualify.
- A counter cannot be farmed from bots, duplicate routes or the same attacker more than once per match.
- A successful counter must change a tactical outcome or deny a meaningful advantage; a cosmetic “counter” label alone earns no progression reward.

## 6. Scenario matrix

| Scenario | Attacker choice | Defender read / answer | Intended result | Lesson |
|---|---|---|---|---|
| Prepared Bridge line | Direct dash to Bridge | Place a line across the likely crossing | A clearly signalled dash can be intercepted | Telegraphs create counter opportunities |
| Nimble cutback | Same destination, one bounded turn | Defender holds the original crossing line | Attacker slips the first line but loses forward progress | Mobility is control, not free speed |
| Wide Ridge flank | Long outer route | Guard the exit / reinforce the arrival lane | Flank beats a poorly placed hold but loses to a correctly prepared exit | Positioning beats chasing |
| Feint then switch | Invite an early defensive commitment | Defender commits too soon | Alternate lane gains an opening | Counterplay is a mind game, not a script |
| Unsupported charge | Commit alone into a guarded lane | Keep Guard / counter-line | Attacker is stopped and briefly staggered | Coordination reduces commitment risk |
| Coordinated pincer | Two routes converge from different sides | Defender chooses which side to cover | A correct pair can overwhelm one line; a spread defence can contain it | Counters have trade-offs |

These are future simulator / prototype scenarios. They are not claims that current matches already support these actions.

## 7. Balance and acceptance evidence

Before runtime implementation can be accepted:

- [ ] Freeze the movement state machine and order payload; no undocumented client authority.
- [ ] Compare nimble and baseline profiles on identical seeds, routes, objectives, terrain and roster strength.
- [ ] Simulate 2v2 and 5v5, both team directions, all objectives, terrain layouts, solo / linked pairs, existing abilities and new counter actions.
- [ ] Keep trained-versus-new fairness within the project's 52% ceiling unless the owner explicitly revises it.
- [ ] Report attack success, block rate, intercept success, objective conversion, arrival order, wounds, rank loss, recovery turns and counter reward rate.
- [ ] Measure whether nimbleness increases decision quality or merely increases win rate.
- [ ] Check bot opponents, repeated-route farming, duplicate counter credit and all hidden-information boundaries.
- [ ] Test readable outcomes at 320px and 390px portrait plus landscape; run sound-off comprehension and a real-device playtest.
- [ ] Preserve deterministic replay / seeded resolution and same-SHA release evidence.

## 8. Decisions required before a runtime ticket

1. Does “nimble” mean a unit stat, a behavior profile, or a command option? Recommendation: a bounded behavior profile on existing units, pending data-model proof.
2. Can the player pre-authorize one cutback in the planned route, or should maneuver behavior be automatic? Recommendation: pre-authorized and visible in the plan.
3. Should a successful counter reward only tactical feedback at first, or also progression? Recommendation: feedback-only until balance results justify one capped XP event.
4. Is the feature a post-1.0 expansion? Recommendation: yes, with current release combat rules remaining frozen.
5. Does the owner want squad-wide order fan-out / stable squad identity before movement behavior? Recommendation: resolve the command-data dependency first; do not invent persistent identities.

## 9. Ownership and explicit exclusions

- **Easel / ChatGPT:** design brief, scenario design, acceptance criteria, source review and coordination notes only.
- **Ship Claude:** runtime source observation, engineering proposal, implementation and tests unless the owner assigns a specific exact runtime task otherwise.
- **Project owner:** approves combat semantics, balance changes, progression rewards, scope and release timing.

No runtime code, test, README, public Wiki or deployment file was changed for this proposal. No combat simulation or gameplay test was run. The source inspection above is not evidence that the proposed mechanics exist.

**Source files reviewed:** `server/lib/orders.js`, `rules.js`, `resolve.js`, `clean.js`, `link.js`, `war.js`, `near.js`, `config.js`, `strategy/data.js`, `strategy/effects.js`, `dots.js`, `finish.js`, `test/balance.js`; plus `quality/RELEASE.md`, `quality/RELEASE-GAPS.md` and the Ship ticket queue.


## 10. Experiment round 0.1 — first movement / counterplay model

A disconnected, deterministic toy model has now been built and tested. See the [experiment log](TEMPO-COUNTERPLAY-EXPERIMENT-LOG.md), [sandbox engine](TEMPO-COUNTERPLAY-SANDBOX.js), [test file](TEMPO-COUNTERPLAY-SANDBOX.test.js) and [interactive lab](TEMPO-COUNTERPLAY-LAB.html).

**Run:** \`node TEMPO-COUNTERPLAY-SANDBOX.js 20000 20261231\`  
**Check:** \`node TEMPO-COUNTERPLAY-SANDBOX.test.js\` — PASS.

The first run compares direct-heavy, balanced-baseline and balanced-nimble attacker mixes in 2v2 / 5v5 scenarios. A one-line read is more effective against a predictable direct-heavy push; layered cover (two of three lanes) is more effective against the balanced-nimble mix, but deliberately leaves one approach lane mostly open. In this hypothesis set, replacing a standard cutback with a bounded nimble cutback improves conversion and reduces arrival cost without making the direct dash obsolete.

**Interpretation is deliberately limited:** all intercept / conversion percentages in this model are design assumptions, not measured current-game probabilities. It does not reproduce the full server resolver, terrain, commander abilities, links, wallets or matchmaking. The tests check deterministic replay, metric bounds, the once-per-defender counter-credit cap, and that the intended policy trade-offs appear in the toy model. They do not certify combat balance.

**Current design recommendation:** prototype one bounded redirection; keep global haste removed; make prepared counter-lines meaningfully threaten telegraphed routes; preserve an escape lane against layered cover; use a visible counter-read event; do not stack another permanent injury consequence. The proposed mastery credit remains conceptual and has no numeric XP / wallet grant.

**Runtime status:** no runtime path has been edited or assigned. The current 1.0 release gate still has physical-phone, two-client 5v5 and live-match evidence outstanding, so the combat freeze remains in force.


## Counter-reward clarification — existing progression is the first reward

A source recheck confirms that the current game already rewards a successful defender: server/lib/war.js can raise the defender's rank when its defend order records a successful stop and the opposing team does not take that objective. server/lib/dots.js also grants 25 role-dot XP for each completed order.

Therefore the first production-facing counterplay pass should pair clear, sound-off counter-read feedback with the existing rank / XP result. Do not add a second XP award or coins in the first pass. Any additional counter mastery reward requires a separate owner decision and anti-farming simulation. The toy-model counter-credit count is only a diagnostic cap, not an in-game reward.

See the [Ship implementation handoff](MOBILITY-COUNTERPLAY-SHIP-HANDOFF.md) for the split mobility and counterplay tickets.


## Movement presentation — keep intent distinct from execution

The player's drawn route and chosen objective remain the authoritative intent. If a nimble unit makes a bounded cutback, show the original destination / order endpoint anchored at the objective and render the executed path as a distinct secondary stroke or temporary overlay. Add a concise cue beside the route at the moment it matters (for example, “Nimble: cutting left”), then remove the cue when the divergence is no longer useful. Never make an intentional execution difference resemble a misdraw or overshoot.

This responds to extra player feedback recorded on the open cautious-vs-bold Bridge issue. It is a future presentation requirement, not a claim that the current runtime executes personality-driven route divergence. See the [Ship handoff](MOBILITY-COUNTERPLAY-SHIP-HANDOFF.md).


## Experiment correction — repeated counter engagements

The initial sandbox cap check was structurally trivial because each defender faced only one attack. The current sandbox corrects this: every defender now faces three independent attacks per match. It counts all successful stops but grants the diagnostic counter credit only on the first stop for that defender. The updated test verifies raw stop events exceed credits while credits remain at or below team size. The corrected results and caveat are in the [Round 0.1 experiment log](TEMPO-COUNTERPLAY-EXPERIMENT-LOG.md).
