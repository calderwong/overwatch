# Service — Mac “Silicon Nexus” (Hapa Media Hub)

**Maintainer:** Overwatch (Cascade)
**Last updated:** 2026-01-01

## Role

The Hapa Media Hub is a **single client-facing router** for one or more Hapa Media Nodes.

It provides:

- one stable endpoint for clients
- routing to eligible nodes by `mode`
- composite IDs (`node_id:uuid`) so clients can treat the cluster as one service
- aggregated `/capabilities` (includes per-node status)
- aggregated `/v1/queue` + `/v1/presets`
- admin tools (optional) including self-test and local node spawning

## Repo

- `$HAPA_MLX_STATION_ROOT`

## Entrypoint

- `python -m hapa_media_node hub`

CLI implementation:

- `$HAPA_MLX_STATION_ROOT/hapa_media_node/cli.py`

## Run (hub)

The hub requires:

- a hub host/port/token
- a node list (`HAPA_MEDIA_HUB_NODES` or `HAPA_MEDIA_HUB_NODES_FILE`)

Minimal example:

- `HAPA_MEDIA_HUB_HOST=0.0.0.0`
- `HAPA_MEDIA_HUB_PORT=8726` (recommended when a node is already using `8723`)
- `HAPA_MEDIA_HUB_TOKEN=...`
- `HAPA_MEDIA_HUB_NODES='[{"id":"a","base_url":"http://192.168.1.10:8723","token":"node_token_a"}]'`

Notes:

- Hub default port is `8723` (same as node default) — **avoid conflicts** when running both on the same machine.

## Run (local stack)

For local multi-process testing on one machine:

- `python -m hapa_media_node stack`

Defaults (from CLI):

- hub port: `8723`
- node base port: `8724` (so it does not conflict with hub)

## Configuration (env vars)

Core:

- `HAPA_MEDIA_HUB_HOST` (default `127.0.0.1`)
- `HAPA_MEDIA_HUB_PORT` (default `8723`)
- `HAPA_MEDIA_HUB_TOKEN` (generated if missing)

Node list:

- `HAPA_MEDIA_HUB_NODES` (JSON array)
- `HAPA_MEDIA_HUB_NODES_FILE` (path to JSON array)

Auth toggles:

- `HAPA_MEDIA_HUB_ALLOW_QUERY_TOKEN=1` (allow `?token=...`)
- `HAPA_MEDIA_ALLOW_QUERY_TOKEN=1` (global override)

Admin API kill switch:

- `HAPA_MEDIA_HUB_DISABLE_ADMIN_API=1` (return 404 for admin endpoints)
- `HAPA_MEDIA_DISABLE_ADMIN_API=1` (global override)

Routing / health:

- `HAPA_MEDIA_HUB_NODE_TIMEOUT_SECONDS` (default `30`)
- `HAPA_MEDIA_HUB_CAPS_TTL_SECONDS` (capabilities cache TTL; default `5`)

Local node spawn helpers:

- `HAPA_MEDIA_HUB_LOCAL_NODE_BASE_PORT` (default `8724`)
- `HAPA_MEDIA_HUB_LOCAL_NODE_STORAGE_ROOT` (optional; if set, spawned nodes store under `<root>/<node_id>`)

## Auth

- `/health` is public.
- Everything else requires bearer token:
  - `Authorization: Bearer <hub_token>`
- Optional query token support is **disabled by default** and must be enabled via env vars.

Auth implementation:

- `$HAPA_MLX_STATION_ROOT/hapa_media_node/auth.py`

## HTTP API (hub)

Public:

- `GET /` (serves `web/index.html`)
- `GET /health`

Authenticated (core):

- `GET /capabilities` (includes `nodes.{node_id}.ok` + `capabilities|error`)
- `POST /v1/images/generations` (routes by `mode`; retries other nodes on failure)
- `GET /v1/tasks/{task_id}` (expects composite `node_id:task_id`)
- `GET /v1/assets/{asset_id}` (expects composite `node_id:asset_id`)
- `GET /v1/assets/{asset_id}/download`

Authenticated (aggregations):

- `GET /v1/queue` (merged view across nodes; rewrites IDs to composite)
- `GET /v1/presets` (merged view across nodes; rewrites IDs to composite)
- `GET /v1/presets/{preset_id}`
- `POST /v1/presets` (routes based on referenced composite asset IDs when present)
- `DELETE /v1/presets/{preset_id}`

Authenticated (diagnostics):

- `GET /v1/system`

Admin (auth + not disabled):

- `GET /v1/admin/nodes`
- `POST /v1/admin/nodes` (add node)
- `DELETE /v1/admin/nodes/{node_id}` (remove node)
- `POST /v1/admin/nodes/{node_id}/enable|disable`
- `POST /v1/admin/nodes/{node_id}/workers` (set worker scale on target node)
- `POST /v1/admin/nodes/spawn` (spawn a local node process)
- `POST /v1/admin/nodes/{node_id}/terminate` (terminate spawned node)
- `GET /v1/admin/processes/local`
- `POST /v1/admin/processes/local/{pid}/terminate`
- `POST /v1/admin/self-test`

## Composite IDs

When routing through the hub:

- `task_id = <node_id>:<uuid>`
- `asset_id = <node_id>:<uuid>`
- preset IDs are also composite when returned from the hub

The hub rewrites `download_url` fields to point back to the hub.

## Routing behavior (high-level)

- Eligibility is based on each node’s `/capabilities` and the request `mode`.
- Capabilities are cached with TTL (`HAPA_MEDIA_HUB_CAPS_TTL_SECONDS`).
- For `POST /v1/images/generations`:
  - If the request references composite asset IDs, the hub routes to the referenced node.
  - Otherwise it selects eligible nodes via round-robin.
  - It retries other eligible nodes on 5xx/transport failures.

## Validation checklist

- `GET /health` returns `{ ok: true, service, api_version, time }`.
- `GET /capabilities` succeeds with bearer token and includes per-node status.
- Submit a small job and confirm:
  - returned `task_id` is composite
  - `GET /v1/tasks/{task_id}` shows progress and rewrites `asset_id` composite
  - `GET /v1/assets/{asset_id}/download` returns bytes

## Source index

- Hub settings: `$HAPA_MLX_STATION_ROOT/hapa_media_node/hub_config.py`
- Hub server: `$HAPA_MLX_STATION_ROOT/hapa_media_node/hub_app.py`
- CLI / stack: `$HAPA_MLX_STATION_ROOT/hapa_media_node/cli.py`
- API contract: `$HAPA_MLX_STATION_ROOT/reference/05_api_contract_v1.md`
- Multi-machine setup: `$HAPA_MLX_STATION_ROOT/reference/06_multi_machine_setup.md`
- Self-test protocol: `$HAPA_MLX_STATION_ROOT/SELF_TEST_PROTOCOL.md`
