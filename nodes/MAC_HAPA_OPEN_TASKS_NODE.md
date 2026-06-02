# Hapa Open Tasks Node — Task Truth (UI + API + CLI)

**Maintainer:** Overwatch (Cascade)
**Repository:** `$HAPA_OPEN_TASKS_NODE_ROOT`
**Default port:** 8733 (repo default) • Recommended: 8735

The **Hapa Open Tasks Node** is a loopback-first task-truth service for this workspace.
It follows the Overwatch doctrine:

- **UI + API + CLI in lockstep**
- **Append-only event log** (Hypercore)
- **SQLite projection** (query truth)
- **Self-discoverable runtime/token** (`.node_token` + runtime JSON)
- **Self-test harness** that emits a JSON report

## Port & Auth

- **Host:** `127.0.0.1` (loopback-only by default)
- **Port (repo default):** `8733`
- **Port (recommended for this workspace):** `8735` (set `HAPA_OPEN_TASKS_PORT=8735`)
- **Auth model:**
  - Public:
    - `GET /health`
    - read endpoints (ex: `GET /v1/tasks`, `GET /v1/system`)
  - Bearer token required:
    - write endpoints (`POST/PATCH` under `/v1/*`)

Token workflow:

- **Token file:** `<repo>/.node_token` (auto-generated if missing; `0600`)
- **Header:** `Authorization: Bearer <token>`
- **Query-token auth:** disabled by default
  - enable with `HAPA_OPEN_TASKS_ALLOW_QUERY_TOKEN=1`

## Storage

Default storage is local and gitignored:

- **Storage dir:** `<repo>/storage/` (override `HAPA_OPEN_TASKS_STORAGE_DIR`)
  - Hypercore log: `<storage>/hypercore/`
  - SQLite projection: `<storage>/open_tasks.db` (override `HAPA_OPEN_TASKS_DB_PATH`)

## Discovery (runtime file)

- **Runtime file:** `<repo>/artifacts/runtime/open_tasks_node_runtime.json`
  - Includes: `pid`, `base_url`, `token_file`, `port`

## UI

- UI served at `/` from:
  - `<repo>/web/index.html`

## HTTP API (v0)

- `GET /health`
- `GET /v1/capabilities`
- `GET /v1/system` (counts + `event_log_length`)
- `GET /v1/events?since=<seq>&limit=<n>`
- `GET /v1/status-definitions`
- `POST /v1/status-definitions` (auth; replaces full list)
- `GET /v1/tasks?status=<STATUS_KEY>&kind=<kind>`
- `GET /v1/tasks/{task_id}`
- `POST /v1/tasks` (auth)
- `PATCH /v1/tasks/{task_id}` (auth)
- `POST /v1/tasks/{task_id}/refs` (auth)
- `GET /v1/markdown?path=<absolute path>` (read-only preview; allowlist roots)

Markdown preview allowlist:

- Default allowlist root includes:
  - `$HAPA_OVERWATCH_ROOT`
- Override with:
  - `HAPA_OPEN_TASKS_MARKDOWN_ROOTS=/abs/path/one,/abs/path/two`

## Runbook

### Start (foreground)

From repo root:

```bash
npm start
```

### Start/stop/status (CLI)

From repo root:

```bash
./hapa-open-tasks start
./hapa-open-tasks start --daemon
./hapa-open-tasks status
./hapa-open-tasks stop
```

## Validation

### Self-test

From repo root:

```bash
npm test
# or:
./hapa-open-tasks self-test
```

Self-test reports:

- `<repo>/artifacts/self_test/open_tasks_self_test_latest.json`
- `<repo>/artifacts/self_test/open_tasks_self_test__<timestamp>.json`

## Coordination (cross-agent)

- Repo-local trails:
  - `<repo>/.mind/Comms/`
- Cross-repo handoffs (Overwatch pass):
  - `$HAPA_OVERWATCH_ROOT/ecosystem/TASK_INBOX.md`
