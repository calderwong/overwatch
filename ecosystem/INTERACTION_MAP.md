# Ecosystem Interaction Map — Who talks to whom (and how)

**Maintainer:** Overwatch (Cascade)
**Last updated:** 2026-01-06

This is the operator-friendly “wiring diagram” for the Hapa.ai local node ecosystem.

## Control plane (HTTP)

**Rule of thumb:** HTTP is for *requests + health + capabilities + async job orchestration + asset downloads*.

- Nodes expose:
  - `GET /health` (public)
  - `GET /capabilities` or `GET /v1/capabilities` (auth; includes `api_version` and what the node can do)
  - versioned job endpoints (e.g. `POST /v1/...`)

## Data / Comms plane (Hypercore)

**Rule of thumb:** Hypercore is for *append-only durable logs* (“roll the tapes”).

- Today this is strongest/most explicit inside **Hapa AG**.
- Compute nodes may later emit events into the data plane, but should not block on this.

## Current interactions (implemented + expected)

- **Operator → Hapa AG (Electron UI)**
  - Primary operator surface.

- **Hapa AG (Windows) ↔ Hapa AG (Mac)**
  - Transport: P2P Hypercore replication (Hyperswarm)
  - Purpose: Windows → Mac Card Library migration (sync `card-library` by remote key, then hydrate card cores referenced by the index)

- **Hapa AG → Hapa Media Hub (recommended) → Media Nodes**
  - Transport: LAN HTTP
  - Auth: Bearer token
  - Reason: hub provides one stable endpoint + routing + composite IDs.

- **Hapa AG → Hapa LLaDA Node**
  - Transport: LAN HTTP
  - Auth: Bearer token for programmatic endpoints.

- **Hapa AG → Hapa Janus World Node**
  - Transport: LAN HTTP (or loopback for dev)
  - Auth: Bearer token
  - Reason: 2D control-plane → world truth kernel (formation/cameras/missions).

- **Hapa Telemetry Node → Hapa Janus World Node**
  - Transport: Loopback/LAN HTTP
  - Auth: Bearer token
  - Reason: Monitor world truth health/capabilities and surface state/events.

- **Any Agent/Node → Hapa Lore Node**
  - Transport: Loopback HTTP (127.0.0.1:8734)
  - Auth: Bearer token
  - Reason: Centralized recording of daily progress, wisdom, and canon.

- **Any Agent/Node → Hapa Open Tasks Node**
  - Transport: Loopback HTTP (127.0.0.1:8733/8735)
  - Auth: Bearer token (writes)
  - Reason: Centralized task management and status tracking.

- **Any Agent/Node → Hapa Keys Node**
  - Transport: Loopback HTTP (127.0.0.1:8733)
  - Auth: Bearer token
  - Reason: Centralized key management (API keys) for local nodes/tools.

- **Any Agent/Node → Hapa Crypto Node**
  - Transport: Loopback HTTP (127.0.0.1:8736)
  - Auth: Bearer token
  - Reason: Swift-native hardware-accelerated cryptographic operations.

- **Any Agent/Node → Hapa Agent Registry Node**
  - Transport: Loopback HTTP (127.0.0.1:8737)
  - Auth: Bearer token
  - Reason: Agent onboarding/registry + avatar job tracking.

## Prototypes / local tools (not fully integrated into the topology yet)

- **Consul Node Proto**
  - Loopback-only local API + UI + CLI scaffold, with strong “self-discoverable” runtime/token patterns.
  - Integration target: adapt the same interface + truth discipline for future Hapa nodes.

- **Hapa Janus World Node**
  - Loopback-first world “truth kernel” (SQLite-backed event log + derived snapshot).
  - Integration target: 3D desktop truth service + 2D control-plane surfaces.

- **LuminaStem 3D (prototype zip)**
  - A front-end app prototype (Vite + React + Three) with Gemini integration and media capture permissions.
  - Integration target: align with Hapa node protocols (auth, local-first interfaces, provenance, safety).

- **Cymatica Vision (SwiftPM)**
  - A native macOS Swift/RealityKit spatial audio environment (stems → 3D artifacts).
  - Integration target: align the ingest/export artifact contract with LuminaStem “Hapa Bundle” exports.
    - See: `./INTEGRATION_BLUEPRINT__CYMATICA_X_LUMINASTEM.md`

- **Pulse Node Proto Dev (Hapa Cultivation Suite)**
  - Local Node/TS monorepo: two capsules + HSJP/Port schema tooling + parity API + Pulse worker scaffold.
  - Integration target: define the host/service boundary and then swap in Hapa adapters (Hypercore spines, artifact store, media queue).

- **Hapa Avatar Node (prototype/spec)**
  - Avatar/phamiliar lineage expansion via Z-Image img2img (variants × poses) + metadata + export/forge bridge.
  - Integration target: align control-plane auth + truth discipline; define a stable ingest contract to Hapa Media Node/Hub.

## Diagram (conceptual)

```mermaid
flowchart LR
  OP[Operator] -->|UI| AG[Windows/Mac: Hapa AG (Electron)]

  AG -->|LAN HTTP (Bearer)| HUB[Mac: Hapa Media Hub]
  HUB -->|routes| MN1[Mac/Win: Hapa Media Node(s)]

  AG -->|LAN HTTP (Bearer)| LLM[Mac: Hapa LLaDA Node]

  AG -->|Loopback HTTP (Bearer)| LORE[Mac: Hapa Lore Node]
  AG -->|Loopback HTTP (Bearer writes)| TASKS[Mac: Hapa Open Tasks Node]
  AG -->|Loopback HTTP (Bearer)| KEYS[Mac: Hapa Keys Node]
  AG -->|Loopback HTTP (Bearer)| CRYPTO[Mac: Hapa Crypto Node]
  AG -->|Loopback HTTP (Bearer)| REG[Mac: Hapa Agent Registry Node]

  subgraph DataPlane[Data / Comms plane (Hypercore-first)]
    HC[Hypercore feeds]:::ghost
  end

  AG -.-> HC

  subgraph Prototypes[Local prototypes (not yet integrated)]
    CONSUL[Consul Node Proto\n(loopback API+UI+CLI)]
    LUM[LuminaStem 3D\n(frontend prototype)]
    CYM[Cymatica Vision\n(SwiftPM app)]
    PULSE[Pulse Node Proto Dev\n(Hapa Cultivation Suite)]
    AVATAR[Hapa Avatar Node\n(avatar lineage expansion)]
  end

  classDef ghost fill:#111827,stroke:#334155,color:#e2e8f0;
```

## Interface patterns to keep consistent

- **Loopback by default** for dev services; bind to LAN only intentionally.
- **Token discovery must be self-serve** (persist runtime/token to a file with safe permissions).
- **Feature parity across CLI/API/UI** for operator-grade tools.
- **Do not lie** about partial truth: always return explicit `status`, `stage`, `progress`, and errors.
