# Tempo & Counterplay — experiment log

**Round:** 0.1 · **Date:** 2026-12-31  
**Status:** Toy-model experiment passed its local deterministic checks. This is design evidence only, not authoritative game balance.  
**Code:** [Sandbox engine](TEMPO-COUNTERPLAY-SANDBOX.js) · [Sandbox tests](TEMPO-COUNTERPLAY-SANDBOX.test.js) · [Interactive lab](TEMPO-COUNTERPLAY-LAB.html)  
**Parent:** [Tempo, Mobility & Counterplay design](TEMPO-MOBILITY-COUNTERPLAY-DESIGN.md).

## Experiment question

Can a movement model make nimble units better at one bounded redirection, make predictable hard commits easier to counter, and give defenders a capped recognition reward—without reintroducing universal arrival haste or making one defensive posture dominate every approach?

## Model

The sandbox represents three independent attacker engagements against each defender per match. A 2v2 scenario therefore contains six engagements per match; 5v5 contains fifteen. This repeated-engagement setup lets the model compare every tactical stop with the once-per-defender mastery-credit cap.

### Movement assumptions

| Action | Relative arrival cost | Single-line intercept chance | Layered-line intercept chance when covered | Conversion chance when clear |
|---|---:|---:|---:|---:|
| Direct dash | 1.00× | 72% | 90% | 65% |
| Wide flank | 1.32× | 30% | 54% | 62% |
| Standard cutback | 1.36× | 48% | 78% | 60% |
| Nimble cutback | 1.14× | 24% | 62% | 67% |

All values above are **hypotheses selected for this first experiment**, not measured probabilities from Ink Skirmish. Nimble means one bounded redirection with lower turn/recovery cost. It is not a global speed or strength bonus.

### Defensive assumptions

- **Single counter-line:** a focused read of one likely lane; no uncovered-lane chance is modeled.
- **Layered cover:** covers two of three approach lanes. When the route uses the uncovered lane, the intercept chance is 2%.
- The table's layered intercept values are conditional on the route entering a covered lane. The simulation applies the two-thirds coverage probability before sampling that conditional catch chance.

### Attacker policies

- **Direct-heavy:** 75% direct dash, 15% wide flank, 10% nimble cutback.
- **Balanced baseline:** 25% dash, 35% flank, 40% standard cutback.
- **Balanced nimble:** the same mix, replacing standard cutback with nimble cutback.

This isolates the maneuverability hypothesis: balanced baseline and balanced nimble make the same high-level choices except for the cutback profile.

### Counter reward assumption

The sandbox counts at most **one counter-mastery credit per defender per match**, even when that defender faces three attacks. It separately records all successful stop events, so repeated tactical stops can exceed the credited reward count. This is an anti-farming diagnostic, not a new in-game currency or progression grant. Current source already has a defender rank-up when the defender's did flag is set and the objective is not lost (server/lib/war.js), and grants 25 role-dot XP for each completed order (server/lib/dots.js). The first production-facing reward should therefore surface the existing rank-up with clear counter feedback. Do not add new XP or coins unless a later review proves the existing reward is insufficient and the owner approves it.

### Failure consequence

A caught attacker fails the attempt. In production, this would use the existing stopped-attacker consequence (rank loss and wound). No additional permanent injury, rank loss or currency penalty is simulated.

## Run and checks

