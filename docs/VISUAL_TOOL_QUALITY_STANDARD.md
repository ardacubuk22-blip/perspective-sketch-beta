# Perspective Sketch — Visual & Tool Quality Standard
**VQS 1.0 · 2026-12-11 · Founder-directed working rules**
Applies to adult Learn, Academy, Studio, Projects, 3D Builder and Artist World, including revisions to existing lessons. This extends the existing production QUALITY_STANDARD.md global quality gate and EXECUTION_ROADMAP_V1.md; it does not replace the release, privacy, accessibility or data-preservation rules. Arda explicitly requested these principles be shared by ChatGPT and Claude. Numerical design tokens and acceptance fixtures below are proposed implementation baselines to validate, not measured results.

## 1. Non-negotiable product principles
- Simplicity is not primitiveness. An introductory exercise must look as carefully designed as a professional tool: elegant, precise, modern, calm and genuinely useful.
- We provide tools and education; the artist creates. No fake feature, decorative control, automatic replacement of learner ink, or false claim of a professionally rendered result.
- Learn and Studio use compatible geometry and rendering foundations; progressive disclosure changes the controls, not the quality of the work. Preserve a direct blank canvas for independent projects.
- Teach five perspective environments, with comparable digital and paper objectives and beginner-to-advanced progression. Every meaningful learning step can contribute to a city, but publication and placement are voluntary.
- Preserve existing artworks, progress, child mode, access rules and released workflows. No destructive redesign or unapproved production promotion.
- The two founder-supplied references illustrate a simple dark guided road diagram versus a sophisticated architectural drawing workspace with fine lines, a large canvas, layers and independent Grid/Guide/Assist controls. They establish qualitative direction, not a measured comparison of whole products. The goal is original design, not copying screenshots.

## 2. Line quality and shared rendering contract
Separate semantic roles from style: construction, horizon, grid, instructional emphasis, final drawing, user ink, feedback and selection. A guide is not part of the artwork unless explicitly exported as such. Engineering linework must be crisp, antialiased, stable and accurate. Preserve intentional expressive brush texture and pressure; do not smooth away the artist's intent. Render raw input promptly; stabilization is optional and never alters assessment evidence.
Starting screen-space tokens at normal zoom (CSS px; adjustable after device and contrast testing):
| Role | Suggested initial width | Visual treatment |
|---|---|---|
| Minor grid | 0.5–0.75 | low contrast, adaptive density |
| Construction guide | 0.75–1.0 | restrained tint and line pattern |
| Horizon / main axis | 1.0–1.25 | distinct pattern and optional label |
| Fine technical drawing | 1.0–1.5 | clean, controllable, no glow |
| Primary object contour | 1.5–2.0 | stronger but not uniformly heavy |
| Lesson focus / feedback | 1.5–2.5 | temporary emphasis, not default ink |
These are initial optical targets, not a rigid cap on brush width. Increase thickness/contrast when visibility or accessibility requires it. Interaction hit areas remain large independently of visible line thickness. Never rely on color alone; distinguish families through pattern, label or shape. No permanent neon glow on technical drawings; purposeful emphasis only. Keep line joins/caps coherent, avoid clipping/aliasing, use device pixel ratio correctly within a measured memory budget, and keep guide geometry stable during pan/zoom/resize/export. Do not confuse CSS screen pixels with physical print millimeters. Artwork export honors document-space brush size, chosen resolution, and correct proportions.

## 3. Grid, Guide, Assist — independent controls
Grid: full or partial construction lattice; adjustable density, opacity and visibility, no overpowering the artwork.
Guide: relevant directional rays/curves, horizon, VP handles, optional labels, ruler. Show off-canvas VPs through explicit handles/controls when needed. Curved 4/5-point conventions documented and validated; no straight-line substitutes presented as exact.
Assist: explicit optional snapping/constraint of a newly drawn stroke; never silently modify existing ink. Independent assessment uses raw unsnapped input and records assistance separately. Grid and Guide visibility must not secretly toggle Assist. Freehand is always available. Switching guides must preserve artwork, undo and save state. Test all eight toggle combinations plus reload, zoom, orientation and export. A disabled feature must be clearly identified, never presented as working.

