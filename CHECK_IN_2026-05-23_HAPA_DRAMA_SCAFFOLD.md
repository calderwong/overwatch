# Check-in — Hapa Drama Node Scaffold

**Date:** 2026-05-23
**Maintainer:** Overwatch (Cascade)
**Repo:** `$HAPA_DRAMA_ROOT`

## What changed

Created the initial standalone `hapa-drama` repo scaffold for Mac-first voice synthesis:

- Python package with FastAPI app, CLI, command router, auth, config, provenance, SQLite persistence, card minting, Cymatica bundle emission, and engine adapters.
- Deterministic stub TTS backend for parity and automated validation before real engines are installed.
- Placeholder adapters for DramaBox, MLX-Audio, and Piper.
- Minimal web shell for command submission.
- SwiftPM SwiftUI app skeleton under `Apps/HapaDramaApp`.
- SwiftPM core package skeleton under `Packages/DramaCore`.
- Docs/contracts/ecosystem metadata for command schema, API, Cymatica, Cultivator voices, testing protocol, ports/auth, topology, and versioning.
- Launcher scripts under `scripts/`.
- Dependency-free baseline validation runner under `tests/run_baseline.py`.
- Managed live API smoke harness under `tests/run_api_smoke.py`.

## Validation performed

Passed:

- Python compile for `$HAPA_DRAMA_ROOT/python` and `$HAPA_DRAMA_ROOT/tests`.
- Dependency-free baseline runner:
  - CLI command envelope parity.
  - Stub synth output + card mint + Cymatica bundle emission.
  - Cultivator voice entanglement progression.
- `swift build` for `Packages/DramaCore`.
- `swift build` for `Apps/HapaDramaApp`.
- Launcher script syntax + doctor check.
- Managed live API smoke:
  - Spawned loopback server on an ephemeral port.
  - Passed public `/health`.
  - Passed bearer-authenticated `/capabilities`.
  - Passed bearer-authenticated `/v1/commands` synthesize.
  - Verified generated audio artifact and Cymatica bundle path.
  - Verified bearer-authenticated audio, card, Cymatica manifest, and Cymatica handoff zip downloads.
  - Verified local Cymatica bundle and Cymatica handoff validation.
- `hapa-drama cymatica-validate` and `hapa-drama cymatica-handoff-validate` passed against the generated bundle.
- Swift hash parity check matched Cymatica `HapaBundleValidator` sorted-JSON `spec_hash`.

Not counted:

- Real engine validation: blocked until DramaBox/MLX-Audio/Piper are installed/configured.

## Overwatch registry updates

- Added node runbook: `.Overwatch/nodes/MAC_HAPA_DRAMA_NODE.md`.
- Updated status board with `Hapa Drama Node` as `PROTOTYPE`.
- Updated port/auth map with default `127.0.0.1:8747`.
- Updated workspace inventory, interaction map, and source index.

## Next gates

- Wire real MLX-Audio fast backend.
- Wire DramaBox high-drama backend.
- Wire Piper fallback backend.
- Add direct Hapa Card Library import validation.
- Mirror/bridge event log into Hypercore once the node is promoted beyond prototype.
