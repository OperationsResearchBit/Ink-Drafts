# Kongregate pre-submission pack — Ink Skirmish

**Date:** 29 December 2026  
**Status:** Draft materials prepared; not approved for upload  
**Related handoff:** [KONGREGATE-WEB-GAME-SUBMISSION-HANDOFF.md](KONGREGATE-WEB-GAME-SUBMISSION-HANDOFF.md)  
**Runtime source reviewed:** `OperationsResearchBit/Ink-Skirmish` `main`, SHA `f4c27e846244cf2d437b2dba04e767d0ee48adab`  
**Audience:** Owner, Claude (runtime implementation), future Kongregate developer-support contact  
**Scope:** Copy and release-preparation material only. No account activity, external submission, runtime edit, upload, or legal acceptance performed.

---

## 1. Proposed listing metadata

### Game title

**Ink Skirmish**

### One-line pitch

**Draw your orders. Outthink the other commander.**

### Short description

A hand-drawn 5v5 strategy game. Plan attacks and defenses on a waving battlefield banner, then watch the fight resolve across three objectives.

### Full description — draft

> **Draw your orders. Outthink the other commander.**
>
> Ink Skirmish is a multiplayer tactics game where you draw your battle plan directly onto a hand-painted battlefield. Choose where to attack, decide what to defend, lock in your orders, and watch the two forces clash across Ridge, Bridge, and Village.
>
> **Jump into a quick match** with AI-controlled squads filling open seats, or create a 5v5 room and invite other players. Your teammates can see your team's planning marks as you coordinate. The opposing team's orders stay hidden until the plans lock.
>
> Capture more objectives than the other team to win. Earn coins and XP through play, unlock visual customizations, and build a banner that looks like your army.
>
> No long build queue: draw your plan, tap Ready, and see what happens.

**Do not paste this unchanged until the gates in this pack are cleared.** In particular, confirm the platform-approved account/recovery model and the final age/privacy/AI statements before publishing.

### Game category and tags

- **Suggested primary category:** Strategy & Defense.
- **Secondary discovery angle:** Multiplayer.
- **Candidate tags:** strategy, tactics, multiplayer, 5v5, war, drawing, real-time multiplayer.
- Treat these as recommendations, not verified current portal options. Choose only tags actually offered in the Developer Portal.

### Platform-specific disclosure footer — fill before submission

The Kongregate game description asks for age suitability, a privacy-policy link where data is collected, and a disclosure of how AI was used in creating the game. The portal separately expects an AI declaration. Do not invent answers for these fields.

```text
Age suitability: [OWNER TO ASSESS AND DECLARE]

Privacy: [ADD VERIFIED PRIVACY POLICY URL AFTER DATA-FLOW REVIEW]

AI disclosure: [OWNER TO CONFIRM THE TOOLS AND USES THAT MUST BE DISCLOSED:
code assistance, design assistance, generated/edited art, audio, writing,
and any AI gameplay systems]
```

Distinguish AI used to help create the game from the game's own AI-controlled bot squads. The latter are part of the gameplay and can be described accurately as bots filling vacant team seats.

---

## 2. Player instructions — draft for the game page

### How to play

1. **Start a quick match.** Choose Play Now. AI-controlled squads fill open seats.
2. **Plan an attack.** Draw an attack arrow toward an objective.
3. **Set your defense.** Draw a defense line to protect an objective.
4. **Lock your plan.** Tap Ready when your orders are set.
5. **Watch the battle.** Objectives resolve across Ridge, Bridge, and Village.
6. **Win the field.** Capture more objectives than the opposing team.

### Playing with friends

1. Open the 5v5 room mode.
2. Join a room and choose a team.
3. Share the room invite with the other players using the approved in-platform flow.
4. The host starts when the teams are ready; bots fill unoccupied seats.

**Platform integration note:** The current 5v5 lobby tells players to send an invite link. The final Kongregate build must use a platform-compliant invite/share flow and must not send users to an unapproved external site. Do not promise a Kongregate invite flow until it is implemented and tested.

### Controls note

