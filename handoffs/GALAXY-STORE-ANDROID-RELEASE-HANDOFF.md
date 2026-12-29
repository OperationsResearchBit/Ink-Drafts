# Ink Skirmish — Galaxy Store Android release handoff

**Date:** 29 December 2026  
**Status:** Handoff-ready planning brief; no Android project or binary created  
**Seller status:** The owner reports that the Samsung Seller Portal account is already registered. This brief does not access or verify the account.  
**Runtime owner:** Claude  
**Draft owner:** ChatGPT  
**Scope:** Release architecture, store readiness, acceptance criteria and owner decisions. No runtime, Android project, signing, server, or Seller Portal changes are made by this commit.

## 1. Executive decision

Ink Skirmish is currently a browser game, not an Android package. The inspected `Ink-Skirmish` repository contains the web client under `docs/`, a Node multiplayer server under `server/`, and GitHub Pages / itch.io deployment documentation. The inspected tree contains no Android Studio/Gradle project, Android manifest, APK, AAB, PWA web manifest, service worker, or Galaxy Store listing assets.

The next milestone is therefore **a tested Android app package that hosts the existing web game**. Seller Portal registration is already done according to the owner; binary creation and product readiness remain open.

Do not start a native rewrite. First test whether a minimal Trusted Web Activity (TWA) is viable. Use an Android WebView wrapper only if a specific requirement or TWA blocker justifies it. Do not generate both wrappers speculatively.

## 2. Samsung submission requirements — build to the upcoming rule

Samsung's Seller Portal notice dated **24 December 2026** announces a global policy effective **1 February 2027, 02:00 UTC** (11:00 KST):

- New and updated Android submissions must target **API level 36 or higher (Android 16)**.
- Android binaries must support **16 KB memory page sizes**.
- A binary that fails either requirement will be blocked from submission.
- The policy applies globally. Apps distributed only in mainland China are excluded; an app distributed both in China and another country is not excluded.

Because this is a new app and the effective date is close, set the packaging plan to API 36+ and explicitly validate 16 KB support from the first candidate build. Do not rely on older API 33/34 guidance or assume a wrapper is exempt.

Sources:
- Samsung Seller Portal notice (24 Dec 2026): https://seller.samsungapps.com/notice/getNoticeDetail.as?csNoticeID=0000013598
- Samsung developer FAQ (AAB, 64-bit, current reference requirements): https://developer.samsung.com/galaxy-store/faq.html
- Earlier 16 KB notice (30 Apr 2026): https://seller.samsungapps.com/notice/getNoticeDetail.as?csNoticeID=0000011451

Samsung accepts APK and AAB. Its AAB workflow generates a universal APK for users and does not support Play Asset Delivery or Play Feature Delivery. For a first Galaxy Store app, evaluate an AAB build and decide deliberately who controls the signing key. Samsung offers a Seller Portal signing-key option for a new AAB app; once an app is registered as AAB, it cannot simply be updated with an APK. Protect and back up the chosen signing material and record the package name before first upload.

Sources:
- Samsung AAB support notice (25 Oct 2023): https://seller.samsungapps.com/notice/getNoticeDetail.as?csNoticeID=0000008242
- Samsung developer FAQ: https://developer.samsung.com/galaxy-store/faq.html

## 3. Packaging architecture decision

### First choice to test: TWA

A Trusted Web Activity displays trusted web content through a supporting Android browser, in fullscreen, after the Android app and website prove their relationship through Digital Asset Links. Bubblewrap can generate a starter Android project from a web app manifest.

Current readiness gaps:
- No web app manifest was found in the inspected game repository.
- No service worker was found in the inspected game repository.
- No Android wrapper project exists.
- The production game URL is a GitHub Pages project URL: `https://operationsresearchbit.github.io/Ink-Skirmish/`.
- No Digital Asset Links file or verified Android package identity was found.

**Important hosting constraint:** Digital Asset Links verification requires a statement at the website origin's `/.well-known/assetlinks.json`. The existing GitHub Pages project URL is a subpath on `operationsresearchbit.github.io`; do not assume a file placed only under `/Ink-Skirmish/` will satisfy origin-level verification. Confirm control of the origin root, or use a custom domain whose `/.well-known/assetlinks.json` can be managed. If this cannot be arranged cleanly, assess a WebView wrapper instead.

TWA prerequisites and behavior are documented here:
- Chrome for Developers, TWA quick start: https://developer.chrome.com/docs/android/trusted-web-activity/quick-start
- TWA overview: https://developer.chrome.com/docs/android/trusted-web-activity
- Digital Asset Links / signing explanation: https://developer.chrome.com/docs/android/trusted-web-activity/android-for-web-devs

