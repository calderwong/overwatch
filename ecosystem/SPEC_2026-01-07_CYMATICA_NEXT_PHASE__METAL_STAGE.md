# Spec — Cymatica Next Phase: “Metal Stage” (CymaticaVisuals)

**Maintainer:** Overwatch (Cascade)
**Date (local):** 2026-01-07

## 0) Mission

Deliver a **Metal-first 3D stage** for Cymatica that replaces the current SceneKit renderer while preserving:

- **Truth / integrity:** no “pretty lies” about state; stable selection + deterministic mapping.
- **Performance invariants:** no heap allocation in the hot path; **no CPU→GPU memcpy** for per-frame telemetry.
- **Operator UX surfaces:** Engineering + FX + Transport remain the same control surfaces (they must actually drive the stage).

The current SceneKit stage (`Cymatica3DView`) is the **behavioral baseline** for correctness until Metal reaches parity.

## 1) Current baseline (what already exists)

- **UI entry point:** `cymatica/src/App/WorkingContentView.swift`
- **Single source of truth:** `cymatica/src/App/CymaticaSessionStore.swift`
  - `audio: MultiStemAudioRuntime`
  - `visualSettings: VisualSettings`
  - `effects: [EffectInstance]`
  - `visualIntensity: Float`
  - `selectedStemIndex: Int?`
  - `transport: TransportState` (with appliers wired into audio + global state)
- **SceneKit stage:** `cymatica/src/App/Cymatica3DView.swift`
  - Uses `mapEnergyToScale` (felt-math mapping) for RMS-driven scale.
  - Applies `VisualSettings` + `EffectInstance` toggles (camera + light effects).
- **Artifact contract:**
  - Ingest LuminaStem-style Hapa Bundles: `cymatica/src/Core/Ingest/HapaBundleValidator.swift`
  - Export Hapa Bundles: `cymatica/src/Core/Export/HapaBundleExporter.swift`
- **Shared telemetry struct (for zero-copy):** `cymatica/src/Shared/StemTelemetry.h`
- **Zero-copy recipe:** `cymatica/docs/technical/ZERO_COPY_RECIPE.md`

## 2) Scope

### In-scope

- Implement `CymaticaVisuals` Metal stage:
  - `StemOrbRenderer` (MTKView renderer)
  - `StemOrbs.metal` shader(s)
  - SwiftUI wrapper `CymaticaMetalView`
- Mirror:
  - **Stem placement** (Hapa bundle placement when available; otherwise Cymatica fleet formation)
  - **Color mapping** (hex when available; else index palette)
  - **RMS → scale mapping** via `mapEnergyToScale` + global `visualIntensity`
- Map `VisualSettings` + FX toggles to Metal rendering parameters.

### Out-of-scope (explicitly not required in this phase)

- Vision hand tracking / gesture vocabulary (see `docs/INTERACTION_PROTOCOL.md` for later).
- Network service / LAN control plane.
- Full scene feature parity (tethers/particle systems) unless needed to satisfy UX.

## 3) Non-negotiables (hard requirements)

- **H0: Build integrity**
  - `make build` + `make smoke_test` remain green.
  - `swift build --configuration debug --product CymaticaApp` remains green.

- **H1: No hot-path allocations**
  - Render loop must reuse buffers/arrays (no per-frame `Array()` growth, no per-frame JSON, no per-frame file IO).

- **H2: Zero-copy telemetry buffer**
  - Per-frame per-stem data must be readable by GPU via a shared `MTLBuffer` created with `bytesNoCopy`.

- **H3: Truth-safe UI**
  - If Metal stage fails to initialize (device/library/pipeline), UI must show a clear error and fall back to the SceneKit stage.

## 4) Deliverables (files + responsibilities)

### 4.1 Visuals module (new code)

- `cymatica/src/Visuals/StemOrbRenderer.swift`
  - Creates:
    - `MTLDevice`, `MTLCommandQueue`, `MTLLibrary`, `MTLRenderPipelineState`
    - Shared telemetry region for `StemTelemetry` array (see section 5)
  - Implements `MTKViewDelegate`:
    - `mtkView(_:drawableSizeWillChange:)`
    - `draw(in:)`

- `cymatica/src/Visuals/Shaders/StemOrbs.metal`
  - Instanced rendering pipeline.
  - Reads `StemTelemetry` buffer.

### 4.2 App integration

- `cymatica/src/App/CymaticaMetalView.swift` (new)
  - `NSViewRepresentable` wrapping `MTKView`.
  - Inputs must match the SceneKit stage signature:
    - `stems: [StemState]`
    - `masterRMS: Float`
    - `settings: VisualSettings` (ObservedObject)
    - `effects: [EffectInstance]`
    - `visualIntensity: Float`
    - `selectedStemIndex: Binding<Int?>`

