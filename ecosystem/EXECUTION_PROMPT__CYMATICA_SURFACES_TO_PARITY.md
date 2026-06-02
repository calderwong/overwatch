# Execution Prompt — Cymatica “Surfaces → Parity” (Wiring the prototype into a rival)

**Maintainer:** Overwatch (Cascade)
**Last updated:** 2026-01-04

This is a **copy/pasteable execution prompt** for taking Cymatica’s current “LuminaStem-like surfaces” (FX deck, engineering panel, transport, 3D stage) and wiring them into a coherent, product-grade system.

---

```text
You are a senior SwiftUI + SceneKit engineer. Work inside this SwiftPM repo:

$HAPA_CYMATICA_ROOT

Goal: turn Cymatica’s “LuminaStem-like surfaces” into a fully wired system:
- EffectsPanel + EngineeringPanel must actually drive SceneKit rendering.
- TransportControls keyframes + interpolation must actually drive MultiStemAudioRuntime (volume/pan/mute/master) AND visual intensity/effects.
- Cymatica3DView must be optimized (no recreate-per-update) and support selection + stable animation.
- Fix telemetry spam (HTTP 405) by aligning TelemetryClient to hapa-telemetry-node API contract.
- Add bundle roundtrip validation + improve UX polish + update tests/validation.

Constraints:
- Keep `swift build --configuration debug --product CymaticaApp` passing.
- Do NOT add external dependencies unless absolutely necessary.
- Do NOT add/remove comments/docs unless required for correctness.
- Prefer loopback-friendly + self-discoverable conventions (token/port discovery; no “copy/paste secrets” workflows).
- Use existing modules/targets correctly:
  - CymaticaApp: src/App
  - CymaticaAppSupport: src/Input (MultiStemAudioRuntime + StemState)
  - CymaticaCore: src/Core

Current authoritative UI entry point is `WorkingContentView` (CymaticaApp.swift uses it).

----------------------------------------------------------------------

1) Create a Shared Session State (single source of truth)

Create a shared ObservableObject (choose one name, e.g. `CymaticaSessionStore`) in:
- src/App/State/CymaticaSessionStore.swift (create folder if needed)

It MUST own:
- `audio: MultiStemAudioRuntime`
- `effectsState`: model representing EffectsPanel state (enabled + intensity per effect id)
- `visualSettings: VisualSettings` (move VisualSettings out of EngineeringPanel into src/App/State/VisualSettings.swift)
- `transport: TransportState` (currently created inside TransportControls; refactor to be injectable)
- `selectedStemIndex: Int?` (shared selection)
- `visualIntensity: Float` (global scalar driven by keyframes)

Also define helper methods on the store:
- `applyStemAutomation(stemName: String, volume: Float, pan: Float, muted: Bool)`
- `applyMasterAutomation(masterVolume: Float)`
- `captureKeyframeSnapshot(time: Double) -> Keyframe` (build stem/effect/global states from current store)

----------------------------------------------------------------------

2) Refactor Panels to use Shared State (no local duplicated state)

Update these views:

- src/App/EffectsPanel.swift
  - Remove internal `@State private var effects: [EffectInstance]`.
  - Replace with `@ObservedObject var effectsState` or `@Binding` to shared state.
  - Effects toggles/sliders must mutate shared state.

- src/App/EngineeringPanel.swift
  - Move `VisualSettings` class to src/App/State/VisualSettings.swift.
  - EngineeringPanel should accept `@ObservedObject var settings: VisualSettings` injected from the session store (no private StateObject).

- src/App/TransportControls.swift
  - TransportControls should accept injected `@ObservedObject var transport: TransportState`
  - TransportState must accept dependencies (session store or closures) so keyframe application changes the real runtime instead of printing.
  - Replace the current `print("Keyframe: ...")` calls with calls into the session store:
    - map stemName -> stemIndex and call audio.setStemVolume / setStemPan / setStemMute(at:)
    - apply master volume to audio (add a `setMasterVolume` API to MultiStemAudioRuntime if missing)
    - apply effect state + visualIntensity into shared state

----------------------------------------------------------------------

3) Wire Effects into SceneKit (make FX actually visible)

Update src/App/Cymatica3DView.swift:
- Add inputs:
  - `effectsState`
  - `visualSettings`
  - `visualIntensity`
  - `selectedStemIndex` binding must actually be used to highlight a node.

Implement real SceneKit effects mappings (use SceneKit-native features where possible):
- BLOOM:
  - set camera.wantsHDR = true
  - drive camera bloomIntensity / bloomThreshold / bloomBlurRadius from effect intensity
- CHROMATIC:
  - if available on macOS SceneKit: camera.colorFringeIntensity
  - otherwise approximate via subtle per-node color shifts
- ZOOM HIT:
  - on masterRMS spikes, animate camera FOV or z-distance (SCNAction / SCNTransaction), scaled by intensity
- STROBE:
  - pulse a light’s intensity or emissive multiplier using time + masterRMS
- COLOR SHIFT:
  - shift node material hues or camera color grading if supported

Rules:
- Effects must be deterministic and controllable via sliders.
- Do not recreate nodes to apply effects; update existing scene properties.

----------------------------------------------------------------------

4) Wire Engineering settings into SceneKit renderer

In Cymatica3DView.makeNSView/update:
- Apply antialiasing toggle + renderQuality:
  - map to scnView.antialiasingMode (.none, .multisampling2X, .multisampling4X)
- showStats/showFPS:
  - use scnView.showsStatistics / debug overlay toggles
- showWireframe:
  - scnView.debugOptions includes .showWireframe when enabled
- cameraFOV/cameraDistance:
  - update cameraNode + camera.fieldOfView live
- frameRateLimit:
  - set renderer preferred FPS if available (or implement throttling)
- particleCount:
  - scale star particle birthRate / node particle birthRate

----------------------------------------------------------------------

5) Optimize Cymatica3DView update loop (no recreate-per-update)

Current issue: `updateNSView` calls `updateStems()` which removes/rebuilds all nodes every update.

Refactor so:
- Nodes are created once per stem identity (use `stem.cardId ?? stem.name ?? index` as key).
- Per-frame/update only changes:
  - scale based on stem.rms
  - emission intensity based on stem.rms + visualIntensity
  - position (if stem placement exists; otherwise keep formation)
  - selection highlight (outline/glow/color)
- Tethers:
  - do not rebuild from scratch every update. Either:
    - rebuild only when stem count changes, or
    - keep tether nodes cached and update geometry/material only as needed.

Add a small internal “diff” mechanism in Coordinator:
- detect stems array identity changes vs simple RMS changes.

Acceptance:
- During playback, stem nodes count remains stable.
- No repeated SCNAction reattachment each update.
- Animations continue smoothly.

----------------------------------------------------------------------

6) Make TransportControls automation real (audio + visuals)

Modify TransportState so it can:
- Apply interpolated stem automation into MultiStemAudioRuntime:
  - volume, pan, mute
- Apply global automation:
  - masterVolume -> audio engine main mixer volume
  - visualIntensity -> shared state
  - effectStates -> shared state

Also improve keyframe capture:
- When user adds a keyframe:
  - record current stem states from audio.stems
  - record current effects from effectsState
  - record current global visualIntensity/masterVolume
- Then playing timeline re-applies these values smoothly via interpolation.

----------------------------------------------------------------------

7) Fix telemetry 405 (align to hapa-telemetry-node contract)

Current telemetry node endpoints (from $HAPA_TELEMETRY_NODE_ROOT/hapa_telemetry_node/app.py):
- GET /health (public)
- GET /v1/telemetry (AUTHED, GET only)
- POST /v1/telemetry/ping (public) with params node_id, base_url optional

Fix TelemetryClient (src/Core/Telemetry/TelemetryClient.swift):
- STOP doing POST /v1/telemetry (causes 405)
- Instead:
  - Call POST /v1/telemetry/ping?node_id=cymatica-vision&base_url=<optional> (no auth)
  - Optionally call authed /v1/discovery/register if token is available (read token from a self-discoverable path, do not require manual user copy/paste)
- Ensure logs no longer spam 405.

Note: pushing arbitrary metrics to telemetry-node is not supported by current API; telemetry is collected by polling nodes. If you want richer integration:
- Add a lightweight loopback HTTP endpoint inside Cymatica later (separate milestone). For this task, minimum is “no 405” + successful ping acknowledgement.

----------------------------------------------------------------------

8) Bundle roundtrip validation (real, not dummy)

Add a script that:
- Uses real HapaBundleExporter to export a bundle from an actual ingest session
- Immediately validates it using HapaBundleValidator
- Writes a report to an artifacts folder (or prints a PASS/FAIL summary)

Replace the existing dummy test script with a real one.
Add a “golden bundle” workflow:
- Export a known bundle and keep it as a fixture (or generate deterministically) for regression testing.

----------------------------------------------------------------------

9) UX polish (make it feel less “dev-only”)

In WorkingContentView:
- Replace “Load Test ZIP” hardcoded path with:
  - NSOpenPanel file picker (zip or folder), OR
  - a small “Recent files” list stored in UserDefaults
- Improve selection:
  - Clicking a CompactMeter selects stem
  - 3D highlights selected stem
- Clean up status messaging:
  - show ingest progress state and success/failure with actionable message

Also clean the repo state:
- Ensure src/App/ContentView.swift is either a simple wrapper around WorkingContentView OR remove it from use; avoid empty/confusing entrypoints.
- Avoid leaving “.broken” unhandled files if possible (either delete or ignore per SwiftPM warnings policy).

----------------------------------------------------------------------

10) Validation / tests

Update `test_suite.swift` so new wiring is validated:
- Effects toggle actually changes a SceneKit camera/light/material property (assertable)
- Engineering toggles actually change scnView debug/antialiasing modes
- Transport keyframe application actually changes MultiStemAudioRuntime stem volumes/pans/mutes (assertable)
- 3D update loop does not recreate nodes every update (assert stable node identities)

Verification commands:
- swift build --configuration debug --product CymaticaApp
- swift run --configuration debug CymaticaApp
- swift $HAPA_DESKTOP_ROOT/Project\ Cymatica_Vision/cymatica/test_suite.swift
- (optional) run LuminaStem import of exported bundle as a manual validation step

Definition of Done:
- Effects and Engineering settings visibly affect the 3D stage.
- Transport automation changes actual audio + visuals (not just logs).
- Cymatica3DView no longer rebuilds entire scene each update.
- Telemetry no longer emits 405; ping acknowledged.
- Bundle export validates via HapaBundleValidator.
- Build remains green; test suite updated; failing tests resolved or updated to match architecture.
```
