# Monetization Architecture Review — DeepSeek proposal

**Date:** 2026-12-31  
**Status:** Reviewed proposal; implementation not authorized  
**Primary lane:** Economy, persistence and monetization architecture  
**Source:** Project-owner-supplied DeepSeek implementation outline  
**Review owner:** Easel / ChatGPT

## Executive assessment

The proposal has a strong central principle: establish an auditable, idempotent economy mutation boundary before introducing external payment or ad-reward callbacks. Its ledger-first ordering is sound.

It must not be applied as a direct diff. The current Ink Skirmish code is a Node server with a wallet abstraction and a JSON/Supabase-configured store, not a demonstrated PostgreSQL application with the proposed users, SKUs, entitlements and webhook infrastructure. The source reviewed does not establish an account/auth model, payment provider, ad provider, migration system, GDPR workflow, or production event pipeline.

**Recommendation:** accept the ledger/idempotency principle for future architecture design; defer implementation until Quick Play 1.0 stabilization is cleared and the owner approves a persistence/auth direction. Do not add monetization mechanics, new currencies, shop flows or runtime endpoints during the current release freeze.

## Current-source baseline (reviewed)

| Area | Observed current implementation | Consequence |
|---|---|---|
| Wallet state | `server/lib/state.js` loads `G.wallets` through `server/store`, with file path defaulting to `server/wallets.json` and optional Supabase URL/service key configuration. | Do not assume the proposed PostgreSQL schema or a users table exists. Inspect the actual store adapter and deployed persistence configuration before designing a migration. |
| Match rewards | `server/lib/finish.js` mutates `w.coins`, `w.xp`, stats and daily bonus directly, then calls `G.save`. | Match rewards are not currently routed through a ledger or a single idempotent credit API. |
| Wallet helpers | `server/lib/wallet.js` initializes wallet defaults, awards achievements by mutating `w.coins`, and publishes wallet/shop data. | A ledger migration must cover all balance-changing paths, not only match wins. |
| Shop catalog | `server/lib/shop.js` defines in-game banner catalog prices and achievement rewards. | Existing coin shop is distinct from real-money SKU checkout. Do not conflate them. |
| Release gate | `quality/RELEASE.md` and `quality/RELEASE-GAPS.md` document unresolved Quick Play, server-test, real-device and live validation gates and a temporary no-parallel-server-work boundary. | Runtime implementation must wait for explicit release-owner clearance and a new exact-scope assignment. |

Source blobs inspected:
- `server/lib/state.js`: `f756803297d3d87c35336f87df688e44a42fb9d0`
- `server/lib/finish.js`: `7427ee76dbe5f770216c11c27ea88af42d279e23`
- `server/lib/wallet.js`: `314e421681c128706df95f487b9114968b5c45f6`
- `server/lib/shop.js`: `a472b64774fe58a9d71f846b69c54c5428920664`
- `quality/RELEASE.md`: `152224c86ed4eefc1fdd57301917f7fdc2b613a4`
- `quality/RELEASE-GAPS.md`: `1ced70bdd0e81bf71bdde830fb50a01f3a849ab2`

The review did not establish the full behavior of the store adapter, auth/session identity, deployment database, or any provider integration. Those remain discovery tasks.

## Technical review and required adaptations

### 1. Ledger and idempotency — strongest recommendation

Keep the append-only ledger as the proposed source of truth. A cached balance is acceptable only if it is transactionally updated with the ledger and periodically reconciled against ledger sums.

Required design refinements before implementation:
- Define the canonical authenticated principal and its relationship to existing wallet tokens. Never trust a client-supplied user ID.
- Decide integer units, currency scope and overflow/negative-balance policy. Coins are an integer game currency; do not mix real-money cents into the coin ledger.
- Enforce unique idempotency keys in the database and define namespace/version rules per source.
- Make duplicate handling return the prior grant outcome safely. Consider returning the existing ledger row/balance rather than only `duplicate: true`.
- Validate allowed reason, sign, amount limits and reference semantics server-side. A generic function named `credit` must not silently permit arbitrary negative debits without separate authorization.
- Use transactions and concurrency-safe balance checks for spends. A ledger alone does not prevent concurrent overspend if spend authorization is not atomic.
- Add reconciliation for cached balances and source/provider settlement reports, plus operational handling for mismatches.
- Migrate every existing balance mutation: match reward, daily first-win bonus, achievement award, coin purchase/spend, admin adjustment and future refund. Preserve existing wallet-load compatibility.