TWA is not a graphics compatibility fix. It delegates rendering to a browser provider. Confirm which TWA-capable browser is actually selected on target Samsung devices and test the game there.

### Fallback option: minimal Android WebView wrapper

If TWA cannot satisfy domain verification, browser-provider, navigation, orientation, or product requirements, implement a thin Android wrapper that loads the HTTPS game. Keep the web client authoritative. Avoid broad JavaScript bridges, file access, or extra permissions unless each is necessary and reviewed.

The wrapper must be checked specifically for WebGL and 2D fallback rendering, touch drawing, canvas sizing, audio, WebSocket connections/reconnects, cookie/storage behavior, back navigation, fullscreen, external links, and app lifecycle.

## 4. Existing product behavior and release risks

Current published entry points documented by the game repository:
- Classic: https://operationsresearchbit.github.io/Ink-Skirmish/
- 5v5: https://operationsresearchbit.github.io/Ink-Skirmish/5v5/

The app is not a self-contained offline game:
- Multiplayer and server-authoritative match results use the separate Node WebSocket server.
- Wallet progression is intended to persist through Supabase-backed storage.
- The recovery code restores a player's wallet on another browser.
- A wrapper must therefore be tested against the real live server and persistent storage, not just by opening the landing page.

### Privacy and data declaration is a release blocker

The game README currently suggests that no personal data is collected, but it also describes persistent player wallets containing a generated painter name, coins, XP, banner, awards, and a recovery code, with wallet storage in Supabase. The recovery code is a credential-like secret and must never be exposed in logs, screenshots, support materials, analytics, or the store listing.

Do not submit a blanket “no data collected” declaration until the owner and implementer have inventoried the actual client, server, Supabase, hosting, and analytics behavior. Check whether server/hosting logs or third-party services process additional metadata. Document collection, purpose, processors/recipients, retention, deletion, and user access/correction/deletion routes.

Samsung's distribution guide requires an in-app privacy policy and a policy URL in Seller Portal when an app accesses, collects, uses, transmits, or shares user data. It also specifies disclosures covering data types, purposes, third parties, retention/deletion, policy revisions, and user data rights.

Source: https://developer.samsung.com/galaxy-store/distribution-guide.html?lang=en

The current repository scan did not find a privacy policy or Android privacy surface. The owner may have one hosted elsewhere; verify before treating this as absent.

### Facebook / mobile renderer

The game has had a blank battlefield in the Facebook Android in-app browser. Ink-Drafts contains a source review and a separate implementation handoff:
- `game/LIVE-2D-FALLBACK-REVIEW.md`
- `handoffs/FB-ANDROID-IN-APP-BROWSER-SHIP-HANDOFF.md`

Those documents are not evidence that a Galaxy Store wrapper works. Test the current runtime's normal WebGL path and forced 2D path inside the actual packaged app on Samsung hardware. A successful GitHub Pages deployment or desktop emulation is not a physical-device pass.

## 5. Store listing and policy preparation

Before creating the Seller Portal listing, prepare and verify:

- App display name, short and full descriptions, category, supported countries/languages, age/content rating and contact details.
- Stable Android application ID / package name. Decide whether the Galaxy Store build will use a distinct package from any future Google Play build; Samsung documents cross-store package/update considerations.
- App icon and required promotional artwork in the exact Seller Portal dimensions/formats.
- Genuine screenshots from the packaged app on supported Galaxy devices; do not use mockups as evidence of app behavior.
- Privacy policy URL and consistent in-app privacy access.
- Open-source notices and license compliance for the AGPL-3.0 project and any wrapper dependencies.
- Support contact and a working route for users who lose a recovery code or request data deletion.
- Final binary, signing-key custody, version code/name, target API 36+, 64-bit ABI, and 16 KB page-size evidence.

Samsung's Galaxy self-check list emphasizes clean installation/execution, no forced quits, correct display at device resolutions and orientation changes, and disabling debug options in release builds:
https://developer.samsung.com/galaxy-store/self-check-list-galaxy.html

## 6. Implementation and validation sequence

### Phase A — owner decisions (before coding)
1. Confirm countries of sale. Assume global policy unless the owner explicitly chooses mainland-China-only distribution.
2. Choose and record the app package ID and signing-key custodian. Do not create a second Seller Portal registration or upload an experimental binary.
3. Confirm whether a controllable origin root/custom domain can host Digital Asset Links.
4. Confirm the privacy-policy owner and URL; reconcile the current README privacy statement with actual data handling.
5. Choose TWA only if domain proof and Samsung-device browser behavior are viable; otherwise document why a WebView wrapper is needed.

