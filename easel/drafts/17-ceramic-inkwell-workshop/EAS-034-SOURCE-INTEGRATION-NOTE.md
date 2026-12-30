# EAS-034 — Ink Tides / Ink Flow source integration note

**Status:** Source-grounded implementation guidance for Ship review; design only.  
**Parent:** [EAS-034 ceramic inkwell Workshop](EAS-034-CERAMIC-INKWELL-WORKSHOP.md).  
**Runtime snapshot:** Ink-Skirmish main checked 2026-12-30 after the EAS-025–032 ticket commit.  
**Runtime owner:** Ship Claude. This note assigns no runtime file to ChatGPT.

## Decision

DeepSeek's distinction is useful at a high level:

- **Ink Tides is the pigment/material look**: procedural paper, noise, soft pigment fronts and color blending.
- **Ink Flow is the displacement physics**: a velocity/pressure grid whose displacement is used by the cloth shader.

They are related but not interchangeable. For EAS-034, use the existing Skins.line() renderer for the four line textures and treat Ink Tides as an optional, pre-rendered vellum/paper atmosphere behind the sample. Do not attach Ink Flow to inkwell hover, selection or pointer movement. Keep the four pots and seals as native DOM buttons.

## Ink Tides — verified source behavior

Files:
- docs/ink-tides/noise.js
- docs/ink-tides/pixel.js
- docs/ink-tides/ink-tides.js
- docs/ink-tides/index.html

Verified:
- noise.js exposes TIDE.smooth, a deterministic hash, interpolated value noise, three-octave TIDE.fbm, paper/team pigment constants and a color-mix helper.
- pixel.js exports TIDE.pixel(u,v,t,p,fa,spin,fib,x,y). It swirls coordinates around a meeting point, perturbs two soft pigment fronts with FBM, combines red/blue pigments into a violet meeting region, and modulates the result with grain and a sinusoidal vein pattern.
- ink-tides.js creates an offscreen 2D canvas (default 120×150), a precomputed Float32Array for paper fibre, and an ImageData surface. Its public API is set, moving, frame and paint; paint upscales with image smoothing and restores the prior smoothing setting.
- docs/game/files.js loads the Tides modules before the Banner modules. The existing home/lobby UI creates one shared InkTides instance and paints it through the menu canvas. The regular game frame advances it on home/lobby states when the tide is moving, on a throttled repaint cadence.

Important limits:
- Tides' current palette is red, blue and violet on paper. Those colors already carry team identity elsewhere; do not reuse them as a neutral river palette without a separate approved palette.
- TIDE.pixel is a per-pixel calculation and creates short-lived color arrays during rendering. The fact that the grid is small does not prove that painting many controls at 60 FPS is cheap.
- The existing InkTides.create() default is 120×150. It is a good reusable wash/rendering primitive, not a ready-made set of four ceramic material shaders.
- Its current frame loop is used for the home/lobby pigment animation. Do not assume its frame cost, cadence or memory behavior transfers unchanged to a new Workshop panel.

**EAS-034 recommendation:** keep the swatch's texture lines on Skins.line(ctx, points, skin, width). If the vellum itself needs more material depth, try an Ink Tides wash as a bounded, cached or pre-rendered background that updates only when the selected option changes. Profile before animating or repainting it continuously. Do not rewrite Tides or change its shared red/blue palette for this ticket.

## Ink Flow — verified source behavior and caveats

Files:
- docs/ink-flow/grid.js
- advect.js
- project.js
- splat.js
- step.js
- hand.js
- glue.js
- glue-frame.js
- docs/game/cloth-gl.js
- docs/game/init.js
- docs/game/frame.js
- docs/game/pick.js

Verified:
- The grid is 64×80. It contains Float32Array velocity (u/v), pressure (p), divergence (div) and displacement (dx/dy) fields plus working arrays.
- advect.js uses bilinear sampling to carry fields through velocity.
- project.js performs a Jacobi pressure solve (14 iterations by default) and subtracts a pressure gradient from velocity.
- splat.js accepts seven positional values: segment start ax,ay, segment end bx,by, velocity impulse vx,vy, and radius. It has no pigment-color argument.
- step.js advances velocity and displacement, applies the existing retention / relaxation and residual cleanup. The current solver does not contain a vorticity-confinement pass.
- glue.js creates a separate mask from the shared RIVER path and passes it to the cloth shader. In cloth-gl.js, the blue mask channel gates the shader's visible water warp/glint. It is a render mask; it is not a no-flow obstacle fed into project.js or advect.js.
- init.js calls FLOW.mount(); frame.js calls FLOW.watch() and FLOW.frame(...); pick.js calls FLOW.unwarp() while mapping pointer coordinates through the mesh.
- hand.js defines FLOW.hand() and FLOW.unwarp(). A current source search found the unwarp use, but no call to FLOW.hand(). Treat the drag handler as an available definition, not a verified live drag-to-splat interaction.

