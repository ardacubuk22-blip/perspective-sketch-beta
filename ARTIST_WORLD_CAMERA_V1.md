# Artist World Camera v1 — Perspective in the City
Founder-approved direction in chat, 2026-12-14 Istanbul. Implementation specification, not release approval.

## Evidence and existing architecture
Founder screenshots show a small isometric local city with unused vertical space and overlapping labels, and a separate architectural illustration viewed from below. The latter is a visual target, not proof of exact vanishing-point geometry or a live city camera.
Inspected production-repository draft/review PR #54 at exact head `9b478da375a413a81ff2c17d0c77e50b0725b86a` (open, not merged).
- `shared-street/world-camera.mjs`: SVG map center, width/height, in-plane rotation, pan, pinch and level-of-detail; "street" is a zoom level, not physical camera height.
- `shared-street/world-preview.mjs/html`: map, district and plot selection, read-only opt-in public snapshot.
- `shared-street/street.mjs`: existing walk/step controls via explore(); reuse their navigation concepts, not as evidence of a 3D camera.
- The local Artist World in the founder screenshot and shared Garden Street pilot are distinct contexts; audit local implementation before integration. Keep identity/ownership rules intact.

## Product contract
One small View control: Map / Street / Frog. Map remains the familiar management view (select plots, place creations). Street is eye-height exploration. Frog is near-ground upward-looking perspective for tall architecture. First milestone: one bounded block and Map ↔ Frog; add Street to the same projection model next. No parallel city engine or fake camera using a tilted flat image. Maintain selection and return to the previous map framing. On mobile, prioritize full usable scene, responsive fit, pinch/zoom where supported, minimal overlay and no overlapping labels. English UI.

## Geometry and pedagogy
Use a shared bounded block geometry with stable building/plot IDs and simple cuboid geometry; preserve original 2D artwork separately. For prototype, clearly label schematic buildings, not reconstructed user art. No fabricated building height from artwork alone. Use explicit camera position, yaw, pitch, vertical FOV and near-plane clipping. Project the same vertices using camera basis (right/up/forward) and x=f*X/Z, y=-f*Y/Z, with screen center offset. Use aspect-correct projection and depth ordering; clip before dividing. Map uses existing SVG; street/frog can render bounded SVG faces from shared geometry, no WebGL dependency in first slice.
- Street candidate: eye height 1.6m, pitch 0°, FOV 60°; Frog candidate: 0.25m, pitch +25° to +40°, yaw oblique to building faces, FOV 60°. Values are tunable prototypes, not approved art tokens.
- A low camera alone does not produce 3-point perspective: pitch upward with oblique yaw to produce finite vertical and two horizontal vanishing points. Horizon and VP positions derive from projection of direction vectors (not manually placed decorations); offscreen/infinite VPs indicated honestly. Guide toggles independent, not color-only.
- Study this view: optional horizon/VP/edge-family overlay, freeze camera, open the relevant one-/two-/three-point practice with a consistent view. No assessment from generic scene; preserve real learner ink and explicit local save/placement. HC-01 actual practice-to-world transfer remains a separate required contract. Do not present the original 2D drawing as a fully rotatable model.

## Delivery sequence
CAM-01 audit local/shared surfaces and exact CI; specify shared IDs, geometry adapter and no-write boundary.
CAM-02 isolated projection module and one-block Map/Frog reference with native math tests.
CAM-03 art direction review and mobile/desktop visual captures; accessible controls, reduced motion, no compulsory animation.
CAM-04 add Street using same geometry and preserve map/plot selection.
CAM-05 Study this view guide + lesson handoff; connect real creations only after HC-01 ownership/source transfer is proven.
CAM-06 integrate into existing local city and shared pilot only after compatibility tests, separate preview, founder approval for production.

## Acceptance (proposed, not met)
1. Same block/IDs across camera modes; no map/ownership mutation on camera changes.
2. Analytic tests for horizontal and vertical vanishing points, horizon, near-plane clipping, finite projected coordinates and aspect ratio; level vs pitched examples.
3. 320/393/768/1280 CSS px, keyboard navigation, focus, 44px touch targets, reduced motion; no clipped controls, horizontal scrolling or obscured essential content.
4. Map framing/selection restored after switching; touch/keyboard alternatives; no remote requests or storage changes in standalone prototype.
5. Existing native/browser city and Studio tests remain green; physical Android and tablet/stylus plus low-end 4GB laptop tests; report measured performance and limitations.
6. Consenting learners identify the horizon and vertical convergence, and can apply the view to a real exercise. Report sample, device, assistance and failures. Compare target dimensions against SketchUp (camera and geometry), Minecraft (sense of presence), Townscaper (readable city and interaction). These are benchmarks to investigate, not completed comparisons or ranking. VQS/HQS 9/10 target, no score claim.

## Work split
ChatGPT: audit, camera math/geometry adapter, mode state, tests, lesson/source-art integration. Claude: visual composition, facade hierarchy, sky/light/depth and restrained optional reveal for same geometry; no overlapping engine edits; coordinate existing watercolor/other assignments. Arda: feedback, final approval. Maintain child/adult separation, privacy and explicit publication consent; no production merge, hosted DB or permission changes from this task.
