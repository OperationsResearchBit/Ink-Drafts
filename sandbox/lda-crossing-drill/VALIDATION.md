# Validation record

## Local checks

**Environment:** Node.js v22.16.0, npm 10.9.2.

The sandbox source and test files were assembled in a temporary local verification directory from the authored module contents. A fresh Git checkout was not available in this execution environment because DNS could not resolve `github.com`; therefore this is a local source-copy verification, not a clean-checkout or CI result.

Commands run:

- `npm run check` — passed. All configured JavaScript syntax checks completed successfully.
- `npm test` — passed, 14 tests, 0 failures.

Coverage includes:
- Nine unique neutral participant IDs and roster validation.
- Rejection of duplicate, missing, unknown and malformed IDs.
- Ordered checkpoint starts and rejection of skips/repeats.
- Participant acknowledgement uniqueness and membership.
- Completion only after all nine acknowledgements.
- Reset behavior and immutable/atomic transitions.
- Invariant checks for inconsistent roster, checkpoint, acknowledgement and lifecycle state.

## Not tested

- A fresh checkout of the pushed branch (network DNS unavailable).
- A GitHub Actions run for this sandbox.
- Browser rendering, keyboard-only interaction, screen-reader behavior or physical-device behavior.
- Human playtesting or production integration.

The test result validates only the disconnected abstract workflow implementation. It does not validate real-world procedures or authorize any production use.
