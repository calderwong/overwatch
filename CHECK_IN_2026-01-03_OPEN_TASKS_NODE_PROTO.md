# Check In — 2026-01-03 — Open Tasks Node (UI/API/CLI) — Prototype Proposal

## Status

- `APPROVED_FOR_BUILD` (standalone repo + seeded real data)

## Executive Summary

- We need a **Hapa-grade task-truth node** that unifies “what’s open” across repos/agents.
- The node must ship **UI + API + CLI** in lockstep, with a **self-test harness** so an agent can validate end-to-end behavior unattended.
- Task truth should be **event-sourced** (append-only) and exportable:
  - **Hypercore log** = canonical truth trail
  - **SQLite projection** = fast query + indexing
  - **In-memory cache** = hot-path responsiveness
- UI must provide multiple perspectives on the same truth:
  - **Kanban** (state progression)
  - **Graph** (relationships, grouping, dependencies)
  - **References** (markdown/docs/files attached to tasks)
  - **Agents** (who is working on what, claims, validation results)
  - Optional: **3D** view (graph or “task-space”)

## Why this exists (problem statement)

Today, “open tasks” are fragmented across:

- repo taskboards (`TASKBOARD.md`), ad-hoc markdown notes, chat context
- comms notes (`docs/.mind/Comms/NOTES_...`)
- Overwatch check-ins (high-value but not queryable as a task system)

This node creates a durable, operator-grade “task reality panel”.

## Non-negotiable invariants

- **Integrity > Flow > Form > Decoration**
- **Truth hierarchy:**
  - Hypercore event log = append-only truth
  - SQLite = query truth / projection
  - UI must never lie about partial truth
- **Self-discoverable tooling:** no manual token copy/paste; runtime/token persisted.
- **Open training-space access:** no per-user permissions; optimized for low-friction read access.
- **Loopback-by-default** (LAN binding only by explicit choice).

## v0 Scope (prototype)

### Deliverables

- **Server** (loopback HTTP, bearer token auth, serves UI)
- **API** (versioned, minimal stable shapes)
- **CLI** (create/move/link tasks, query status, export)
- **UI** (Kanban + Graph + Task Detail + References + Agents)
- **Event log** (Hypercore feed on disk)
- **Projection** (SQLite schema + incremental projector)
- **Self-test** (smoke test that starts the node, exercises core flows, emits JSON report)
- **Status definitions editor** (update status columns + definitions via UI/API/CLI)
- **Overwatch update requests** (a first-class “query” lane so anyone can suggest improvements to Overwatch docs)

### Explicit non-goals for v0

- Cross-machine replication / multi-writer conflict handling (we’ll design for it, not ship it yet).
- Full 3D “world UI” beyond a 3D graph view.
- Deep integration into Hapa AG Electron app (link-out first; embed later).

## Data model (event-sourced)

### Core entities

- **Task**
  - `task_id` (uuid)
  - `title`, `description_md`
  - `status` (e.g. `BACKLOG|READY|IN_PROGRESS|BLOCKED|REVIEW|DONE|ARCHIVED`)
  - `tags[]`, `priority`, `group_id` (optional)
  - `relationships[]` (edges to other tasks: `depends_on|related|blocks|child_of`)
  - `references[]` (file paths/urls + optional anchors)
  - `assignees[]` (agent ids)

- **Agent**
  - `agent_id` (string)
  - `display_name`
  - `role` (optional)
  - `status` (idle/active)

- **Status definition**
  - `status_id` (string)
  - `name`
  - `description`
  - `order_index`
  - `is_active`

### Event types (append-only)

- `TASK_CREATED`
- `TASK_UPDATED`
- `TASK_STATUS_CHANGED`
- `TASK_TAGGED`
- `TASK_RELATED`
- `TASK_REFERENCE_ADDED`
- `TASK_ASSIGNED`
- `AGENT_HEARTBEAT` (optional)
- `AGENT_CLAIMED_FILE` / `AGENT_RELEASED_CLAIM`
- `VALIDATION_RECORDED` (links to commands + artifacts + pass signals)
- `STATUS_DEFINED` / `STATUS_UPDATED` / `STATUS_ORDER_SET`

**Rule:** UI/API never mutate state directly — they append events.

## Storage architecture

- **Hypercore**
  - Store a feed on disk (node-local) as the canonical event stream.
  - Each event includes:
    - `event_id`, `type`, `ts`, `actor`, `payload`, `prev_hash` (optional)
  - v0: single-writer (this node). Later: replication.

- **SQLite**
  - Tables for tasks, agents, references, relationships, and an events cursor.
  - Projector consumes hypercore events → updates tables.

- **Memory cache**
  - Hot-path caches for:
    - `GET /v1/tasks` lists
    - `GET /v1/tasks/{id}`
    - graph query results

## Recommended v0 implementation stack (so we can actually ship Hypercore)

- **Backend runtime:** Node.js (ESM)
  - Rationale: Hypercore is a first-class JS ecosystem; doing “real hypercore” from Python would require a sidecar/bridge.
- **HTTP server:** Fastify (or Express)
  - Serve `web/` as static UI.
