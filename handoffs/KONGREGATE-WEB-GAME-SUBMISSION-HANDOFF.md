# Ink Skirmish — Kongregate publishing handoff

**Date:** 29 December 2026  
**Status:** Source-reviewed; handoff-ready plan, not submitted  
**Runtime owner:** Claude  
**Draft owner:** ChatGPT  
**Owner action:** Confirm approved Kongregate developer status and review/acceptance of platform contracts.  
**Inspected game source:** `OperationsResearchBit/Ink-Skirmish` `main` at `f4c27e846244cf2d437b2dba04e767d0ee48adab`.  
**Scope:** Publishing route, compatibility review and acceptance criteria. No live game files or Kongregate account settings were changed.

## 1. Executive recommendation

Kongregate's current December 2026 developer instructions accept HTML5/WebGL and iframe-hosted games. Ink Skirmish is already a browser game hosted on GitHub Pages, with a separate WebSocket game server. It does not need an Android build for Kongregate.

**Recommended first route: a Kongregate iframe submission using a dedicated, platform-aware game entry point.** Keep GitHub Pages as the web host initially, subject to the policy and integration gates below. Do not start with a native app or a new game engine. A hosted HTML5 ZIP is the fallback if Kongregate or the browser test matrix requires Kongregate to host the client files itself.

Current public game URLs:
- Classic: https://operationsresearchbit.github.io/Ink-Skirmish/
- 5v5: https://operationsresearchbit.github.io/Ink-Skirmish/5v5/

The current game repository has:
- HTML/JavaScript game entry points in `docs/index.html` and `docs/5v5/index.html`.
- WebGL rendering with a 2D fallback in the client.
- A separately hosted Node/WebSocket multiplayer server.
- Supabase-backed wallet persistence when configured.
- An earned-currency cosmetic shop and a recovery-code flow.
- No native package requirement for browser publishing.

This is not yet a submission-ready build. A few existing behaviors conflict, or may conflict, with Kongregate policy.

## 2. First confirm developer approval

A Kongregate.com player account is not the same as approved developer status. Only approved developers can access the Developer Portal and upload games.

- If already approved: sign in to the correct Kongregate account and open the Developer Portal / Account Settings to add a new game.
- If not approved: use the “Become a Developer” application. Kongregate asks for a video or shareable link to the game; approval is required before upload.
- The current support article says developer applications and game submissions must go through the Developer Portal; emailing a submission is not accepted.

Do not confuse this with Samsung Seller Portal registration. Samsung seller registration does not grant Kongregate developer access.

Official process: https://blog.kongregate.com/hc/en-us/articles/44205164389005-SUBMISSION-How-do-I-submit-a-game-to-Kongregate-It-s-Easy

## 3. Platform policy gates identified in the current game

### A. Custom recovery-code identity — high-risk policy conflict

Kongregate says new games may not include their own account systems; if player authentication is needed, developers should use Kongregate's API.

The current source:
- Generates a random wallet token for each new player in `server/lib/hello.js`.
- Generates a 12-character recovery code and returns it to the player.
- Lets anyone holding that code restore the wallet in `server/lib/recover.js`.
- Shows an “Account” pane and “Show recovery code” flow in the client.

The README says players do not need an account, but a transferable recovery credential that restores a persistent wallet behaves like a custom identity/login mechanism. Treat this as **not approved for Kongregate until clarified**.

Recommended resolution:
1. Ask Kongregate Developer Support whether this guest-wallet plus recovery-code design counts as a prohibited account system.
2. If Kongregate requires its own identity, implement a Kongregate-specific identity path using the official Kongregate JavaScript API and secure server-side verification/lookup. Never trust a username or user ID supplied by the browser as proof of identity.
3. Decide explicitly how guest players, returning users, and users who sign in after playing as a guest are migrated/merged.
4. Do not disable recovery or change wallet identity in the live product until the owner approves the migration behavior and Claude implements/tests it.

Kongregate's JavaScript API docs say the API works on Kongregate.com and show an iframe-hosted game loading `https://cdn1.kongregate.com/javascripts/kongregate_api.js`, initializing `kongregateAPI.loadAPI(...)`, then reading the player identity through the API. The docs also note that the example functions only on Kongregate.com. This supports the iframe-first route, but it is not yet an implementation or proof of server-side authentication.

