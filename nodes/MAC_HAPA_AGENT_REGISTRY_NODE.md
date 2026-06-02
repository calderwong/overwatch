# Hapa Agent Registry Node — Agent Onboarding (UI + API + CLI)

**Maintainer:** Overwatch (Cascade)
**Repository:** `$HAPA_AGENT_REGISTRY_NODE_ROOT`
**Default port:** 8737

The **Hapa Agent Registry Node** is a loopback-first onboarding service for registering agents and tracking avatar/phamiliar expansion jobs.

## Port & Auth

- **Host:** `127.0.0.1` (loopback-only by default)
- **Port:** `8737`
- **Auth model:**
  - Public:
    - `GET /health`
    - `GET /` (UI)
  - Bearer token required:
    - `GET /v1/capabilities`
    - all `/v1/*` endpoints

Token workflow:

- **Token file:** `<repo>/.node_token` (auto-generated if missing; `0600`)
- **Header:** `Authorization: Bearer <token>`
- **Query-token auth:** disabled by default
  - enable with `HAPA_AGENT_REGISTRY_ALLOW_QUERY_TOKEN=1`

## Storage

Default storage is local and gitignored:

- **Storage dir:** `<repo>/storage/` (override `HAPA_AGENT_REGISTRY_STORAGE_DIR`)
  - Hypercore log: `<storage>/hypercore/`
  - SQLite projection: `<storage>/agent_registry.db` (override `HAPA_AGENT_REGISTRY_DB_PATH`)

## Discovery

- **Runtime file:** `<repo>/artifacts/runtime/agent_registry_node_runtime.json`
  - Includes: `pid`, `base_url`, `port`, `token_path`
- **Port lease + runtime (shared):** `~/.hapa/runtime/{leases,runtimes}` (compatible with `hapa_media_node/port_manager.py`)

## HTTP API (v0)

- `GET /health`
- `GET /v1/capabilities` (auth)
- `GET /v1/system` (auth)
- `GET /v1/events?since=<seq>&limit=<n>` (auth)

Agents:

- `GET /v1/agents` (auth)
- `GET /v1/agents/{agent_id}` (auth)
- `POST /v1/agents` (auth)
- `PATCH /v1/agents/{agent_id}` (auth)

Avatar integration (backed by `hapa-avatar-node` or stubbed):

- `POST /v1/agents/{agent_id}/avatar/expand` (auth)
- `GET /v1/agents/{agent_id}/avatar/status` (auth)
- `GET /v1/agents/{agent_id}/avatar/preview` (auth)
- `POST /v1/agents/{agent_id}/avatar/export` (auth)

## Runbook

### Start (foreground)

From repo root:

```bash
npm install
npm start
```

### Start/stop/status (CLI)

From repo root:

```bash
./hapa-agent-registry start
./hapa-agent-registry start --daemon
./hapa-agent-registry status
./hapa-agent-registry stop
```

## Validation

### Self-test

From repo root:

```bash
npm test
# or:
./hapa-agent-registry self-test
```

Self-test report:

- `<repo>/artifacts/self_test/agent_registry_self_test_latest.json`

## Source index

- Server: `$HAPA_AGENT_REGISTRY_NODE_ROOT/src/server.js`
- CLI: `$HAPA_AGENT_REGISTRY_NODE_ROOT/src/cli.js`
- Port lease: `$HAPA_AGENT_REGISTRY_NODE_ROOT/src/portLease.js`
- Avatar client: `$HAPA_AGENT_REGISTRY_NODE_ROOT/src/avatarClient.js`
- DB: `$HAPA_AGENT_REGISTRY_NODE_ROOT/src/db.js`
- Projector: `$HAPA_AGENT_REGISTRY_NODE_ROOT/src/projector.js`
- Self-test: `$HAPA_AGENT_REGISTRY_NODE_ROOT/test/self_test.test.js`
- UI: `$HAPA_AGENT_REGISTRY_NODE_ROOT/web/index.html`
