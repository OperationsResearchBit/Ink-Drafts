# Player Presence, Progress Dashboard, and Owner Grouping — Ship Handoff

**Audience:** Ship Claude  
**Priority:** Product/operations visibility  
**Scope:** Runtime implementation and tests by Ship Claude. This is a design handoff only; no runtime files are changed here.

## 1. Outcome

Give the game operator a trustworthy view of:

1. Which player wallets currently have a live connection.
2. Each wallet's individual progress: games, wins, win rate, coins, XP, last visit, and wallet-write time.
3. An optional, private owner grouping that aggregates multiple wallets belonging to the same operator without merging those wallets or their game saves.

The immediate use case is that the project owner has confirmed two existing identities belong to the same person: **Basquiat77 is the phone account; Seurat55 is the PC account.** They should appear as two separate wallets under one private owner group once the operator resolves the correct wallet rows in the admin interface. Do not hard-code this relationship into game code or merge the wallets.

## 2. Current source findings

Audited **main** in **OperationsResearchBit/Ink-Skirmish**:

- **server/supabase.sql** defines **public.wallets(token text primary key, code text unique, data jsonb not null, updated_at timestamptz ...)**. RLS is enabled with no public policies; the server uses the Supabase service role.
- **server/lib/hello.js** attaches the wallet token to the connection object after a successful **hello**. It updates **data.seen** at most twice per day. That value is an approximate **last visit**, stored as Unix epoch milliseconds.
- **server/lib/conn.js** creates a per-WebSocket player object and handles **close**, but does not currently register authenticated sessions in a global presence collection or run an application-level presence heartbeat.
- **server/lib/state.js** holds wallets, rooms, and the store in process memory. It has no presence registry.
- **server/store/index.js** batches wallet writes. The database **updated_at** timestamp is a wallet persistence timestamp, not a connection timestamp.
- **server/server.js** currently serves the online page at **/**; the audited server files do not show an admin API or admin-authentication mechanism.

Therefore:
- **seen** must never be labelled **Online**.
- **updated_at** must never be labelled **Online** or **Last visit**.
- A SQL query against **wallets** alone cannot determine who is online.
- The current architecture is process-local for rooms as well as connections. Start with in-process presence for the existing single-process server. If the deployment is later scaled across independent server processes, use shared presence storage (or a shared realtime/presence service) before claiming the result is global.

## 3. Player dashboard

### Individual wallet table

Recommended columns:

| Column | Meaning |
|---|---|
| Status | Online / Offline, from live authenticated WebSocket session(s) |
| Painter | Current wallet nickname |
| Device label | Optional private admin label such as Phone or PC |
| Games | data.stats.games, null-safe |
| Wins | data.stats.wins, null-safe |
| Win rate | 100 × wins / games; display — when games is zero |
| Coins | data.coins, null-safe |
| XP | data.xp, null-safe |
| Last visit | data.seen converted from epoch milliseconds |
| Wallet updated | Supabase updated_at |

Default sort can be Online first, then XP or recent activity. Keep a clear distinction between live status, last visit, and last wallet write. Show a sensible empty state for a wallet with zero games.

### Owner-group summary

A private owner-group row can aggregate the accounts explicitly assigned to it:

- Account count
- Online account count (online if **at least one** member wallet has a live session)
- Games = sum of member games
- Wins = sum of member wins
- Win rate = **100 × SUM(wins) / SUM(games)**, not the arithmetic average of individual account percentages
- Coins and XP = sums
- Last visit = most recent member last visit

The group row must be expandable to show the member wallets and their device labels. Never collapse the individual wallet rows into one wallet or write group totals back into wallet data.

For the project owner's current snapshot, the two confirmed accounts total **143 games, 37 wins, a 25.9% combined win rate, 4,675 coins, and 3,571 XP**. Treat these as a one-time sanity check against the supplied export, not as hard-coded test fixtures; the dashboard must calculate from live rows.

## 4. Live presence design

### Recommended first implementation: per-session in-memory registry

Add a presence/session registry to shared server state, for example **G.sessions = new Map()**. A session represents one authenticated WebSocket connection, not one wallet and not one browser.

After a successful wallet **hello**:
- Create a random session ID on the server.
- Register the session ID, wallet token, connection reference, and connection/heartbeat timestamps.
- Do not register unauthenticated or rate-limited/refused connections as players.
- Do not write heartbeat updates into wallet data.

Use WebSocket Ping/Pong liveness checks (the server-side **ws** library supports control-frame ping/pong) or an equivalent server-verified heartbeat:
- Send a ping on a regular interval (roughly 25–30 seconds is a reasonable starting point).
- Mark a connection healthy only when its pong is observed.
- Terminate a connection that misses the expected pong window; remove its session on close/termination.
- Define Online as at least one authenticated session for the wallet that is open and has a recent successful liveness check (suggested initial freshness window: 60–90 seconds; tune after testing).

Important lifecycle behavior:
- Two tabs/devices using the same wallet create two sessions. Closing one must not mark the wallet Offline while the other session remains healthy.
- Reconnecting creates a new session; stale/closed sessions are removed.
- A process restart clears the in-memory registry, so no old session should remain Online after restart.
- Ensure close, error, terminate, and shutdown paths clean up without double-removal problems.
- Presence should not depend on whether a player has joined a room. A connected player in the lobby is still Online.

Do not persist a database row every 25–30 seconds for every connected player. That creates needless write load and couples high-frequency presence to wallet persistence.

### Scaling boundary

In-memory presence is correct only within one server process. If/when the game runs multiple independent instances, move session records to shared storage with a per-session ID, wallet reference, instance ID, connected time, and last heartbeat time. Online then means at least one unexpired session across all instances. Use a TTL/expiry strategy so a crashed instance cannot leave players permanently Online. Do not use a single row per wallet that one tab can clear while another tab is still connected.

## 5. Private owner grouping — keep wallets separate

Add an admin-managed mapping separate from wallet data. Suggested Supabase schema:

~~~sql
create table if not exists public.player_owner_groups (
  owner_id uuid primary key default gen_random_uuid(),
  label text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.wallet_owner_links (
  wallet_token text primary key
    references public.wallets(token) on delete cascade,
  owner_id uuid not null
    references public.player_owner_groups(owner_id) on delete cascade,
  device_label text not null default 'Unspecified',
  created_at timestamptz not null default now()
);

alter table public.player_owner_groups enable row level security;
alter table public.wallet_owner_links enable row level security;

grant usage on schema public to service_role;
grant select, insert, update, delete
  on public.player_owner_groups, public.wallet_owner_links
  to service_role;
~~~

No anon or public policies. Keep these tables service-role/server-side only. If the deployment's Supabase role setup differs, adapt grants without relaxing public access.

Rules:
- One wallet can belong to at most one owner group; one owner group can contain multiple wallets.
- Grouping is an administrative annotation, not a claim that accounts share progress or credentials.
- Never merge tokens, balances, XP, match history, rank, achievements, or saves.
- Do not infer ownership from IP address, user agent, nickname similarity, timing, or device fingerprint. Only an explicit admin action should create the link.
- Nicknames are display labels, not stable identifiers. The supplied export contains repeated nicknames on separate rows, so never join or assign groups by nickname alone.
- The owner-group editor may show nicknames and useful disambiguating details, but all writes must resolve to the actual wallet token on the server.
- Do not return wallet tokens or recovery code values to the browser, logs, or normal dashboard API. Use a server-generated opaque admin reference for selecting a wallet; resolve it to the token on the server.
- Device labels (Phone, PC, Tablet, etc.) are private operator annotations. Do not claim the device was detected automatically.

Initial operator mapping to apply through the admin interface after each wallet is unambiguously selected:
- Basquiat77 → Phone
- Seurat55 → PC
- Both → one owner group

Do not store those nicknames as constants in runtime code. The operator must be able to edit or remove the links later.

## 6. Admin access and data safety

The current audited server files do not establish an admin-authentication system. Do not add a public unauthenticated endpoint for wallet data, sessions, or owner mappings.

Before exposing dashboard data:
- Reuse a verified deployment-level access gate if one already exists outside the audited files; otherwise implement a server-side admin authentication mechanism.
- Keep any admin secret in server environment configuration. Never bundle the Supabase service-role key or an admin secret into client JavaScript.
- Protect both reads and writes. Fail closed when admin credentials/configuration are absent.
- Use HTTPS, same-origin requests, and appropriate session/CSRF protections for state-changing owner-link actions.
- Do not enable permissive CORS for admin endpoints.
- Return only the fields needed by the dashboard. Never return wallet tokens, recovery codes, or service credentials.
- Keep owner group membership private; it must not appear in public matchmaking, player-facing wallet payloads, public leaderboards, or room messages.

## 7. Useful SQL for the progress side

This query is useful for an admin progress export, but it does **not** compute live Online status:

~~~sql
select
  data->>'nick' as painter,
  coalesce(nullif(data->'stats'->>'games', '')::int, 0) as games,
  coalesce(nullif(data->'stats'->>'wins', '')::int, 0) as wins,
  round(
    100.0 * coalesce(nullif(data->'stats'->>'wins', '')::int, 0)
    / nullif(coalesce(nullif(data->'stats'->>'games', '')::int, 0), 0),
    1
  ) as win_rate,
  coalesce(nullif(data->>'coins', '')::int, 0) as coins,
  coalesce(nullif(data->>'xp', '')::int, 0) as xp,
  to_timestamp(nullif(data->>'seen', '')::numeric / 1000) as last_visit,
  updated_at
from public.wallets
order by coalesce(nullif(data->>'xp', '')::int, 0) desc,
         coalesce(nullif(data->'stats'->>'wins', '')::int, 0) desc;
~~~

Owner aggregation should join **wallet_owner_links** to **player_owner_groups** and **wallets**, then sum raw games/wins/coins/XP. Overlay Online counts from the live session registry in the server response; do not try to infer presence from **seen** or **updated_at**.

## 8. Acceptance criteria and tests

### Presence
- A successful authenticated wallet connection appears Online without joining a room.
- A refused or pre-hello connection never appears as a player.
- A healthy session remains Online across multiple ping intervals.
- A missed pong / dead socket becomes Offline within the chosen freshness window.
- Closing one of two sessions for the same wallet does not mark it Offline while the other session is healthy.
- Closing the final session marks it Offline.
- Server restart does not leave stale Online records.
- A disconnected lobby player is removed from presence as well as normal room cleanup.

### Progress
- Dashboard values match the wallet JSON and the null-safe SQL export.
- Zero-game wallets show no win-rate percentage (not NaN, Infinity, or 0%).
- Last visit and wallet updated are separately labelled and correctly converted/formatted.
- Online status is sourced only from live session state.

### Owner grouping
- An admin can create, rename, and remove an owner group and add/remove wallet links.
- Two linked wallets remain individually visible with independent coins, XP, games, wins, and saves.
- Group totals are correct and group win rate is recomputed from total wins / total games.
- A wallet can be linked to only one group; duplicate nicknames cannot cause accidental linking.
- The confirmed Phone and PC accounts can be assigned to one group after their wallet rows are uniquely resolved.
- Removing a link or group does not delete or mutate the underlying wallet.

### Security and regression
- Anonymous/public requests cannot read or mutate owner mappings or admin player data.
- No admin response or browser payload exposes wallet tokens, recovery codes, or service-role credentials.
- Public game APIs and wallet payloads are unchanged except for any strictly necessary internal session bookkeeping.
- Existing hello/recovery, wallet saving, room cleanup, and graceful server shutdown continue to work.
- Add automated tests for multiple sessions, heartbeat expiry, owner aggregation, nickname collisions, auth failure, and wallet independence.

## 9. Scope and ownership

Ship Claude owns runtime/schema/API/admin UI implementation, tests, integration, and deployment verification. This handoff does not authorize changing unrelated gameplay behavior. Keep the initial implementation small: trustworthy per-wallet online status, progress table, and explicit private owner grouping. Multi-instance presence is a later scaling step unless the current deployment is already running more than one independent game-server process.
