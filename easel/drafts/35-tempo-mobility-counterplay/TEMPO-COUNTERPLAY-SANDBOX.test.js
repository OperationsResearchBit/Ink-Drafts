'use strict';
const assert = require('node:assert/strict');
const { ENGAGEMENTS_PER_DEFENDER, runExperiment } = require('./TEMPO-COUNTERPLAY-SANDBOX');

const first = runExperiment({ matches: 5000, seed: 42 });
const replay = runExperiment({ matches: 5000, seed: 42 });
assert.deepEqual(first, replay, 'same seed must reproduce identical results');
assert.equal(first.results.length, 12, 'covers 2v2/5v5 × single/layered × three policies');
assert.equal(ENGAGEMENTS_PER_DEFENDER, 3, 'each defender faces repeated attacks so the reward cap is exercised');

for (const row of first.results) {
  for (const key of ['interceptPct', 'breakthroughPct', 'conversionPct']) {
    assert.ok(row[key] >= 0 && row[key] <= 100, key + ' must remain a percentage');
  }
  assert.ok(row.counterCreditsPerMatch >= 0 && row.counterCreditsPerMatch <= row.teamSize,
    'counter credit cannot exceed one per defender per match');
  assert.equal(row.maxCounterCreditsPerMatch, row.teamSize);
  assert.equal(row.attacksPerMatch, row.teamSize * ENGAGEMENTS_PER_DEFENDER);
  assert.ok(row.rawStopEventsPerMatch >= row.counterCreditsPerMatch,
    'repeated tactical stops must not produce more mastery credits');
}

for (const row of first.results) {
  if (row.policy === 'directHeavy' && row.defense === 'single') {
    assert.ok(row.rawStopEventsPerMatch > row.counterCreditsPerMatch,
      'repeated stops must exceed once-per-defender counter credit');
  }
}

for (const teamSize of [2, 5]) {
  for (const defense of ['single', 'layered']) {
    const rows = first.results.filter(r => r.teamSize === teamSize && r.defense === defense);
    const directHeavy = rows.find(r => r.policy === 'directHeavy');
    const baseline = rows.find(r => r.policy === 'balancedBaseline');
    const nimble = rows.find(r => r.policy === 'balancedNimble');

    assert.ok(nimble.conversionPct > directHeavy.conversionPct,
      'varying approach choices should outperform a direct-heavy policy in this hypothesis set');
    assert.ok(directHeavy.meanArrivalUnits < nimble.meanArrivalUnits,
      'direct-heavy policy should be faster on average, preserving the speed/risk trade-off');
    assert.ok(nimble.conversionPct > baseline.conversionPct,
      'nimble cutback should outperform the same policy mix with baseline cutback assumptions');
    assert.ok(nimble.meanArrivalUnits < baseline.meanArrivalUnits,
      'nimble cutback should cost less arrival time than standard cutback');
  }
}

for (const teamSize of [2, 5]) {
  const singleDirect = first.results.find(r => r.teamSize === teamSize && r.defense === 'single' && r.policy === 'directHeavy');
  const layeredDirect = first.results.find(r => r.teamSize === teamSize && r.defense === 'layered' && r.policy === 'directHeavy');
  const singleNimble = first.results.find(r => r.teamSize === teamSize && r.defense === 'single' && r.policy === 'balancedNimble');
  const layeredNimble = first.results.find(r => r.teamSize === teamSize && r.defense === 'layered' && r.policy === 'balancedNimble');
  assert.ok(singleDirect.interceptPct > layeredDirect.interceptPct,
    'a focused read should punish a telegraphed direct-heavy push');
  assert.ok(layeredNimble.interceptPct > singleNimble.interceptPct,
    'layered cover should better contain an adaptive mix while leaving a lane open');
}

console.log('PASS: deterministic replay, bounded metrics, repeated-stop mastery cap, baseline-vs-nimble comparison, and counterplay trade-offs');
