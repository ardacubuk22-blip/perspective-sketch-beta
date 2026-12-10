# Perspective Academy — five paths, two practice modes, one creative studio
Product requirement from Arda, 2026-12-11. Design proposal v0.1; implementation deferred behind First Stroke acceptance. Site/lesson UI in English. Complements Artist World 2.0, not a replacement.

## 1. Outcome
A learner can progress from understanding a vanishing point to independently completing a school, university, architecture, design or personal art project. Each of five perspective environments has a clear beginner-to-advanced path and relevant tools. Choose Draw on screen or Draw on paper per lesson, switch without losing progress, and open a blank Studio project without completing courses first. Connect skills to city contributions when appropriate; do not force every school project or private study into a city.

## 2. Existing implementation to preserve
Production release 41e0710 index.html contains Foundation, Academy, digital tracing, paper drawMode, a lesson library (including five-point Fisheye city), Studio 1–5 point with project drafts, layer operations and custom canvas sizing. These are source observations, not real-device validation. Inventory and reuse actual guides, routing, worksheets, export and progress before adding code. Do not replace existing drawings or modify legacy storage destructively. First Stroke remains current acceptance work.

## 3. Five environments
| Path | Beginner | Intermediate | Advanced / personal application |
|---|---|---|---|
| 1-point | horizon, eye level, VP, parallel depth lines, box | repeated spacing, corridor, room, street | interior, railway, long street |
| 2-point | two VPs and verticals, corner box | proportions, facade divisions, stairs, roof | architecture, furniture, vehicles |
| 3-point | third VP, looking up/down | tall buildings, foreshortening | tower, aerial architectural composition |
| 4-point | introduction to a named curvilinear convention, curved families and four anchors | panoramic grid, repeated forms | panoramic street / interior |
| 5-point | circular fisheye grid, four peripheral VPs and central depth VP | curved boxes and spatial placement | fisheye city / immersive illustration |
For 4-point and 5-point, explicitly document projection convention, field of view, clipping, line families and limitations; four-point conventions differ. Do not simply add more straight vanishing lines. Teach curved projection using a validated geometry model and visual examples. Allow straight or curved construction depending on projection. Teach observation, proportion, light/shadow, color, texture and composition across all paths.

## 4. Learning sequence and equivalence
Each topic: observe a real scene → inspect an interactive demonstration → guided exercise → independent task with a new example → project application → reflection. Start easy, increase difficulty, offer review without forced XP. Each mode follows the same skill objectives, not necessarily identical motor tasks.
- Digital: finger/mouse/stylus, guide opacity, ruler, optional snap, undo/redo, pressure where supported. Assessment uses raw unsnapped input and reports geometry, not artistic taste. Distinguish assisted from unaided outcomes.
- Paper: printable A4 worksheets and reference views, step navigation, tool/material instructions, optional timer, self-check rubric, optional private photo import and overlay. A paper user need not trace digitally or upload a photo to proceed. Self-reported completion distinct from automated measurement. Camera overlays must account for camera perspective, cropping and calibration; no automatic mastery claim from arbitrary photos.
- Progress: common lesson ID and skill objective; attempts track mode, rubric, assisted status, and evidence type. Preserve prior completions on switching. Independent practice can be assessed on a new example; no public grading without consent.

## 5. Studio and projects
One-click New Canvas or Open Project. Choose blank page, optional photo reference, or perspective grid; select projection, horizon, VPs (including outside page where appropriate), scale/grid density, line-family display and snapping. Pencil, technical pen, eraser, ruler, layers, color palette, opacity, brush controls, zoom and pan; later validated material/texture and watercolor tools. Curved guides follow the specified projection. Supports paper scan as private reference, import/export, local save/reopen, and high-resolution output within device capacity. Preserve original ink. Project types: architecture, interior, product design, illustration, urban sketch, furniture, student assignment. Free projects are private by default; no automatic submission or city publishing. User controls attribution, publication and removal. City placement via explicit editable 3D asset workflow in Artist World 2.0, not automatic extrusion of arbitrary art.

## 6. Delivery and gates
PA-00 inventory existing 1–5 guides, lessons, digital/paper transitions, print assets and local projects. First Stroke acceptance before expanding.
PA-01 create one consistent one-point learning environment with dual mode, printable worksheet, independent transfer task and free Studio launch.
PA-02 add 2/3-point paths with identical navigation and validated geometry.
PA-03 implement/validate 4/5-point projection conventions, tool behavior and advanced curriculum.
PA-04 cross-path projects and portfolio; optional Studio-to-city link with stable placement and revision.
PA-05 evaluate with students/artists; expand only after evidence. Reference products: Procreate (canvas), Concepts (spatial tools), Drawabox (structured traditional practice); these are comparison targets, not researched parity claims. Evidence: founder's explicit brief and screenshots; no comparative user data yet.
Acceptance: both modes reachable without data loss; keyboard and touch access; paper route no compulsory upload; correct projections checked against independent fixtures; save/reload and export regression; explicit independent vs assisted vs self-reported records; learners complete a novel drawing and a chosen personal project. Measure usability and learning separately on real hardware; do not claim superiority based only on unit tests.
