# Node — Windows “Red” (Hapa AG)

**Maintainer:** Overwatch (Cascade)
**Last updated:** 2026-01-01

## Role

Hapa AG is the operator-facing **Electron desktop app** that combines:

- multi-provider Chat (Gemini/OpenAI/local llama.cpp)
- Card Library + Wormhole pipeline
- Wiki Browser
- P2P Hypercore Manager

This node is primarily **UI + local-first orchestration**. It is **not** the Mac↔Windows LAN compute hub.

## Repo

- `$HAPA_WINDOWS_HAPA_AG_ROOT`

## Run (dev)

From the repo root:

- `npm install`
- `npm run dev`

What `npm run dev` does (per `package.json`):

- starts Vite dev server on port `5173`
- compiles Electron TS
- launches Electron pointing at `http://localhost:5173`

## Local-only Debug API (optional)

Purpose: local automation/smoke testing of the running renderer.

- **Enable:**
  - `HAPA_DEBUG_API=1` (or Electron CLI `--debug-api`)
  - optional `HAPA_DEBUG_API_PORT` (default: random/ephemeral)
  - optional `HAPA_DEBUG_API_TOKEN` (default: random; printed at startup)

Security model:

- binds to `127.0.0.1`
- rejects non-loopback remote addresses (`403`)
- **GET-only** (non-GET returns `405`)
- token required for most endpoints:
  - `Authorization: Bearer <token>` (preferred)
  - or `?token=<token>`

Endpoints (authoritative list):

- `$HAPA_WINDOWS_HAPA_AG_ROOT/docs/reference/HAPA_NODE_API_REFERENCE.md`

Implementation sources:

- server: `$HAPA_WINDOWS_HAPA_AG_ROOT/electron/hapa-debug-api.ts`
- enablement: `$HAPA_WINDOWS_HAPA_AG_ROOT/electron/main.ts`

## Known constraint: single-instance lock

Electron main calls `app.requestSingleInstanceLock()`.

Implication:

- one built artifact => one running instance per userData lock
- running **dev + prod simultaneously** on the same machine will require deliberate instance separation (different `userData` path, appId, or separate headless node binary)

Authoritative discussion:

- `$HAPA_WINDOWS_HAPA_AG_ROOT/docs/reference/HAPA_NODE_CLUSTER_TOPOLOGY.md`

## Validation checklist

- `npm run typecheck`
- `npm test`
- If Debug API enabled:
  - `GET /health` responds `ok: true`
  - `GET /v1/renderer/state` returns a non-loading renderer snapshot

## Source index

- App overview + run commands: `$HAPA_WINDOWS_HAPA_AG_ROOT/README.md`
- Scripts + ports: `$HAPA_WINDOWS_HAPA_AG_ROOT/package.json`
- Debug API reference: `$HAPA_WINDOWS_HAPA_AG_ROOT/docs/reference/HAPA_NODE_API_REFERENCE.md`
- Cluster topology: `$HAPA_WINDOWS_HAPA_AG_ROOT/docs/reference/HAPA_NODE_CLUSTER_TOPOLOGY.md`
- Multi-agent comms protocol: `$HAPA_WINDOWS_HAPA_AG_ROOT/docs/.mind/Comms/PROTOCOL.md`
