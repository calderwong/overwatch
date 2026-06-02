# Check In — Cymatica Metal-first Renderer Handoff

**Date (local):** 2026-01-06

## Objective

Cymatica is pivoting from the current SceneKit stage to a **Metal-first renderer**.

Deliverables (near-term):

- New SwiftPM target **`CymaticaVisuals`** (already wired) containing a Metal renderer.
- `StemOrbRenderer` (MTKView delegate) + `StemOrbs.metal` instanced shader.
- App-side SwiftUI wrapper `CymaticaMetalView` and swap it into `WorkingContentView` (replace `Cymatica3DView`).

Hard requirements:

- Mirror **existing stem placement** + **color mapping** from `Cymatica3DView`.
- Respect `VisualSettings` knobs (at least `cameraDistance`, `frameRateLimit`, `antialiasing`).
- **Zero-copy CPU→GPU** data path using the shared `StemTelemetry` struct buffer.

## Repo + key paths

- **Repo:** `$HAPA_CYMATICA_ROOT`
- **SwiftPM manifest:** `cymatica/Package.swift`
- **Visuals target root:** `cymatica/src/Visuals/`
- **SceneKit reference stage:** `cymatica/src/App/Cymatica3DView.swift`
- **UI integration point:** `cymatica/src/App/WorkingContentView.swift`
- **VisualSettings:** `cymatica/src/App/EngineeringPanel.swift`
- **RMS→scale mapping:** `cymatica/src/Core/Physics/AudioMapping.swift` (`mapEnergyToScale`)
- **Shared telemetry struct:** `cymatica/src/Shared/StemTelemetry.h`
- **Zero-copy recipe:** `cymatica/docs/technical/ZERO_COPY_RECIPE.md`

## Current state

- `Package.swift` already includes:
  - `.library(name: "CymaticaVisuals", targets: ["CymaticaVisuals"])`
  - `CymaticaVisuals` target depends on `CymaticaCore` + `CymaticaShared`
  - `CymaticaApp` depends on `CymaticaVisuals`
- `cymatica/src/Visuals/CymaticaVisuals.swift` exists as a minimal Swift source so the target is non-empty.
- No Metal-first renderer implementation files exist yet (no `StemOrbRenderer.swift`, no `StemOrbs.metal`, no `CymaticaMetalView.swift`).

## Build status

From `.../Project Cymatica_Vision/cymatica`:

- `swift build --configuration debug --product CymaticaApp`: **PASS**

Current warnings (non-fatal) are expected:

- `src/Tools/*.swift` warnings occur because multiple executable targets share the same `src/Tools` directory; each target sees the other tool files as “unhandled”.
- `src/Visuals/Shaders/MagmaGeode.metal` is currently “unhandled” by SwiftPM (warning only).
- `src/App/ContentView.swift.broken` is “unhandled” (warning only).

## Next steps

- Implement renderer + shader:
  - `cymatica/src/Visuals/StemOrbRenderer.swift`
  - `cymatica/src/Visuals/Shaders/StemOrbs.metal`
- Add app wrapper:
  - `cymatica/src/App/CymaticaMetalView.swift`
- Swap view in `WorkingContentView`:
  - Replace `Cymatica3DView(...)` with `CymaticaMetalView(...)` (same inputs/intent).
- Shader packaging decision:
  - Either mark `.metal` as resources + compile at runtime, or adopt a SwiftPM build-tool plugin to compile a `.metallib`.

## Coordination ask

If you’re the agent currently “fixing the build” or touching `Package.swift` / `WorkingContentView.swift`, please post a quick claim note in:

- `Project Cymatica_Vision/.mind/Comms/NOTES_YYYY-MM-DD_<AGENT>.md`

So we don’t collide while the Metal-first lane is implemented.
