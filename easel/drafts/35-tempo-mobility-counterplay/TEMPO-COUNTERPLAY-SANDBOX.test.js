'use strict';
const assert = require('node:assert/strict');
const { runExperiment } = require('./TEMPO-COUNTERPLAY-SANDBOX');

const first = runExperiment({ matches: 5000, seed: 42 });
const replay = runExperiment({ matches: 5000, seed: 42 });
assert.deepEqual(first, replay, 'same seed must reproduce identical results');
assert.equal(first.results.length, 12, 'covers 2v2/5v5 × single/layered × three policies');

for (const row of first.results) {
  for (const key of ['interceptPct', 'breakthroughPct', 'conversionPct']) {
    assert.ok(row[key] >= 0 && row[key] <= 100, key + ' must remain a percentage');
  }
  assert.ok(row.counterCreditsPerMatch >= 0 && row.counterCreditsPerMatch <= row.teamSize,
    'counter credit cannot exceed one per defender per match');
  assert.equal(row.maxCounterCreditsPerMatch, row.teamSize);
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

console.log('PASS: deterministic replay, bounded metrics, counter-credit cap, baseline-vs-nimble comparison, and counterplay trade-offs');