The proposed `idempotency_key` uniqueness is essential, but key ownership, retention, collision handling and transaction boundaries need explicit tests.

### 2. IAP and checkout — defer until identity and provider are selected

The suggested server-owned SKU catalog and webhook-only grant model are good trust boundaries. Do not implement the sample endpoint until the project chooses:
- Auth/account model and anonymous-to-account migration behavior.
- Merchant/payment provider and supported product model.
- Canonical provider event ID, signature verification and webhook replay policy.
- SKU-to-provider-price mapping and immutable purchase snapshot semantics.
- Refund, dispute, partial refund, duplicate event and out-of-order event behavior.
- Checkout ownership binding and safe handling of stale or mismatched metadata.

Never trust client-supplied price, currency, coin quantity or entitlement payload. A webhook should verify the provider signature against the raw request body, validate event type and merchant/account context, then atomically record the event and grant the entitlement/ledger credit. A database transaction should make event receipt and grant application recoverable as one operation. Return success for a verified duplicate; do not acknowledge an invalid signature.

### 3. Rewarded video — provider-dependent, not “tamper-proof” by assertion

A client SDK completion callback is a weaker trust model and should not be described as tamper-proof. Server-to-server signed callbacks are preferable when the chosen provider offers them.

Before a reward is designed, verify provider-specific:
- Completion signal and signature/authentication method.
- Session or impression identifier uniqueness and replay window.
- Placement naming and reward policy.
- Callback retry behavior and delayed delivery.
- Per-user, per-device and per-IP rate limits, including shared-network false positives.
- Whether an ad session can be associated with an authenticated or anonymous player securely.

Do not ship a hard-coded `+50` reward or daily cap until the owner approves economy values and provider terms. Keep rewarded ads out of the 1.0 release scope.

### 4. Cosmetic ownership and trials — product decision needed

The InkType/InkStyle split is a plausible fairness boundary: gameplay effects must not be sold as visual cosmetics. But the current catalog includes banner categories and skin/cast values; it does not prove a generalized InkStyle architecture exists.

Before implementation, define:
- Which existing visual properties are cosmetic, and which can affect gameplay/readability.
- Whether trials stack, extend, or replace existing expiry.
- Whether a user can equip an expired trial during an active match.
- What happens when an owned style is refunded or revoked.
- Whether cosmetics remain visible to opponents who do not own them.
- The exact visual legibility thresholds and supported paper/background palette.

The proposed legibility CI is worthwhile, but threshold values need an approved style specification and a reproducible renderer/test fixture. Contrast ratio alone may not capture ink texture, line width, opacity and edge noise.

### 5. AGPL-3.0 — legal review required

Do not treat the suggested footer link as a complete compliance determination. AGPL-3.0 Section 13 has specific conditions for modified versions interacted with remotely; the exact corresponding-source offer and deployment relationship need review against the project's actual hosting and distribution model.

Tagging deployed source is a good reproducibility practice. A tag link can help users find the corresponding version, but it does not by itself establish that every Section 13 obligation is met. Do not add a CLA or change contributor terms as a side effect of this architecture ticket. Any CLA, contributor agreement, or licensing change requires an explicit owner decision and legal review.

### 6. Privacy and GDPR — scope beyond a code checklist

The proposal identifies relevant work, but its assumptions need verification. Confirm what personal data is actually collected, where users are located, which processors receive it, and which legal regimes apply. Do not assume that email storage alone resolves controller status or that a seven-year ledger retention period is universally correct.

Before building account deletion/export or consent controls, inventory:
- Identity, authentication, recovery and wallet linkage.
- Payment and ad-provider data flows.
- Analytics identifiers, IP addresses, cookies/local storage and retention.
- Legal/accounting retention obligations and deletion exceptions.
- Data-subject request handling and processor agreements.
- Consent requirements by jurisdiction and SDK behavior.

