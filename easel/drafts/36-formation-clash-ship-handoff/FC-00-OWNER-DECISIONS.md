# FC-00 — Formation Clash owner decisions and Ship intake

**Status:** Awaiting project-owner decisions.  
**Purpose:** One canonical gate sheet for the Formation Clash Ship handoff.  
**Related:** FC-04, FC-05, FC-06 and FC-07 in this folder.

## Why this gate exists

The current Formation Clash code is a disconnected, tested prototype in Ink-Drafts. It does not identify a target game, production repository, authoritative rules source, runtime architecture or deployment destination. Ship Claude can inspect and estimate the package now, but must not choose these product decisions by inference.

## Project-owner decisions required

### 1. What product is being shipped?

Choose and record one:
- [ ] **Standalone Formation Clash game** — provide the intended product/repository name or authorize creating one.
- [ ] **Feature inside an existing game** — name the exact game and repository. Do not assume Ink-Skirmish.

**Target repository:** [owner/repository]  
**Target branch:** [branch]  
**Current baseline SHA (if it exists):** [SHA or none]

### 2. What rules are authoritative?

Choose and record one:
- [ ] **Existing ruleset** — provide the rulebook, CRT, reference files and version/date. Historical accuracy claims must match these sources.
- [ ] **New original ruleset** — approve this as an original game design, not a historical simulation. Identify who may approve balance and rule changes.

For a new ruleset, explicitly decide whether the current sandbox values may be used as a first playable baseline or remain examples only. The present values are not approved merely because they are implemented or tested.

Also confirm whether **tactics cards and skills** are in the first-release scope or explicitly deferred. The current helper catalogue is not a complete gameplay loop: timing, one-shot consumption, passive removal, hidden triggers, skill progression and authoritative checks still need rule decisions and resolver implementation.

**Rules source / approval:** [link, document version or owner decision]

### 3. Where and for whom is it deployed?

**Hosting/deployment destination:** [platform/service]  
**Staging destination:** [URL or not applicable]  
**Production destination:** [URL or not applicable]  
**Supported clients:** [desktop/mobile browsers, native clients, minimum versions]  
**Expected release stage:** [prototype / private test / public release]

### 4. What operating model is required?

Confirm or explicitly defer:
- Multiplayer or single-player.
- Player identity/authentication and account ownership.
- Server authority and anti-cheat requirements.
- Persistence backend, backup/restore and data-retention expectations.
- Match/tick lifecycle, reconnect behavior and recovery after interrupted sessions.
- Expected scale/concurrency and operational monitoring.

Ship should turn these choices into an architecture recommendation before implementation. If any item is not applicable, state why.

## Ship Claude intake checklist

Ship Claude may begin source review and estimation without waiting for every owner decision. Before runtime implementation, Ship should return:

- [ ] Target repo/branch and existing owner/deployment boundaries checked.
- [ ] Existing runtime, CI, hosting and data contracts inspected.
- [ ] Open tickets, active PRs/branches and retained work checked for conflicts.
- [ ] Proposed runtime path allowlist and architecture identified.
- [ ] Rules values and missing CRT/data items classified as approved, sourced or unresolved.
- [ ] Test, browser/device, staging, release and rollback plan identified.
- [ ] Any work that can proceed independently separated from blocked work.

**Ship disposition:** [ready to plan / blocked / needs owner decision]  
**Ship report / commit / PR:** [link]  
**Known overlap or risk:** [details]

## Hard go/no-go rule

Do not integrate or deploy while the target product/repository, authoritative/new-ruleset decision, or deployment destination is unknown. Do not invent a CRT, history, faction roster, economy, player identity or backend. A green sandbox CI run certifies only the sandbox.

Once the owner completes the target, rules and deployment choices, update FC-04 and then proceed in dependency order:
1. FC-04 — freeze target and rules contract.
2. FC-05 — implement authoritative core/state against that contract.
3. FC-06 — integrate the target UI against the stable API/state contract.
4. FC-07 — validate the actual candidate and deploy through staging with a tested rollback path.

This brief is a decision aid, not a form that grants runtime access. Runtime writes remain subject to the owning repository's instructions and Ship Claude's recorded path scope.
