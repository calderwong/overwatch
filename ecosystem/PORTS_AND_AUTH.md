# Ports + Auth — Quick Reference

**Maintainer:** Overwatch (Cascade)
**Last updated:** 2026-01-13

This document is the **port map + auth map** for the current Hapa.ai local node ecosystem.

## Summary table

| Service | Typical host:port | Auth | Notes |
|---|---:|---|---|
| Hapa AG (Electron dev) | `localhost:5173` (Vite) | n/a | `npm run dev` (renderer) + Electron main. |
| Hapa AG Debug API | `127.0.0.1:<random>` | Bearer token | Loopback-only. Enable via `HAPA_DEBUG_API=1` or `--debug-api`. |
| Hapa Media Node | `127.0.0.1:8723` | Bearer token | FastAPI + worker + SQLite tasks/assets. |
| Hapa Media Hub | `127.0.0.1:8726` (recommended) | Bearer token | Routes to multiple nodes; composite IDs. |
| Hapa LLaDA Node | `127.0.0.1:8085` (common) | Bearer token (for authed endpoints) | UI at `/`. Public `/health` + `/generate`. |
| Consul Node Proto | `127.0.0.1:8731` | Bearer token (`/v1/*`) | Token persisted to `.node_token`; runtime persisted to `artifacts/runtime/consul_node_runtime.json`. |
| Hapa Telemetry Node | `127.0.0.1:8730` | Bearer token (`/v1/*`) | Token persisted to `.node_token`. Dashboard at `/`. |
| Hapa Keys Node | `127.0.0.1:8733` | Bearer token (all except `/health`) | Token persisted to `.node_token`. Key store (SQLite). |
| Hapa Lore Node | `127.0.0.1:8734` | Bearer token (`/v1/*`) | Token persisted to `.node_token`. Chronicling Lore and Canon. |
| Hapa Open Tasks Node | `127.0.0.1:8735` (recommended; repo default `8733`) | Bearer token (writes) | Token persisted to `.node_token`. Centralized task management. |
| Hapa Crypto Node | `127.0.0.1:8736` | Bearer token (all except `/health`) | Token persisted to `.node_token`. Swift-native crypto service. |
| Hapa Agent Registry Node | `127.0.0.1:8737` | Bearer token (all except `/health`) | Token persisted to `.node_token`. Agent onboarding + avatar orchestration. |
| Hapa Anvil Node | `127.0.0.1:8738` | Bearer token (all except `/` + `/health`) | Token persisted to `.node_token`. Card standardization + forging. |
| Hapa Janus World Node | `127.0.0.1:8741` | Bearer token (all except `/` + `/health`) | Token persisted to `.node_token`. Local world “truth kernel” (event-sourced SQLite). |
| Hapa Cultivation Suite Parity API | `127.0.0.1:8787` | n/a (unauthed) | Loopback-only dev API for CLI/library parity (`hapa-port`, `hapa-spine`). |
| Hapa LuminaStem Node (backend) | `127.0.0.1:8732` | Bearer token | FastAPI proxy for Gemini (`/v1/gemini/generateContent`). Token persisted to `.node_token`. |
| LuminaStem 3D (frontend prototype) | `localhost:5173` (Vite, typical) | n/a (frontend) + Gemini API key (external) | Requests mic/camera/screen-capture permissions. |

## Hapa AG Debug API (Windows node)

- **Enable:**
  - `HAPA_DEBUG_API=1` (or `--debug-api`)
  - optional `HAPA_DEBUG_API_PORT=<port>`
  - optional `HAPA_DEBUG_API_TOKEN=<token>`
- **Bind address:** `127.0.0.1` only
- **Auth:**
  - `Authorization: Bearer <token>` (preferred)
  - `?token=<token>` allowed

Authoritative reference:

- `$HAPA_WINDOWS_HAPA_AG_ROOT/docs/reference/HAPA_NODE_API_REFERENCE.md`

## Hapa Media Node (Mac MLX Station)

- **Defaults (config):**
  - `HAPA_MEDIA_NODE_HOST=127.0.0.1`
  - `HAPA_MEDIA_NODE_PORT=8723`
  - `HAPA_MEDIA_NODE_TOKEN` (generated if missing)
  - `HAPA_MEDIA_NODE_STORAGE_DIR=./data` (resolved to absolute)

- **Auth:**
  - All endpoints except `/health` require `Authorization: Bearer <token>`
  - Optional query-token auth is **disabled by default**.

Enable query-token auth (avoid unless needed):

- `HAPA_MEDIA_ALLOW_QUERY_TOKEN=1` (global)
- or node-only: `HAPA_MEDIA_NODE_ALLOW_QUERY_TOKEN=1`

## Hapa Media Hub

- **Important footgun:** hub and node both default to port `8723` in code/config.
  - **Recommended:** run hub on `8726` to avoid conflict.

- **Hub config:**
  - `HAPA_MEDIA_HUB_HOST` / `HAPA_MEDIA_HUB_PORT` / `HAPA_MEDIA_HUB_TOKEN`
  - `HAPA_MEDIA_HUB_NODES` (inline JSON array) **or** `HAPA_MEDIA_HUB_NODES_FILE`

- **Auth:** same as node (bearer token; optional query-token disabled by default).

Enable query-token auth (avoid unless needed):

- `HAPA_MEDIA_ALLOW_QUERY_TOKEN=1` (global)
- or hub-only: `HAPA_MEDIA_HUB_ALLOW_QUERY_TOKEN=1`

## Hapa LLaDA Node

- **Default port:** `8085`
- **Key env vars:**
  - `MODEL_PATH` (default `mlx-community/LLaDA2.0-mini-4bit`)
  - `PORT` (default `8085`)
  - `HAPA_LLADA_NODE_TOKEN` (recommended)

- **Token workflow:**
  - If `HAPA_LLADA_NODE_TOKEN` is not set, the server generates one and writes `.node_token`.
  - CLI token lookup priority:
    - `--token` arg
    - `HAPA_LLADA_NODE_TOKEN` env
    - `.node_token` file

## Consul Node Proto

- **Default bind:** `127.0.0.1:8731`
- **Auth:** `/v1/*` requires `Authorization: Bearer <token>`
- **Self-discovery:**
  - token: `.node_token`
  - runtime: `artifacts/runtime/consul_node_runtime.json`

## LuminaStem 3D (prototype)

- **Frontend dev server:** Vite (default is typically `localhost:5173`, but may vary)
- **Auth:** n/a (frontend)
- **External dependency:** Gemini API key (do not hardcode/commit)
- **Browser permissions:** microphone, camera, display-capture

## Security rules of thumb

- Treat tokens as passwords.
- Prefer loopback binds for dev.
- For LAN access, prefer:
  - trusted LAN only
  - VPN
  - or SSH tunnel
