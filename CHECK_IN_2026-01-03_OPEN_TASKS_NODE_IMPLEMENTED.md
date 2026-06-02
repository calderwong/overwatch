# Check In — 2026-01-03 — Open Tasks Node (task truth UI/API/CLI) — Implemented v0

## Status

- `IMPLEMENTED` (local repo exists; UI + API + CLI + self-test)
- `VALIDATION: UNVERIFIED` (run `npm test` in the repo to mark `VERIFIED (self-test)`)

## Summary

- `hapa-open-tasks-node` is a loopback-first **task-truth node** for this workspace.
- It follows the Overwatch doctrine:
  - **UI + API + CLI in lockstep**
  - **append-only event log** (Hypercore)
  - **SQLite projection** for queries
  - **self-discoverable runtime/token** (`.node_token` + runtime JSON)
  - **automated self-test** that emits a JSON report

## Location

- **Repo:** `$HAPA_OPEN_TASKS_NODE_ROOT`
- **Default URL (UI at `/`):** `http://127.0.0.1:8733/` (repo default)
- **Recommended workspace port:** `8735` (set `HAPA_OPEN_TASKS_PORT=8735`)

## Auth + discovery

- **Public:** `GET /health` and read endpoints.
- **Writes:** bearer token required.
  - token file: `<repo>/.node_token` (auto-generated if missing; `0600`)
  - header: `Authorization: Bearer <token>`
  - query-token auth: disabled by default (enable `HAPA_OPEN_TASKS_ALLOW_QUERY_TOKEN=1`)
- **Runtime file:** `<repo>/artifacts/runtime/open_tasks_node_runtime.json` (pid, base_url, token_file)

## Storage

- **Storage dir (default):** `<repo>/storage/` (gitignored)
  - Hypercore log: `<storage>/hypercore/`
  - SQLite projection: `<storage>/open_tasks.db` (or `HAPA_OPEN_TASKS_DB_PATH`)

## API (v0)

- `GET /health`
- `GET /v1/capabilities` (currently open)
- `GET /v1/system` (counts, `event_log_length`, `last_applied_seq`)
- `GET /v1/events?since=<seq>&limit=<n>`
- `GET /v1/status-definitions`
- `POST /v1/status-definitions` (auth; replaces full list)
- `GET /v1/tasks?status=<STATUS_KEY>&kind=<task|overwatch_request|...>`
- `GET /v1/tasks/{task_id}`
- `POST /v1/tasks` (auth)
- `PATCH /v1/tasks/{task_id}` (auth)
- `POST /v1/tasks/{task_id}/refs` (auth)
- `GET /v1/markdown?path=<absolute path>` (read-only preview; allowlist roots)

## Markdown preview allowlist

- Default allowlist roots include:
  - `$HAPA_OVERWATCH_ROOT`
- Override with:
  - `HAPA_OPEN_TASKS_MARKDOWN_ROOTS=/abs/path/one,/abs/path/two`

## UI (v0)

- Kanban board (columns from status definitions)
- Task detail panel + refs
- New Task modal
- Status editor (JSON)
- Dev-only token persistence (localhost only):
  - localStorage key `hapa_open_tasks_dev_token_v1`
  - token normalization strips an optional `Bearer ` prefix

## Self-test (automation)

- Run: `npm test`
- Produces JSON reports:
  - `<repo>/artifacts/self_test/open_tasks_self_test_latest.json`
  - `<repo>/artifacts/self_test/open_tasks_self_test__<timestamp>.json`
- Validates:
  - `/health`
  - write auth boundaries
  - task create + status update
  - ref add + markdown preview
  - `/v1/system` counters
  - SQLite projection correctness

## Multi-agent comms / collaboration

- Repo-local trails should live in:
  - `<repo>/.mind/Comms/` (claims + notes)
- Cross-agent handoffs (Overwatch pass) live in:
  - `$HAPA_OVERWATCH_ROOT/ecosystem/TASK_INBOX.md`

## Suggested non-overlapping lanes

- **Lane A (docs):** add node to Overwatch indexes + add node runbook.
- **Lane B (features):** agent roll call / help requests + assignment/claim semantics.
- **Lane C (features):** relationships + graph view.
- **Lane D (ops):** Telemetry registry/launcher integration + discovery.
- **Lane E (polish):** endpoint aliases + auth policy toggles.

## References

- Blueprint (proposal): `$HAPA_OVERWATCH_ROOT/CHECK_IN_2026-01-03_OPEN_TASKS_NODE_PROTO.md`
- Artifact vault rules: `$HAPA_OVERWATCH_ROOT/ecosystem/ARTIFACT_VAULT_PROTOCOL.md`
