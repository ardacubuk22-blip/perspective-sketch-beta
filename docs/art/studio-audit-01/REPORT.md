# STUDIO-AUDIT-01 — Real tools vs scripted effects (Claude, 2026-12-14)

Arda's direction: when Claude makes a showcase drawing in Studio, separate **what the real Studio tools did** from **what Claude had to simulate with a script**. Every scripted effect is a candidate tool for artists, and the list is a development-priority signal.

## Test pieces

- **5-point street** (`five-point-street.png`): 1,118 pen/pencil strokes in 5-point mode. Saved as "Previous drawing".
- **3-point Towers v1 → v2** (`three-point-towers.png` → `three-point-towers-v2.png`, comparison in `before-after-3point.png`): worm's-eye 3-point scene on production perspective-sketch.com/studio/, in Arda's own browser and local project. Not the shared world and not a published artwork.
  - v2 layers: colour (219 Fill Area polygons + 285 pen zig-zag fills), ink (1,192 Technical Pen lines) and people/cars (21 fills + 24 zig-zag fills + 30 outlines).

![before / after](before-after-3point.png)

## What the real Studio tools did

All pixels were made by Studio itself:

- Fill Area
- Technical Pen
- Layers: new, delete, order
- 3-point mode with Move vanishing points
- Colour hex
- Grid/Guide toggles

Strokes were sent as synthetic pen pointer events. No project data was written directly.

## What the script had to simulate (candidate tools)

| # | Simulated in script | Proposed artist tool | Priority |
|---|---|---|---|
| 1 | Hit an undocumented **4,000-stroke project limit**. v1 was blocked: "Fill not added · size-limit / capacity 100%". Pen strokes store a point roughly every 2 css px, so straight lines are expensive. | Simplify stored points for straight or low-curvature strokes, raise or explain the limit, and show a clear message ("4,000-stroke limit") with a remedy. | **High (infrastructure)** |
| 2 | **Fill Area cannot take small shapes.** A tap within ~10 css px of the first corner closes the polygon early, so small windows became triangles. 285 small windows were filled with zig-zag pen strokes. | **Paint bucket**: one-tap flood fill of an enclosed region, plus a zoom-independent close for small polygons. | **High** |
| 3 | **Gradients**: sky in 18 bands, ground in 6 bands. | **Gradient Fill**, linear and radial, within an area. | **High** |
| 4 | **Repeated windows**: hundreds computed one by one along each facade. | **Perspective repeat/array**: draw one window, then repeat it across a facade toward the VPs. Distinctive for a perspective app, and it also cuts stroke count. | **High (differentiator)** |
| 5 | All 3D geometry projected mathematically from the VPs. An artist would need Line + Assist. | **3-point perspective box/extrude** (check whether Ruler & shapes already does this in 3-point; untested). | Medium |
| 6 | People sized by eye level (heads on the horizon). | **Figure-at-eye-level helper**: tap the foot point and the height comes from the horizon. Doubles as a lesson. | Medium |
| 7 | Glass reflections clipped inside window bands. | **Clip/mask to shape** (paint inside a selection). | Medium |
| 8 | Haze with height and distance (colour mixed toward sky per band). | **Depth haze**: a gradient along the VP3 direction or by distance. | Medium |
| 9 | Tints and shades computed per face. | Palette that suggests light and shade variants of the chosen colour. | Low |

**Observation:** the stabilizer (stab 30) rounds fast zig-zag strokes, so small fills came out as squiggles. A per-tool stabilizer and a straight-segment mode would help.

## Suggested order

1. Stroke capacity fix and paint bucket (blockers for any serious piece).
2. Gradient fill.
3. Perspective repeat (main differentiator).
4. Eye-level figures and 3-point box.
5. Mask, haze and palette shades.

## Limits / honesty

- The piece is script-driven. It shows what the **renderer** can display, not what an artist can achieve by hand today.
- Cars are boxy, and the cast shadows fall behind the towers (sun direction).
- No ranking or 9/10 claim.
- No production code, project schema or ChatGPT engine was changed.
