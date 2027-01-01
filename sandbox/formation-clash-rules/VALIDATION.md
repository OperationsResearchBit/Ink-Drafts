# Validation status

**Status: automated sandbox validation passed; browser/device validation pending.**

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