API references:
- https://docs.kongregate.com/docs/client-api-introduction
- https://docs.kongregate.com/docs/javascript-api

### B. External links versus AGPL-3.0 source access — submission blocker pending written answer

The current game UI in `docs/game/opts.js` contains:
- A “Source code” link to the GitHub repository.
- A “Send feedback” link to GitHub Issues.

Kongregate's current approval checklist flags links that take players outside Kongregate as a common rejection reason. The current Game License & Upload Agreement §4(f) says the game must not contain outbound links, external payment mechanisms, or external marketplaces without Kongregate's prior written consent.

However, Ink Skirmish is AGPL-3.0. Section 13 of AGPL-3.0 requires a modified network-interactive version to prominently offer users an opportunity to receive its Corresponding Source at no charge through a network server. The existing Source code link is part of the current source-access path.

**Do not simply remove the Source code link to satisfy Kongregate.** Before upload:
1. Ask Kongregate in writing how an AGPL-3.0 game should satisfy both the no-outbound-links rule and the source-offer requirement.
2. Request written consent for the required source link or obtain written approval for an alternative source-access mechanism that satisfies the licence.
3. Ask whether the GitHub feedback link can be removed for the Kongregate build; use Kongregate's own comments/bug-report channels where possible.
4. Review the full Game License & Upload Agreement against AGPL-3.0 and the licences for all third-party assets and libraries. In particular, review the platform's licence to host/distribute and make integration modifications, its ownership wording for Kongregate Modifications, and its outbound-link restriction.
5. If the legal/licence requirements cannot be met simultaneously, do not accept the upload agreement or submit until the conflict is resolved by the owner with qualified legal advice and Kongregate's written guidance.

Relevant references:
- Kongregate Game License & Upload Agreement: https://blog.kongregate.com/hc/en-us/articles/44438112016397-Game-License-Upload-Agreement
- GNU AGPL-3.0, especially §13: https://www.gnu.org/licenses/agpl-3.0.html
- Kongregate submission checklist: https://blog.kongregate.com/hc/en-us/articles/44215514279693-SUBMISSION-Checklist-review-before-uploading-a-game

### C. Third-party ads, login, and payments

Kongregate's current guide says:
- No third-party advertising or sponsorships.
- No outside login/account system in a new game; use Kongregate's API where authentication is required.
- No non-Kongregate microtransaction/payment system.
- As of its 14 December 2026 update, Kongregate's Reward Video API and Interstitial Ad API are temporarily unavailable while they improve/test the services; they aim to make them available again in 2027. Submissions still cannot include third-party ads.

Source: https://blog.kongregate.com/hc/en-us/articles/44205164389005-SUBMISSION-How-do-I-submit-a-game-to-Kongregate-It-s-Easy

Current source review:
- No Stripe, external checkout, paid currency or real-money transaction implementation was found in the inspected current game source.
- The current cosmetic shop spends gameplay-earned coins and checks purchases server-side. Keep it earned-only for the initial Kongregate launch.
- Do not add external ads, donation buttons, sponsorship links, coin packs, or third-party checkout to the Kongregate build.
- If paid virtual goods are considered later, use Kongregate's Kreds/Virtual Goods API and implement the required client/server pieces before resubmitting. Do not treat Kreds integration as required if no paid items are offered.

### D. Privacy and player data

The current README says the game requires no account and suggests that no personal data is collected. The implementation nevertheless creates wallet tokens and recovery credentials, stores wallet progression persistently when Supabase storage is configured, and uses an external WebSocket service. The browser entry point also loads Google Fonts; optional PixiJS can be loaded from a CDN through a query flag.

Do not copy “no personal data is collected” into the Kongregate description without an updated data-flow review. Inventory what the client, game server, hosting provider, Supabase, Google Fonts, optional CDN code, and Kongregate API process. Distinguish game-state data from personal data, and verify whether server/hosting logs retain IP addresses or other identifiers.

If player data is collected, Kongregate requires a privacy policy available in the game and linked in the game description. Prepare disclosures that accurately cover data, purposes, processors/recipients, retention, security, and user requests. Do not invent a privacy-policy URL or claim a policy exists until verified.

Source: https://blog.kongregate.com/hc/en-us/articles/44215514279693-SUBMISSION-Checklist-review-before-uploading-a-game

