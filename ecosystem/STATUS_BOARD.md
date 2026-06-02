# Ecosystem Status Board — What exists, what’s running, where

**Maintainer:** Overwatch (Cascade)
**Last updated:** 2026-01-13

This is the “operator glance” view of the local Hapa.ai node ecosystem.

**Status meanings (keep it honest):**

- `VERIFIED`: validated recently with a reproducible check (see the runbook).
- `UNVERIFIED`: expected to work, but not validated recently.
- `PROTOTYPE`: exists as an artifact or prototype, not yet operationalized.
- `ARCHIVE`: kept for reference; not part of the current running system.

Qualifiers:

- `VERIFIED (health)`: `/health` probe only.
- `VERIFIED (caps)`: authed `/capabilities` succeeded.
- `VERIFIED (smoke-test)`: authed capabilities + a minimal real action succeeded.
- `VERIFIED (self-test)`: self-test harness ran and reported `ok: true`.

## Core services (node ecosystem)

| Service | Role | Where | Default URL / port | Auth | Status | Last validated | Runbook |
|---|---|---|---|---|---|---|---|
| Hapa AG (Electron) | Operator UI + local-first knowledge workspace | Windows “Red” (primary) + macOS (dev proven) | UI: `http://localhost:5173` (dev) • Debug API: `127.0.0.1:<random>` | Debug API: Bearer token (loopback-only, GET-only) | `VERIFIED` (macOS check-in) | 2026-01-03 | `../nodes/WINDOWS_HAPA_AG.md` + `../CHECK_IN_2026-01-02_HAPA_DEV_PROTO_MAC.md` + `../CHECK_IN_2026-01-03_HAPA_AG_WINDOWS_TO_MAC_CARD_LIBRARY_SYNC.md` (Gravity UI Phase 6 next: `./TASK_INBOX.md` OT-2026-01-05-0001) |
| Hapa Media Node | Async image generation + asset store | Mac “Silicon Nexus” | `127.0.0.1:8723` | Bearer token (all except `/health`) | `VERIFIED (caps)` | 2026-01-03 | `../nodes/MAC_HAPA_MEDIA_NODE.md` |
| Hapa Media Hub | Single client-facing router for one/many media nodes | Mac “Silicon Nexus” | `127.0.0.1:8726` (recommended) | Bearer token (all except `/health`) | `VERIFIED (caps)` | 2026-01-03 | `../nodes/MAC_HAPA_MEDIA_HUB.md` |
| Hapa LLaDA Node | Sovereign local LLM service (MLX) | Mac | `127.0.0.1:8085` | Bearer token for `/capabilities` + `/v1/completions` | `VERIFIED (self-test)` | 2026-01-03 | `../nodes/MAC_HAPA_LLADA_NODE.md` |
| Hapa Telemetry Node | Central monitoring + discovery hub for all nodes | Mac "Silicon Nexus" | `127.0.0.1:8730` | Bearer token (`/v1/*`) | `VERIFIED (self-test)` | 2026-01-04 | `../nodes/MAC_HAPA_TELEMETRY_NODE.md` |
| Hapa Keys Node | Centralized key management (API keys) | Mac "Silicon Nexus" | `127.0.0.1:8733` | Bearer token (all except `/health`) | `UNVERIFIED` | — | `../nodes/MAC_HAPA_KEYS_NODE.md` |
| Hapa Open Tasks Node | Centralized task management | Mac "Silicon Nexus" | `127.0.0.1:8735` (recommended; repo default `8733`) | Bearer token (writes) | `UNVERIFIED` | — | `../nodes/MAC_HAPA_OPEN_TASKS_NODE.md` + `../CHECK_IN_2026-01-03_OPEN_TASKS_NODE_IMPLEMENTED.md` |
| Hapa Lore Node | Recording Lore and Canon (.bardClass) | Mac "Silicon Nexus" | `127.0.0.1:8734` | Bearer token (all except `/health`) | `VERIFIED` | 2026-01-03 | `../nodes/MAC_HAPA_LORE_NODE.md` |
| Hapa Crypto Node | Swift-native cryptography service | Mac "Silicon Nexus" | `127.0.0.1:8736` | Bearer token (all except `/health`) | `VERIFIED (self-test)` | 2026-01-03 | `../nodes/MAC_HAPA_CRYPTO_NODE.md` |
| Hapa Agent Registry Node | Agent onboarding + registry + avatar job tracking | Mac "Silicon Nexus" | `127.0.0.1:8737` | Bearer token (all except `/health`) | `UNVERIFIED` | — | `../nodes/MAC_HAPA_AGENT_REGISTRY_NODE.md` |

