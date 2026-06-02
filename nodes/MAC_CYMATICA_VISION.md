# Project — Mac (Cymatica Vision)

**Maintainer:** Overwatch (Cascade)
**Last updated:** 2026-01-03

## Role

Cymatica is a macOS-first **Swift + RealityKit** spatial audio environment for turning audio stems into **manipulable 3D artifacts**.

Current scope (what exists in the repo today):

- Buildable SwiftPM package with a **headless smoke-test** path.
- Minimal SwiftUI + RealityKit app shell.
- Secure ingest (“airlock”) for dropped audio packs (`.zip`) and audio files.
- Audio-level → visual mapping utilities (cubic easing) intended to keep visuals stable and “heavy”.

## Repo / location

- Repo root: `$HAPA_CYMATICA_PROJECT_ROOT`
- SwiftPM package root: `$HAPA_CYMATICA_ROOT`

## Interfaces (CLI / App)

From `.../Project Cymatica_Vision/cymatica/`:

- `make doctor`
- `make build`
- `make smoke_test`
- `make run_app`

Notes:

- `make test` falls back to running the smoke test when `XCTest` is unavailable (CommandLineTools-only installs).

## Tech stack

- SwiftPM (macOS 14+)
- SwiftUI + RealityKit (app shell)
- Audio: `AVAudioEngine` (runtime)
- Math/analysis: Accelerate/vDSP (planned/targeted)
- Input: Vision hand pose (planned/targeted)
- Ingest: ZIPFoundation (zip extraction)

## Security posture

- Treat ingest as an **airlock**: stage dropped content into a dedicated workspace directory before use.
- Zip extraction should:
  - guard against zip-slip/path traversal
  - skip symlinks
  - remain explicit about what was staged and where
- Sandbox security-scoped resources should have explicit ownership (open/close lifecycle).

## Performance invariants (Mac Studio target)

- No heap allocation or locks in hot paths.
- Avoid unnecessary copying in the analysis→render loop.
- Prefer headless validation (`CymaticaSmokeTest`) as the “truth path” for agentic build verification.
- Use the existing non-linear mapping utilities instead of linear RMS→scale.

## Validation checklist

- Run `make doctor` (toolchain + SDK + SwiftPM resolve + headless build).
- Run `make smoke_test` and confirm:
  - prints `Cymatica Engine: Online`
  - prints at least one telemetry line
  - loads `resources/HARMONIC_PHYSICS.json`
- Run `make run_app` and confirm:
  - app boots
  - drag-drop triggers ingest + status updates

## Integration targets (ecosystem)

- Align the Cymatica ingest/export story with LuminaStem’s **content-addressed session bundles**.
- Map Cymatica UI surfaces to Gravity UI modes (Browse/Inspect/Navigate/Forge/Compose) when building operator-facing UX.
- Optional (future): add a control-plane bridge (loopback-by-default + bearer token) if Cymatica needs remote orchestration.

## Coordination (cross-agent)

- Overwatch handoffs: `$HAPA_OVERWATCH_ROOT/ecosystem/TASK_INBOX.md`
- Repo comms protocol: `$HAPA_CYMATICA_PROJECT_ROOT/.mind/Comms/PROTOCOL.md`

## Source index

Docs (project):

- `$HAPA_CYMATICA_ROOT/docs/ARCHITECTURE.md`
- `$HAPA_CYMATICA_ROOT/docs/REQUIREMENTS.md`
- `$HAPA_CYMATICA_ROOT/docs/ROADMAP.md`
- `$HAPA_CYMATICA_ROOT/docs/INTERACTION_PROTOCOL.md`
- `$HAPA_CYMATICA_ROOT/docs/technical/AGENT_FIELD_MANUAL.md`
- `$HAPA_CYMATICA_ROOT/docs/technical/ZERO_COPY_RECIPE.md`

Code (high-signal):

- App shell: `$HAPA_CYMATICA_ROOT/src/App/ContentView.swift`
- Audio runtime: `$HAPA_CYMATICA_ROOT/src/Input/CymaticaAudioRuntime.swift`
- Ingest: `$HAPA_CYMATICA_ROOT/src/Core/Ingest/CymaticaIngest.swift`
- Drag/drop: `$HAPA_CYMATICA_ROOT/src/Input/AudioDropDelegate.swift`
- Mapping utils: `$HAPA_CYMATICA_ROOT/src/Core/Physics/AudioMapping.swift`
- Harmonic physics model: `$HAPA_CYMATICA_ROOT/src/Core/Physics/HarmonicPhysics.swift`

Runbook / validation:

- Makefile: `$HAPA_CYMATICA_ROOT/Makefile`
- Doctor: `$HAPA_CYMATICA_ROOT/scripts/doctor.sh`

Comms / trails:

- Plan: `$HAPA_CYMATICA_PROJECT_ROOT/.mind/PLAN.md`
- Validation runbook: `$HAPA_CYMATICA_PROJECT_ROOT/.mind/VALIDATION_RUNBOOK.md`
- Check-ins: `$HAPA_CYMATICA_PROJECT_ROOT/.mind/Comms/`

Related Overwatch docs:

- Gravity UI protocol: `../ecosystem/GRAVITY_UI_PROTOCOL.md`
- Integration blueprint: `../ecosystem/INTEGRATION_BLUEPRINT__CYMATICA_X_LUMINASTEM.md`
- Execution prompt (surfaces → parity): `../ecosystem/EXECUTION_PROMPT__CYMATICA_SURFACES_TO_PARITY.md`
- Comms protocol (multi-agent): `../ecosystem/COMMS_PROTOCOL__CYMATICA_SURFACES_TO_PARITY.md`
