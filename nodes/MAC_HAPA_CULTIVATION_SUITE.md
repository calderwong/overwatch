# Node — Mac (Pulse Node Proto Dev / Hapa Cultivation Suite)

**Maintainer:** Overwatch (Cascade)
**Last updated:** 2026-01-03

## Role

Pulse Node Proto Dev is a local R&D repo that contains the **Hapa Cultivation Suite** monorepo:

- capsule-style web apps (file:// compatible)
- shared protocol/tooling packages
- a parity HTTP API for CLI/library operations
- a minimal headless Pulse worker (early scaffold)

This is a **prototype / pattern library** intended to be integrated into the broader Hapa node ecosystem later (once the host/service boundary is confirmed).

## Repo

- `$HAPA_PULSE_PROTO_ROOT`

Monorepo:

- `$HAPA_CULTIVATION_SUITE_ROOT`

## Components (workspaces)

- **Apps (capsules)**
  - `apps/mimis-garden` — deck minting + job queue simulator + export
  - `apps/battle-mrank` — manual import/validation scaffold (Option Tree)

- **Packages (shared libraries + CLIs)**
  - `packages/spine-protocol` — HSJP job lifecycle semantics + CLI (`hapa-spine`)
  - `packages/hapa-port-schema` — Forge export/handoff zip schema + CLI (`hapa-port`)

- **Workers**
  - `workers/hapa-parity-api` — local loopback HTTP server exposing the same operations as the CLIs/libraries
  - `workers/hapa-pulse-worker` — early scaffold; writes a small artifact JSON (not yet full Pulse spec)

## Interfaces

- **UI (dev):** Vite dev servers for apps (ports vary)
- **Capsules (build):** `capsules/*.zip` file:// compatible bundles
- **CLI:** `hapa-port`, `hapa-spine`, `hapa-parity-api`
- **HTTP API:** parity API (default `http://127.0.0.1:8787`)

## Auth model

- Parity API is currently **unauthed** and intended for **loopback-only** dev usage.

## Run (dev)

From `hapa-cultivation-suite/`:

- `npm test`
- `npm run build:zip`
- `npm --workspace @hapa/hapa-parity-api run start` (starts the parity API)

## Validation checklist

- `npm test` passes across workspaces.
- `npm run build:zip` produces capsule zips under `capsules/`.
- Parity API:
  - `GET /health` returns `{ ok: true, service }`.
  - `POST /v1/spine/job-create` and `POST /v1/spine/job-state` work for an in-memory store.
  - `POST /v1/hapa-port/export` returns a base64 Forge zip.

## Source index

- Requirements: `$HAPA_PULSE_PROTO_ROOT/REQUIREMENTS.md`
- Plan: `$HAPA_PULSE_PROTO_ROOT/IMPLEMENTATION_PLAN.md`
- Monorepo README (trail map): `$HAPA_CULTIVATION_SUITE_ROOT/README.md`
- Capsule build script: `$HAPA_CULTIVATION_SUITE_ROOT/scripts/build-capsules.mjs`
- Parity API server (contract): `$HAPA_CULTIVATION_SUITE_ROOT/workers/hapa-parity-api/src/server.ts`