The proposed “rotate id / null email” approach is only one possible accounting-preserving anonymization design. It needs a documented re-identification risk assessment and a data model that separates personal identity from retained financial records.

### 7. Fraud, refunds and chargebacks

The ledger reversal approach is directionally correct. Do not delete or rewrite historical grants. Model refund/dispute state, provider event IDs, partial reversals, entitlement revocation, and whether already-spent currency can produce a negative balance. Make the resulting spend restriction explicit and consistent across all spend paths.

Velocity checks should initially flag and log rather than automatically block, unless the owner approves a policy and appeal path. Avoid treating IP as a reliable identity because households, schools and mobile carriers share addresses.

### 8. Instrumentation

Define an event taxonomy before adding provider integrations. Events should be server-authoritative where possible and must not contain tokens, email addresses, payment secrets or unnecessary personal data.

For each event specify: event owner (client/server), trigger, stable anonymous/account identifier policy, required properties, deduplication behavior, retention, consent/legal basis, and destination. Separate:
- Gameplay events (session/match lifecycle).
- Economy events (earned/spent with reason and ledger reference).
- Monetization funnel events (checkout started/completed, ad impression/reward).
- Cosmetic events (equipped/trial started/expired).

The proposal's D1/D7/D30 and ARPDAU metrics are useful only after event definitions, identity continuity and cohort rules are reliable. Cosmetic ownership retention delta is observational, not causal proof; account for selection bias before using it to justify a large catalog.

## Recommended phased work order

1. **Discovery and architecture decision:** map existing store, wallet identity, persistence, auth and all coin mutation paths. Decide whether/when a relational ledger migration is appropriate.
2. **Ledger design and migration plan:** idempotency, transaction boundaries, backfill, compatibility, reconciliation and rollback plan. No runtime implementation until release clearance.
3. **Gameplay/economy instrumentation specification:** event dictionary, privacy minimization and baseline metrics. Keep provider events out of scope.
4. **Rewarded-ad provider evaluation:** compare provider callback guarantees, terms, platform constraints and economics; no grant endpoint until selected.
5. **IAP provider and SKU design:** provider selection, webhook threat model, refund/chargeback lifecycle, account binding.
6. **Cosmetic model and legibility spec:** map current skin/cast/banner data; separate gameplay from render-only effects; define CI thresholds.
7. **Compliance and operational readiness:** AGPL/legal review, privacy inventory, processor agreements, data export/deletion/retention design, fraud operations.
8. **Small controlled release:** only after owner approval, tests, reconciliation, monitoring, rollback and support procedures exist.

## Decision gates / owner questions

1. Is monetization explicitly post-1.0, with the current Quick Play stabilization freeze taking precedence? **Recommended: yes.**
2. Is the intended account model anonymous wallet tokens, registered accounts, or a migration path between both?
3. Is Supabase the intended durable database, and is a relational migration already planned?
4. Which payment and rewarded-ad providers are under consideration, if any?
5. Are coins strictly non-purchasable gameplay currency until the IAP phase, or is real-money purchase an approved product direction?
6. What is the approved policy for refunds, negative balances, revoked cosmetics and account deletion?
7. Who owns legal/privacy review and provider contract decisions?

## Acceptance criteria for this review

- [x] Current wallet and match-reward implementation checked against proposal.
- [x] Existing release freeze and runtime ownership boundary checked.
- [x] Proposed architecture separated from current implementation facts.
- [x] High-risk assumptions and missing decisions recorded.
- [x] Phased work order and owner gates documented.
- [ ] Owner approves post-1.0 scope and identity/persistence direction.
- [ ] Detailed store/auth/provider discovery completed before any implementation ticket is marked ready.

## Explicit non-actions

No runtime code, database schema, auth flow, payment provider, ad SDK, analytics SDK, legal page, privacy policy, contributor agreement, or deployment configuration was changed. No provider or legal compliance claim is certified by this review.
