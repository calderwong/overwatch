# Node Registry Protocol

**Version**: 1.0.0
**Status**: Active
**Last Updated**: 2026-01-06

## Overview

This protocol defines how Hapa nodes are registered, cataloged, and launched through a central registry system. The registry maintains metadata about all known node types, their launch configurations, and provides a unified interface for starting node services.

## Core Concepts

### Node Definition

A registered node contains:
- **node_type**: Unique identifier for the node type (e.g., "media-node", "llada-node")
- **display_name**: Human-readable name
- **description**: What the node does
- **launch_config**: How to start the node
- **requirements**: System requirements and dependencies
- **default_port**: Default port assignment
- **auth_type**: Authentication method (bearer, none, etc.)

### Launch Configuration

```json
{
  "command": "python -m hapa_media_node",
  "cwd": "/path/to/node",
  "env": {
    "HAPA_MEDIA_NODE_PORT": "8723"
  },
  "requirements": {
    "platform": ["darwin", "linux"],
    "python": ">=3.9",
    "packages": ["mflux", "fastapi"]
  },
  "health_check": {
    "endpoint": "/health",
    "timeout": 30,
    "interval": 5
  }
}
```

## Registration Flow

### 1. Agent Registration

Agents can register new node types via API:

```http
POST /v1/registry/nodes
Authorization: Bearer {token}
Content-Type: application/json

{
  "node_type": "custom-node",
  "display_name": "Custom Processing Node",
  "description": "Processes custom data formats",
  "launch_config": {
    "command": "npm run start",
    "cwd": "$HAPA_DESKTOP_ROOT/custom-node",
    "env": {
      "NODE_ENV": "production",
      "PORT": "8750"
    }
  },
  "default_port": 8750,
  "auth_type": "bearer",
  "capabilities": ["data-processing", "batch-jobs"],
  "auto_start": false
}
```

### 2. Registry Storage

Registry persists to `~/.hapa_node_registry.json` (default):

```json
{
  "version": "1.0.0",
  "updated_at": "2026-01-03T12:00:00Z",
  "nodes": {
    "media-node": {
      "node_type": "media-node",
      "display_name": "Hapa Media Node",
      "description": "Image generation with mflux",
      "launch_config": {...},
      "default_port": 8723,
      "auth_type": "bearer",
      "capabilities": ["image-generation", "media-assets"],
      "auto_start": false,
      "requirements": {}
    }
  }
}
```

### 3. Discovery Integration

Registry feeds into discovery engine:
1. Registry defines what nodes CAN exist
2. Discovery finds what nodes DO exist
3. Launcher creates nodes that SHOULD exist

## Launcher Protocol

### Starting a Node

```http
POST /v1/launcher/start
Authorization: Bearer {token}

{
  "node_type": "media-node",
  "instance_id": "media-node-002",  // optional
  "port": 8724,  // optional override
  "env": {  // optional overrides
    "HAPA_MEDIA_NODE_WORKERS": "4"
  }
}
```

Response:
```json
{
  "instance_id": "media-node-002",
  "node_type": "media-node",
  "pid": 23456,
  "port": 8724,
  "status": "starting",
  "logs_path": "/tmp/hapa-media-node-002.log"
}
```

### Stopping a Node

```http
POST /v1/launcher/stop
Authorization: Bearer {token}

{
  "instance_id": "media-node-002"
}
```

### Node Lifecycle

```
REGISTERED -> STARTING -> RUNNING -> HEALTHY
                 |           |          |
                 v           v          v
              FAILED    UNHEALTHY   STOPPING
                             |          |
                             v          v
                         RESTARTING  STOPPED
```

## CLI Integration

```bash
# Register a node type
hapa-telemetry registry add --config node-config.json

# List registered nodes
hapa-telemetry registry list

# Start a node
hapa-telemetry launch media-node --port 8724

# Stop a node
hapa-telemetry stop media-node-002

# Show running instances
hapa-telemetry instances
```