**Command:** \`node TEMPO-COUNTERPLAY-SANDBOX.js 20000 20261231\`  
**Trials:** 20,000 matches per cell across 12 cells (2v2 / 5v5 × single / layered defence × three attacker policies), with three attacks per defender in every simulated match.  
**Deterministic test:** \`node TEMPO-COUNTERPLAY-SANDBOX.test.js\`  
**Test result:** PASS — same-seed replay, bounded percentages, three repeated engagements per defender, raw stop events exceeding credited rewards, once-per-defender credit cap, baseline-vs-nimble comparison, and counterplay trade-offs.

## Results

Each cell reports the percentage of attacks intercepted, conversions, mean relative arrival cost, raw stop events per match, and mastery credits per match after the one-per-defender cap. The 2v2 cells have six attacks per match; 5v5 cells have fifteen.

| Match size | Defence | Attacker policy | Intercepted | Converted | Mean arrival | Stop events / match | Counter credits / match |
|---|---|---|---:|---:|---:|---:|---:|
| 2v2 | Single | Direct-heavy | 61.13% | 24.90% | 1.062× | 3.668 | 1.883 / 2 |
| 2v2 | Single | Balanced baseline | 47.60% | 32.19% | 1.256× | 2.856 | 1.714 / 2 |
| 2v2 | Single | Balanced nimble | 38.24% | 40.00% | 1.168× | 2.294 | 1.520 / 2 |
| 2v2 | Layered | Direct-heavy | 55.17% | 28.91% | 1.062× | 3.310 | 1.820 / 2 |
| 2v2 | Layered | Balanced baseline | 49.05% | 31.52% | 1.256× | 2.943 | 1.737 / 2 |
| 2v2 | Layered | Balanced nimble | 44.86% | 35.66% | 1.168× | 2.692 | 1.662 / 2 |
| 5v5 | Single | Direct-heavy | 60.91% | 25.21% | 1.062× | 9.137 | 4.699 / 5 |
| 5v5 | Single | Balanced baseline | 47.68% | 32.27% | 1.256× | 7.152 | 4.282 / 5 |
| 5v5 | Single | Balanced nimble | 38.11% | 40.19% | 1.168× | 5.717 | 3.816 / 5 |
| 5v5 | Layered | Direct-heavy | 55.25% | 28.95% | 1.062× | 8.288 | 4.558 / 5 |
| 5v5 | Layered | Balanced baseline | 48.90% | 31.48% | 1.256× | 7.336 | 4.331 / 5 |
| 5v5 | Layered | Balanced nimble | 44.82% | 35.70% | 1.168× | 6.723 | 4.157 / 5 |

## What this round suggests

1. **Predictable hard commits are punishable.** Against a focused single-line read, the direct-heavy policy is intercepted in about 61% of engagements. Its speed advantage remains visible (about 1.06× arrival cost), but its conversion is lower than the balanced nimble policy.
2. **Nimble maneuver has a measurable trade-off in this hypothesis set.** Balanced nimble converts about 40% under single-line defence versus about 32% for the same policy mix using standard cutbacks, while mean arrival cost falls from about 1.26× to 1.17×. It is still slower than the direct-heavy approach.
3. **Counter posture has a matchup, not a universal answer.** A focused single line catches direct-heavy attacks more often than layered cover (about 61% vs. 55%). Layered cover catches the balanced nimble mix more often than a single line (about 45% vs. 38%), but leaves one approach lane mostly open.
4. **Repeated stops do not become repeated mastery payouts.** Each defender faces three attacks per match. In 2v2, direct-heavy / single-line produces 3.668 actual stops per match but only 1.883 credits; in 5v5 it produces 9.137 stops but only 4.699 credits. The per-defender cap is exercised rather than being guaranteed by a one-attack test. This remains a diagnostic, not a finalized XP award.
5. **No extra permanent punishment is justified yet.** Better interception of a predictable route already makes the failed attack lose the objective attempt and use the current wound/rank consequence. Stacking another permanent penalty would be premature.

## Design disposition after Round 0.1

- Keep the **one bounded cutback** as the first nimble prototype candidate.
- Do not add global haste, free strength, repeated free feints, or post-Ready steering.
- Keep both single and layered counter-lines viable; the third lane must remain a genuine escape option against layered defence.
- Make a successful counter read visible in battle/results immediately, alongside the existing defender rank-up when applicable.
- Do not add numeric progression rewards in the first pass; the sandbox validates a once-per-defender cap across three repeated attacks, not an XP amount.
- Do not change the live resolver based on these results. The model is intentionally simpler than the current three-objective, per-seat server rules.

## Known omissions and next evidence

This model does **not** include the authoritative three-objective capture logic, actual drawn-point geometry, side calculation, route intersections, link pairing, terrain affinity, commander abilities, fog-of-war messages, bot planners, progression persistence, or real match scoring. It does not measure player comprehension, device performance or the 52% trained-versus-new threshold. The current server balance harness also notes that commander abilities are not simulated.

Next required work, after the release owner clears the combat freeze:

1. Translate the bounded cutback and lane coverage rules into a deterministic server-side prototype.
2. Extend the authoritative balance harness to include existing commander abilities and both 2v2 / 5v5.
3. Run trained-vs-new, baseline-vs-nimble, single-vs-layered and repeated-counter farming checks on fixed seeds.
4. Confirm a stopped counter uses only the existing rank/wound outcome unless the owner approves a separate temporary recovery consequence.
5. Play paired human matches and ask players to explain the route read, counter and escape lane.
6. Only then decide whether to award a small, capped progression event and define its exact wallet/XP destination.

**Release / ownership boundary:** current 1.0 release checklist still requires physical-phone, 5v5 and live-match evidence. This experiment is disconnected Easel work; it does not lift the release freeze or assign runtime paths to ChatGPT.


## Source clarification — existing defender reward

The current resolver already provides a progression reward for a successful defense: server/lib/war.js sets a defender's rank up when its did flag is true and the opposing team has not taken that objective. server/lib/dots.js also grants 25 XP to each completed role order. The proposed Counter Read should first make this existing outcome visible. A separate counter XP bonus would be additional progression and is not part of the Round 0.1 recommendation.


## Repeated-engagement correction — Round 0.1b

The first version gave each defender only one simulated attack, making the proposed one-credit cap trivially true. That limitation is corrected in the current sandbox: each defender now faces three independent attacks per match, with all stop events counted and only the first stop credited. The automated test now verifies raw stop events exceed mastery credits while credits remain at or below the defender count. Updated tables above use the corrected three-engagement run. This strengthens the toy anti-farming check but does not model real repeated targeting or the full server resolver.
