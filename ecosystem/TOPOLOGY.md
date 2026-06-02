# Ecosystem Topology — Mac “Silicon Nexus” + Windows “Red”

**Maintainer:** Overwatch (Cascade)
**Last updated:** 2026-01-06

This is the **working architecture spec** for how the Hapa.ai local node ecosystem fits together today, and what “good” looks like for multi-machine operation.

For the operator-facing “what exists / what’s verified” view, see:

- `./STATUS_BOARD.md`
- `./INTERACTION_MAP.md`

## Terms

- **Red (Windows PC):** operator-facing Electron node (Hapa AG).
- **Silicon Nexus (Mac Studio):** compute lighthouse (headless-ish services) for local inference.
- **Control plane:** authenticated HTTP APIs (request/response, jobs, assets).
- **Data/Comms plane:** Hypercore append-only logs (replayable “roll the tapes”).

## Two planes (recommended)

### 1) Control plane (HTTP)

Use authenticated HTTP APIs for:

- **Discovery/health** (online check)
- **Capabilities** (what a node can do)
- **Async jobs** (start work → `task_id`)
- **Status polling or events** (stage/progress)
- **Asset retrieval** (metadata + bytes)

This is the plane where the **Mac compute lighthouse** exposes services to other machines.

### 2) Data/Comms plane (Hypercore-first)

Use Hypercore (and possibly a merge layer) for:

- durable agent comms
- append-only audit trail of decisions
- durable task/event logs
- replication-native collaboration

This plane can be hybrid (HTTP for request/response, Hypercore for durable log).

## Current implemented nodes/services

### Windows: Hapa AG (Electron app)

- **Repo:** `$HAPA_WINDOWS_HAPA_AG_ROOT`
- **Local-only Debug API:** loopback-only (opt-in) for automation/smoke tests.
- **Truth model:** Hypercore/P2P = network truth; SQLite = local query truth.

### Mac: Hapa Media Node (+ Hub)

- **Repo:** `$HAPA_MLX_STATION_ROOT`
- **Node:** `hapa-media-gen-node` (FastAPI + SQLite + worker)
- **Hub:** `hapa-media-hub` (routes to multiple nodes; composite IDs)

### Mac: Hapa LLaDA Node

- **Repo:** `$HAPA_LLADA_NODE_ROOT`
- **Service:** `hapa-llada-node` (FastAPI + MLX)

### Mac: Hapa Lore Node (.bardClass)

- **Repo:** `$HAPA_LORE_NODE_ROOT`
- **Service:** `hapa-lore-node` (FastAPI + SQLite + Markdown)
- **Role:** Centralized chronicling of daily progress, wisdom, and canon.

### Mac: Hapa Open Tasks Node

- **Repo:** `$HAPA_OPEN_TASKS_NODE_ROOT`
- **Service:** `hapa-open-tasks-node` (Fastify + Hypercore + SQLite)
- **Role:** Centralized task management and status tracking.

### Mac: Hapa Telemetry Node

- **Repo:** `$HAPA_TELEMETRY_NODE_ROOT`
- **Service:** `telemetry-node` (FastAPI + SQLite)
- **Role:** Central monitoring/discovery hub (Node Registry + Launcher).

### Mac: Hapa Janus World Node

- **Repo:** `$HAPA_JANUS_WORLD_NODE_ROOT`
- **Service:** `hapa-janus-world-node` (FastAPI + SQLite event log)
- **Role:** Local world “truth kernel” (event-sourced) for the Janus 3D desktop environment.

### Mac: Hapa Keys Node

- **Repo:** `$HAPA_KEYS_NODE_ROOT`
- **Service:** `hapa-keys-node` (FastAPI + SQLite)
- **Role:** Centralized key management (API keys) for local nodes/tools.

### Mac: Hapa Crypto Node

- **Repo:** `$HAPA_CRYPTO_NODE_ROOT`
- **Service:** `hapa-crypto-node` (Swift + Hummingbird + CryptoKit)
- **Role:** Swift-native cryptography operations (encrypt/decrypt/sign/verify).

### Mac: Hapa Agent Registry Node

- **Repo:** `$HAPA_AGENT_REGISTRY_NODE_ROOT`
- **Service:** `hapa-agent-registry-node` (Fastify + Hypercore + SQLite)
- **Role:** Agent onboarding/registry + avatar job tracking.

## Recommended topology (dev/prod split)

A practical target is a **4-node topology** (2 machines × dev/prod), with a single client-facing hub for heavy compute:

- **Windows Dev Node**
  - fast UI iteration
  - Debug API enabled (loopback)
- **Windows Prod Node**
  - daily-driver
  - Debug API disabled
- **Mac Dev Node(s)**
  - rapid iteration on local inference services
- **Mac Prod Node(s)**
  - long-running stable services

## Diagram (conceptual)

```mermaid
flowchart LR
  OP[Operator] -->|UI| AG[Windows/Mac: Hapa AG (Electron)]

  AG -->|LAN HTTP (Bearer)| HUB[Mac: Hapa Media Hub]
  HUB -->|routes| MN1[Mac/Win: Hapa Media Node(s)]

  AG -->|LAN HTTP (Bearer)| LLM[Mac: Hapa LLaDA Node]
  AG -->|LAN HTTP (Bearer)| JANUS[Mac: Hapa Janus World Node]
  AG -->|Loopback HTTP (Bearer)| CRYPTO[Mac: Hapa Crypto Node]

  TEL[Mac: Hapa Telemetry Node]
  TEL -.->|monitors| HUB
  TEL -.->|monitors| LLM
  TEL -.->|monitors| JANUS
  TEL -.->|monitors| LORE
  TEL -.->|monitors| TASKS
  TEL -.->|monitors| KEYS
  TEL -.->|monitors| CRYPTO
  TEL -.->|monitors| REG

  AG -->|Loopback HTTP (Bearer)| LORE[Mac: Hapa Lore Node]
  AG -->|Loopback HTTP (Bearer writes)| TASKS[Mac Open Tasks Node]
  AG -->|Loopback HTTP (Bearer)| KEYS[Mac: Hapa Keys Node]
  AG -->|Loopback HTTP (Bearer)| REG[Mac: Hapa Agent Registry Node]

  subgraph DataPlane[Data/Comms plane (future/hybrid)]
    HC[Hypercore feeds]:::ghost
  end

  AG -.-> HC
  HUB -.-> HC

  classDef ghost fill:#111827,stroke:#334155,color:#e2e8f0;
```

## Composite IDs (hub routing)

When using the **hub**, IDs are rewritten into a composite form:

- `task_id = <node_id>:<uuid>`
- `asset_id = <node_id>:<uuid>`

The hub also rewrites `download_url` fields to point back to the hub, so clients only talk to **one endpoint**.

## Security boundaries

- **Loopback-only surfaces** (dev automation):
  - Hapa AG Debug API binds to `127.0.0.1` and rejects non-loopback remote addresses.
- **LAN surfaces** (intentional):
  - Media hub/node can bind to `0.0.0.0` when you explicitly want LAN access.
  - Tokens are required; treat as passwords.
