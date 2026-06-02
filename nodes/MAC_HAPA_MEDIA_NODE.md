# Node — Mac “Silicon Nexus” (Hapa Media Node)

**Maintainer:** Overwatch (Cascade)
**Last updated:** 2026-01-01

## Role

The Hapa Media Node is an authenticated **LAN-capable media generation service**:

- FastAPI HTTP server
- async task queue + worker pool
- SQLite task/asset truth
- artifact storage on disk

It is the **compute lighthouse** for image generation.

## Repo

- `$HAPA_MLX_STATION_ROOT`

## Module / entrypoints

- Python module: `hapa_media_node`
- Entrypoint: `python -m hapa_media_node <command>`

CLI commands (see `hapa_media_node/cli.py`):

- `serve` (run node)
- `capabilities`
- `generate`
- `self-test` (primarily hub-focused)

## Run (dev)

Example:

- `python -m hapa_media_node serve`

Typical LAN bind:

- `HAPA_MEDIA_NODE_HOST=0.0.0.0`
- `HAPA_MEDIA_NODE_PORT=8723`

## Configuration (env vars)

Core:

- `HAPA_MEDIA_NODE_HOST` (default `127.0.0.1`)
- `HAPA_MEDIA_NODE_PORT` (default `8723`)
- `HAPA_MEDIA_NODE_TOKEN` (if missing, generated at startup)

Storage:

- `HAPA_MEDIA_NODE_STORAGE_DIR` (default `./data`, resolved to absolute)
- `HAPA_MEDIA_NODE_DB_PATH` (default `<storage_dir>/hapa_media_node.sqlite3`)
- `HAPA_MEDIA_NODE_ARTIFACTS_DIR` (default `<storage_dir>/artifacts`)

Engine:

- `HAPA_MEDIA_NODE_MFLUX_BIN` (default: `mflux-generate` next to `sys.executable` or on PATH)

Workers:

- `HAPA_MEDIA_NODE_MAX_WORKERS` (default `1`)

Testing:

- `HAPA_MEDIA_NODE_DUMMY_GENERATION=1` (forces a dummy engine for faster local testing)

Auth toggles:

- `HAPA_MEDIA_NODE_ALLOW_QUERY_TOKEN=1` (allow `?token=...`)
- `HAPA_MEDIA_ALLOW_QUERY_TOKEN=1` (global override)

Admin API kill switch:

- `HAPA_MEDIA_NODE_DISABLE_ADMIN_API=1` (return 404 for admin endpoints)
- `HAPA_MEDIA_DISABLE_ADMIN_API=1` (global override)

## Auth

- All endpoints except `/health` require:
  - `Authorization: Bearer <token>`
- Optional query param `?token=<token>` is **disabled by default** and must be enabled via env var.

Auth implementation:

- `$HAPA_MLX_STATION_ROOT/hapa_media_node/auth.py`

## HTTP API (node)

Public:

- `GET /` (serves `web/index.html`)
- `GET /health`

Authenticated:

- `GET /capabilities`
- `GET /v1/system` (process tree stats)
- `POST /v1/images/generations` (enqueue generation task)
- `GET /v1/tasks/{task_id}`
- `GET /v1/tasks` (list)
- `GET /v1/queue` (running/queued/recent + counts)
- `POST /v1/presets`
- `GET /v1/presets`
- `GET /v1/presets/{preset_id}`
- `DELETE /v1/presets/{preset_id}`
- `GET /v1/assets/{asset_id}`
- `GET /v1/assets/{asset_id}/download`

Admin (auth + not disabled):

- `POST /v1/admin/workers` (scale worker pool)

Authoritative contract doc:

- `$HAPA_MLX_STATION_ROOT/reference/05_api_contract_v1.md`

## Storage model

- SQLite is the local truth for:
  - tasks (status/stage/progress/errors)
  - assets (metadata + stored path)
- Artifacts are stored on disk under `HAPA_MEDIA_NODE_ARTIFACTS_DIR`.

## Validation checklist

- `GET /health` returns `{ ok: true, service, api_version, time }`.
- `GET /capabilities` succeeds with bearer token.
- Submit a tiny job (e.g. `model=schnell`, low steps) and confirm:
  - task reaches `succeeded`
  - `GET /v1/assets/{asset_id}/download` returns bytes

## Source index

- Node config: `$HAPA_MLX_STATION_ROOT/hapa_media_node/config.py`
- Node server: `$HAPA_MLX_STATION_ROOT/hapa_media_node/app.py`
- Node worker: `$HAPA_MLX_STATION_ROOT/hapa_media_node/worker.py`
- API contract: `$HAPA_MLX_STATION_ROOT/reference/05_api_contract_v1.md`
- Multi-machine setup: `$HAPA_MLX_STATION_ROOT/reference/06_multi_machine_setup.md`
- mflux primary source notes: `$HAPA_MLX_STATION_ROOT/reference/03_mflux_primary_source_notes.md`
