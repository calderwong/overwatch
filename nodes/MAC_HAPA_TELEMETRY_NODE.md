# Hapa Telemetry Node — Mac Studio (Silicon Nexus)

**Service**: Telemetry Node
**Location**: Mac Studio
**Repository**: `$HAPA_TELEMETRY_NODE_ROOT`
**Default port**: 8730
**Status**: VERIFIED (self-test)

## Purpose

Central monitoring and discovery hub for all Hapa nodes on the local network. Provides:
- Automatic node discovery via multiple methods
- Real-time telemetry collection and aggregation
- Visual dashboard for operators
- Query API for node introspection
- CLI tools for management

## Quick Start

```bash
cd $HAPA_TELEMETRY_NODE_ROOT
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt

# Start service
python -m hapa_telemetry_node

# Or use make
make start
make status
make test
```

## API Endpoints

### Public
- `GET /` - Dashboard UI
- `GET /health` - Health check

### Authenticated (Bearer token)
- `GET /v1/nodes` - List all discovered nodes
- `GET /v1/nodes/{node_id}` - Get node details
- `GET /v1/telemetry/{node_id}` - Get node telemetry
- `POST /v1/discovery/register` - Register a node
- `GET /v1/graph` - Get node relationship graph
- `GET /v1/capabilities` - Telemetry node capabilities

## CLI Usage

```bash
# Discovery
./hapa-telemetry discover       # Scan for nodes
./hapa-telemetry list           # List known nodes
./hapa-telemetry status <id>    # Node status

# Graph
./hapa-telemetry graph          # Show relationships
./hapa-telemetry metrics <id>   # Get metrics

# Service control
./hapa-telemetry start          # Start daemon
./hapa-telemetry stop           # Stop daemon
./hapa-telemetry test           # Run self-test
```

## Dashboard Features

- **Node Grid**: Visual cards for each discovered node
- **Health Indicators**: Real-time status (green/yellow/red)
- **Metrics Display**: CPU, memory, queue depth, task counts
- **Relationship Graph**: Interactive force-directed visualization
- **API Browser**: Explore each node's capabilities
- **Quick Actions**: Open UI, view logs, copy tokens

## Discovery Methods

1. **mDNS**: Broadcasts and listens for `_hapa-node._tcp`
2. **Port Scan**: Checks 8000-9000 for known services
3. **Registry**: Reads shared `.hapa_nodes.json`
4. **Manual**: Nodes can self-register via API

## Node Integration

For nodes to be discoverable:

### Minimal (Required)
```python
@app.get("/health")
def health():
    return {"status": "healthy"}
```

### Recommended
```python
@app.get("/capabilities")
def capabilities():
    return {
        "service_type": "your_service",
        "api_version": "1.0.0",
        "node_id": "unique_id"
    }

@app.get("/v1/telemetry")
def telemetry():
    return {
        "metrics": {
            "cpu_percent": 45.2,
            "queue_depth": 0
        }
    }
```

## Self-Test Protocol

```bash
# Run automated test
python -m hapa_telemetry_node test

# Or via make
make test
```

Tests:
1. Service starts on correct port
2. Discovery finds local nodes
3. Telemetry collection works
4. API endpoints respond
5. UI loads correctly
6. CLI commands function

## Files

```
hapa-telemetry-node/
├── hapa_telemetry_node/
│   ├── __init__.py
│   ├── __main__.py
│   ├── app.py           # FastAPI app
│   ├── discovery.py     # Node discovery engine
│   ├── collector.py     # Telemetry collector
│   ├── models.py        # Data models
│   ├── database.py      # SQLite storage
│   ├── auth.py          # Token auth
│   ├── cli.py           # CLI interface
│   └── self_test.py     # Self-test harness
├── web/
│   └── index.html       # Dashboard UI
├── tests/
│   └── test_telemetry.py
├── .node_token          # Auth token
├── telemetry.db         # SQLite database
├── requirements.txt
├── Makefile
└── README.md
```

## Environment Variables

- `HAPA_TELEMETRY_HOST` - Bind host (default: 127.0.0.1)
- `HAPA_TELEMETRY_PORT` - Port (default: 8730)
- `HAPA_TELEMETRY_TOKEN` - Auth token
- `HAPA_TELEMETRY_SCAN_INTERVAL` - Discovery interval seconds (default: 30)
- `HAPA_TELEMETRY_COLLECT_INTERVAL` - Telemetry poll seconds (default: 10)

## Dependencies

- FastAPI + Uvicorn (API server)
- SQLite (data storage)
- httpx (async HTTP client)
- zeroconf (mDNS discovery)
- click (CLI framework)

## Security

- Loopback-only by default
- Bearer token auth for `/v1/*` endpoints
- No sensitive data in telemetry
- Read-only mode option for untrusted networks

## Troubleshooting

### Nodes not discovered
- Check node is running and `/health` accessible
- Verify network connectivity
- Try manual registration

### High CPU usage
- Increase scan/collect intervals
- Reduce number of monitored nodes
- Check for network issues

## Related

- Protocol: `../protocols/TELEMETRY_PROTOCOL.md`
- Status Board: `../ecosystem/STATUS_BOARD.md`
- Ports/Auth: `../ecosystem/PORTS_AND_AUTH.md`
