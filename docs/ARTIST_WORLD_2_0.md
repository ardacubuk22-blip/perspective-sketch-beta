# Artist World 2.0 — Learn, Create, Build
**Product design proposal v0.1 · 2026-12-11**
Founder & Product Director: Arda · Technical Direction: ChatGPT · Art Direction: Claude
Status: deferred roadmap; First Stroke acceptance comes first. No implementation, release or public-city approval implied.

## 1. Vision and evidence
Every meaningful artistic step should help a living city grow. Learning is the cause; the city is its visible result. The city is not a navigation menu, a collection of generic buildings or a reward shop. It is a persistent three-dimensional exhibition of artistic skills and decisions.
Owner evidence: screenshots of the current small isometric city and simple road-paint preview, professional canvas/brush-library and architectural-sketch references, and explicit request that artist-created 3D objects occupy persistent positions in the city. These are qualitative design inputs, not comparative user studies.
GitHub baseline: production main cab6dcb; PROJECT_MASTER.md records guided Academy, free Studio SVG brushes, 6×6 Creative District with local layout, experimental read-only WebGL preview, private artwork storage and staged creator features. These are a reuse inventory, not a guarantee that every feature is live or verified. Audit actual source and storage before coding.

## 2. Design principles
- One click opens a blank canvas; one click opens the relevant tool. Never require five menu decisions to start drawing.
- Learn, Studio and World are logical product domains, not a final navigation-tab decision.
- Each lesson teaches one transferable skill, offers practice, then a meaningful way to apply it to a city asset.
- Every meaningful step has visible progress (a sketch, blueprint, material sample, model revision or placed object). Not every raw stroke modifies public or permanent geometry. No automatic placement without confirmation.
- Keep original editable 2D art separate from generated or authored 3D geometry. The artist can create free art without scoring, public publishing or city participation.
- Geometry feedback assesses known construction constraints, not artistic taste. Color and composition feedback is descriptive, contextual and optional. Assistance is recorded separately from unaided mastery.
- No pay-to-progress requirement, loss for absence, forced streak, public leaderboard or compulsory sharing.
- Preserve existing work, progress, children’s mode, and owner release control.

## 3. Core loop
Observe → learn a technique → practice with feedback → create an original asset → preview in city → confirm placement → revisit and refine → choose next skill.
A learner's first street starts as two correctly converging lines. Next they build a box, a house, its facade and roof, then add materials, shadows and surrounding vegetation. Each completed skill contributes a versioned change to that same street or another chosen plot. Advanced learners can start directly in Studio. Do not require tutorial mastery to use free creation tools.

## 4. Curriculum-to-city matrix
| Path / lesson | Practice and transfer | Studio tools | Visible city contribution |
|---|---|---|---|
| 01 See depth | trace then independently aim two lines at a VP | pencil, horizon, 1-point guide | road blueprint → road segment |
| 02 Form | construct a box, verify parallel edge families | line, ruler, optional snap, box extrusion | building mass |
| 03 Two-point perspective | draw a corner and facade divisions | two VPs, vertical guide, subdivision | storefront or house |
| 04 Three-point / curved perspective | observation, tall building or curved study | 3-point, later 4/5-point guides | tower or an art study; curved study not automatically a mesh |
| 05 Proportion and scale | doors, windows, stairs, human reference | measure, repeat, translate | facade detail and street scale |
| 06 Color | value, hue, warm/cool, harmonious palette | swatches, picker, opacity, material palette | painted facade / garden |
| 07 Light and shadow | directional light and cast shadow construction | shade brush, light preview | lighting study and material refinement |
| 08 Texture and material | wood, stone, brick, metal, glass | pencil, ink, textured brush, face paint | authored texture on a building face |
| 09 Composition and landscape | depth layers, focal point, trees | layers, brush, placement tools | trees, park, courtyard |
| 10 Urban design | road connections, plot layout, coherent streets | plan view, placement, orbit | a complete personal district |
Each lesson has observe/demo → guided exercise → independent task on a changed example → optional city application. Colors never the only feedback channel. Keyboard/tap alternatives, reduced motion and accessible controls. Learning record stores assisted, unassisted and revision outcomes, not inferred taste or intelligence.

## 5. Professional Artist Studio
Two modes sharing one project: **Sketch** (blank 2D canvas, vector/raster layers, raw strokes, optional guides) and **Build** (3D structured asset editor). A compact top bar, floating context tools, brush previews, one-tap recent palette, adjustable size/opacity, undo/redo, zoom/pan/rotate, export and return to project. Do not clone competitor UI.
MVP: pencil/ink, eraser, size/opacity, color, undo/redo, 1–2 point perspective, simple editable 3D form and per-face material. Reuse validated existing components where possible. Later: pressure/tilt if device supports, layers/blends, textures, watercolor approximation and eventually a dedicated brush engine; benchmark memory and rendering before making claims. Preserve raw ink separately from visual smoothing and optional snapping. Do not claim fluid watercolor simulation from procedural strokes.

