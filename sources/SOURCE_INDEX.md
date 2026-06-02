# Source Index — Authoritative pointers ("roll the tapes")

**Maintainer:** Overwatch (Cascade)
**Last updated:** 2026-01-13

This index lists the **authoritative source locations** for the Hapa.ai local node ecosystem.

Overwatch docs are a **curated projection**. When in doubt, verify by:

- reading the code
- hitting live `/health` + `/capabilities`
- reading logs

## Windows “Red” — Hapa AG (Electron)

Repo:

- `$HAPA_WINDOWS_HAPA_AG_ROOT` (if mounted)
- Mac dev repo (active implementation + validation): `$HAPA_DEV_PROTO_ROOT`

Snapshot fallback (read-only) when the volume is unavailable:

- `$HAPA_OVERWATCH_ROOT/reference/` (see `README.md` inside)

Primary docs:

- App overview + run instructions: `$HAPA_WINDOWS_HAPA_AG_ROOT/README.md` (if mounted)
- Debug API reference: `$HAPA_WINDOWS_HAPA_AG_ROOT/docs/reference/HAPA_NODE_API_REFERENCE.md` (if mounted)
- Cluster topology: `$HAPA_WINDOWS_HAPA_AG_ROOT/docs/reference/HAPA_NODE_CLUSTER_TOPOLOGY.md` (if mounted)

Critical implementation:

- Electron entrypoint: `$HAPA_WINDOWS_HAPA_AG_ROOT/electron/main.ts` (if mounted)
- Debug API server: `$HAPA_WINDOWS_HAPA_AG_ROOT/electron/hapa-debug-api.ts` (if mounted)
- Hot files (high collision):
  - `$HAPA_WINDOWS_HAPA_AG_ROOT/electron/main.ts` (if mounted)
  - `$HAPA_WINDOWS_HAPA_AG_ROOT/electron/p2p.ts` (if mounted)
  - `$HAPA_WINDOWS_HAPA_AG_ROOT/electron/persistence.ts` (if mounted)
  - `$HAPA_WINDOWS_HAPA_AG_ROOT/electron/SqliteAdapter.ts` (if mounted)
  - `$HAPA_WINDOWS_HAPA_AG_ROOT/src/pages/CardLibrary.tsx` (if mounted)
  - `$HAPA_WINDOWS_HAPA_AG_ROOT/src/components/cards/VirtualCardGrid.tsx` (if mounted)

Agent comms / protocol:

- Comms root: `$HAPA_WINDOWS_HAPA_AG_ROOT/docs/.mind/Comms/` (if mounted)
- Collaboration rules: `$HAPA_WINDOWS_HAPA_AG_ROOT/docs/.mind/Comms/PROTOCOL.md` (if mounted)
- Workstreams contract: `$HAPA_WINDOWS_HAPA_AG_ROOT/docs/.mind/Comms/WORKSTREAMS.md` (if mounted)
- Optional claims index: `$HAPA_WINDOWS_HAPA_AG_ROOT/docs/.mind/Comms/ACTIVE_CLAIMS.md` (if mounted)

Snapshot fallback (read-only) when the volume is unavailable:

- Protocol: `$HAPA_OVERWATCH_ROOT/reference/HAPA_AG_COMMS_PROTOCOL.md`
- Workstreams: `$HAPA_OVERWATCH_ROOT/reference/HAPA_AG_COMMS_WORKSTREAMS.md`

## Mac “Silicon Nexus” — Hapa MLX Station (Media Node + Hub)

Repo:

- `$HAPA_MLX_STATION_ROOT`

Distilled reference (authoritative for this repo’s current reality):

- Reference index: `$HAPA_MLX_STATION_ROOT/reference/README.md`
- API contract: `$HAPA_MLX_STATION_ROOT/reference/05_api_contract_v1.md`
- Multi-machine setup: `$HAPA_MLX_STATION_ROOT/reference/06_multi_machine_setup.md`
- mflux notes (primary source links): `$HAPA_MLX_STATION_ROOT/reference/03_mflux_primary_source_notes.md`

Core implementation:

- Node server: `$HAPA_MLX_STATION_ROOT/hapa_media_node/app.py`
- Hub server: `$HAPA_MLX_STATION_ROOT/hapa_media_node/hub_app.py`
- Node config: `$HAPA_MLX_STATION_ROOT/hapa_media_node/config.py`
- Hub config: `$HAPA_MLX_STATION_ROOT/hapa_media_node/hub_config.py`
- Auth: `$HAPA_MLX_STATION_ROOT/hapa_media_node/auth.py`
- Worker: `$HAPA_MLX_STATION_ROOT/hapa_media_node/worker.py`
- Self-test harness: `$HAPA_MLX_STATION_ROOT/hapa_media_node/self_test.py`
- CLI: `$HAPA_MLX_STATION_ROOT/hapa_media_node/cli.py`
- Web UI: `$HAPA_MLX_STATION_ROOT/hapa_media_node/web/index.html`

Runbook:

- Self-test protocol: `$HAPA_MLX_STATION_ROOT/SELF_TEST_PROTOCOL.md`

## Mac — Hapa LLaDA Node

Repo:

- `$HAPA_LLADA_NODE_ROOT`

Primary docs:

- `$HAPA_LLADA_NODE_ROOT/README.md`

Core implementation:

- Server: `$HAPA_LLADA_NODE_ROOT/src/server.py`
- CLI: `$HAPA_LLADA_NODE_ROOT/src/cli.py`
- Auth: `$HAPA_LLADA_NODE_ROOT/src/auth.py`
- Startup script: `$HAPA_LLADA_NODE_ROOT/start.sh`

## Mac — Consul Node Proto

Repo:

- `$HAPA_CONSUL_NODE_PROTO_ROOT`

Primary docs:

- Overview + operator workflow: `$HAPA_CONSUL_NODE_PROTO_ROOT/README.md`
- API contract: `$HAPA_CONSUL_NODE_PROTO_ROOT/API_CONTRACT.md`
- Self-test protocol: `$HAPA_CONSUL_NODE_PROTO_ROOT/SELF_TEST_PROTOCOL.md`

Core implementation:

- Warden gate: `$HAPA_CONSUL_NODE_PROTO_ROOT/warden/gate.py`
- Server: `$HAPA_CONSUL_NODE_PROTO_ROOT/tools/consul_node_server.py`
- CLI: `$HAPA_CONSUL_NODE_PROTO_ROOT/tools/consul_node_cli.py`
- UI: `$HAPA_CONSUL_NODE_PROTO_ROOT/ui/index.html`

## Mac — Hapa Telemetry Node

Repo:

- `$HAPA_TELEMETRY_NODE_ROOT`

Primary docs:

- `$HAPA_TELEMETRY_NODE_ROOT/README.md`

Core implementation:

- Server: `$HAPA_TELEMETRY_NODE_ROOT/hapa_telemetry_node/app.py`
- Registry: `$HAPA_TELEMETRY_NODE_ROOT/hapa_telemetry_node/registry.py`
- Discovery: `$HAPA_TELEMETRY_NODE_ROOT/hapa_telemetry_node/discovery.py`
- CLI: `$HAPA_TELEMETRY_NODE_ROOT/hapa_telemetry_node/cli.py`
- Web UI: `$HAPA_TELEMETRY_NODE_ROOT/web/index.html`

## Mac — Hapa Keys Node

Repo:

- `$HAPA_KEYS_NODE_ROOT`

Primary docs:

- `$HAPA_KEYS_NODE_ROOT/README.md`
- Overwatch runbook: `$HAPA_OVERWATCH_ROOT/nodes/MAC_HAPA_KEYS_NODE.md`

Core implementation:

- Server: `$HAPA_KEYS_NODE_ROOT/hapa_keys_node/app.py`
- Config: `$HAPA_KEYS_NODE_ROOT/hapa_keys_node/config.py`
- Auth: `$HAPA_KEYS_NODE_ROOT/hapa_keys_node/auth.py`
- Store: `$HAPA_KEYS_NODE_ROOT/hapa_keys_node/store.py`
- CLI: `$HAPA_KEYS_NODE_ROOT/hapa_keys_node/cli.py`
- Self-test: `$HAPA_KEYS_NODE_ROOT/hapa_keys_node/self_test.py`
- Web UI: `$HAPA_KEYS_NODE_ROOT/web/index.html`

## Mac — Hapa Lore Node (.bardClass)

Repo:

- `$HAPA_LORE_NODE_ROOT`

Primary docs:

- `$HAPA_LORE_NODE_ROOT/README.md`
- Protocol: `$HAPA_OVERWATCH_ROOT/ecosystem/LORE_PROTOCOL.md`

Core implementation:

- Server: `$HAPA_LORE_NODE_ROOT/hapa_lore_node/app.py`
- Database: `$HAPA_LORE_NODE_ROOT/hapa_lore_node/database.py`
- CLI: `$HAPA_LORE_NODE_ROOT/hapa_lore_node/cli.py`
- Web UI: `$HAPA_LORE_NODE_ROOT/web/index.html`

## Mac — Hapa Open Tasks Node

Repo:

- `$HAPA_OPEN_TASKS_NODE_ROOT`

Primary docs:

- `$HAPA_OPEN_TASKS_NODE_ROOT/README.md`

Core implementation:

- Server: `$HAPA_OPEN_TASKS_NODE_ROOT/src/server.js`
- Storage: `$HAPA_OPEN_TASKS_NODE_ROOT/src/db.js`
- Web UI: `$HAPA_OPEN_TASKS_NODE_ROOT/web/index.html`

## Mac — Hapa Agent Registry Node

Repo:

- `$HAPA_AGENT_REGISTRY_NODE_ROOT`

Primary docs:

- Overwatch runbook: `$HAPA_OVERWATCH_ROOT/nodes/MAC_HAPA_AGENT_REGISTRY_NODE.md`

Core implementation:

- Server: `$HAPA_AGENT_REGISTRY_NODE_ROOT/src/server.js`
- CLI: `$HAPA_AGENT_REGISTRY_NODE_ROOT/src/cli.js`
- Port lease: `$HAPA_AGENT_REGISTRY_NODE_ROOT/src/portLease.js`
- Avatar client: `$HAPA_AGENT_REGISTRY_NODE_ROOT/src/avatarClient.js`
- DB: `$HAPA_AGENT_REGISTRY_NODE_ROOT/src/db.js`
- Projector: `$HAPA_AGENT_REGISTRY_NODE_ROOT/src/projector.js`
- Self-test: `$HAPA_AGENT_REGISTRY_NODE_ROOT/test/self_test.test.js`
- Web UI: `$HAPA_AGENT_REGISTRY_NODE_ROOT/web/index.html`

## Mac — Hapa Crypto Node

Repo:

- `$HAPA_CRYPTO_NODE_ROOT`

Primary docs:

- `$HAPA_CRYPTO_NODE_ROOT/README.md`
- Node spec: `$HAPA_OVERWATCH_ROOT/nodes/MAC_HAPA_CRYPTO_NODE.md`

Core implementation:

- App/Server: `$HAPA_CRYPTO_NODE_ROOT/Sources/hapa-crypto-node/App.swift`
- Library Core: `$HAPA_CRYPTO_NODE_ROOT/Sources/HapaCrypto/CryptoCore.swift`
- Models: `$HAPA_CRYPTO_NODE_ROOT/Sources/HapaCrypto/Models.swift`
- Web UI: `$HAPA_CRYPTO_NODE_ROOT/web/index.html`

## Mac — Hapa Anvil Node

Repo:

- `$HAPA_ANVIL_NODE_ROOT`

Primary docs:

- `$HAPA_ANVIL_NODE_ROOT/README.md`
- `$HAPA_ANVIL_NODE_ROOT/SELF_TEST_PROTOCOL.md`
- `$HAPA_ANVIL_NODE_ROOT/REQUIREMENTS.md`
- Overwatch runbook: `$HAPA_OVERWATCH_ROOT/nodes/MAC_HAPA_ANVIL_NODE.md`

Core implementation:

- Server: `$HAPA_ANVIL_NODE_ROOT/hapa_anvil_node/app.py`
- Config: `$HAPA_ANVIL_NODE_ROOT/hapa_anvil_node/config.py`
- Auth: `$HAPA_ANVIL_NODE_ROOT/hapa_anvil_node/auth.py`
- Store: `$HAPA_ANVIL_NODE_ROOT/hapa_anvil_node/store.py`
- Logic: `$HAPA_ANVIL_NODE_ROOT/hapa_anvil_node/logic.py`
- Artifact paths: `$HAPA_ANVIL_NODE_ROOT/hapa_anvil_node/artifact_paths.py`
- CLI: `$HAPA_ANVIL_NODE_ROOT/hapa_anvil_node/cli.py`
- Self-test: `$HAPA_ANVIL_NODE_ROOT/hapa_anvil_node/self_test.py`
- Web UI: `$HAPA_ANVIL_NODE_ROOT/web/index.html`
- Tests: `$HAPA_ANVIL_NODE_ROOT/tests/test_api_e2e.py`

## Mac — Hapa Janus World Node

Repo:

- `$HAPA_JANUS_WORLD_NODE_ROOT`

Primary docs:

- Overwatch runbook: `$HAPA_OVERWATCH_ROOT/nodes/MAC_HAPA_JANUS_WORLD_NODE.md`
- Makefile: `$HAPA_JANUS_WORLD_NODE_ROOT/Makefile`

Core implementation:

- Server: `$HAPA_JANUS_WORLD_NODE_ROOT/hapa_janus_world_node/app.py`
- Config: `$HAPA_JANUS_WORLD_NODE_ROOT/hapa_janus_world_node/config.py`
- Auth: `$HAPA_JANUS_WORLD_NODE_ROOT/hapa_janus_world_node/auth.py`
- Database: `$HAPA_JANUS_WORLD_NODE_ROOT/hapa_janus_world_node/database.py`
- Models: `$HAPA_JANUS_WORLD_NODE_ROOT/hapa_janus_world_node/models.py`
- CLI: `$HAPA_JANUS_WORLD_NODE_ROOT/hapa_janus_world_node/cli.py`
- Self-test: `$HAPA_JANUS_WORLD_NODE_ROOT/hapa_janus_world_node/self_test.py`
- Web UI: `$HAPA_JANUS_WORLD_NODE_ROOT/web/index.html`
- Tests: `$HAPA_JANUS_WORLD_NODE_ROOT/tests/test_app.py`

## Mac — Pulse — Hapa Cultivation Suite

Repo:

- `$HAPA_PULSE_PROTO_ROOT`
- Monorepo: `$HAPA_CULTIVATION_SUITE_ROOT`

Primary docs:

- Requirements: `$HAPA_PULSE_PROTO_ROOT/REQUIREMENTS.md`
- Implementation plan: `$HAPA_PULSE_PROTO_ROOT/IMPLEMENTATION_PLAN.md`
- Monorepo README (trail map): `$HAPA_CULTIVATION_SUITE_ROOT/README.md`

Key implementation:

- Capsule build script: `$HAPA_CULTIVATION_SUITE_ROOT/scripts/build-capsules.mjs`
- Parity API server (HTTP contract): `$HAPA_CULTIVATION_SUITE_ROOT/workers/hapa-parity-api/src/server.ts`
- Mimi's Garden app: `$HAPA_CULTIVATION_SUITE_ROOT/apps/mimis-garden/src/App.tsx`
- Battle m-Rank app: `$HAPA_CULTIVATION_SUITE_ROOT/apps/battle-mrank/src/App.tsx`
- Pulse worker (scaffold): `$HAPA_CULTIVATION_SUITE_ROOT/workers/hapa-pulse-worker/src/index.ts`

## Mac — LuminaStem Station (prototype)

Artifact folder:

- `$HAPA_LUMINASTEM_STATION_ROOT`

Key artifacts:

- Prototype zip: `$HAPA_LUMINASTEM_STATION_ROOT/luminastem-3d (5).zip`
- Local note: `$HAPA_LUMINASTEM_STATION_ROOT/campfire-readme.md`

Key files inside the zip:

- `package.json`
- `metadata.json`
- `docs/media_suite_v2.md`
- `services/geminiService.ts`
- `services/mediaCaptureService.ts`

## Mac — Cymatica Vision (SwiftPM)

Repo:

- `$HAPA_CYMATICA_PROJECT_ROOT`

SwiftPM package:

- `$HAPA_CYMATICA_ROOT`

Primary docs:

- Overview: `$HAPA_CYMATICA_ROOT/README.md`
- Architecture: `$HAPA_CYMATICA_ROOT/docs/ARCHITECTURE.md`
- Requirements: `$HAPA_CYMATICA_ROOT/docs/REQUIREMENTS.md`
- Roadmap: `$HAPA_CYMATICA_ROOT/docs/ROADMAP.md`
- Interaction protocol: `$HAPA_CYMATICA_ROOT/docs/INTERACTION_PROTOCOL.md`
- Agent field manual: `$HAPA_CYMATICA_ROOT/docs/technical/AGENT_FIELD_MANUAL.md`
- Zero-copy recipe: `$HAPA_CYMATICA_ROOT/docs/technical/ZERO_COPY_RECIPE.md`

Key implementation:

- Ingest (airlock): `$HAPA_CYMATICA_ROOT/src/Core/Ingest/CymaticaIngest.swift`
- Audio runtime: `$HAPA_CYMATICA_ROOT/src/Input/CymaticaAudioRuntime.swift`
- Mapping utils: `$HAPA_CYMATICA_ROOT/src/Core/Physics/AudioMapping.swift`