The intended input is pointer/touch drawing on the battlefield; the README describes one attack arrow and one defense line, followed by Ready. Do not invent keyboard controls. Validate mouse and touch in the actual Kongregate iframe, including coordinate alignment after scaling.

---

## 3. Store art and screenshot brief

The current Kongregate upload guide lists a game icon of at least **500 × 400 px** and screenshots of at least **600 × 400 px**, with up to five screenshots. Check the live portal again before export in case these specifications change.

### Icon concept — “the ink battlefield”

Use the actual game's distinctive visual identity:
- A warm parchment/banner field.
- A strong blue-versus-red ink contrast.
- A recognizable central bridge/strategic objective.
- One or two clear order marks (an attack arrow and defense line).
- The words **INK SKIRMISH** only if the title remains readable at thumbnail size.

Do not cram five objective names, small unit labels, or UI panels into the icon. It should read at small card size.

### Screenshot storyboard

All images must be genuine captures from the tested release candidate, not generated scenes or mockups.

| # | Shot | What it should prove | Suggested caption |
|---|---|---|---|
| 1 | Full battlefield, no modal covering the map | Visual identity and immediate understanding of the game | Draw the plan. Shape the battle. |
| 2 | Planning phase with one clear attack and defense order | Core player interaction | Every line is an order. |
| 3 | Battle resolution with objective plaque/front line | Readable outcome and objective contest | Fight for Ridge, Bridge, and Village. |
| 4 | 5v5 lobby with both teams visible | Multiplayer structure and bot-filled seats | Bring your team. Fill the rest with bots. |
| 5 | Banner/customization screen | Earned cosmetic progression | Earn your colors through play. |

**Capture conditions:** use the exact final Kongregate candidate build, at a representative iframe aspect ratio. Remove debugging UI, browser address bars, test banners, console overlays and personal/recovery data. Never capture a recovery code, wallet token, or private player information.

---

## 4. Written questions for Kongregate Developer Support

This inquiry is drafted for later use. It has **not** been sent. Kongregate's current publishing article points developers to its Support request flow or `developers@kongregate.com` for exceptions and policy clarification. A support reply is not a substitute for independent legal review of an agreement.

**Subject:** Pre-submission policy clarification — AGPL-3.0 HTML5 game, guest wallet recovery, and externally hosted iframe

**Draft message:**

> Hello Kongregate Developer Support,
>
> I am preparing an HTML5 multiplayer strategy game called Ink Skirmish for possible submission. The client is currently hosted on GitHub Pages, and its match service is a separate WebSocket server. I am reviewing the current Developer Content Standards and Game License & Upload Agreement before making a platform-specific build.
>
> Could you please clarify the following before I make changes?
>
> **1. AGPL-3.0 source access and outbound links**
>
> The game is licensed under GNU AGPL version 3. Its current interface provides a link to the public source repository. AGPL-3.0 section 13 requires users interacting with a modified network-interactive version to receive an opportunity to access the Corresponding Source at no charge. The Kongregate agreement and submission checklist restrict outbound links without prior written consent.
>
> What source-access method would Kongregate accept for an AGPL-3.0 game? Would a source link be permitted with written consent, or is there another platform-approved way to meet the licence requirement? I do not want to remove a required source offer or accept conflicting terms.
>
> **2. Guest wallet and recovery code**
>
> The current game does not ask users for an email address or password. The server creates an anonymous player wallet and gives the player a recovery code that can restore that wallet in another browser. The code is a bearer credential: anyone who has it can restore and use the wallet. Does Kongregate consider this a prohibited external account system? If so, is a Kongregate API identity plus a server-side wallet mapping the expected approach? Are there technical rules for migrating guest progress when a guest signs into a Kongregate account?
>
> **3. Externally hosted iframe**
>
> The current client and WebSocket service are externally hosted. Is an iframe that points to a dedicated HTTPS page on the game's existing host acceptable? Are there domain, iframe, cookie/storage, WebSocket, Content Security Policy, or API initialization requirements we should follow?
>
> **4. User data and privacy**
>
> The service stores anonymous wallet state (coins, XP, cosmetic ownership, statistics, progression and a recovery credential) using Supabase when configured. It also processes connection addresses for in-memory rate limiting. What information does Kongregate expect to be included in the Developer Data Processing Addendum and game privacy disclosures when gameplay remains hosted on the developer's service?
>
> Thank you for clarifying these points in writing. I will not submit the game or accept the upload agreement until I understand how to meet the platform requirements and the game's existing licence obligations together.
>
> Regards,
> [Developer / account name]
> [Support contact email]

