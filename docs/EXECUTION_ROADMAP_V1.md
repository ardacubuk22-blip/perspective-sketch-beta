# Perspective Sketch — execution roadmap v1
2026-12-11 · Founder brief consolidated by ChatGPT · Proposed execution order, not a new production authorization.
Dependencies: FIRST_STROKE_ACCEPTANCE.md, PERSPECTIVE_ACADEMY_1_TO_5.md, ARTIST_WORLD_2_0.md. 
North star: We provide professional tools and teaching; artists create original work. Every meaningful learning step can contribute to a growing city. School/university/personal work remains independent of city participation. Digital and paper practice share learning objectives.

## Baseline and working rules
Production 41e0710 Pages run 48676636983 completed successfully. Claude's branch has advanced to 705f6e0 (routing and race tests); his latest report is not yet in Studio Room. Do not duplicate that work or merge over divergent release guards. First compare and reconcile with production; wait for owner-relayed review before taking another implementation task. Existing adult/child routes, 46 prior changes, project drafts, artwork, access rules and progress preserved. No new feature expansion until First Stroke acceptance or explicit owner-approved scope change. Use reviewed beta branches, small changes, independently reviewed tests, owner approval before promotion. No claims of competitive parity without actual evidence.
References to benchmark during work: Procreate (brush, canvas, layer UX), Concepts (spatial guides and precision), Drawabox (traditional practice); Townscaper / Tiny Glade (city). These are proposed benchmarks, not completed market research.

## Execution work packages
P00 — Close current lesson (ChatGPT + Claude + Arda)
- P00.1 reconcile Claude's latest S8 routing, delayed demo, export race tests with production release guards; verify same-origin paths, fresh/returning adult, child, invalid input, reload and back.
- P00.2 real Xiaomi touch/latency, save and accessibility checks; pilot with consenting beginners using existing acceptance protocol.
- Exit: no stop-ship failures, evidence reviewed by founder; separate human gates from synthetic/browser checks.

P01 — Inventory and architecture (ChatGPT; Claude visual audit)
- P01.1 map current Studio, 1–5 guide functions, brushes, layers, project/draft schema, photo guide, trace/paper mode, print/export, Creative District and WebGL preview. Record existing functions, route, owner, test, known gap; don't rewrite functioning code.
- P01.2 build representative fixtures and baseline screenshots: blank canvas, one-point interior, two-point house, curved grid, paper worksheet, saved legacy project, city plot. Measure real device FPS/ink proxy, project save and export.
- P01.3 define single coordinate contract (world, page, viewport, export), raw stroke schema, pointer lifecycle, reversible commands, versioned storage and migration/rollback, separate guide and art layers. Choose renderer based on profiling, not preference; no simultaneous full rewrite.
- Exit: reuse/change matrix, reproducible baseline, compatibility tests and reviewed architecture.

P02 — Studio core / first professional toolkit (ChatGPT engine; Claude interaction and visual)
- P02.1 one-click blank canvas and project reopening; pencil, ink, eraser, adjustable size/opacity, basic color, undo/redo; no mandatory lesson or account.
- P02.2 robust input: pressure when available, correct pointer capture/cancel, no duplicate ink, finger/mouse/stylus; pan/zoom and coordinate mapping; separate optional stabilization from original stroke; guide snapping optional and bypassed in independent assessment.
- P02.3 layers: add, reorder, visibility, opacity, lock; safe local autosave, failure reporting, backup/reload; artwork-only export and optional guide overlay.
- P02.4 tool controls and actual brush samples; evaluate complete real project on mobile, tablet and desktop. No false pressure or tilt on unsupported hardware.
- Exit: blank canvas within 10 seconds target; save/reload/undo/export exact fixture invariants; no data loss; physical ink latency target p95 <=50ms (proxy separate), 60fps target / sustained >=30fps on reference low-end device for defined workload; reference device test and artist review.

