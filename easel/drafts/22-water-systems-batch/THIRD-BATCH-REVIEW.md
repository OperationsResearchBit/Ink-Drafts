# Third systems batch — source review and integration handoff

**Date:** 2026-12-30  
**Status:** Review only; no runtime implementation or acceptance claimed  
**Supplied scope:** settings persistence, accessibility preferences, audio settings, replay, match history, onboarding, pause/resume, awards, banner picker, telemetry, error boundary, storage migration and offline service worker.

## Executive assessment

The batch is a useful feature inventory and a reasonable first-pass module decomposition, but it is **not ready to merge as a production implementation**. Several modules are UI/storage scaffolds whose required runtime hooks, data contracts, or security boundaries are not yet supplied. There are also concrete defects that can delete saved data, make offline registration fail on GitHub Pages, or produce replay behavior that is not deterministic.

Keep this batch as a proposal until the following blockers are resolved against the current Ink-Skirmish source and the earlier module batches. Do not present the features as implemented merely because these files exist.

## Blocking correctness and integration findings

### 1. Storage migration can delete the v2 record

storage-schema.js iterates over both ink-skirmish:meta:v1 and ink-skirmish:meta:v2, writes each parsed record to the v2 key, then removes the key currently being processed. When it processes the v2 key itself, it writes the data back to that same key and immediately removes it. This can delete the migrated v2 save. Migration must read only the legacy source key(s), write the destination once, verify the write, and only then remove the old key. Add tests for v0, v1-only, v2-only, malformed JSON, quota failure, and interrupted migration.

### 2. GitHub Pages service-worker URLs and scope are incorrect

The registration URL /docs/water/service-worker.js is rooted at the domain, not at the repository's Pages project path. The shell list also uses root paths such as /docs/banner/banner.js, which do not match the deployed /Ink-Skirmish/ project base. Confirm the actual Pages URL and use a base-path-safe registration and asset manifest. A worker served under /Ink-Skirmish/... cannot claim the origin root; its scope must remain within its directory unless an explicit Service-Worker-Allowed response header is configured.

The worker's activate handler deletes every origin cache except its two named caches. That can erase caches owned by other applications on the same origin. Delete only caches with this application's known prefix. Do not swallow cache.addAll() failure and then claim the shell is installed; record or surface partial-install failure. The current shell list omits several modules imported by boot and the settings UI, so offline completeness is not established.

### 3. Replay is event playback, not deterministic match replay

A seed plus timestamped pointer/input events is not enough to reproduce the authoritative game. The recorder needs a defined event schema tied to accepted game commands and/or authoritative state snapshots, deterministic RNG ownership, match/version metadata, and a stable clock. seek() only changes the cursor and clock; it does not reset or reconstruct simulation state. play() always resets to event zero, so pause/resume restarts rather than resumes. Validate replay shape, speed and event payloads; define behavior for zero/negative speed and empty recordings. Add snapshot-based seek or replay-from-start semantics.

### 4. Pause UI is not connected to simulation lifecycle

The module sets a local boolean and calls optional callbacks, but no game-loop integration is provided. Without a caller wiring onPause / onResume to the actual simulation, the match continues. The global Escape/P listener also pauses from menus and input fields, and the Quit action only dispatches an event without closing the panel or defining state cleanup. Define who owns pause state, when pausing is legal (local offline vs online match), and how it coordinates with replay, visibility changes and server authority. Implement a complete focus trap and restore focus after all exit paths.

### 5. Accessibility filters need a safer application model

applyColorBlind() applies an SVG filter to the entire document root, despite the comment describing opt-out targets. This affects all descendants, including controls, images, text and overlays; data-colorblind-immune is not implemented. Removing the root filter also risks overwriting an unrelated inline filter. Prefer a dedicated game-visual layer or explicit target class, retain non-color team cues (shape/pattern/labels), and validate the palettes with actual contrast and color-vision simulation checks. Validate modes before constructing a URL reference. The palette remap currently changes only inkRed and inkBlue; it is not automatically applied to existing canvas renderers.

High-contrast and reduced-motion preferences are reflected as datasets, but the supplied batch does not include the CSS/runtime consumers. awards-panel.js only sets a contrast filter when high contrast is true and never clears it when false. Add tests that verify the setting changes actual game UI, not only the stored value.

### 6. Settings need schema validation and live application

load() blindly spreads parsed JSON over defaults. Invalid types, out-of-range volume, unknown color-blind values, or unsupported text scales can enter state. Validate and normalize every field on load and set; reject unknown enum values and clamp numeric ranges. registerMusic() and registerSfx() do not apply current settings to a newly registered gain node until a later settings change. Apply immediately on registration. Confirm that the real audio graph calls these registration functions; imports alone do not wire volume controls.