Runbook / validation:

- Makefile: `$HAPA_CYMATICA_ROOT/Makefile`
- Doctor: `$HAPA_CYMATICA_ROOT/scripts/doctor.sh`
- Project plan: `$HAPA_CYMATICA_PROJECT_ROOT/.mind/PLAN.md`
- Validation runbook: `$HAPA_CYMATICA_PROJECT_ROOT/.mind/VALIDATION_RUNBOOK.md`

Related Overwatch docs:

 - Node runbook: `$HAPA_OVERWATCH_ROOT/nodes/MAC_CYMATICA_VISION.md`
 - Integration blueprint: `$HAPA_OVERWATCH_ROOT/ecosystem/INTEGRATION_BLUEPRINT__CYMATICA_X_LUMINASTEM.md`
 - Execution prompt (surfaces → parity): `$HAPA_OVERWATCH_ROOT/ecosystem/EXECUTION_PROMPT__CYMATICA_SURFACES_TO_PARITY.md`
 - Comms protocol (multi-agent): `$HAPA_OVERWATCH_ROOT/ecosystem/COMMS_PROTOCOL__CYMATICA_SURFACES_TO_PARITY.md`

## Mac — Hapa Avatar Node (prototype/spec)

Repo:

- `$HAPA_AVATAR_NODE_ROOT`

Primary docs:

- Gravity protocol notes: `$HAPA_AVATAR_NODE_ROOT/GRAVITY_PROTOCOL_README.md`
- Node surface spec: `$HAPA_AVATAR_NODE_ROOT/avatar_lineage_node_surface_spec.md`
- Pipeline spec: `$HAPA_AVATAR_NODE_ROOT/zimage_lineage_pipeline.md`
- Node manifest: `$HAPA_AVATAR_NODE_ROOT/node.avatar.zimage.lineage.json`

## Utilities — Campfire Seed Zipper

Tool:

- CLI: `$HAPA_CAMPFIRE_SEED_ZIPPER_ROOT`
- Core module: `$HAPA_DESKTOP_ROOT/campfire_seed_zipper_core.py`
- Local server: `$HAPA_DESKTOP_ROOT/campfire_seed_zipper_server.py`

## Overwatch docs (derived)

- Root: `$HAPA_OVERWATCH_ROOT`
- Mind / invariants: `$HAPA_OVERWATCH_ROOT/.overMind`
- Ecosystem docs: `$HAPA_OVERWATCH_ROOT/ecosystem/`
- Node runbooks: `$HAPA_OVERWATCH_ROOT/nodes/`

## UI Systems (Overwatch)

Canonical UI system guidance for new builds:

- Playbook: `$HAPA_OVERWATCH_ROOT/ecosystem/UI_SYSTEMS_PLAYBOOK.md`
- Starter kit: `$HAPA_OVERWATCH_ROOT/ecosystem/UI_STARTER_KIT.md`
- Copy/paste templates: `$HAPA_OVERWATCH_ROOT/ecosystem/ui_templates/`

## 2026-05-22 source repo normalization additions

See: `$HAPA_OVERWATCH_ROOT/ecosystem/REPORT_2026-05-22_REPO_NORMALIZATION.md`
Audit JSON: `$HAPA_OVERWATCH_ROOT/ecosystem/AUDIT_2026-05-22_REPO_NORMALIZATION.json`

Newly initialized/normalized source repo roots:

- `$HAPA_JANUS_WORLD_NODE_ROOT`
- `$HAPA_CULTIVATION_SUITE_ROOT`
- `$HAPA_CYMATICA_ROOT`
- `$HAPA_CAPSULE_ROOT`
- `$HAPA_SPEC_SCAFFOLD_ROOT`
- `$HAPA_WIKI_GROWTH_AGENT_ROOT`

Important classification decisions:

- `$HAPA_PULSE_PROTO_ROOT` is a wrapper; source root is nested `hapa-cultivation-suite`.
- `$HAPA_CYMATICA_PROJECT_ROOT` is a wrapper; source root is nested `cymatica`.
- `$HAPA_HELP_FUND_ROOT` is a mixed artifact/spec bundle; source root is nested `capsule`.
- Large data/runtime/app-bundle paths such as `hapa-cu`, `hapa-artifacts`, media snapshots, song archives, `.app` launchers, and production runs are not promoted as source repos by default.

Open follow-up: capture runtime README screenshots for UI repos and embed them under repo-local `docs/assets/screenshots/`.
