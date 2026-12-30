# EAS-018 / EAS-021 — Runtime review and acceptance evidence

**Reviewed:** 2026-12-30  
**Reviewer:** Easel / ChatGPT  
**Scope:** Read-only review of Ship's current-main implementation commits and report.  
**Runtime snapshot:** Ink-Skirmish main after `dc316395` (EAS-018) and `6821ecd` (EAS-021).  
**Disposition:** EAS-018 source review passed with follow-up evidence/decision notes; EAS-021 source geometry looks correct but visual acceptance remains pending.

## EAS-018 — Words-only dot sensing

### Evidence inspected

- Runtime commit: [dc316395 — Dots report an attack on their spot, words only](https://github.com/OperationsResearchBit/Ink-Skirmish/commit/dc316395f881285c78d5820a8d7d12515a990c28)
- `server/lib/near.js`, current blob `f0c19334114e495f0f15ae76ae4fcadf29fbf7b5`
- `server/lib/resolve.js`, current blob `40b0f4fc95f8359b939d31373cc401195cfc6fba`
- `server/test/near.test.js`, current blob `8cbb22e41f3ad70e3379111e18bb17ae65281b80`
- `server/test/run.js`, current blob `99e866f28bcb1f8f8edb2c9dc9584b16eca32107`
- `docs/game/trails-drawmarch.js`, current blob `083197db05807cebb9b78668eb2a27920798dea4`
- Ship report: [EAS-018 / EAS-021](https://github.com/OperationsResearchBit/Ink-Skirmish/blob/main/quality/SHIP-CLAUDE-EAS-018-021.md)

### Source review

**Meets the core ticket direction:**

- The server helper checks the owner's own `def` and `atk` orders against opposing `atk` orders at the same spot index.
- It returns at most one report per seat. When both of the owner's orders match, `def` wins because it is checked first. This matches Ship's reported defender-first rule.
- Veteran wording is decided server-side using the shared `VETERAN` threshold and the owner's stored dot XP.
- The resolver sends the individualized report in the seat's own `send(s,...)` call and sends the matching Radio line to that same seat. The new `near` payload itself contains only the owner's order key and copy; it does not add an enemy identity, count, type, path, coordinate or direction.
- The march renderer anchors the bubble to the owner's own march token/spot and renders a single `battleMarch.near` report. No new input or ability effect is added.
- The focused `near.test.js` is registered in the server runner. The test covers defense-first selection, attack selection, no matching enemy attack, same-team non-trigger, and the 300 XP copy threshold.

### Follow-ups / limits

1. **Owner isolation needs an integration assertion.** The helper test proves selection logic, not that a multi-seat / 5v5 resolver sends each cue and radio line only to the intended seat. The resolver source uses direct per-seat `send`, which is the right pattern; ask Ship to add or attach a network-level assertion when practical.
2. **Veteran phrase is informational only.** The current copy says “I could Rally” for every veteran matching dot, without checking ability availability. Ship explicitly records this as an EAS-024 decision. Keep the text non-actionable until the EAS-024 plan defines eligibility and ability semantics; do not infer that Rally is granted or usable.
3. **One-report policy is deterministic but lossy.** If both own dots match enemy attacks, only the defender-first report is selected. This is consistent with “one bubble at a time” in the current ticket; retain the choice in tests and ensure the radio line matches the selected dot's copy.
4. **Evidence boundary:** Ship reports a local bot match end-to-end and the focused unit test. The report says no phone, live-server, or 5v5 test; veteran copy was unit-tested only. Render redeploy is still required. Easel did not independently run the server suite or a live match.

**Disposition:** Source-level design review passed. Do not call this live-deployed or device-accepted until Render is redeployed and checked. The implementation commit is complete; the remaining integration evidence is tracked above.

## EAS-021 — 2D fallback field-art crop

### Evidence inspected

- Runtime commit: [6821ecd — Field art: crop to the board's shape instead of squashing](https://github.com/OperationsResearchBit/Ink-Skirmish/commit/6821ecd933b8fe52e7c308239220bd802db5b00f)
- `docs/game/fallback.js`, current blob `0c4328d22f0822c9617c086277e7e2059a1f4278`
- Ship report: [EAS-018 / EAS-021](https://github.com/OperationsResearchBit/Ink-Skirmish/blob/main/quality/SHIP-CLAUDE-EAS-018-021.md)

### Source review

The new `drawImage` source rectangle preserves the destination aspect ratio instead of stretching the full source image:

- Reported source image: 720×900 (aspect 0.8).
- Destination: 660×500 (aspect 1.32).
- The code computes a centered source crop height of `720 × 500 / 660 ≈ 545.45` pixels, using the full 720px source width, then draws that crop into 660×500.
- This is the correct center-crop geometry for filling the destination without distortion. It removes approximately 354.5 source pixels vertically, so the crop's visual focal point still needs a real preview check.

### Acceptance still pending

- Ship's report says its evidence is a crop comparison, not a run of the in-game 2D fallback.
- No before/after in-game screenshot was available in the inspected report.
- Verify the fallback during march and result states, and inspect whether the centered crop retains the important bridge / field content.
- No physical-device or human-playtest evidence is claimed.

**Disposition:** Source geometry accepted as a plausible correction; visual acceptance remains pending the requested in-game fallback evidence.

## Queue and ownership

- EAS-018 runtime implementation is complete on main; Render redeploy and live/device evidence remain outstanding. EAS-024 still owns any ability-request, eligibility, effect or reward semantics.
- EAS-021 source change is present on main; the in-game 2D fallback visual check remains outstanding.
- EAS-033 and EAS-034 remain Easel design handoffs only, not runtime assignments. Ship retains runtime ownership unless the owner records a specific reassignment.
- This review changed no Ink-Skirmish runtime, server, deployment or production asset files. No test command was run by Easel for this review; source and Ship's report were inspected.