### 7. Telemetry is opt-in but has no verified destination or privacy contract

/api/telemetry is a placeholder; no endpoint is established by this batch. track() accepts arbitrary properties, so “Never sends PII” is not enforced. Define a strict event/property allowlist, remove or reject free text and identifiers, document retention and transport, and do not send until the endpoint and owner privacy decision exist. sendBeacon() can return false; the current code clears the buffer before confirming delivery. The permanent interval has no teardown. Keep telemetry disabled by default and test that no request occurs when disabled.

### 8. Error fallback must not expose untrusted HTML

The error message/stack is interpolated into innerHTML. Error strings can contain markup. Insert diagnostic text with textContent (and keep the details collapsed); also avoid showing sensitive stack details to ordinary players by default. The error boundary should not recursively throw if telemetry or DOM rendering fails.

## Additional module findings

- **History:** validate the match record and numeric totals before storage; decide whether history is per local profile/account/device. The 50-record cap is clear, but localStorage failure and malformed non-array JSON need safe handling. Confirm match-end is invoked exactly once, including reconnect/result replay.
- **Awards:** confirm meta.state.awards and AWARDS match the actual meta.js contract. Static labels should be inserted as text, not HTML. Clear any previous contrast styling on rerender.
- **Banner picker:** the pasted source is duplicated and the first copy is truncated. Selection styling checks banner.bannerId, while aria-pressed checks pattern/emblem; define whether this grid selects patterns, emblems, or full banners and make the selected state consistent. Verify meta.setBanner() and banner-store contracts.
- **Onboarding:** the cue values are unused, and the overlay has no focus management, Escape handling, or reduced-motion behavior. The copy must be reconciled with current rules: “spots resolve one at a time” and scout behavior need source verification. Avoid auto-launching onboarding in contexts where it can block joining or returning to a match.
- **Sound settings:** register functions need immediate gain application and safe handling of disconnected/invalid nodes. Confirm audio unlock/autoplay policy and whether music/SFX nodes are actually registered.
- **Boot:** importing settings triggers applyToDocument() at module evaluation, and boot() auto-runs on import. Ensure DOM readiness before document.body access in colorblind filter installation and before creating the controls canvas. Avoid duplicate service-worker registration. Confirm every imported module exists in the preceding batches and is included in the loader.
- **Match-end snippet:** this is an integration fragment, not a standalone module. Meta, juice, setIntensity, track, and result shape must be reconciled with the real resolver/result lifecycle. Do not instantiate a new Meta per page load if the existing progression owner already manages one.

## Recommended integration order

1. **Storage contract first:** inspect the existing save keys and previous batches; fix and test migration without deleting or renaming live data.
2. **Settings and accessibility:** add strict validation, CSS consumers, game-layer targeting, and actual audio graph registration.
3. **Pause lifecycle:** define offline/online semantics and connect to the authoritative simulation/playback lifecycle.
4. **History and awards:** connect once to the canonical match-end event and verify the meta contract.
5. **Onboarding and banner picker:** reconcile copy and state with current game rules and existing UI contracts.
6. **Replay:** specify authoritative event/snapshot schema, resume and seek semantics, and deterministic test fixtures before UI.
7. **Service worker:** confirm deployed base path and cache ownership; test cold install, update, offline reload, stale asset recovery and rollback.
8. **Telemetry and error reporting:** only after endpoint, event allowlist, consent, retention and privacy behavior are approved.

## Acceptance evidence required

- Unit tests for settings normalization, migrations, history caps/stats, replay timeline/pause/seek, and banner/meta state.
- Integration tests proving pause actually halts/resumes the correct simulation and match-end is recorded exactly once.
- Accessibility checks for keyboard/focus, reduced motion, high contrast, color-blind palette, text scale and screen-reader labels.
- Service-worker checks on the actual GitHub Pages project URL: install, update, offline navigation, missing asset, cache isolation and rollback.
- Telemetry network tests for disabled-by-default and strict property allowlisting.
- Mobile portrait and landscape screenshots plus a physical-device report, distinguished from headless tests.

## Ownership and status

The project owner supplied this code batch in chat. It is not yet a runtime path assignment in easel/EASEL-2.md. Easel has recorded this review only. Ship Claude remains the runtime owner unless the owner explicitly assigns exact paths in the register. No runtime files were changed, no test suite was run against this pasted code, and no feature is accepted or claimed shipped by this review.
