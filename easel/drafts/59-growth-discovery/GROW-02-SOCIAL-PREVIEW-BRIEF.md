# GROW-02 — Social preview / Open Graph audit and creative brief

**Audit date:** 2027-01-02  
**Disposition:** Existing asset is already present; refine only if a real comparison demonstrates improvement.

## Important correction to the supplied proposal

The live Classic page already declares Open Graph and Twitter large-image metadata. It points to:

`https://operationsresearchbit.github.io/Ink-Skirmish/og-preview.png?v=2`

Both Classic and 5v5 pages declare the same 1200×630 PNG, title/description, image type, dimensions and alt text. The image file exists at `docs/og-preview.png`. Therefore the claim that the current preview is merely auto-generated/weak is not supported by source inspection. The image bytes were not decoded in this audit, so visual quality remains unassessed.

## Existing metadata

- OG title: “Ink Skirmish: 5v5 battle plan game”
- OG description: a 5v5 tactics game on a customizable waving banner; draw an attack arrow and defense line; send orders and follow radio reports.
- OG image: 1200×630 PNG, version query `?v=2`
- Alt text: “Ink Skirmish: hand-drawn battle map with a stone bridge, walled village and order arrows”
- Twitter card: `summary_large_image`

## Creative direction if a replacement is justified

**Concept:** “Draw the plan. Watch it unfold.”

- Show a genuine game map/banner, with one clearly legible attack arrow and one defense line.
- Preserve the hand-inked paper/cloth identity; avoid generic esports gradients, stock military imagery or cluttered HUD panels.
- Main title: **INK SKIRMISH**
- Supporting line: **Draw your orders. Outguess the other team.**
- Small CTA: **PLAY IN YOUR BROWSER**
- Use the actual in-game type, map and palette. Do not invent units, mechanics, player counts or modes.
- Keep essential text within a central safe area so square/tall social crops do not cut it off.
- Provide alt text describing the actual image, not marketing claims.

## Technical specification

- Open Graph canvas: 1200×630 (1.91:1)
- PNG for static image; optimized JPEG/WebP may be evaluated only if platform compatibility is confirmed.
- Target under 500 KB where practical without damaging line-art legibility.
- Test full-size, 600px-wide and 300px-wide previews, plus square crop.
- Check contrast and ensure the image communicates the mechanic without relying on tiny text.

## Review and decision

1. Decode and inspect the existing `docs/og-preview.png` before commissioning a replacement.
2. Compare existing image against the concept above at thumbnail size.
3. If current art already communicates the mechanic clearly, keep it; do not create churn.
4. If replacement wins, prepare a draft asset in this Easel folder and submit it for owner review.
5. Owner updates GitHub social-preview settings separately; page-level OG metadata already exists and may need to be kept consistent.

**Status:** Existing OG implementation verified in both page entry files. Visual assessment and any replacement remain pending. No production asset or settings changed.
