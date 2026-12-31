# ECON-001 — Ledger-first economy architecture and migration discovery

**Status:** Queued / owner decision required  
**Driver:** Easel / ChatGPT for documentation and source discovery; runtime implementation remains Ship-owned unless separately assigned.  
**Primary lane:** Economy, persistence and monetization architecture  
**Depends on:** Quick Play 1.0 stabilization/release-owner clearance; owner decisions in the architecture review.

## Objective

Prepare an evidence-backed migration plan from the current wallet mutation model to an auditable, idempotent economy foundation, using the supplied DeepSeek proposal as a pattern rather than a direct diff.

## Read scope

- Current `server/lib/state.js`, `server/lib/wallet.js`, `server/lib/finish.js`, `server/lib/shop.js`, store adapter and wallet-related tests.
- Current persistence/auth/account model and deployment configuration only as needed to establish actual behavior.
- `quality/RELEASE.md` and `quality/RELEASE-GAPS.md`.
- Easel architecture review in this folder.

## Write allowlist for this ticket

- `Ink-Drafts/easel/drafts/34-economy-architecture/ECON-001-LEDGER-FIRST-DISCOVERY.md`
- Any separately registered Easel-only follow-up artifacts under `Ink-Drafts/easel/drafts/34-economy-architecture/`.

No runtime write permission is granted.

## Required discovery

1. Identify every code path that changes coin balance, XP, ownership or entitlement-like state.
2. Inspect the complete store adapter and determine file/Supabase behavior, atomicity, concurrency and durability guarantees.
3. Identify current player identity, anonymous wallet token lifecycle, account/auth integration (if any), and account migration constraints.
4. Inventory existing tests and compatibility expectations for wallet load/save.
5. Propose ledger schema and migration/backfill only after the actual persistence backend is confirmed.
6. Define idempotency namespaces and atomic transaction semantics for match reward, daily bonus, achievement reward, spend, refund and future provider grant.
7. Define reconciliation, rollback and negative-balance/spend policy.
8. Keep IAP, rewarded ads, trials and analytics as separate future tickets with provider and owner decisions.

## Acceptance criteria

- Every existing balance mutation path is listed with exact source references.
- Store adapter behavior and persistence guarantees are documented from source, not inferred from environment variable names.
- Identity and migration risks are explicit.
- Proposed ledger design covers all current mutation paths, not only match rewards.
- Replay, concurrency, duplicate webhook, rollback, migration and compatibility test cases are specified.
- No implementation is started until the release gate is cleared and the owner approves backend/account direction.
- Ship Claude is notified through the shared register before any runtime work is assigned.

## Out of scope

Payment rails, provider SDKs, ad SDKs, real-money SKU catalog, GDPR/legal implementation, CLA/contributor terms, UI shop work, new currency or balance changes, and any current-release runtime modifications.


## Source discovery result — 2026-12-31

**Discovery pass:** completed against Ink Skirmish \`main\` at \`6eda1f1c34bfb1064af0a1d6016725a65e2cd107\`. Detailed source map: [ECON-001 — store and identity trace](ECON-001-STORE-AND-IDENTITY-TRACE.md).

- Confirmed the adapter path: \`server/lib/state.js\` resolves to \`server/store/index.js\`, which selects \`server/store/file.js\` unless both Supabase environment variables are present; the remote backend is \`server/store/remote.js\`.
- Confirmed the file backend rewrites a whole JSON wallet collection; the Supabase backend stores one whole JSONB wallet per token and batches upserts. Neither adapter currently exposes a ledger transaction or compare-and-swap contract.
- Confirmed current identity is a UUID wallet token with a separate recovery code. The inspected server paths do not establish a third-party-authenticated account ID or account-linking model.
- Traced current balance paths: match outcome, UTC daily win bonus, achievement coin awards, and cosmetic purchase debit. Traced XP/progression paths: match XP, cabin XP, per-dot XP, ladder history/rating, and persisted strategy choices.
- Confirmed the in-memory \`r.finished\` guard protects repeat finish calls on the same room object; it is not a durable match reward event key or transaction.
- Reviewed existing save, wallet, match, dot and ladder test coverage. No tests were executed during this source-audit pass.
- **Disposition:** source discovery criteria met. Ledger schema/migration and runtime work remain blocked until the owner confirms production backend, process topology, identity/account direction and post-1.0 timing. No runtime authorization is created by this discovery completion.