## UI Integration

Dashboard provides:
- Registry browser showing all registered node types
- Launch button for each node type with config options
- Instance manager showing running nodes
- Log viewer for node output
- Health status indicators
- Built-in `Docs`/`README` Markdown viewer for every active node app, rendering the repo README and local docs from an allowlist so first-time users and AI agents can understand the node from inside its UI

## Documentation + parity standard

Every registered Hapa node app must point to documentation and parity metadata sufficient for humans and AI agents:

- `README.md` with purpose, current status, inputs, outputs, interfaces, quickstart, verification, related Hapa nodes, and operating contract.
- AI-agent context through `AGENTS.md` or an equivalent README section.
- API/CLI/UI feature parity matrix, with truthful statuses for missing/partial surfaces.
- UI README/Markdown viewer smoke check before the node is marked protocol-complete.

See `../ecosystem/HAPA_NODE_APP_STANDARDS.md` for the active standard.

## Security Considerations

1. **Launch Authorization**: Only authenticated users/agents can launch nodes
2. **Sandboxing**: Nodes run with restricted permissions
3. **Resource Limits**: CPU/memory limits enforced
4. **Port Management**: Automatic port allocation to avoid conflicts
5. **Token Propagation**: Not guaranteed; launcher inherits environment variables but does not enforce cross-node token propagation.

## Standard Node Types

Pre-registered in default registry:

| Node Type | Display Name | Default Port | Auto-Start |
|-----------|-------------|--------------|------------|
| media-node | Hapa Media Node | 8723 | false |
| media-hub | Hapa Media Hub | 8726 | false |
| llada-node | Hapa LLaDA Node | 8085 | false |
| lore-node | Hapa Lore Node | 8734 | false |
| open-tasks-node | Hapa Open Tasks Node | 8735 | false |
| consul-node | Consul Node Proto | 8731 | false |
| luminastem-node | LuminaStem Station | 8732 | false |
| cultivation-api | Cultivation Suite API | 8787 | false |
| crypto-node | Hapa Crypto Node | 8736 | false |
| janus-world-node | Hapa Janus World Node | 8741 | false |

## Environment Variables

Launcher respects these variables:

- `HAPA_REGISTRY_PATH`: Path to registry file (default: `~/.hapa_node_registry.json`)
- `HAPA_LAUNCHER_LOG_DIR`: Directory for node logs (default: `/tmp/hapa-nodes`)
- `HAPA_LAUNCHER_MAX_INSTANCES`: Max instances per node type (default: 5)
- `HAPA_LAUNCHER_AUTO_RESTART`: Auto-restart failed nodes (default: false)

## Error Handling

Common errors and responses:

- `NODE_TYPE_NOT_FOUND`: Requested node type not in registry
- `PORT_IN_USE`: Specified port already occupied
- `MAX_INSTANCES_REACHED`: Instance limit exceeded
- `REQUIREMENTS_NOT_MET`: System requirements not satisfied
- `LAUNCH_FAILED`: Process failed to start

## Testing

Self-test validates:
1. Registry persistence and retrieval
2. Node launch and health check
3. Instance tracking and cleanup
4. Port allocation and conflicts
5. (Optional) Auth env propagation semantics, if configured

## Future Extensions

- **Remote Launch**: Start nodes on remote machines
- **Container Support**: Launch nodes in Docker/Podman
- **Resource Monitoring**: Track CPU/memory per instance
- **Auto-Scaling**: Scale nodes based on load
- **Dependency Management**: Auto-install requirements
- **Template System**: Node templates with preset configs

## Related Documents

- [TELEMETRY_PROTOCOL.md](./TELEMETRY_PROTOCOL.md) - Core telemetry system
- [../nodes/MAC_HAPA_TELEMETRY_NODE.md](../nodes/MAC_HAPA_TELEMETRY_NODE.md) - Telemetry node implementation