## Local prototypes / R&D nodes (not yet integrated into the core topology)

| Project / node | Role | Where | Default URL / port | Auth | Status | Last validated | Notes |
|---|---|---|---|---|---|---|---|
| Consul Node Proto (“Environment Up v0.1”) | Local API+UI+CLI scaffold with Warden/Heap/River proofs | Mac (local repo) | UI: `http://127.0.0.1:8731/` | Bearer token for `/v1/*` • token persisted to `.node_token` • runtime persisted to `artifacts/runtime/consul_node_runtime.json` | `UNVERIFIED` | — | `../nodes/MAC_CONSUL_NODE_PROTO.md` |
| Hapa Anvil Node | Card standardization + forging (standards, evaluate, forge) | Mac (local repo) | `127.0.0.1:8738` | Bearer token (all except `/` + `/health`) • token persisted to `.node_token` | `UNVERIFIED` | — | `../nodes/MAC_HAPA_ANVIL_NODE.md` |
| LuminaStem 3D (prototype zip) | 3D audio stem visualizer + Gemini integration prototype | Mac (local artifact) | Vite dev server (port varies) | n/a (frontend) • external API key required for Gemini | `PROTOTYPE` | — | `../nodes/MAC_HAPA_LUMINASTEM_STATION.md` |
| Hapa LuminaStem Node (backend) | Loopback FastAPI proxy node for LuminaStem 3D (Gemini) | Mac (local repo) | `127.0.0.1:8732` | Bearer token (all except `/health`) • token persisted to `.node_token` | `VERIFIED (self-test)` | 2026-01-03 | `../nodes/MAC_HAPA_LUMINASTEM_STATION.md` |
| Hapa Janus World Node | Local world “truth kernel” (event-sourced SQLite world state) | Mac (local repo) | `127.0.0.1:8741` | Bearer token (all except `/` + `/health`) • token persisted to `.node_token` | `VERIFIED (caps)` | 2026-01-06 | `../nodes/MAC_HAPA_JANUS_WORLD_NODE.md` |
| Cymatica Vision (SwiftPM) | Native macOS Swift/RealityKit spatial audio artifacts (stems → 3D) | Mac (local repo) | n/a (app) | n/a (local app) | `VERIFIED` | 2026-01-03 | `../nodes/MAC_CYMATICA_VISION.md` |
| Pulse Node Proto Dev (“Hapa Cultivation Suite”) | Capsules + protocol tooling + parity API + Pulse worker scaffold | Mac (local repo) | API: `http://127.0.0.1:8787` | None | `PROTOTYPE` | — | `../nodes/MAC_HAPA_CULTIVATION_SUITE.md` |
| Hapa Avatar Node (avatar lineage expansion) | Avatar/phamiliar lineage expansion via Z-Image img2img (variants × poses) + metadata + export/forge bridge | Mac (local repo) | (spec) `POST /expand/avatar` etc. | TBD (must follow bearer token + loopback-by-default) | `PROTOTYPE` | — | `../nodes/MAC_HAPA_AVATAR_NODE.md` |
| Hapa Drama Node | Mac-first voice synthesis node: DramaBox/MLX-Audio/Piper routing, Cultivator voices, Cymatica voice bundles | Mac (local repo) | `127.0.0.1:8747` | Bearer token (all except `/` + `/health`) • token persisted to `.node_token` | `PROTOTYPE` | 2026-05-23 (compile/baseline/build/API smoke/assets/Cymatica validate) | `../nodes/MAC_HAPA_DRAMA_NODE.md` |

## Update protocol (fast)

- Update this file’s **Status** + **Last validated** after any meaningful runtime validation.
- Scan `./TASK_INBOX.md` for cross-agent handoffs and keep it current.
- For significant changes, add a dated check-in note at the Overwatch root (example: `CHECK_IN_YYYY-MM-DD_....md`).
- For significant progress completions, use:
  - `./BRIEFING_PROTOCOL.md`
  - `./TEST_CARD_DECK.md`