## 6. Studio-to-city geometry pipeline
A single perspective sketch does not uniquely determine a 3D object. Never silently infer hidden depth or present an arbitrary extrusion as the exact drawing.
1. User sketches or starts with editable geometric primitives.
2. Choose footprint or mark a face, then set depth and height explicitly. Show reversible extrusion preview and aligned perspective overlay.
3. Edit roof, openings, material and color in a real 3D orbit view. Flat textures can be applied to selected faces; preserve original art. Non-architectural paintings can live on gallery surfaces rather than becoming solid geometry.
4. Validate finite coordinates, dimensions, mesh/index bounds, plot boundaries, overlap, supported materials, texture budget and road access where required. Show errors without deleting drafts.
5. Preview placement at chosen plot and orientation. Confirm to commit a stable instance; the same project can be revised later without losing its location.
6. Render the shared geometry in both asset preview and city. Add camera modes: overview/orbit first, walking only after geometry, routing, accessibility and performance are proven.
MVP supported geometry: box/prism, simple roof, rectangular decorative openings (not real cutouts initially), planes and basic materials. Later arbitrary meshes/import/export only after validation and ownership review.

## 7. City progression and persistence
Start with a private personal district and one plot, then one authored object, a road and a neighboring plot. Show the evolving city as a quiet, legible artistic environment; preserve its camera and authored objects. Skills can unlock optional tools or lesson suggestions, but city growth is earned by meaningful saved contributions, not XP grinding.
Suggested versioned data model: project{id, rawInk, guideSettings, layers, revision}; asset{id, projectId, geometry, materials, revision}; plot{id, bounds}; instance{id, assetId, assetRevision, plotId, transform}; lessonAttempt{skillId, result, assisted, hintExposure}; city{id, layoutRevision, instances}. Draft and published instance revisions distinct. Local transactional storage with schema migration, undo, backup/export and restore. Explicit replace/relocate/remove; stable IDs; no duplication on replay/reload. Local browser data is not guaranteed permanent against storage eviction. Cloud persistence only after server authorization and storage review; public collaboration opt-in later.
Legacy state: migrate via read-only inventory and additive namespace, validate migration copy before switching, retain original and rollback path. No production writes for beta.

## 8. Implementation sequence and exit gates
AW-00: Finish First Stroke and owner acceptance; confirm scope, benchmark and source inventory. 
AW-01: One blank canvas → simple authored box/house → material → place on one plot → refresh → same location → edit → save. Private, adult, one minimal vertical slice. No online services.
AW-02: Curriculum integration: 1-point road, 2-point building, proportion, color/value; persistent contribution records; practice-to-new-scene transfer.
AW-03: Studio quality: actual brush previews, layers, pressure, gestures, export, offline recovery; benchmark each independently.
AW-04: Real 3D district: reusable meshes, placement, connected streets, camera, scale and performance; richer art direction and optional walking.
AW-05: Private cloud backup/account ownership, security tests, restore; only then propose shared adult district, attribution, moderation, report/block and publication consent.
AW-06: Marketplace/classroom/creator monetization only after explicit approval, server-side entitlement, payment/legal/security review. No paid launch based on client-side gates.
Each gate requires independent review, owner approval before promotion, no deletion of existing features.

## 9. Proposed measurable acceptance
For AW-01 (candidate thresholds, not established results): median blank-canvas entry <10 s; ≥80% of consenting beginner testers create/place a basic house without facilitator intervention; ≥70% correctly transfer the practiced perspective technique to a new view; distinguish assisted outcomes; ≥50% voluntarily improve or place another asset. Report all denominators, device/input type, failure stages and confidence limitations; 20 consenting adults as initial formative sample, not proof of superiority.
Technical: 100% deterministic save/reload placement across test fixtures; no lost accepted strokes/projects; no invalid overlapping/out-of-bounds placement; all input/undo/export/migration regressions pass; p95 pointer-to-visible-ink target ≤50 ms on reference hardware (browser proxy reported separately); 60 fps target, sustained ≥30 fps floor for modest scenes on low-end reference, actual device measured. Test WebGL context loss, offline, resize, storage quota, corrupt data, keyboard navigation, screen reader and reduced motion. Quality benchmark against Procreate (canvas), Concepts (spatial tools), Townscaper (simple building); optional Tiny Glade for visual detail. No rankings or claims of parity until comparative evidence.

## 10. Ownership and open questions
Arda: original artwork, visual references, priorities, approval, consenting testers.
ChatGPT: geometry, data, rendering/input, learning assessment, test and security gates.
Claude: visual language, instructional storytelling, city composition, material art, feedback and independent technical review. Stroke feel co-owned.
Open decisions: whether initial private plot appears after First Stroke or World 01 (existing A/B); choice of initial renderer after measured reuse audit; whether guided project and free projects share one editor or two progressively disclosed surfaces; which lesson gets the first placed asset. Do not settle by assistant agreement alone.
First milestone demonstration: an original two-point house sketched, extruded with explicit depth, colored, placed, reloaded and refined, with its lesson-to-asset history visible. A watercolor city concept is an artistic ambition, not an existing engine output. This is a design proposal, not a deployed feature.