- `cymatica/src/App/WorkingContentView.swift` (edit)
  - Swap `Cymatica3DView(...)` → `CymaticaMetalView(...)`.
  - Preserve a SceneKit fallback path.

## 5) Data contract: `StemTelemetry` mapping

### 5.1 Canonical struct

Use exactly:

- `cymatica/src/Shared/StemTelemetry.h`

### 5.2 Required per-stem fields (minimum viable)

For each stem instance `i`:

- `rmsAmplitude`: `stem.rms`
- `position`: from placement rules below
- `scale`: `mapEnergyToScale(stem.rms)` scaled by `visualIntensity`
- `dominantColor`: derived from `stem.colorHex` (or fallback palette)

The remaining fields (`centroidFrequency`, `transientEnergy`, `harmonicLock`) may remain 0 for now.

### 5.3 Placement rules (must mirror baseline)

- If `stem.placement` exists (from Hapa Bundle ingest): use it directly.
- Else: replicate the fleet formation used by `Cymatica3DView`:
  - 3 decks / “fleets” with stable centers
  - per-deck ring placement by local index

## 6) Rendering requirements

### 6.1 Minimal stage (P1 acceptance)

- Draw one instanced orb per stem.
- Orbs are visible at rest.
- Orbs react within ~1 frame to RMS changes:
  - scale and/or glow intensity changes.
- Selected stem is visually highlighted.

### 6.2 VisualSettings mapping (minimum)

- `frameRateLimit` → `MTKView.preferredFramesPerSecond`
- `antialiasing` → `MTKView.sampleCount` (1 vs 2/4)
- `cameraFOV` + `cameraDistance` → projection/view matrix

Other settings (shadowQuality/renderQuality/particleCount) are allowed to be no-ops in this phase.

### 6.3 FX deck mapping (minimum)

Effects list is currently:

- `bloom`
- `chromatic`
- `zoom`
- `strobe`
- `color_shift`

Requirements:

- When a toggle is enabled, the change is visible.
- Intensity must scale effect strength.
- Effects must be deterministic and driven only by:
  - `effects[]`
  - `visualIntensity`
  - `masterRMS` (only where explicitly needed, e.g., `zoom` / `strobe`)

## 7) Shader packaging decision (explicit)

Phase default (simplest, fewest moving parts):

- Treat `.metal` as a **SwiftPM resource** and compile at runtime via `device.makeLibrary(source:options:)`.

Follow-up option (later):

- Adopt a SwiftPM build-tool plugin to compile a `.metallib` for faster startup.

## 8) Validation

### 8.1 Commands

From `$HAPA_CYMATICA_ROOT`:

- `make build`
- `make smoke_test`
- `swift build --configuration debug --product CymaticaApp`
- `make run_app`

### 8.2 Manual acceptance (operator smoke)

- Load stems (drop zip or click “Load Test ZIP”).
- Press play.
- Observe:
  - Orbs animate with audio.
  - Toggling FX changes the stage.
  - Engineering settings change FPS and anti-aliasing.
  - Selecting a stem (tap meter) highlights the correct orb.
- Export bundle (toolbar export icon) and confirm Finder reveals the output.

## 9) Multi-agent lanes (to avoid collisions)

- **Lane V — Visuals core (Metal pipeline):** `src/Visuals/*`, shader resource packaging.
- **Lane UI — SwiftUI/MTKView integration:** `src/App/CymaticaMetalView.swift`, `WorkingContentView.swift`.
- **Lane DATA — Telemetry buffer + mapping:** `StemTelemetry` writer and placement/color mapping.
- **Lane FX — Post-processing / effect mappings:** shader logic + per-frame constants.
- **Lane QA — Validation + tests:** scripts/fixtures/self-tests.

If touching hot files (`Package.swift`, `WorkingContentView.swift`, `EngineeringPanel.swift`), post a claim note under:

- `$HAPA_CYMATICA_PROJECT_ROOT/.mind/Comms/NOTES_YYYY-MM-DD_<AGENT>.md`

## 10) References

- SceneKit baseline: `cymatica/src/App/Cymatica3DView.swift`
- Felt-math mapping: `cymatica/src/Core/Physics/AudioMapping.swift`
- Zero-copy recipe: `cymatica/docs/technical/ZERO_COPY_RECIPE.md`
- Integration blueprint: `$HAPA_OVERWATCH_ROOT/ecosystem/INTEGRATION_BLUEPRINT__CYMATICA_X_LUMINASTEM.md`
