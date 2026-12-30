# EAS-037 — Sound hierarchy and mix direction

**Proposed priority:** P3. **Status:** Source-grounded sound-design handoff; no audio implementation assigned.  
**Design owner:** Easel / ChatGPT. **Runtime owner:** Ship Claude unless explicitly reassigned.  
**Related:** EAS-032 sound cues, EAS-019 command seals, EAS-018 radio reports.

## Goal

Give Ink Skirmish a recognizable sonic grammar from small deliberate UI actions to major battle outcomes. Sound reinforces the event hierarchy and leaves space for important moments. Do not add noise to every hover or interaction.

## Current audio facts

- Audio is synthesized through Web Audio; current sound modules use no music/audio files.
- `docs/sound/core.js` creates one AudioContext, one master GainNode, a shared noise buffer and tone/burst helpers.
- `docs/sound/sound.js` exposes one mute control and persists `inkMuted`. Audio unlocks after a user gesture.
- Existing functions cover tap, wet pen movement, plan, radio, halt/through, battle clashes/cheers and result jingles.
- No base music loop, tension stem, combat stem, victory stem or independent audio buses were found.
- Battle events already schedule several synthesized voices; new layers must be mixed against current sounds, not stacked blindly.

## Proposed event hierarchy

| Event | Sound direction | Restraint |
|---|---|---|
| Explicit UI selection | Short dry droplet / soft click | Quiet; never hover or focus |
| Drawing an order | Existing wet-pen texture | Continuous while drawing, capped and faded on release |
| Orders locked | Short brush-settle / stamped plan | Clear but below outcomes |
| Radio report | Brief radio chirp | Quiet and paired with visible Radio Traffic |
| Spot resolution / capture | Single bloom transient and restrained body | Stronger; suppress duplicate bursts |
| Match result | Existing victory / stalemate / loss motif | Highest priority, memorable |

Silence is part of the score. Do not add continuous ambience that masks radio rhythm or makes every state equally important.

## Stems and ducking: phased recommendation

The Current / Swell / Surge / Recede stem language is a future composition brief, not a description of current code.

- **Phase A — mix design:** map current event functions to triggers, inspect overlaps and specify relative gain / duplicate suppression.
- **Phase B — optional bed:** only after owner approval, prototype one low-volume “Current” ambient bed. It must be opt-in, not autoplay, and unlock only after a user gesture. Do not begin with four simultaneous stems.
- **Phase C — adaptive stems:** consider tension / battle / result layers only after the single bed is accepted. If a music bed exists, critical Bloom / Sweep events may duck it by a measured 3–6 dB and restore smoothly. There is no current music bed to duck.

## Mix and accessibility

- Preserve the always-available master mute and its persisted state.
- Any future ambience/music gets a separate volume control from SFX; lowering music must not silence radio / tactile feedback.
- No autoplay before gesture; mute takes effect immediately.
- No hover, focus, continuous-preview or repeated progress sounds.
- Keep a quiet/reduced audio option; match remains understandable with all sound muted.
- Use only original or properly licensed music.
- Important states always retain visual/text cues; sound is never the only carrier.

## Acceptance

- [ ] Source-backed map identifies each existing sound function and its trigger.
- [ ] Mix comparison checks quiet / normal / reduced levels, clipping and Radio Traffic masking.
- [ ] Repeated events do not pile into a wall of sound; spot clashes and result motifs remain distinct.
- [ ] Any future ambient bed is opt-in and independently adjustable from SFX.
- [ ] Ducking is tested only after a real music bed exists, with measured gain and smooth restoration.
- [ ] Mute persists across reload; no sound starts before a user gesture.
- [ ] Match remains understandable with audio muted.
- [ ] Browser autoplay / AudioContext behavior and physical-device speaker tests are reported separately.

## Boundary

Design/mix handoff only. Ship Claude owns `docs/sound/`, audio integration, tests and deployment unless a specific reassignment is recorded. No music, audio files, sound buses, triggers or gain values are changed by this ticket.

## Source snapshot (Ink-Skirmish main, 2026-12-30)

| File | Blob SHA |
|---|---|
| `docs/sound/core.js` | `2783b47087cba462a823d229f18803109c7e8a08` |
| `docs/sound/sound.js` | `d3eb1edf35cee243f1e0a821bec43c882f3a1ff1` |
| `docs/sound/pen.js` | `9e2fa7bcf8796a59bc8a58ac61817d6432cc4771` |
| `docs/sound/fx.js` | `1287f2edbc920a439406b78716dae541d051f38f` |
| `docs/sound/battle.js` | `14cee85300c0209fceeafc426606ae967ed867f0` |

No runtime audio, soundtrack or sound asset was changed or tested.