---

## 5. Source-grounded data and privacy inventory

This is a code-reading inventory, **not** a completed legal privacy assessment. It does not establish what is enabled in production, what hosting vendors log, or how long third parties retain data.

| Data or behavior | Evidence in current source | Follow-up required |
|---|---|---|
| Anonymous wallet identifier | `server/lib/hello.js` creates a UUID token for a new wallet; `docs/game/state.js` reads `gridToken` from localStorage. | Confirm exactly when client token is saved, transmitted and cleared; explain its role to players. |
| Generated painter name | `server/lib/wallet.js` selects a name from a fixed list plus a number. | Document that it is generated and not a real-name account field. |
| Wallet progression | Server wallet contains coins, XP, match statistics, achievements, owned cosmetics, banner and progression fields. | Inventory exact fields that are sent to clients and persisted. |
| Recovery credential | `server/lib/recover.js` generates a formatted code; `server/store/remote.js` persists the code alongside wallet data when the remote store is configured. | Treat it as a sensitive bearer credential; verify access controls, retention, recovery disclosure and deletion route. |
| Persistent storage | `server/lib/state.js` configures file storage or Supabase; `server/store/remote.js` reads/writes the `wallets` table. | Confirm production environment, region, Supabase project configuration, backups, logs, retention and deletion handling. |
| Connection address/rate limiting | `server/lib/limits.js` reads the socket address or Cloudflare-provided `CF-Connecting-IP`; its in-memory limiter says addresses are not logged. | Confirm production proxy setup and hosting-provider log behavior. Do not claim that no IP processing occurs. |
| Local browser settings | Client uses localStorage for zoom, banner appearance, sound mute, tutorial flags and deployment selection (examples: `hud.js`, `banner/data.js`, `sound/core.js`, `flags.js`, `docs/units/vault.js`). | Distinguish functional preferences from identifiers; list keys and purpose in an actual policy. |
| External resources | Entry page loads Google Fonts; optional PixiJS territory wash loads PixiJS from jsDelivr when `?pixi=1`. | Verify whether the optional library is enabled in candidate build and document vendor requests, fonts, licenses and any vendor data handling. |
| Kongregate API identity | No Kongregate API integration was found in inspected current source. | Implement and test only after agreed identity architecture; client-reported names/IDs must not be treated as secure authentication. |
| Privacy policy | No privacy-policy-named file or page was found in the inspected repository tree. | Confirm whether one exists outside the repository. Do not invent a URL. |

### Minimum privacy-policy questions to answer

- What data is received by the client host, WebSocket host, reverse proxy/CDN, database, and Kongregate?
- Does each service receive IP address, connection/device/browser metadata, timestamps, or crash/diagnostic data?
- Which wallet fields are stored, where, and for how long?
- Is the recovery credential stored as plaintext, hashed, or otherwise protected? What does the database access policy permit?
- How does a user request deletion, and what happens to the wallet, recovery code and backups?
- How do third-party fonts/CDN requests work, and can they be removed or self-hosted for the Kongregate build?
- What data is sent to Kongregate via its API, and is any game data associated with a Kongregate identity?
- Who is the data controller/contact for privacy requests?

**Potential hardening issue for the implementer:** the recovery code can restore a wallet. Do not expose it to analytics, client-side error reporting, console output, screenshots, or Kongregate statistics. Consider whether production storage should keep a protected verifier rather than the raw recovery code, but do not change the recovery scheme without a designed migration and a security review.

---

## 6. Implementation-ready technical checklist for Claude