### E. Hosting availability and support response

Ink Skirmish uses a separate WebSocket server. The client reconnects with delays of 2, 3, 5, 10, 20 and 30 seconds (about 70 seconds total); the source comment describes this as enough time for a sleeping server to wake. That recovery behavior is useful, but it is not a substitute for dependable availability.

The Kongregate agreement places ongoing hosting/availability responsibility on the developer and specifies short response expectations for defects (including no more than 12 hours for critical/major defects and 24 hours for other issues). Kongregate says developers receive player bug reports by email and must respond promptly.

Before accepting the agreement, confirm:
- The WebSocket host is stable, paid/production-ready as needed, monitored and backed up.
- Someone can respond to critical reports within the required windows.
- There is a reliable support email and an incident/update process.
- Server capacity and rate limiting are suitable for traffic from Kongregate.

Agreement: https://blog.kongregate.com/hc/en-us/articles/44438112016397-Game-License-Upload-Agreement

## 4. Recommended publishing route

### Route A — iframe (recommended to test first)

Kongregate's current upload flow has an Iframe game type. It asks for an iframe URL and minimum frame dimensions. Kongregate recommends keeping the minimum frame under 1100 × 700 for shorter laptop screens, and gives 1150 × 750 as a hard upper size target where possible. It says portrait games should have a minimum width of at least 620 px.

Suggested initial configuration to test, not a guaranteed final setting:
- Iframe URL: a dedicated Kongregate launch page on the existing HTTPS game host.
- Initial target viewport: around 960 × 640, consistent with the current game's browser publishing notes.
- Enable “Scale to fit container” only after validating the aspect-ratio behavior.
- Keep the game functional when the iframe is resized, when browser height is short, and when a user opens the game on a phone.

Create a Kongregate-specific entry point only after the policy decisions above. It should:
- Initialize the Kongregate JavaScript API exactly once when hosted on Kongregate.
- Use the approved Kongregate identity flow if the platform requires player authentication.
- Avoid external checkout, advertising, and unapproved outbound links.
- Preserve the normal WebGL path and the 2D fallback.
- Keep the existing Classic and 5v5 routes reachable without leaving the Kongregate game frame.
- Present clear instructions and a first-match path for new players.

Official iframe setup notes: https://blog.kongregate.com/hc/en-us/articles/44404778564109-UPLOAD-How-to-complete-the-game-information-Step-3-Alpha  
Official JavaScript API: https://docs.kongregate.com/docs/javascript-api

### Route B — upload an HTML5 ZIP (fallback)

The Developer Portal accepts an HTML5/WebGL upload as one `index.html` or a ZIP containing `index.html` at the ZIP root. Its current documentation lists a maximum of 1 GB for the HTML5/WebGL file and supplemental ZIP, and says ZIP is the supported compression format.

If using this route:
1. Package the contents of `Ink-Skirmish/docs/`, not a containing `docs/` folder, so `index.html` is at the ZIP root.
2. Exclude local test copies such as `*.local.html`.
3. Keep all relative game assets and Classic/5v5 paths intact.
4. Confirm the WebSocket server URL is the production secure `wss://` endpoint.
5. Integrate and test the Kongregate API in the uploaded game. The official API docs say the API works only on Kongregate.com.
6. Keep the source-code/licence issue resolved in writing before removing, moving or altering the current source-access path.

Do not upload the normal web ZIP as-is before the policy, identity, links, privacy and licence gates are cleared.

## 5. Portal steps once the build is ready

1. Sign in to the approved Kongregate developer account and open Developer Portal.
2. Choose **Upload New Game**.
3. Complete Game Info:
   - Title: Ink Skirmish.
   - Description: explain draw-your-orders strategy, bot quick play, and 5v5 multiplayer.
   - Instructions: explain attack arrow, defense line, Ready, objective capture and win condition.
   - Category: Strategy & Defense (confirm against the final portal options).
   - Add collaborators (up to 3) and testers (up to 20) where appropriate.
   - Include age suitability (Kongregate is for 13+ users), privacy policy link if applicable, and an accurate AI-use declaration.
