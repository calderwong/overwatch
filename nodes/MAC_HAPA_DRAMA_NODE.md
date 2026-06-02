# Hapa Drama Node — Voice Synthesis + Cultivator Voices

**Maintainer:** Overwatch (Cascade)
**Repository:** `$HAPA_DRAMA_ROOT`
**Default port:** `8747`
**Status:** `PROTOTYPE` scaffold

`hapa-drama` is a local Mac-first Hapa voice synthesis node for expressive narration, fast local TTS, and Cymatica voice-stem layering.

## Role

- **Drama Mode:** high-emotion / long-form voice synthesis target via DramaBox.
- **Flow Mode:** low-latency Apple Silicon voice target via MLX-Audio Kokoro/Qwen3-TTS.
- **UltraFast Mode:** fallback/utility voice target via Piper.
- **Cultivator Voices:** persistent voice profiles with XP and entanglement progression.
- **Cymatica Bridge:** emits voice stem bundles with timing metadata for spatial/audio layering.

## Interfaces

- **UI:** SwiftUI skeleton under `Apps/HapaDramaApp`, plus current web shell at `/`.
- **CLI:** `hapa-drama`.
- **API:** FastAPI loopback service.

All surfaces use the same command envelope through `/v1/commands`.

## Port & Auth

- **Host:** `127.0.0.1` by default.
- **Port:** `8747` by default.
- **Token file:** `<repo>/.node_token` generated at first service boot/build import.
- **Auth:** bearer token required for all non-public endpoints.
- **Public endpoints:** `/`, `/health`.
- **Runtime file:** `<repo>/artifacts/runtime/hapa_drama_runtime.json`.

## API

- `GET /health`
- `GET /capabilities`
- `POST /v1/commands`
- `GET /v1/events`
- `GET /v1/voices`
- `GET /v1/generations`
- `GET /v1/generations/{generation_id}`
- `GET /v1/generations/{generation_id}/audio`
- `GET /v1/generations/{generation_id}/card`
- `GET /v1/generations/{generation_id}/cymatica-manifest`
- `GET /v1/generations/{generation_id}/cymatica-handoff`
- `GET /v1/peers`
- `GET /v1/telemetry`

## Runbook

### Doctor

```bash
$HAPA_DRAMA_ROOT/scripts/launch_hapa_drama.sh --doctor
```

### Build

```bash
$HAPA_DRAMA_ROOT/scripts/launch_hapa_drama.sh --build
```

### Run

```bash
$HAPA_DRAMA_ROOT/scripts/launch_hapa_drama.sh --run
```

### Baseline validation without external engines

```bash
PYTHONPATH=$HAPA_DRAMA_ROOT/python python3 $HAPA_DRAMA_ROOT/tests/run_baseline.py
swift build --package-path $HAPA_DRAMA_ROOT/Packages/DramaCore
swift build --package-path $HAPA_DRAMA_ROOT/Apps/HapaDramaApp
```

### Managed live API smoke

```bash
PYTHONDONTWRITEBYTECODE=1 python3 $HAPA_DRAMA_ROOT/tests/run_api_smoke.py
```

## Current validation evidence

Validated on 2026-05-23:

- Python compile passed for `python/` and `tests/`.
- Dependency-free baseline runner passed 3 tests: CLI envelope, stub synthesis/card/Cymatica output and handoff validation, voice entanglement.
- `swift build` passed for `Packages/DramaCore`.
- `swift build` passed for `Apps/HapaDramaApp`.
- Managed live API smoke passed: loopback server lifecycle, `/health`, authed `/capabilities`, authed `/v1/commands`, audio artifact, Cymatica bundle, audio download, card download, Cymatica manifest download, Cymatica handoff zip download, local Cymatica bundle validation, and local handoff zip validation.
- `hapa-drama cymatica-validate` and `hapa-drama cymatica-handoff-validate` passed against the latest generated bundle.
- Swift hash parity check matched Cymatica `HapaBundleValidator` sorted-JSON `spec_hash`.

## Open gates

- Install and wire DramaBox real engine.
- Install and wire MLX-Audio real engine.
- Install and wire Piper fallback.
- Replace JSONL event scaffold with or mirror into Hypercore.
