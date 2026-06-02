# Workspace Inventory — What exists in this multi-repo workspace

**Maintainer:** Overwatch (Cascade)
**Last updated:** 2026-05-23

This doc is a **map of the code + artifacts** currently present across the workspace, with a focus on the multi-node Hapa.ai ecosystem.

## Core nodes (active)

- **Hapa master repository — ecosystem front door**
  - **Path:** `$HAPA_FRONT_DOOR_ROOT`
  - **Role:** user/agent onboarding hub that explains Hapa, links the node graph, includes flowcharts, and points into the wiki for expansion.
  - **Key documents:** `README.md`, `docs/NODE_MAP.md`, `docs/WIKI_EXPANSION_MAP.md`, `docs/OPERATING_MODEL.md`, `docs/FLOWCHART.md`.

- **Windows “Red” — Hapa AG (Electron app)**
  - **Path:** `$HAPA_WINDOWS_HAPA_AG_ROOT` (if mounted)
  - **Mac dev repo path:** `$HAPA_DEV_PROTO_ROOT` (active Mac-side development + validation)
  - **Role:** operator UI + local-first knowledge workspace.
  - **Key subsystems:** Hypercore/P2P, SQLite projection, Card Library + Wormhole, pipelines.

- **Mac “Silicon Nexus” — Hapa MLX Station (Media Node + Hub)**
  - **Path:** `$HAPA_MLX_STATION_ROOT`
  - **Role:** authenticated LAN HTTP API for async media generation.
  - **Component:** `hapa_media_node` (FastAPI + SQLite + worker) + `hub_app` router.

- **Mac — Hapa LLaDA Node (LLM service)**
  - **Path:** `$HAPA_LLADA_NODE_ROOT`
  - **Role:** sovereign MLX LLM service (LLaDA 2.0) + web UI + authenticated `/v1/completions`.

- **Mac — Hapa Lore Node (.bardClass)**
  - **Path:** `$HAPA_LORE_NODE_ROOT`
  - **Role:** Centralized chronicling of daily progress, wisdom, and canon.
  - **Key subsystems:** FastAPI backend, SQLite FTS5 search, Gravity UI (Lore Mode).

- **Mac — Hapa Open Tasks Node**
  - **Path:** `$HAPA_OPEN_TASKS_NODE_ROOT`
  - **Role:** Centralized task management and status tracking.
  - **Key subsystems:** Fastify, Hypercore log, SQLite projection, Kanban UI.

- **Mac — Hapa Telemetry Node**
  - **Path:** `$HAPA_TELEMETRY_NODE_ROOT`
  - **Role:** Central monitoring and discovery hub for all nodes.
  - **Key subsystems:** Node Registry, Launcher system, Health/Metrics collector.

- **Mac — Hapa Keys Node**
  - **Path:** `$HAPA_KEYS_NODE_ROOT`
  - **Role:** Centralized key management (API keys) for local nodes/tools.
  - **Key subsystems:** FastAPI backend, SQLite key store, UI + CLI.

- **Mac — Hapa Agent Registry Node**
  - **Path:** `$HAPA_AGENT_REGISTRY_NODE_ROOT`
  - **Role:** Agent onboarding/registry + avatar job tracking.
  - **Key subsystems:** Fastify, Hypercore event log, SQLite projection, UI + CLI.

- **Mac — Hapa Crypto Node**
  - **Path:** `$HAPA_CRYPTO_NODE_ROOT`
  - **Role:** Swift-native cryptography service (encryption, signatures, identity).
  - **Key subsystems:** Hummingbird server, CryptoKit core, Mode: Lore UI.

- **Mac — Hapa Janus World Node**
  - **Path:** `$HAPA_JANUS_WORLD_NODE_ROOT`
  - **Role:** local world “truth kernel” (SQLite-backed event log + derived snapshot) for the Janus 3D desktop environment.

## Supporting / auxiliary systems (present)

- **ComfyUI install (likely image pipeline experimentation)**
  - **Path:** `$HAPA_CU_ROOT`
  - **Notes:** Contains `custom_nodes/`, `models/`, `input/`, `.venv/`.

- **Hapa OG (archive / older integrated repo snapshot)**
  - **Path:** `$HAPA_OG_ROOT`
  - **Role:** historical reference + artifacts (`dist/`, `docs/`, `electron/`, `src/`, etc.).
  - **Use:** treat as reference unless explicitly declared authoritative for current work.

- **Pulse node proto dev (protocol/tools R&D)**
  - **Path:** `$HAPA_PULSE_PROTO_ROOT`
  - **Notable:** `hapa-cultivation-suite/` (packages + workers; protocol tooling).

