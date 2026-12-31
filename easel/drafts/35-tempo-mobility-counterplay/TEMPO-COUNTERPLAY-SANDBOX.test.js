'use strict';
const assert = require('node:assert/strict');
const { runExperiment } = require('./TEMPO-COUNTERPLAY-SANDBOX');

const first = runExperiment({ matches: 5000, seed: 42 });
const replay = runExperiment({ matches: 5000, seed: 42 });
assert.deepEqual(first, replay, 'same seed must reproduce identical results');
assert.equal(first.results.length, 8, 'covers 2v2/5v5 × single/layered × two policies');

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
    const adaptive = rows.find(r => r.policy === 'adaptive');
    assert.ok(adaptive.conversionPct > directHeavy.conversionPct,
      'varying approach choices should outperform a direct-heavy policy in this hypothesis set');
    assert.ok(directHeavy.meanArrivalUnits < adaptive.meanArrivalUnits,
      'direct-heavy policy should be faster on average, preserving the speed/risk trade-off');
  }
}

for (const teamSize of [2, 5]) {
  const singleDirect = first.results.find(r => r.teamSize === teamSize && r.defense === 'single' && r.policy === 'directHeavy');
  const layeredDirect = first.results.find(r => r.teamSize === teamSize && r.defense === 'layered' && r.policy === 'directHeavy');
  const singleAdaptive = first.results.find(r => r.teamSize === teamSize && r.defense === 'single' && r.policy === 'adaptive');
  const layeredAdaptive = first.results.find(r => r.teamSize === teamSize && r.defense === 'layered' && r.policy === 'adaptive');
  assert.ok(singleDirect.interceptPct > layeredDirect.interceptPct, 'a focused read should punish a telegraphed direct-heavy push');
  assert.ok(layeredAdaptive.interceptPct > singleAdaptive.interceptPct, 'layered cover should better contain an adaptive mix while leaving a lane open');
}

console.log('PASS: deterministic replay, bounded metrics, counter-credit cap, and policy trade-off checks');
