'use strict';

/**
 * Ink Skirmish — Tempo / Counterplay design sandbox
 * ------------------------------------------------
 * This file is intentionally disconnected from production runtime code.
 * It tests whether the proposed trade-offs create readable counterplay.
 * All probability values are hypotheses, not measured game balance values.
 * Run: node TEMPO-COUNTERPLAY-SANDBOX.js [matches-per-cell] [seed]
 */

const ACTIONS = Object.freeze({
  dash: Object.freeze({
    label: 'Direct dash',
    arrival: 1.00,
    intercept: Object.freeze({ single: 0.72, layered: 0.90 }),
    convertWhenClear: 0.65,
    explanation: 'Fastest route, but the strongest commitment tell. A prepared read punishes it hard.'
  }),
  flank: Object.freeze({
    label: 'Wide flank',
    arrival: 1.32,
    intercept: Object.freeze({ single: 0.30, layered: 0.54 }),
    convertWhenClear: 0.62,
    explanation: 'Harder to read, but slower. The defender can cover the exit if they anticipate the approach.'
  }),
  standardCutback: Object.freeze({
    label: 'Standard cutback',
    arrival: 1.36,
    intercept: Object.freeze({ single: 0.48, layered: 0.78 }),
    convertWhenClear: 0.60,
    explanation: 'A regular unit can change course, but needs more time and is easier to contain with layered cover.'
  }),
  nimbleCutback: Object.freeze({
    label: 'Nimble cutback',
    arrival: 1.14,
    intercept: Object.freeze({ single: 0.24, layered: 0.62 }),
    convertWhenClear: 0.67,
    explanation: 'One bounded redirection slips many single-line reads, but a defender who covers both lanes can still catch it.'
  })
});

const DEFENSE_POSTURES = Object.freeze({
  single: Object.freeze({ coverage: 1.00, uncoveredIntercept: 0.00 }),
  layered: Object.freeze({ coverage: 2 / 3, uncoveredIntercept: 0.02 })
});

const ENGAGEMENTS_PER_DEFENDER = 3;

const POLICIES = Object.freeze({
  directHeavy: Object.freeze({ dash: 0.75, flank: 0.15, nimbleCutback: 0.10 }),
  balancedBaseline: Object.freeze({ dash: 0.25, flank: 0.35, standardCutback: 0.40 }),
  balancedNimble: Object.freeze({ dash: 0.25, flank: 0.35, nimbleCutback: 0.40 })
});

function makeRng(seed) {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function choose(rng, weights) {
  const roll = rng();
  let cumulative = 0;
  for (const [action, weight] of Object.entries(weights)) {
    cumulative += weight;
    if (roll <= cumulative) return action;
  }
  return Object.keys(weights).at(-1);
}

function intercepts(rng, model, defense) {
  const posture = DEFENSE_POSTURES[defense];
  if (rng() < posture.coverage) return rng() < model.intercept[defense];
  return rng() < posture.uncoveredIntercept;
}

function runCell({ matches, teamSize, defense, policy, seed }) {
  const rng = makeRng(seed + teamSize * 101 + (defense === 'layered' ? 7 : 0) + (policy === 'balancedNimble' ? 17 : policy === 'balancedBaseline' ? 29 : 0));
  const mix = POLICIES[policy];
  let attacks = 0;
  let intercepted = 0;
  let breakthroughs = 0;
  let conversions = 0;
  let arrivalTotal = 0;
  let counterCredits = 0;
  const actionTally = Object.fromEntries(Object.keys(ACTIONS).map(key => [key, { used: 0, stopped: 0 }]));

  for (let match = 0; match < matches; match++) {
    // One mastery credit per defender per match. Later stops still matter tactically,
    // but cannot be repeated for progression credit in the same match.
    const creditedDefenders = new Array(teamSize).fill(false);

    for (let defender = 0; defender < teamSize; defender++) {
      for (let attempt = 0; attempt < ENGAGEMENTS_PER_DEFENDER; attempt++) {
        const action = choose(rng, mix);
        const model = ACTIONS[action];
        const caught = intercepts(rng, model, defense);
        attacks++;
        arrivalTotal += model.arrival;
        actionTally[action].used++;

        if (caught) {
          intercepted++;
          actionTally[action].stopped++;
          if (!creditedDefenders[defender]) {
            counterCredits++;
            creditedDefenders[defender] = true;
          }
        } else {
          breakthroughs++;
          if (rng() < model.convertWhenClear) conversions++;
        }
      }
    }
  }

  const pct = n => +(100 * n / attacks).toFixed(2);
  const actionRates = {};
  for (const [key, counts] of Object.entries(actionTally)) {
    actionRates[key] = counts.used
      ? { used: counts.used, stoppedPct: +(100 * counts.stopped / counts.used).toFixed(2) }
      : { used: 0, stoppedPct: null };
  }
  return {
    matches,
    teamSize,
    engagementsPerDefender: ENGAGEMENTS_PER_DEFENDER,
    attacksPerMatch: teamSize * ENGAGEMENTS_PER_DEFENDER,
    defense,
    policy,
    interceptPct: pct(intercepted),
    breakthroughPct: pct(breakthroughs),
    conversionPct: pct(conversions),
    meanArrivalUnits: +(arrivalTotal / attacks).toFixed(3),
    rawStopEventsPerMatch: +(intercepted / matches).toFixed(3),
    counterCreditsPerMatch: +(counterCredits / matches).toFixed(3),
    maxCounterCreditsPerMatch: teamSize,
    actionRates
  };
}

function runExperiment({ matches = 20000, seed = 20261231 } = {}) {
  if (!Number.isInteger(matches) || matches < 1000) {
    throw new Error('matches must be an integer of at least 1,000');
  }
  const results = [];
  for (const teamSize of [2, 5]) {
    for (const defense of ['single', 'layered']) {
      for (const policy of Object.keys(POLICIES)) {
        results.push(runCell({ matches, teamSize, defense, policy, seed }));
      }
    }
  }
  return {
    model: 'illustrative, disconnected tempo/counterplay sandbox',
    seed,
    matchesPerCell: matches,
    actionParameters: ACTIONS,
    defensePostures: DEFENSE_POSTURES,
    policyMixes: POLICIES,
    assumptions: [
      'Each defender faces three independent attacker engagements per match; 2v2 and 5v5 are represented by two or five defenders, each with three approaches.',
      'A single read commits to one predicted lane; layered cover protects two of three lanes but leaves the third mostly open.',
      'When an attack chooses the uncovered lane, its intercept chance is only the posture uncoveredIntercept assumption.',
      'A caught attacker fails the attack and, in production, would face the existing stopped-attacker wound/rank consequence. No extra permanent penalty is simulated.',
      'An attack that slips the line converts with the action-specific illustrative probability.',
      'A defender earns at most one proposed counter-mastery credit per match even across three repeated engagements; every successful catch still stops the attack.',
      'The sandbox does not model the full server resolver, three-objective score, commander abilities, terrain, link pairing, wallets, fog protocol or matchmaking.'
    ],
    results
  };
}

if (require.main === module) {
  const matches = process.argv[2] === undefined ? 20000 : Number(process.argv[2]);
  const seed = process.argv[3] === undefined ? 20261231 : Number(process.argv[3]);
  try {
    const output = runExperiment({ matches, seed });
    console.log(JSON.stringify(output, null, 2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

module.exports = { ACTIONS, ENGAGEMENTS_PER_DEFENDER, POLICIES, runCell, runExperiment };
