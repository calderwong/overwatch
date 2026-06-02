# Hapa Telemetry Node Protocol v1.0

**Author**: CASCADE
**Date**: 2026-01-03
**Status**: DRAFT
**Purpose**: Define the telemetry collection, aggregation, and query protocol for Hapa node ecosystem monitoring

## Overview

The Telemetry Node acts as a **lighthouse** for the Hapa ecosystem, providing:
- Automatic discovery of nodes on the local network
- Real-time telemetry collection from all nodes
- Aggregated view of node relationships and dependencies
- Query interface for nodes to understand the ecosystem
- Visual dashboard for operators

## Architecture

```
┌─────────────────────────────────────────────────────┐
│                  TELEMETRY NODE                      │
│  ┌─────────────────────────────────────────────┐    │
│  │           Discovery Engine                   │    │
│  │  - mDNS broadcast/listen                    │    │
│  │  - Port scanning (8000-9000 range)          │    │
│  │  - Registry polling                         │    │
│  └─────────────────────────────────────────────┘    │
│  ┌─────────────────────────────────────────────┐    │
│  │           Telemetry Collector                │    │
│  │  - Poll /health endpoints                   │    │
│  │  - Query /capabilities                      │    │
│  │  - Track /v1/queue (where available)        │    │
│  │  - System metrics (via /v1/telemetry)       │    │
│  └─────────────────────────────────────────────┘    │
│  ┌─────────────────────────────────────────────┐    │
│  │           State Store (SQLite)               │    │
│  │  - Node registry                            │    │
│  │  - Telemetry time series                    │    │
│  │  - Relationship graph                       │    │
│  └─────────────────────────────────────────────┘    │
│  ┌─────────────────────────────────────────────┐    │
│  │           API Layer (FastAPI)                │    │
│  │  /health                                     │    │
│  │  /v1/nodes                                   │    │
│  │  /v1/telemetry/{node_id}                    │    │
│  │  /v1/discovery/register                     │    │
│  │  /v1/graph                                   │    │
│  └─────────────────────────────────────────────┘    │
│  ┌─────────────────────────────────────────────┐    │
│  │           Dashboard UI (React)               │    │
│  │  - Node grid with status indicators          │    │
│  │  - Relationship graph visualization          │    │
│  │  - Real-time metrics                        │    │
│  │  - API/CLI capabilities browser              │    │
│  └─────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────┘
```

## Node Discovery Methods

### 1. Active Discovery
- **mDNS Broadcast**: Service type `_hapa-node._tcp`
- **Port Scanning**: Check known ports (8000-9000)
- **Registry File**: Read from shared `.hapa_nodes.json`

### 2. Passive Registration
Nodes can register themselves:
```
POST /v1/discovery/register
{
  "node_id": "media-node-01",
  "service_type": "media",
  "base_url": "http://127.0.0.1:8723",
  "capabilities": {...},
  "metadata": {...}
}
```

### 3. Peer Discovery
Query other nodes for their known peers:
```
GET /v1/peers (if supported by node)
```

## Standard Telemetry Endpoints

All Hapa nodes SHOULD implement these endpoints:

### Required
- `GET /health` - Basic health check (public)
- `GET /capabilities` - Service capabilities (may require auth)

### Recommended
- `GET /v1/telemetry` - Detailed telemetry data
- `GET /v1/peers` - Known peer nodes
- `POST /v1/telemetry/ping` - Accept telemetry node ping

## Telemetry Data Schema