- **Auth:** Bearer token + loopback-by-default
  - Persist token in `.node_token`, persist runtime in `artifacts/runtime/open_tasks_node_runtime.json`.
- **Event log:** `hypercore` (valueEncoding: JSON)
  - On disk under `artifacts/hypercore/`.
- **SQLite projection:**
  - v0 recommendation: `sql.js` (WASM SQLite) persisted to `artifacts/open_tasks.sqlite` to avoid native build friction.
  - upgrade path: native `better-sqlite3` once we pin Node LTS (performance/ops).
- **Memory cache:** in-process `Map` with TTL/invalidation on new events.

UI stack (v0):

- **UI:** single-page `index.html` + vanilla JS (no build step)
- **Kanban:** native drag/drop; backed by `TASK_STATUS_CHANGED` events
- **Graph:** 2D + optional 3D graph view
  - v0 recommendation: `3d-force-graph` (Three.js-based) for “3D interface” without a full engine.
- **Markdown render:** `marked` (or equivalent) for task descriptions + reference previews

Testing (v0):

- **Smoke test:** Node script that starts the server on an ephemeral port and verifies:
  - auth boundaries
  - create/move/link/reference flows
  - graph query
  - preview allowlist behavior
  - hypercore append count + sqlite projection correctness

## API contract (v0)

- `GET /health` (unauth)
- `GET /capabilities` (auth)

- `GET /v1/tasks` (auth; filters by status/tag/group/assignee)
- `POST /v1/tasks` (auth; create)
- `GET /v1/tasks/{task_id}` (auth)
- `POST /v1/tasks/{task_id}/events` (auth; append event like status change)

- `GET /v1/statuses` (auth; list status definitions)
- `POST /v1/statuses` (auth; define a status)
- `POST /v1/statuses/{status_id}/events` (auth; update/ordering)

- `GET /v1/agents` (auth)
- `POST /v1/agents/{agent_id}/heartbeat` (auth; optional)

- `GET /v1/graph` (auth; returns nodes/edges)

- `GET /v1/references/preview?path=...` (auth; markdown/text preview)
  - Must be restricted to an allowlist of roots (e.g. `.Overwatch`, selected repos).

## Access model (training space)

- No per-user accounts/ACLs in v0.
- Goal: any agent/human who can access the machine should be able to *look* without friction.
- Proposed policy:
  - `GET` endpoints are readable without a token **when bound to loopback** (configurable).
  - write endpoints (`POST/DELETE`) require a shared token (stored in `.node_token`, auto-discovered by UI/CLI).
  - if bound to LAN, require auth for all non-`/health` endpoints.

## UI (v0)

### Views

- **Kanban**
  - Drag/drop between columns → appends `TASK_STATUS_CHANGED`.

- **Graph**
  - Tasks as nodes, relationships as edges.
  - Filters by status/tag/group.
  - Optional toggle: 2D/3D graph.

- **Task Detail**
  - Markdown description render.
  - References list with preview.
  - Activity timeline (events).

- **Agents**
  - Who is assigned, claims, and validation records.

- **Statuses**
  - Edit status column names/order/definitions.

- **Overwatch**
  - “Update request” lane/view:
    - tasks tagged `overwatch_update_request`
    - references point to specific `.Overwatch` files

### UI style

- Operator-grade: dense, legible, truthful.
- “Hapa-grade” means:
  - stable affordances
  - clear pass/fail signals
  - no hidden state

## Agent protocol (adoption)

### Required behaviors

- When starting work:
  - create/claim a task
  - attach file references and repos
  - assign yourself

- When changing state:
  - move the task via UI/CLI (creates an event)

- When validating:
  - append a `VALIDATION_RECORDED` event containing:
    - commands run
    - pass signals
    - artifact pointers

### Integration points

- Overwatch check-ins should link the task IDs they affect.
- Repo comms notes should link back to task IDs.

## Validation plan (must be automatable)

### Self-test goals

- Start server on ephemeral port
- Verify auth boundaries (`/health` unauth; `/v1/*` auth)
- Create a task
- Move it across statuses
- Update status definitions (create/update/reorder)
- Add a relationship + reference
- Query Kanban lists
- Query graph
- Preview a known markdown file (under allowlist root)
- Verify events were appended to hypercore
- Verify SQLite projection contains the task + correct status

### Pass criteria

- Exit code `0`
- JSON report contains:
  - `ok: true`
  - created `task_id`
  - events count >= expected
  - sqlite row counts sane

## Proposed repo + paths

- New node repo (proposed): `$HAPA_OPEN_TASKS_NODE_ROOT`

## Next steps (approved)

1. Implement server + auth policy + hypercore log + sqlite projector.
2. Implement UI (Kanban + Graph + Task Detail + References + Agents).
3. Implement CLI parity and smoke test.
4. Add Overwatch Test Cards + a new Overwatch check-in with real validation outputs.

## Open questions

- Which additional roots (beyond `.Overwatch`) should be allowlisted for reference preview?
- Do we want a read-only “public” mode when bound to LAN, or require token for all LAN access?