## 4. Canvas and UI
Canvas-first: maximize usable paper area, not empty dashboard decoration. On tablet/desktop use compact contextual toolbars; on phone use retractable panels or drawers instead of permanent narrow side rails. No controls covering the active drawing area without a way to dismiss them. Blank canvas in one clear action from Studio; brush/color/guide controls in one contextual action where practical. Keep primary tools visible and advanced settings discoverable, not overwhelming.
Two modes share quality: Learn has one clear task, concise instruction, optional guide and progressive revelation; Studio has quiet editable canvas, brush, color, layer, geometry and export controls. No forced course completion for professional or student projects. Provide actual brush previews rendered by the real engine; honest save status and explicit export failure.
Use consistent typography, spacing, icons with accessible names, neutral paper and restrained accents; preserve the Light on Paper identity without imposing dark paper or glow on every document. Light/dark surroundings and paper colors may be chosen independently when supported. Motion and sound must clarify a transition; reduced-motion alternative, mute control, keyboard access, screen-reader semantics, high-contrast option, large hit targets (aim 44 CSS px), no color-only feedback. Aim WCAG 2.2 AA per existing quality gate; do not claim compliance until verified.

## 5. Tool acceptance
Each tool must work in a real representative project, not only in a demo:
- Pencil/ink: natural start/end, pressure where supported, stable corners/curves, pointer cancellation, eraser, undo/redo.
- Perspective: mathematically correct geometry, predictable controls, optional snapping, saved guide settings, accurate export; independent reference fixtures.
- Color/brush: transparent layering and predictable opacity; compare actual strokes, not mockups. Describe procedural watercolor as approximation unless real simulation implemented and validated.
- Layers/projects: visibility, lock, opacity, reorder, editing and non-destructive save/reopen; test storage failure, offline and migration. High-resolution output within tested device capacity.
- 3D: explicit editable dimensions, geometry/materials, stable placement, reload/edit with no duplicate or lost instance; distinguish 2D artwork from navigable assets.
- Academy: observation → guided → independent changed example → optional application; equivalent digital/paper learning outcomes; no compulsory photo upload; clear separation of self-reported/assisted/measured progress.

## 6. Visual review fixtures (before and after)
Use the same task, viewport, zoom, paper and input type for candidate and baseline. Capture actual implementation, never pass an AI concept image as output. Required reference scenes by affected scope: first road with line hierarchy; one-point interior with doors/ceiling/floor; two-point detailed building; three-point tower; curved four/five-point grid; blank free Studio; layers with fine technical lines and a watercolor swatch; portrait phone, landscape tablet, desktop; artwork-only PNG and optional guide export; A4 paper worksheet; one placed city building. Capture normal and reduced-motion/contrast states, grid/guide/assist on/off. Review at normal size and zoom; inspect anti-aliasing, line weights, text wrapping, overlap, gesture feel and actual files. Test widths 320/360/390 CSS px, tablet and desktop; real low-end Android and supported pen hardware where available.

## 7. Benchmark and release gates
Before each feature choose at least three relevant world-class references, research actual current capabilities, record links, comparable tasks, strengths, weaknesses and original choices. Candidate references: Concepts (precision/spatial guides), Procreate (brush/canvas), Sketchbook (clean drawing workspace), Drawabox/DrawDojo (practice), Townscaper/Tiny Glade (city building). No ranking, parity or top-three claim without comparative evidence.
Proposed 0–10 review rubric per dimension: geometric accuracy, line/render quality, canvas clarity, tool utility, ease of use, visual identity, learning transfer (when applicable), persistence/reliability. 0–3 unusable, 4–6 incomplete, 7–8 functional but needs refinement, 9 meets defined professional reference task, 10 exceptional demonstrated result. Aim >=9 in each applicable dimension; record reviewer, task, screenshot/test evidence and why. Missing evidence = OPEN, not a guessed score. Founder decides after evidence; no averaging away a blocking failure. Existing quality targets remain: real-device sustained >=30 FPS floor / 60 FPS target on defined workload; p95 input-to-visible-ink <=50ms target, separate browser proxy; blank-canvas entry <10s target; no data loss or severe clipping. Test actual hardware, not only emulation. Functional correctness, accessibility, security and saved-work preservation are hard gates independent of aesthetics.
Per increment: scope and baseline → benchmark and test plan → implementation in reviewed branch → independent review → before/after images and evidence → Arda acceptance → explicit approval for production. If not ready, iterate in beta. An owner-approved preview remains labeled preview with outstanding gates visible.

## 8. Team ownership and next action
Arda sets product direction and judges real artistic usability. Claude owns line hierarchy, graphic quality, canvas composition, visual instruction, UI, mood, material appearance and visual review. ChatGPT owns shared geometry, rendering/input, persistence, test fixtures, performance, accessibility and technical integration; line feel and tool UX co-owned. Both independently challenge results, do not duplicate active work.
Current First Stroke RC1 (Claude reports 8a4a365) is the first review candidate under this standard; verify implementation and device/human evidence separately. Keep ongoing acceptance work intact; no Artist World or new engine scope expansion until the agreed gate or new founder approval. This document changes work rules only, not application code or production state.
