# Hapa Janus World Node — World Truth Kernel (UI + API + CLI)

**Maintainer:** Overwatch (Cascade)
**Repository:** `$HAPA_JANUS_WORLD_NODE_ROOT`
**Default port:** 8741

The **Hapa Janus World Node** is a loopback-first world “truth kernel” for the Janus 3D desktop environment.
It provides a local, SQLite-backed, event-sourced world log plus a derived snapshot API.

## Port & Auth

- **Host:** `127.0.0.1` (loopback-only by default)
- **Port:** `8741`
- **Auth model:**
  - Public:
    - `GET /` (UI)
    - `GET /health`
  - Bearer token required:
    - `GET /capabilities`
    - all `/v1/*` endpoints

Token workflow:

- **Token file:** `<repo>/.node_token` (auto-generated if missing)
- **Header:** `Authorization: Bearer <token>`
- **Query-token auth:** disabled by default
  - Enable with `HAPA_JANUS_WORLD_NODE_ALLOW_QUERY_TOKEN=1`

## Storage

Default storage is local and gitignored:

- **Storage dir:** `<repo>/data/` (override `HAPA_JANUS_WORLD_NODE_STORAGE_DIR`)
- **SQLite DB:** `<storage>/hapa_janus_world_node.sqlite3` (override `HAPA_JANUS_WORLD_NODE_DB_PATH`)

## HTTP API (v1)

- `GET /health`
- `GET /capabilities` (auth)
- `POST /v1/world/commands` (auth) — append a command/event to the world log
- `GET /v1/world/events?since=<seq>&limit=<n>` (auth) — poll events
- `GET /v1/world/state` (auth) — derived snapshot + node snapshots
- `POST /v1/world/node-snapshots` (auth) — ingest a node context snapshot (also emits `node.snapshot.updated`)

## Runbook

### Start (foreground)

From repo root:

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python -m hapa_janus_world_node start
```

### Start/stop/status (CLI)

From repo root:

```bash
./hapa-janus-world start --daemon
./hapa-janus-world status
./hapa-janus-world stop
```

### Validation

From repo root:

```bash
make test
```

Self-test (server must be running):

```bash
python -m hapa_janus_world_node self-test --token "$(cat .node_token)"
```

## UI (MVP)

- A single-page console at `/` that:
  - Connects with a bearer token
  - Shows `/health` + `/capabilities`
  - Shows `GET /v1/world/state` in a truth-safe inspector
  - Streams/polls `GET /v1/world/events` (timeline)
  - Provides a “Command Composer” to `POST /v1/world/commands`
  - Provides a “Node Snapshot Ingest” form to `POST /v1/world/node-snapshots`

## UI (North-star)

- Fleet “bridge view”:
  - **Node snapshots → ships** (health/caps are context; event log is truth)
  - **Formation editor** (drag ships, save via `formation.set`)
  - **Camera rig control** (per-ship multi-view cameras; emit `camera.rig.set`)
  - **Event tape** (time scrub + diff)
  - **Admin guardrails** (command presets + dry-run + audit)

## Source index

- App: `$HAPA_JANUS_WORLD_NODE_ROOT/hapa_janus_world_node/app.py`
- Config: `$HAPA_JANUS_WORLD_NODE_ROOT/hapa_janus_world_node/config.py`
- Auth: `$HAPA_JANUS_WORLD_NODE_ROOT/hapa_janus_world_node/auth.py`
- DB: `$HAPA_JANUS_WORLD_NODE_ROOT/hapa_janus_world_node/database.py`
- Models: `$HAPA_JANUS_WORLD_NODE_ROOT/hapa_janus_world_node/models.py`
- CLI: `$HAPA_JANUS_WORLD_NODE_ROOT/hapa_janus_world_node/cli.py`
- Self-test: `$HAPA_JANUS_WORLD_NODE_ROOT/hapa_janus_world_node/self_test.py`
- UI: `$HAPA_JANUS_WORLD_NODE_ROOT/web/index.html`