- **Consul Node Proto (Environment Up v0.1)**
  - **Path:** `$HAPA_CONSUL_NODE_PROTO_ROOT`
  - **Role:** local API + UI + CLI scaffold with Warden/Heap/River proof harnesses.

- **Mac — Hapa Anvil Node**
  - **Path:** `$HAPA_ANVIL_NODE_ROOT`
  - **Role:** card standardization + forging (standards, evaluate, forge).
  - **Key subsystems:** FastAPI backend, SQLite store, UI + CLI, artifact vault emission.

- **Cymatica Vision (SwiftPM)**
  - **Path:** `$HAPA_CYMATICA_PROJECT_ROOT`
  - **Role:** native macOS Swift/RealityKit spatial audio “stems → 3D”; headless smoke-test path.

- **Hapa LuminaStem Station (prototype artifact)**
  - **Path:** `$HAPA_LUMINASTEM_STATION_ROOT`
  - **Notable:** `luminastem-3d (5).zip` (Vite + React + Three + Gemini).

- **Hapa Avatar Node (prototype/spec)**
  - **Path:** `$HAPA_AVATAR_NODE_ROOT`
  - **Role:** avatar/phamiliar lineage expansion via Z-Image img2img (variants × poses) + metadata + export/forge bridge.

- **Campfire Seed Zipper (docs snapshot tool)**
  - **Path:** `$HAPA_CAMPFIRE_SEED_ZIPPER_ROOT`
  - **Role:** snapshot doc-like files into a portable zip (CLI + local API + UI parity).

- **Notebook LLM fork/mod (research tooling)**
  - **Path:** `$HAPA_OPEN_NOTEBOOK_ROOT`

- **Media export snapshot**
  - **Path:** `$HAPA_MEDIA_SNAPSHOT_ROOT`
  - **Role:** large exported assets (png/mp4) — not code.

## Where protocol context lives

- **Cross-agent handoffs (Overwatch pass)**
  - `$HAPA_OVERWATCH_ROOT/ecosystem/TASK_INBOX.md`

- **Hapa AG agent comms + collaboration protocol**
  - `$HAPA_WINDOWS_HAPA_AG_ROOT/docs/.mind/Comms/` (if mounted)

- **“Blue” canon / vision / prompts**
  - `$HAPA_WINDOWS_HAPA_AG_ROOT/docs/.mind/.blue/` (if mounted)

- **Overwatch snapshot fallback (when `$HAPA_WINDOWS_HAPA_AG_ROOT` is not mounted)**
  - `$HAPA_OVERWATCH_ROOT/reference/`

- **Mac-side distilled reference**
  - `$HAPA_MLX_STATION_ROOT/reference/`

## 2026-05-22 repo normalization pass

See: `$HAPA_OVERWATCH_ROOT/ecosystem/REPORT_2026-05-22_REPO_NORMALIZATION.md`

Source repos initialized or normalized during this pass:

- `$HAPA_JANUS_WORLD_NODE_ROOT`
- `$HAPA_CULTIVATION_SUITE_ROOT`
- `$HAPA_CYMATICA_ROOT`
- `$HAPA_CAPSULE_ROOT`
- `$HAPA_SPEC_SCAFFOLD_ROOT`
- `$HAPA_WIKI_GROWTH_AGENT_ROOT`

Non-repo candidates were classified in the report/audit JSON. Runtime README screenshots remain the open follow-up for UI repos.

## 2026-05-23 GitHub secret-safety pass

See:

- `$HAPA_OVERWATCH_ROOT/audits/GITHUB_SECRET_SAFETY_AUDIT_2026-05-23.md`
- `$HAPA_OVERWATCH_ROOT/audits/github_secret_safety_audit_2026-05-23.json`
- `$HAPA_FRONT_DOOR_ROOT/docs/GITHUB_SECRET_SAFETY_AUDIT_2026-05-23.md`

Scope: 33 git repositories under `$HAPA_DESKTOP_ROOT` and `$HAPA_CODEX_ROOT` were scanned for high-confidence push blockers: tracked/untracked `.env` files, private-key filenames, local token files, credential/secret JSON/YAML/TOML/INI files, private-key blocks, and common provider token patterns. Each audited repo received/updated `.gitignore` and `SECURITY.md` secret-handling guidance.

Verified result: no high-confidence tracked `.env` files, private-key files, private-key blocks, or common token patterns remained in the audited push surface after hardening. Before public release, still run a dedicated history scanner such as `gitleaks` and rotate any credential that was ever committed.