Specific corrections to the DeepSeek explanation:
- There is no current vorticity field or vorticity-confinement operation in the step sequence.
- The river mask gates the cloth shader's effect; it does not create internal solver obstacles or enforce no-flow boundary conditions at the Bridge.
- The current FLOW.unwarp() implementation adds the sampled displacement in sheet coordinates; do not copy a subtractive pseudocode formula without checking the live convention.
- Do not claim that the result screen currently emits splats from finger dragging until Ship verifies and tests an invocation of FLOW.hand().
- The supplied sample call with four arguments is not the live API. A correct FLOW.splat call needs segment endpoints, velocity and radius.

**EAS-034 recommendation:** do not use FLOW.splat, FLOW.unwarp or the cloth displacement field for inkwell hover, tap, ripple or menu hit-testing. The 220 ms local pot response can be a CSS transform/ring response; the swatch can be redrawn locally. No fluid solver is needed for this micro-interaction.

## Canvas controls and accessibility

The source is a DOM/canvas hybrid, not a browser feature that places live HTML widgets inside a canvas. The phrase drawElementImage() in the DeepSeek pseudocode is not a standard Canvas 2D API. Canvas painting alone does not retain the source button's semantics, keyboard behavior or accessibility tree.

EAS-034 must therefore:
- Keep inkwells and earned seals as native DOM button elements.
- Keep visible focus, accessible names, selected state and at least 44×44 px targets.
- Let the canvas be a non-interactive visual swatch only; it must not become the hit-test surface.
- Avoid hidden DOM controls plus elementFromPoint() as an unreviewed substitute for actual pointer/keyboard semantics.
- Keep BN.cfg.skin and the current online/offline equip flow as the single selection state.

## Evidence / acceptance additions for EAS-034

- [ ] The skin preview uses the existing Skins.line renderer or a source-equivalent, so Crayon/Pencil/Powder remain consistent with the actual equipped skin.
- [ ] Any Tides use is a bounded, cached/pre-rendered paper wash or has measured update cost; it does not continuously repaint four large canvases without evidence.
- [ ] The Tides preview respects reduced motion and does not change team-color semantics.
- [ ] No new FLOW.splat() or FLOW.unwarp() path is attached to Workshop controls.
- [ ] Inkwells and wax stamps remain semantic DOM buttons; the sample canvas is decorative and pointer-transparent.
- [ ] No claim is made that Flow drag-to-splat works until FLOW.hand() is traced to an actual call and verified on device.

## Source snapshot

| File | Blob SHA |
|---|---|
| docs/ink-tides/noise.js | ee2126da972510b75e84ccb8d810c10cebe87338 |
| docs/ink-tides/pixel.js | 20a300c768d4e817dcdbb8bbac627bf63b33f1f5 |
| docs/ink-tides/ink-tides.js | 2d9f09fc7c0dbdbfe87a9fb19f2fed61fecccee3 |
| docs/ink-flow/grid.js | 6642dd2aab118d7dc2e060f60319a02fb83c2e19 |
| docs/ink-flow/project.js | 5481a2665dcace2732879bd202488afd023de84f |
| docs/ink-flow/splat.js | f9aefe42751ed39ed8ec375c156a605cffc0f70c |
| docs/ink-flow/step.js | 67fff3881fc74c04057884752265f55d6ca368ef |
| docs/ink-flow/hand.js | 83752df4b123f87b483f06366d092fc6ba800346 |
| docs/ink-flow/glue.js | 5fba47928fc660ae6705185349f7d9ca53f75bbf |
| docs/ink-flow/glue-frame.js | 4a73392802454c44d38a3536acbe70ea268e4cde |
| docs/game/cloth-gl.js | 136311c8a0a1efb3165d7c54fd5755d544b1b1de |
| docs/game/init.js | d9fd58f1dea5ed4a66f0778c137ed1c0b35c6446 |
| docs/game/frame.js | 4ee0c0c2ec6f1c2c15d9f21050f6beeac3e4a231 |
| docs/game/pick.js | 0a68399709dd0679b2146766504d1a2495c1c547 |

No runtime file, test, asset, gameplay rule or deployment setting was changed by this note.
