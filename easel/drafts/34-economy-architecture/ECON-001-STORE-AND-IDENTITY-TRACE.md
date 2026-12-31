# ECON-001 — Store, identity and economy mutation trace

**Status:** Read-only source discovery completed; migration design still blocked on owner decisions and release clearance.  
**Ink Skirmish source snapshot:** \`main\` at \`6eda1f1c34bfb1064af0a1d6016725a65e2cd107\` (2026-12-31).  
**Easel write boundary:** this report and its linked ticket/register entries only. No Ink Skirmish source was changed.

## Findings

### 1. Persistence adapter and data shape

\`server/lib/state.js\` resolves \`require('../store')\` to \`server/store/index.js\`.

- \`server/store/index.js\` selects the remote backend only when **both** \`SUPABASE_URL\` and \`SUPABASE_SERVICE_KEY\` are set; otherwise it selects the local file backend. The default file is \`server/wallets.json\`, overridable with \`WALLETS\`.
- The server loads the wallet collection into memory at startup. \`G.save(tokens)\` marks changed token keys dirty. A timer schedules a batched write about one second later; a flush already in progress is serialized and a later flush is scheduled. Remote write failures are retried after five seconds.
- \`server/store/file.js\` reads and writes the **entire** wallet object as JSON. It uses \`fs.writeFile\` directly, with no temp-file/rename protocol or inter-process lock. Its callback logs a write error but resolves the promise, so the store layer cannot observe that local write failure as a rejected write.
- \`server/store/remote.js\` reads all rows from \`public.wallets\` in pages of 1,000. It compares serialized wallet JSON against an in-memory last-saved map, then upserts changed rows in batches of 200 and deletes in batches of 100. The wallet row key is \`token\`; the whole wallet is stored in \`data jsonb\`.
- \`server/supabase.sql\` creates \`public.wallets(token text primary key, code text unique, data jsonb, updated_at)\`, enables RLS without public policies, and grants the server's \`service_role\` access.

**Persistence implications:** the current abstraction is an in-memory whole-wallet snapshot with deferred saves, not a transactional economy ledger. The remote adapter has no visible wallet revision/compare-and-swap check. Separate server processes could load the same row and later upsert stale full-wallet snapshots; the repository source does not establish the deployed process count, so this is a concurrency risk to resolve, not proof that it is currently occurring. The file backend is also a single whole-file rewrite and does not provide database transaction semantics. No ledger schema or migration should be selected until the production backend and supported local/test behavior are explicitly decided.

### 2. Player identity and recovery

- \`server/lib/hello.js\` accepts a client-supplied token only when it already exists in the in-memory wallet map. Otherwise it creates a wallet key with \`crypto.randomUUID()\`, subject to new-wallet rate limits.
- \`server/lib/recover.js\` creates a 12-character recovery code (formatted in groups of four) and finds the wallet whose stored \`code\` matches it. A recovery can attach a second tab/session to the same wallet; the previous wallet is retained while an existing match is active.
- \`server/lib/conn.js\` routes \`hello\`, \`recover\`, shop operations and progression choices. It shows no third-party authentication or account-user mapping.
- \`server/lib/sweep.js\` removes wallets with no coins, XP or finished games after the configured stale interval. The server calls this at startup and every six hours.
- \`server/lib/muster.js\` constructs a deliberately limited roster projection and does not expose wallet tokens, recovery codes, coins, XP or raw wallet history.

**Identity implication:** the token and recovery code currently function as wallet access/recovery credentials. The inspected server source does not establish email/social login, an authenticated user ID, account linking, or a durable cross-device account model. A ledger's account key and any migration/merge policy therefore remain undecided. Do not equate the current wallet token with a verified user account.

### 3. Existing economy and progression mutation paths

| Domain | Current mutation path | Recorded effect |
|---|---|---|
| Match result | \`server/lib/finish.js\` + \`server/lib/rules.js\` | For a player who sent orders: Victory +50 coins/+40 XP; Stalemate +25/+20; Defeat +10/+10. |
| Daily win bonus | \`server/lib/finish.js\` | A winning player receives +25 coins once per UTC date (\`toISOString().slice(0,10)\`). |
| Achievement awards | \`server/lib/wallet.js\` + \`server/lib/shop.js\` | Thresholds on games, wins, purchases and XP set achievement flags and directly add the configured coin award. |
| Cosmetic purchase | \`server/lib/shopop.js\` | Validates the catalog item, XP threshold and coin balance; deducts coins; appends the item index to \`w.owned[k]\`; increments purchase stats; then evaluates achievements. |
| Dot progression | \`server/lib/dots.js\` | Each recorded order adds 25 XP to that attack/defense dot; match activity also changes traits, bonds, labels and synergy counts. |
| Cabin reward | \`server/lib/cabins.js\` → \`server/lib/finish.js\` | First eligible human arrival at each cabin receives its configured XP, added during match finish. |
| Player ladder | \`server/lib/ladder.js\` → \`server/lib/finish.js\` | Rated Player-vs-Player matches mutate rating, games and match history inside the wallet; this is progression, not currency. |
| Strategy choices | \`server/lib/conn.js\`, \`server/lib/strategy/affinity.js\`, \`traits.js\`, \`synergies.js\` | Server-validated choices persist affinity, doctrine, veteran request permission and active synergy in the wallet's \`dots\` data. These are progression/configuration state, not purchased ownership. |

**Ownership boundary:** the inspected \`w.owned\` cosmetic inventory is granted by the existing coin shop path. \`w.banner\` stores the equipped selection. The \`cast\` catalog is recorded in \`owned\`, but \`shopop.js\` deliberately does not assign it to \`banner\`. No real-money SKU, payment entitlement or subscription grant path appears in the inspected server source.

### 4. Idempotency and atomicity limits

- \`finish(r, score)\` begins with an in-memory \`if (r.finished) return\` guard and sets \`r.finished=true\` before processing. This prevents a second call against the same live room object.
- \`server/test/dots.test.js\` verifies that repeated finish invocation on the same room object does not award a second dot lesson or rewrite the wallet.
- This is **not** a durable reward idempotency record: there is no persisted match-reward key, unique economy-event ID, or transaction that atomically commits a reward event and the wallet balance. A process restart, duplicated request handled by another process, or recovery/replay boundary is not covered by that object guard.
- The current remote adapter uses PostgREST upserts for whole-wallet rows. The source does not provide an atomic transaction spanning a future ledger insert plus wallet-summary update. A ledger-backed grant/spend therefore needs one server-side atomic database operation (or an equivalent transaction-capable store contract), not a client sequence of separate writes.
- A unique idempotency key alone is insufficient for spending: the balance check/debit and transaction insert must be serialized/atomic to prevent concurrent overspend.

### 5. Existing tests and what they establish

- \`server/test/save.test.js\`: remote adapter loads, skips unchanged wallets, writes only dirty tokens, deletes removed wallets, and retries a simulated remote failure.
- \`server/test/wallet.test.js\`: exercises two tabs sharing/recovering wallets, saving match rewards, reloading a wallet, and retaining a player wallet while that player is in a match.
- \`server/test/match.test.js\`: exercises Quick Play result, cosmetic purchase flow, and 5v5 room setup.
- \`server/test/dots.test.js\`: exercises dot progression/strategy effects and same-room duplicate-finish protection.
- \`server/test/ladder.test.js\` and \`ladder-rules.test.js\`: exercise rating rules and persistence across restart.
- \`server/test/run.js\` includes these test files in the full suite. This discovery pass did **not** execute tests; the release checklist currently records an open full-suite/release gate and historical test evidence must not be promoted to current-head proof.

The tests provide useful behavior constraints, but they do not establish concurrent multi-process wallet writes, atomic ledger+balance semantics, migration/backfill correctness, recovery-code rotation, account merging, provider webhook replay, refunds, or privacy deletion/export behavior.

## Design consequences and next step

1. **Confirm the production storage direction and process topology.** Determine whether Supabase is the production backend, whether multiple server instances can write concurrently, and whether the file backend is development/test-only or a supported deployment mode.
2. **Decide player identity before ledger ownership.** Choose whether the wallet token/recovery-code model remains, is linked to authenticated accounts, or is replaced; define wallet merge and lost-recovery handling before schema design.
3. **Inventory/migrate every existing balance event.** The ledger must cover match result, daily bonus, achievements, shop debit, and future provider grants/refunds. XP/dot/ladder progression is a related wallet-state migration but is not all coin-ledger activity.
4. **Design atomicity before schema.** Require durable unique event keys, atomic spend validation/debit, and a transaction boundary that updates the ledger and wallet summary together. Define retry/reconciliation behavior for the file backend or formally exclude that backend from production ledger semantics.
5. **Write migration and replay tests before implementation.** Cover duplicate match reward, duplicate achievement, concurrent spend, remote timeout after commit, multi-batch failures, restart/recovery, backfill balance reconciliation, rollback and old-wallet compatibility.

## Source snapshot index

All links below are pinned to the inspected Ink Skirmish \`main\` commit \`6eda1f1c34bfb1064af0a1d6016725a65e2cd107\`.

- [state.js](https://github.com/OperationsResearchBit/Ink-Skirmish/blob/6eda1f1c34bfb1064af0a1d6016725a65e2cd107/server/lib/state.js) · [store/index.js](https://github.com/OperationsResearchBit/Ink-Skirmish/blob/6eda1f1c34bfb1064af0a1d6016725a65e2cd107/server/store/index.js)
- [store/file.js](https://github.com/OperationsResearchBit/Ink-Skirmish/blob/6eda1f1c34bfb1064af0a1d6016725a65e2cd107/server/store/file.js) · [store/remote.js](https://github.com/OperationsResearchBit/Ink-Skirmish/blob/6eda1f1c34bfb1064af0a1d6016725a65e2cd107/server/store/remote.js) · [store/rest.js](https://github.com/OperationsResearchBit/Ink-Skirmish/blob/6eda1f1c34bfb1064af0a1d6016725a65e2cd107/server/store/rest.js)
- [supabase.sql](https://github.com/OperationsResearchBit/Ink-Skirmish/blob/6eda1f1c34bfb1064af0a1d6016725a65e2cd107/server/supabase.sql) · [hello.js](https://github.com/OperationsResearchBit/Ink-Skirmish/blob/6eda1f1c34bfb1064af0a1d6016725a65e2cd107/server/lib/hello.js) · [recover.js](https://github.com/OperationsResearchBit/Ink-Skirmish/blob/6eda1f1c34bfb1064af0a1d6016725a65e2cd107/server/lib/recover.js)
- [finish.js](https://github.com/OperationsResearchBit/Ink-Skirmish/blob/6eda1f1c34bfb1064af0a1d6016725a65e2cd107/server/lib/finish.js) · [wallet.js](https://github.com/OperationsResearchBit/Ink-Skirmish/blob/6eda1f1c34bfb1064af0a1d6016725a65e2cd107/server/lib/wallet.js) · [shopop.js](https://github.com/OperationsResearchBit/Ink-Skirmish/blob/6eda1f1c34bfb1064af0a1d6016725a65e2cd107/server/lib/shopop.js) · [shop.js](https://github.com/OperationsResearchBit/Ink-Skirmish/blob/6eda1f1c34bfb1064af0a1d6016725a65e2cd107/server/lib/shop.js)
- [dots.js](https://github.com/OperationsResearchBit/Ink-Skirmish/blob/6eda1f1c34bfb1064af0a1d6016725a65e2cd107/server/lib/dots.js) · [cabins.js](https://github.com/OperationsResearchBit/Ink-Skirmish/blob/6eda1f1c34bfb1064af0a1d6016725a65e2cd107/server/lib/cabins.js) · [ladder.js](https://github.com/OperationsResearchBit/Ink-Skirmish/blob/6eda1f1c34bfb1064af0a1d6016725a65e2cd107/server/lib/ladder.js)
- [conn.js](https://github.com/OperationsResearchBit/Ink-Skirmish/blob/6eda1f1c34bfb1064af0a1d6016725a65e2cd107/server/lib/conn.js) · [sweep.js](https://github.com/OperationsResearchBit/Ink-Skirmish/blob/6eda1f1c34bfb1064af0a1d6016725a65e2cd107/server/lib/sweep.js) · [muster.js](https://github.com/OperationsResearchBit/Ink-Skirmish/blob/6eda1f1c34bfb1064af0a1d6016725a65e2cd107/server/lib/muster.js)
- [save.test.js](https://github.com/OperationsResearchBit/Ink-Skirmish/blob/6eda1f1c34bfb1064af0a1d6016725a65e2cd107/server/test/save.test.js) · [wallet.test.js](https://github.com/OperationsResearchBit/Ink-Skirmish/blob/6eda1f1c34bfb1064af0a1d6016725a65e2cd107/server/test/wallet.test.js) · [dots.test.js](https://github.com/OperationsResearchBit/Ink-Skirmish/blob/6eda1f1c34bfb1064af0a1d6016725a65e2cd107/server/test/dots.test.js) · [match.test.js](https://github.com/OperationsResearchBit/Ink-Skirmish/blob/6eda1f1c34bfb1064af0a1d6016725a65e2cd107/server/test/match.test.js)

## Scope and validation

- Read-only inspection of Ink Skirmish \`main\` at the pinned commit above.
- No runtime/server, SQL, README, Wiki, deployment or provider files changed.
- No tests were run; this is a source audit, not runtime validation.