P03 — Precision perspective engine (ChatGPT; Claude guide language)
- P03.1 shared 1/2-point projection and guide math used in Learn/Studio; movable horizon and VPs, out-of-frame points, ruler, parallel families, measurements, subdivisions and optional snapping. Independent geometric fixtures including extremes, zoom/rotation/export.
- P03.2 3-point projection with third VP, camera orientation, look-up/down, stable clipping and singularities.
- P03.3 explicitly define 4-point convention and 5-point fisheye projection, FOV, curved line families, mapping and inverse where valid. Test curves against independent reference geometry, not a count of dots. No straight-only approximation marketed as exact.
- Exit: documented projections and reproducible independent tests; honest limitations; no raw stroke replacement; render guide and export agree.

P04 — Academy delivery alongside validated tools (Claude curriculum/art; ChatGPT assessment and integration)
- P04.1 World 01: demo, guided, independent transfer, project task; digital + paper routes with equivalent objectives, A4 printable worksheet and rubric. Start from existing lessons.
- P04.2 World 02 and 03 as tools pass; boxes, rooms, architecture, objects and towers; progressive beginner/intermediate/advanced.
- P04.3 World 04 and 05 only when corresponding geometry passes. Panoramic and fisheye examples, guided construction and new-scene transfer.
- P04.4 paper switch preserves progress; photo upload optional, private; self-report separate from measured digital and assisted outcomes. Cross-cutting proportion, color, value, light, shadow, texture and composition lessons.
- Exit per world: both paths work, printable example verified, independent new-scene task, expert content review, no artificial gating of free Studio.

P05 — Artistic quality and real projects (ChatGPT rendering/data; Claude art direction; Arda artist evaluation)
- P05.1 graphite/technical ink first; test stroke start/end, fast curves, pressure response, erasing and undo. P05.2 dry brush/charcoal and color palettes, picker, mixing/blend presets; P05.3 layered translucent watercolor approximation, validate paper texture, edge, overlap and flow; never claim fluid simulation unless implemented and measured. Oil/advanced brush physics later after performance evidence.
- P05.4 editable project files, reference import, layer transforms, high-resolution export with defined device limits, print-size/DPI metadata when supported; school architecture/interior/product design/illustration projects. Optional critique, no grade for artistic taste.
- Exit: real artists complete a reference project and their own task; compare same tasks and devices to benchmarks; document limitations, speed and failures.

P06 — First persistent 3D city contribution (ChatGPT geometry; Claude city aesthetics)
- P06.1 create a footprint/face, explicit height and depth, simple editable box/roof, color/materials, orbit.
- P06.2 choose plot, preview/validate placement, commit stable instance IDs/revisions, reload and edit without duplicate/lost building; local private city. Preserve 2D original; no automatic exact 3D inference.
- P06.3 connect lesson artifacts (road, building, facade, material, landscape) to optional placement; show growth after confirmed contributions. Non-city projects stay in portfolio. 
- Exit: draw → extrude → color → place → reload → revise works end-to-end on reference device. Schedule thin vertical slice after P02 and P03.1, in parallel with later P03–P05 only if dependencies and separate ownership permit; don't wait for every advanced brush before validating the city loop.

P07 — District and world (after P06)
- Reusable geometry, connected streets, landscape, scale, authored materials, overview/orbit, later walk mode; budget draw calls, meshes, textures and memory, validate routing and placement. Expand district only after measured performance and user acceptance. Private first.
- Cloud backup and shared city require separate server-side auth/security, consent, ownership, moderation, removal, report/block, backup restore, and age policy review. Marketplace/classes/payments only after separate explicit approval.

## Critical path and release sequence
P00 -> P01 -> P02 -> P03.1 -> P04.1 + P06 thin slice. P03.2/3 feed P04.2/3; P05 improves Studio throughout once core stable. P07 after persistent placement. First benchmark project: a two-point house with original sketch, color, explicit volume and persistent plot. Second: real independent academic/personal 2D project, printable/exportable without city or mandatory course. These two projects test product usefulness, not a decorative prototype.

## Every work item definition of done
Before code: scope + baseline + test plan + exact deliverable + branch; after code: changed paths/commit, independent checks, limitations, regression and real-device evidence where applicable, human approval. If evidence missing, label pending, not passed. No concurrent edits to same integration files without coordination. Claude owns visual/storytelling review, ChatGPT technical and assessment review, Arda final product acceptance. Next action is P00 review upon Claude handoff; this roadmap alone does not start implementation or change production.
