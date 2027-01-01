# FC-07 — Formation Clash CI, release validation and deployment

**Source ticket:** [Ink-Drafts #7](https://github.com/OperationsResearchBit/Ink-Drafts/issues/7)  
**Depends on:** FC-04 target/release decision and integrated FC-05/FC-06 implementation.  
**Implementation owner:** Ship Claude / target repository maintainer.

## Objective

Provide reproducible validation for the actual target product and a safe release/deployment process. Keep prototype CI evidence separate from production integration evidence.

## Current sandbox validation (reference only)

The latest core-code/test snapshot was validated by [Formation Clash Sandbox CI run #11](https://github.com/OperationsResearchBit/Ink-Drafts/actions/runs/53060580344):

- Code-bearing commit: [`28047d906a7930bf50b02c5ccedffa5c0073648d`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/28047d906a7930bf50b02c5ccedffa5c0073648d)
- Job `validate`: completed, conclusion `success`.
- Node.js `v22.24.0`.
- `npm run check`: passed.
- `npm test`: 14 passed, 0 failed.

The workflow configuration has since been upgraded on `main` to `actions/checkout@v7`, `actions/setup-node@v7`, Node.js 24 and an explicit major-version assertion (commits [`9adcf9b`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/9adcf9b44bbf2cc3949e259249fb7b800ddaa72b) and [`5fcfaed`](https://github.com/OperationsResearchBit/Ink-Drafts/commit/5fcfaed92478c5e76978d8b54d1560b4604932d1)). **No matching completed run is visible yet for that upgraded configuration.** The Node 22 result above remains valid for the tested code snapshot; it does not validate the new action versions or Node 24 assertion.

All of this certifies only the disconnected Ink-Drafts sandbox. It is not proof of target-repo CI, browser compatibility, multiplayer integrity, staging, hosting or production deployment. See the sandbox [VALIDATION.md](../../../sandbox/formation-clash-rules/VALIDATION.md) for the detailed evidence record.

## Required target validation pipeline

- Static syntax/type/lint checks appropriate to the chosen stack.
- Unit and property/boundary tests for domain rules and validation.
- API/integration tests for authority, concurrent commands, persistence, migration, reconnect and error handling.
- End-to-end browser tests for critical flows.
- Security checks for authorization, untrusted payloads, data ownership and rate limits where networked.
- Build/artifact reproducibility and dependency/license checks.
- Separate staging deployment and smoke test before production.
- Release artifact tagged to the exact validated commit SHA.

## Required release evidence

1. Candidate repository and commit SHA.
2. CI run URL, with every required job/result visible.
3. Browser matrix: browser/version, OS, viewport, result and evidence link.
4. Device matrix: device/OS/browser, orientation, result and evidence link.
5. Multiplayer/live-server checks if in scope: client count, scenario, server build SHA, result and logs.
6. Staging URL and smoke-test results.
7. Production URL, deployment run, deployed SHA and post-deploy smoke test.
8. Backup/migration and rollback plan, including a tested rollback path.
9. Known limitations and explicit release-owner approval.

## Acceptance criteria

- [ ] Target-repository CI runs all required checks on the exact candidate SHA.
- [ ] Automated domain, persistence, API, security and end-to-end tests pass.
- [ ] Browser/device matrix is complete for the agreed support scope.
- [ ] Staging deployment is verified before production.
- [ ] The deployed artifact SHA matches the validated release candidate.
- [ ] Migrations have backup, recovery and rollback evidence.
- [ ] Production smoke test is recorded after deployment.
- [ ] Rollback trigger and owner are named.
- [ ] Release notes and known limitations match the deployed build.
- [ ] Project owner explicitly approves the production release.

## Do not deploy when

- The target repository or deployment destination is unspecified.
- Rule values remain unapproved or CRT content is incomplete.
- Server authority, persistence, user identity or data migration is unresolved for a networked game.
- Required tests, browser/device checks, staging verification or rollback evidence are missing.
- The deployed SHA cannot be matched to the validated candidate.

## Completion report

List candidate/deployed SHAs, workflow run IDs, test output, browser/device evidence, staging and production URLs, migration/rollback results, approver and release timestamp. A green sandbox workflow alone must never close the production deployment ticket.
