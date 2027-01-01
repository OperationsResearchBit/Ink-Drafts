# Validation status

**Status: automated sandbox validation passed; browser/device validation pending.**

## Current CI workflow configuration

The workflow definition was updated on `main` in [commit `9adcf9b`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/9adcf9b44bbf2cc3949e259249fb7b800ddaa72b) to use `actions/checkout@v7`, `actions/setup-node@v7` and Node.js 24. [Commit `5fcfaed`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/5fcfaed92478c5e76978d8b54d1560b4604932d1) adds an explicit Node.js 24 major-version assertion before syntax/tests.

**Validation status:** no matching completed Actions run is visible yet for the new workflow configuration. The latest completed code-bearing test result remains run #11 on Node.js 22.24.0, recorded below. Do not claim the Node.js 24 action upgrade or version assertion passed until a run on that configuration is visible and successful.

## Tactics catalogue-wide regression validation

The full expanded card-effect regression was added and verified on exact commit [`75fe8852797ddd03c74fe0de60c0cdb43a6e52ac`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/75fe8852797ddd03c74fe0de60c0cdb43a6e52ac):

- Workflow: Formation Clash Sandbox, run #36 ([run details](https://github.com/OperationsResearchBit/Ink-Drafts/actions/runs/53061629079)).
- Job `validate`: completed successfully.
- Node.js: `v24.24.0`; explicit Node 24 version assertion passed.
- `npm run check`: passed (25 syntax checks).
- `npm test`: 23 passed, 0 failed, cancelled, skipped or todo.

The added catalogue-wide test executes all 19 cards in `MORE_CARDS` against a state with sufficient action points and verifies their provisional flags/counters and final zones. This complements the focused card atomicity/target/deck tests and the 14 core/UI tests.

## Expanded tactics/skills and Node.js 24 validation

The expanded card/deck/skill prototype and latest state-safety checks passed the updated workflow on exact commit [`0cf0e54f93afbce2409cccf2c66eeb311041a575`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/0cf0e54f93afbce2409cccf2c66eeb311041a575):

- Workflow: Formation Clash Sandbox, run #34 ([run details](https://github.com/OperationsResearchBit/Ink-Drafts/actions/runs/53061497372)).
- Job `validate`: completed, conclusion `success`.
- Runtime: Node.js `v24.24.0`.
- Node major-version assertion: passed.
- `npm run check`: passed, including all core/UI modules and the core/UI/tactics test source files (25 syntax checks).
- `npm test`: 22 passed, 0 failed, cancelled, skipped or todo.

The eight new tactics regression tests cover card validation, the action-resource key and affordability, effect atomicity (including nested invalid data, thrown/async effects and unsafe state descriptors), Rally's cost refund, quick/passive zones, Focus Fire target requirements, deck-copy isolation, deterministic/atomic shuffle and contested skill checks.

This is still a disconnected prototype pass. It does not prove that card flags are consumed by a combat/turn resolver, that passive/hidden effects expire or trigger correctly, or that any card/skill balance is approved. Browser/device, multiplayer, target integration and deployment checks remain outstanding.

## Latest core-hardening validation

The baseline core-code/test snapshot on Node.js 22 was verified successfully; the newer Node.js 24 run above is the current validation:

- Commit: [`28047d906a7930bf50b02c5ccedffa5c0073648d`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/28047d906a7930bf50b02c5ccedffa5c0073648d)
- Workflow: Formation Clash Sandbox, run #11 ([run details](https://github.com/OperationsResearchBit/Ink-Drafts/actions/runs/53060580344))
- Job: `validate` — completed, conclusion `success`
- Environment: Node.js `v22.24.0`
- `npm run check`: passed.
- `npm test`: 14 passed, 0 failed, 0 skipped.

The tests now include defensive regression coverage for complete nested save validation, explicit version-0 default migration, invalid nested saves, canonical alliance IDs, alliance/faction score overflow, event-effect failure atomicity, malformed event cards, duplicate clash owners and aliased unit state.

These changes improve the isolated sandbox's validation quality. They do not establish production identity, server authority, database transactions, anti-cheat, browser/device accessibility or deployment readiness.

## Verified CI run

The Formation Clash sandbox workflow completed successfully on the following exact source commit:

- Commit: [`24f293df89b184472437a8e9873306a7e6186092`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/24f293df89b184472437a8e9873306a7e6186092)
- Workflow: Formation Clash Sandbox, run #1 ([run details](https://github.com/OperationsResearchBit/Ink-Drafts/actions/runs/53059257549))
- Job: `validate` — completed, conclusion `success`
- Environment: Node.js `v22.24.0`, npm `10.9.9`

### Results

| Check | Result | Evidence |
|---|---|---|
| `npm run check` | **Passed** | Syntax check completed successfully for the demo entry point and all listed core/UI modules. |
| `npm test` | **Passed** | 14 tests passed; 0 failed, cancelled, skipped, or todo. |

The workflow job log confirms both commands ran successfully on the exact commit above. No test result from a different SHA is substituted.

## Still required

- Open `index.html` in a supported desktop browser and verify the canvas, water texture, status text and controls.
- Verify each action through both the canvas hit targets and HTML buttons.
- Verify keyboard focus/activation and assistive-technology labels.
- Check narrow/mobile viewport layout, pointer/touch interaction and console errors.
- Record browser/OS versions, viewport dimensions, exact results and a screenshot or recording.

No browser, screen-reader, physical-device, multiplayer, live-server, production integration or deployment validation is claimed.

## Ship / deployment boundary

This CI certifies only the disconnected prototype in `sandbox/formation-clash-rules/`. It does not certify an Ink-Skirmish integration or any deployable game. The target game/repository, authoritative rule provenance or explicit new-ruleset approval, runtime architecture, and deployment owner must be confirmed before runtime implementation begins.
