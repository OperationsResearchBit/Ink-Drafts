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