No runtime changes are authorized by this document. These are candidate tasks, gated by owner and platform decisions.

### Entry point and frame behavior
- [ ] Add a separate Kongregate launch path without altering the ordinary GitHub Pages routes.
- [ ] Load the official Kongregate JavaScript API only in the Kongregate host context; its documentation says the API is only accessible on kongregate.com.
- [ ] Ensure game initialization waits for the API callback before any Kongregate identity/statistics calls.
- [ ] Make non-Kongregate local/browser preview behavior safe and explicit (no endless wait for an API that cannot initialize outside Kongregate).
- [ ] Test the chosen iframe dimensions and responsive scaling; no clipped HUD, menu, lobby or Ready button.
- [ ] Keep the game playable in English and do not rely on outside links for core navigation.
- [ ] Implement platform-safe 5v5 invite behavior or clearly scope it out of the initial Kongregate build if it cannot be made compliant.

### Identity and server
- [ ] Select the approved identity model in writing first.
- [ ] Authenticate identity on the server through the supported secure API mechanism; never trust browser-provided username/user ID alone.
- [ ] Specify guest-to-signed-in linking, account switching, duplicate wallets, sign-out, and lost-account behavior.
- [ ] Protect existing wallet continuity and never merge wallets solely because a displayed nickname matches.
- [ ] Rate-limit identity callbacks and prevent duplicate account linking.
- [ ] Add automated tests for sign-in, guest mode, restore/linking, malformed identity, duplicate events and server restart recovery.

### No unapproved monetization or links
- [ ] Keep the earned-coin cosmetic system only unless Kongregate separately approves and the platform API integration is complete.
- [ ] No third-party ads, external checkout, external payment, donations, affiliate links or sponsorship overlays in the Kongregate build.
- [ ] Do not remove the source link unless a compliant AGPL source offer is confirmed in writing.
- [ ] Do not include GitHub feedback/source URLs in the submitted build unless approved; route player feedback through the permitted Kongregate channels.

### Validation evidence
- [ ] Run syntax checks for changed JavaScript.
- [ ] Run the full server test suite.
- [ ] Run the client module size guard.
- [ ] Run normal WebGL and forced-2D fallback paths.
- [ ] Test classic quick play through completed results.
- [ ] Test 5v5 with two real clients and bot-filled vacancies if 5v5 remains in scope.
- [ ] Test iframe resizing, focus changes, refresh, navigation, WebSocket drop/reconnect and slow server wake-up.
- [ ] Test mouse and touch/pointer alignment.
- [ ] Confirm privacy UI, age declaration, English instructions and AI disclosure.
- [ ] Record source SHA, client host version, server deployment version, browser, frame size, test date and evidence files.

---

## 7. Work that can proceed without accounts or portal access

These tasks do not require the owner to create an account, contact Kongregate, accept terms, or upload anything:

1. Improve the listing text and instructions after the first playtest.
2. Capture genuine screenshots from the current browser build and select the strongest compositions.
3. Prepare an editable icon/art direction brief using the game's existing banner and ink visual language.
4. Run a source-only audit of external links, third-party requests, privacy data fields and AGPL source availability.
5. Create a disconnected local integration prototype to test frame scaling and the API initialization lifecycle, without credentials and without modifying runtime.
6. Prepare Claude's implementation task list and future acceptance test matrix.

Blocked until the owner is available:
- Creating or approving a Kongregate developer account.
- Sending the support inquiry or obtaining written policy/legal consent.
- Accepting the Developer Agreement.
- Creating the listing or uploading a game.
- Deciding age suitability, privacy policy wording, AI disclosures and legal rights declarations.
- Publishing or changing production identity, wallet, payment or user data behavior.

## 8. Current release status

The listing copy and player instructions are draft-ready. The screenshot plan is ready for capture. The privacy inventory is source-reviewed but incomplete. The API, identity, AGPL-link and agreement decisions remain blocked.

This file is a preparation artifact only. It is not legal advice, policy approval, an API integration, or a submitted game. The current game repository was not changed.
