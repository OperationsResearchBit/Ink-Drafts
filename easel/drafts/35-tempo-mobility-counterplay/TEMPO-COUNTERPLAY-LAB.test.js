'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, 'TEMPO-COUNTERPLAY-LAB.html'), 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)?.[1];

assert.ok(script, 'interactive lab must contain its self-contained script');
assert.match(html, /id="order-route"[^>]*stroke-dasharray="8 8"/,
  'player order must remain a visible dashed route');
assert.match(html, /id="route"[^>]*stroke="#a64c43"/,
  'unit execution must use a visually distinct red route');
assert.match(html, /id="behavior-cue"[^>]*aria-live="polite"/,
  'execution differences must have an accessible live cue');
assert.match(html, /Drawn order[\s\S]*Executed path[\s\S]*Counter-line/,
  'the route legend must distinguish intent, execution and defense');
assert.match(html, /does not calculate rewards/,
  'the visual lab must not claim to model a progression reward');

const pathBlock = script.match(/const paths = \{([\s\S]*?)\n    \};/)?.[1];
assert.ok(pathBlock, 'movement path map must exist');
for (const action of ['dash', 'flank', 'standardCutback', 'nimbleCutback']) {
  const match = pathBlock.match(new RegExp(action + ": '([^']+)'"));
  assert.ok(match, action + ' route must exist');
  assert.ok(match[1].endsWith('260 72'),
    action + ' execution must preserve the Bridge endpoint');
}
assert.match(script, /byId\('behavior-cue'\)\.textContent = cues\[action\]/,
  'selected movement must update the contextual execution cue');
assert.match(script, /byId\('route'\)\.setAttribute\('d', paths\[action\]\)/,
  'selected movement must update the executed path');
assert.match(script, /byId\('order-route'\)/,
  'the order route must remain separate from the execution path');

console.log('PASS: order / execution separation, fixed objective endpoint, behavior cue and reward disclaimer');