```json
{
  "node_id": "string",
  "timestamp": "ISO8601",
  "status": "online|degraded|offline",
  "health": {
    "status": "healthy|unhealthy",
    "uptime_seconds": 12345,
    "last_activity": "ISO8601"
  },
  "metrics": {
    "cpu_percent": 45.2,
    "memory_mb": 512,
    "disk_usage_mb": 1024,
    "active_connections": 3,
    "queue_depth": 0,
    "tasks_completed": 42,
    "tasks_failed": 1
  },
  "capabilities": {
    "service_type": "media|llm|storage|ui|api",
    "api_version": "1.0.0",
    "supported_operations": ["..."],
    "modalities": {...}
  },
  "relationships": {
    "depends_on": ["node_id_1", "node_id_2"],
    "provides_to": ["node_id_3"],
    "peers": ["node_id_4"]
  }
}
```

## Node Relationship Types

- **depends_on**: This node requires another to function
- **provides_to**: This node provides services to another
- **peers**: Nodes at the same logical level
- **manages**: This node controls another (e.g., hub→node)
- **monitors**: This node observes another (telemetry→all)

## Authentication

- Default port: **8730** (between Consul 8731 and LuminaStem 8732)
- Bearer token auth for `/v1/*` endpoints
- Token persisted to `.node_token`
- Public endpoints: `/health`, `/`

## CLI Commands

```bash
# Discovery
hapa-telemetry discover       # Scan for nodes
hapa-telemetry register <url> # Register a node

# Query
hapa-telemetry list           # List all known nodes
hapa-telemetry status <id>    # Get node status
hapa-telemetry graph          # Show relationship graph
hapa-telemetry metrics <id>   # Get node metrics

# Control
hapa-telemetry start          # Start telemetry service
hapa-telemetry stop           # Stop telemetry service
hapa-telemetry test           # Run self-test
```

## UI Components

### Dashboard View
- **Grid Layout**: Cards for each discovered node
- **Status Indicators**: Green/yellow/red health
- **Quick Stats**: Queue depth, uptime, tasks
- **Actions**: Open UI, View API, Copy token

### Graph View
- **Force-directed graph**: Node relationships
- **Edge types**: Different colors for relationship types
- **Interactive**: Click nodes for details

### Timeline View
- **Event stream**: Node lifecycle events
- **Task completions**: Success/failure tracking
- **Alerts**: Degraded/offline notifications

## Integration Guide

### For New Nodes

Minimal implementation:
```python
# 1. Implement /health
@app.get("/health")
def health():
    return {"status": "healthy"}

# 2. Implement /capabilities
@app.get("/capabilities")
def capabilities():
    return {
        "service_type": "your_type",
        "api_version": "1.0.0",
        "node_id": "your_node_id"
    }

# 3. Optional: Implement /v1/telemetry
@app.get("/v1/telemetry")
def telemetry():
    return {
        "metrics": {...},
        "relationships": {...}
    }
```

### For Telemetry Node Deployment

```bash
# Install dependencies
cd hapa-telemetry-node
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt

# Run telemetry node
python -m hapa_telemetry_node

# Or with Docker
docker build -t hapa-telemetry .
docker run -p 8730:8730 hapa-telemetry
```

## Testing Protocol

### Self-Test Sequence
1. Start telemetry node
2. Verify `/health` returns healthy
3. Register a dummy node
4. Verify node appears in `/v1/nodes`
5. Query telemetry for dummy node
6. Test graph endpoint
7. Verify UI loads
8. Clean up dummy node

### Validation Signals
- Discovery count > 0
- All known nodes pingable
- Telemetry collection rate > 0
- No stale data (> 5 minutes old)
- Graph contains expected relationships

## Security Considerations

- Loopback-only by default (`127.0.0.1`)
- Bearer token required for write operations
- Read-only mode for untrusted networks
- No sensitive data in telemetry (no keys, tokens)
- Rate limiting on discovery endpoints

## Future Extensions

- **Alerting**: Webhook/email on node failures
- **Historical Data**: Time series graphs
- **Export**: Prometheus/Grafana integration
- **Federation**: Multi-machine telemetry mesh
- **AI Assistant**: Natural language queries about nodes

---
*This protocol enables comprehensive monitoring and understanding of the Hapa node ecosystem.*
