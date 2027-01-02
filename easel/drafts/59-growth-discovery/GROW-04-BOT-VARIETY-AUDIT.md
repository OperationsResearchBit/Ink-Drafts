# GROW-04 — Bot personality and match-variety audit

**Audit date:** 2027-01-02  
**Source:** `server/bots.js` on Ink-Skirmish main  
**Disposition:** Existing variety already exists; improve explainability and measurement before adding personalities.

## Source findings

The current bot module:
- Defines per-seat `STYLE` weights alternating bold-brush and careful-hand tendencies.
- Uses two `MOODS`: a sweep pattern that spreads attackers and a guard pattern that distributes defenders before pairing.
- Selects a personality from `generalist`, `aggressor` and `sentinel`.
- Personality values adjust attack preference and willingness to pile onto an already-contested spot.
- Emits a short tell for each style: spread squads, all-out attack, or guard.
- Chooses among attack/defense options using randomized utility values and counts of same-team orders.
- Explicitly documents that bots never peek at enemy orders.

The code comments say weights were tuned by simulation against rushing, turtling and random teams. This audit did not reproduce those simulations or inspect a stored benchmark.

## Independent critique

**Keep:** hidden enemy orders remain hidden; behavior changes preferences rather than information access; tells give players a clue about style.

**Risk:** `pick=rand=>Object.keys(STYLES)[rand()*3|0]` depends on object key order and assumes a well-behaved random value. The planner also uses random mood selection and random tie/utility noise. These are acceptable implementation choices only if the random source is controlled in tests and the selected style is surfaced consistently to the player.

**Avoid:** adding more named personalities that only change labels; increasing hidden strength/difficulty; allowing bots to react to enemy orders before reveal; making the bot omniscient about hidden state.

## Behavior matrix (existing source behavior)

| Style | Current preference | Player-facing tell |
|---|---|---|
| Generalist | Neutral attack/pile modifiers | “They spread their squads about.” |
| Aggressor | Increased attack and pile preference | “They like to go all out on attack.” |
| Sentinel | Reduced attack preference; more defensive tendency | “They dig in and guard.” |

Mood layer:
- Sweep: prefer spreading attacks and covering distinct spots.
- Guard: prefer covering spots, then pairing up.
- Seat style: small bold/careful adjustment layered over mood and personality.

## Safe next improvements (proposal only)

1. Make style selection and mood selection injectable/seeded for deterministic tests.
2. Add tests proving bot decisions depend only on own team orders and public game state.
3. Measure style distribution, attack/defense mix, concentration per spot, win rate and decision entropy across seeded batches.
4. Check whether player-facing tells predict the actual tendency often enough to be meaningful, without becoming a deterministic script.
5. Keep personality names/tells as cosmetic presentation separate from planner weights.

## Evaluation matrix

- **Repeatability:** same seed + same public state produces same plan.
- **Variety:** different seeds produce observable but bounded variation.
- **Fairness:** no enemy-order reads before lock/reveal; no access to hidden wallet or private data.
- **Comprehension:** player can state the broad bot tendency after seeing its tell.
- **Balance:** no style has a persistent win-rate advantage outside an owner-approved tolerance.
- **Robustness:** malformed/edge random values cannot produce invalid spot indices or missing styles.

## Proposed measurements

Run at least 10,000 seeded bot decisions per style/mood combination in simulation. Report:
- attack/defense share;
- distribution across three spots;
- average friendly clustering;
- style-vs-style win rate;
- decision entropy;
- determinism check failures.

Do not publish numeric claims until the simulation harness and dataset are reviewed.

**Status:** Source audit and test matrix complete. No bot code changed; no simulation results claimed.