### Phase B — minimal package (Claude owns implementation)
1. Create a standalone Android wrapper project in a clearly named app/package repository or approved directory; keep it out of the web runtime until a specific integration is approved.
2. Load the production HTTPS game origin. Keep Classic and 5v5 reachable.
3. Set target SDK to API 36 or higher and compile/validate with a compatible current Android toolchain.
4. Inspect every native library in the final AAB/APK for 16 KB page-size compatibility. A wrapper with no native code may reduce this surface, but the final binary still needs verification.
5. Build a release AAB (preferred for initial assessment) and record signing-key setup, package identity, checksums and version.
6. Keep debug flags off and minimize permissions.

### Phase C — real-device test gate
Test an installable release candidate on at least one physical Samsung Galaxy phone; expand the device matrix to cover supported Android versions and screen sizes. Record device model, Android version, browser/WebView provider/version, orientation, app version, and exact source/build SHA.

Required scenarios:
- Fresh install, first launch, cold restart, force-stop/relaunch, and app update.
- Home/menu, Classic match from start to results, Campaign menu and all unlocked/locked navigation, and 5v5 with two real clients.
- Drawing attack and defense orders by touch; no drift between touch coordinates, map, tokens and visible strokes.
- Portrait/landscape rotation, window resize, display cutouts, system bars, keyboard if shown, and return from background.
- Normal WebGL path and forced 2D fallback path; no blank desk, no JavaScript/native crashes.
- Audio with sound enabled/disabled, system volume changes, and interruptions.
- WebSocket reconnect after network loss / app backgrounding; correct handling if server is unavailable or sleeping.
- Recovery-code restore on a second browser/device; verify coins, XP, banner and awards persist without exposing the recovery code.
- Back button, external links, privacy policy, support route, and exit behavior.
- No debug menu, test data, secrets, developer credentials, or console noise in release build.

Automated checks should run against the exact source SHA used to produce the tested package. At minimum run the project's relevant JavaScript syntax checks, complete server test suite, and client-module-size guard; record the actual output. Do not infer physical-device behavior from CI.

### Phase D — Seller Portal submission
1. Create the app listing after the package identity and signing plan are stable.
2. Upload the verified AAB and inspect Samsung's extracted package information, target SDK, ABI and 16 KB status.
3. Complete content rating, countries, privacy policy URL, metadata and required artwork.
4. Review Samsung's current country-specific policy and content-rating fields inside Seller Portal.
5. Submit only after the same release candidate passes the device gate and the privacy declarations match actual behavior.
6. Preserve the exact submitted AAB, checksum, signing information, source SHA, test record, Seller Portal version and review outcome.

## 7. Definition of ready to submit

Do not mark “Galaxy Store ready” until all are true:

- [ ] Android project and reproducible release build exist.
- [ ] Seller Portal owner account is available (owner reports registered).
- [ ] App ID, signing-key custody and versioning are settled.
- [ ] AAB installs and launches on a real Samsung Galaxy device.
- [ ] Target SDK is API 36+ for submissions after 1 February 2027 02:00 UTC.
- [ ] 16 KB page-size support is verified on the actual submitted binary.
- [ ] At least one 64-bit binary/ABI is present.
- [ ] TWA association works on supported browser provider, or WebView wrapper has passed its test matrix.
- [ ] Normal WebGL and 2D fallback both render the battlefield; touch interaction works.
- [ ] Classic, Campaign, recovery, persistence and live 5v5 have passed their stated device checks.
- [ ] Privacy policy and Seller Portal declarations match actual data flows.
- [ ] Content rating, metadata, assets, countries and FOSS notices are complete.
- [ ] Release build is non-debuggable, signed, checksummed and archived.
- [ ] The source SHA, build artifact and test evidence all refer to the same release candidate.

## 8. Ownership and next action

- **Claude:** Android packaging implementation (after architecture/package/signing decisions), code changes, reproducible builds and runtime/device validation.
- **ChatGPT:** this release plan, source-grounded review, store copy/privacy inventory drafts, checklist review and coordination.
- **Owner:** Seller Portal account, distribution countries, package/signing decision, legal/privacy approval, device access, final binary upload and submission authorization.

This is a prepared handoff, not a message already sent to Claude and not an accepted implementation task. No app code, store account, signing key, listing, or binary was changed or created by this document.