4. Choose Iframe or HTML5/WebGL and provide the URL or package.
5. Upload a game icon at least 500 × 400 px (JPG/GIF/PNG) and up to five screenshots at least 600 × 400 px (JPG/GIF/PNG).
6. Review and accept the Game License & Upload Agreement only after the owner has reviewed its legal terms and the AGPL/link issue has been resolved.
7. Agree only to statements that are true: creator/rights, no third-party ads, and no outside login or microtransaction systems.
8. Upload; test the unpublished Preview with the owner, collaborators and testers; correct issues and upload updated builds as needed.
9. Integrate any required Kongregate API elements and statistics. Kreds is optional if the game remains free and has no paid items.
10. Tap **Submit for Review** in Preview. Respond to review feedback and revise/resubmit as required.
11. After approval, complete any required payment/tax information, then use **Publish** in the Developer Portal.
12. Monitor analytics, player bug reports, critical issues and compatibility; maintain the game and respond promptly.

Official portal steps and current asset requirements:
- https://blog.kongregate.com/hc/en-us/articles/44205164389005-SUBMISSION-How-do-I-submit-a-game-to-Kongregate-It-s-Easy
- https://blog.kongregate.com/hc/en-us/articles/44404778564109-UPLOAD-How-to-complete-the-game-information-Step-3-Alpha
- https://blog.kongregate.com/hc/en-us/articles/44215514279693-SUBMISSION-Checklist-review-before-uploading-a-game

## 6. Claude implementation handoff — scoped work after owner decisions

Claude owns all runtime code. ChatGPT's role here is planning, source review and coordination only.

After the owner confirms the required policy/contract decisions, Claude should:
1. Create a narrow Kongregate-specific entry point/build without changing the default GitHub Pages experience.
2. Integrate the official Kongregate API where required; design a secure account/wallet mapping and guest migration path.
3. Remove or adapt outbound UI links only after Kongregate has approved a compliant AGPL source-access alternative in writing.
4. Keep the earned-coin shop; do not add payments or third-party ads.
5. Add the approved privacy-policy access and accurate data disclosures.
6. Ensure the game frame works at the chosen dimensions and on desktop and mobile.
7. Run syntax checks, the complete server test suite and client-module-size guard against the exact release SHA.
8. Test Classic, 5v5, wallet continuity/sign-in, WebGL and forced 2D fallback, touch/pointer coordinates, iframe resizing, reloads, WebSocket loss/reconnect, and browser console/network errors.
9. Record tested SHA, deployed host/version, browser/version, frame size, device/orientation, API identity state (guest and signed-in), and screenshots/video.
10. Make a final release note and hand off the approved build to the owner for portal upload.

No runtime work should begin until the identity, outbound-link/AGPL, privacy and contract decisions are explicit.

## 7. Submission readiness checklist

- [ ] Kongregate developer status is approved (not just a player account).
- [ ] Owner has reviewed and accepted, or resolved concerns in, the Game License & Upload Agreement.
- [ ] Kongregate has answered in writing how AGPL-3 source access can coexist with its outbound-link policy.
- [ ] Kongregate has clarified whether the current recovery-code wallet counts as a prohibited account system; if required, replacement identity design is approved.
- [ ] Privacy/data-flow inventory and privacy policy are complete.
- [ ] No third-party ads, sponsorships, external checkout, payment, external marketplace or unapproved outbound links.
- [ ] Kongregate-specific entry point exists and the API works in Preview.
- [ ] Production WebSocket endpoint and uptime/support plan meet the contractual obligations.
- [ ] Classic and 5v5 work inside the game frame.
- [ ] No blank battlefield; normal WebGL and 2D fallback both work.
- [ ] Icon (500 × 400 minimum), screenshots (600 × 400 minimum), description, instructions, age guidance, English option and AI declaration are ready.
- [ ] Exact tested source SHA and release evidence are recorded.
- [ ] Preview review passes; Kongregate approves; owner completes payment/tax information and publishes.

## 8. Current status and boundaries

This document is a source-reviewed publishing plan and implementation handoff. It is not a submission, a Portal application, a promise of acceptance, or evidence that the game works inside Kongregate.

The inspected live repository was not modified. No Kongregate account, game listing, iframe URL, build archive, API key, server, contract, or payment/tax setting was changed. The owner must make the account, legal, privacy, infrastructure and publication decisions; Claude owns any implementation in the runtime repository.
