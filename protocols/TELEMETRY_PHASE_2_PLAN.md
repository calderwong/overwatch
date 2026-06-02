# Telemetry Node Phase 2 Enhancement Plan

**Author**: CASCADE
**Date**: 2026-01-03
**Status**: ACTIVE
**Objective**: Drastically increase telemetry richness and upgrade UI to Hapa Protocol standards

## Current State Assessment

### Issues Identified
1. **Health data not displaying** - Collection happens but UI doesn't properly show it
2. **Limited telemetry** - Only basic health/status/capabilities
3. **Basic UI** - Functional but not Hapa-standard design
4. **Missing metrics** - No queue status, performance metrics, resource usage
5. **No historical data** - Only current snapshot, no trends

## Phase 2 Architecture

### 1. Enhanced Telemetry Collection

#### Core Metrics (all nodes)
```json
{
  "system": {
    "cpu_percent": 45.2,
    "memory_mb": 2048,
    "memory_percent": 12.5,
    "disk_gb": 150.3,
    "disk_percent": 35.0,
    "uptime_seconds": 86400,
    "process_count": 5
  },
  "network": {
    "requests_per_minute": 120,
    "avg_response_ms": 45,
    "error_rate": 0.02,
    "active_connections": 5
  },
  "health": {
    "status": "healthy",
    "checks": {
      "database": "ok",
      "filesystem": "ok",
      "dependencies": "ok"
    },
    "last_error": null
  }
}
```

#### Service-Specific Metrics

**Media Nodes**
- Queue depth (running/pending/completed)
- Generation rate (images/minute)
- Model load status
- VRAM usage
- Asset storage size

**LLM Nodes**
- Token throughput
- Context window usage
- Model temperature/params
- Request latency p50/p95/p99

**Hub Nodes**
- Connected nodes
- Request routing stats
- Load balancing metrics

### 2. UI Upgrade - Hapa Protocol Standards

#### Design System
- **Theme**: Cyber-Arcane aesthetic (dark glass panels, neon accents)
- **Typography**: Inter UI + JetBrains Mono
- **Colors**: Deep purple/blue with green health, amber warning, red critical
- **Layout**: Modular glass panels with subtle animations

#### Core Components

**Node Cards** - Rich telemetry display
```
┌─────────────────────────────┐
│ Media Node 01      [●] ONLINE│
├─────────────────────────────┤
│ ▸ Health      ████████░░ 85% │
│ ▸ CPU         ████░░░░░░ 42% │
│ ▸ Memory      ██████░░░░ 67% │
│ ▸ Queue       12 running     │
│ ▸ Throughput  8.3 img/min    │
├─────────────────────────────┤
│ [View] [Logs] [Control]      │
└─────────────────────────────┘
```

**Global Status Bar**
- System health score
- Total nodes/active/warning/critical
- Global queue depth
- Network throughput

**Time Series Graphs**
- 24h rolling metrics
- Zoomable/pannable
- Multi-node overlay comparison

### 3. Implementation Phases

#### Phase 2A: Fix Health Display & Core Telemetry
1. Fix health data flow from collector → API → UI
2. Add system resource collection (CPU/mem/disk)
3. Add network metrics collection
4. Store time-series data in SQLite
5. Add /v1/telemetry/history endpoint

#### Phase 2B: Service-Specific Telemetry
1. Detect node type from capabilities
2. Add specialized collectors per type
3. Queue monitoring for media/LLM nodes
4. Hub routing stats collection

#### Phase 2C: UI Overhaul
1. Implement Hapa design system CSS
2. Create rich node cards with live metrics
3. Add time-series graphs (Chart.js)
4. Implement global status bar
5. Add dark glass-panel aesthetic

#### Phase 2D: Advanced Features
1. Alerting thresholds
2. Node control actions (restart/stop via launcher)
3. Log aggregation view
4. Performance profiling mode

## Success Criteria

- [ ] All nodes show rich health metrics
- [ ] Historical data viewable (24h window)
- [ ] UI matches Hapa Protocol aesthetic
- [ ] Sub-second metric updates
- [ ] Service-specific metrics visible
- [ ] 90%+ telemetry coverage of running nodes

## Timeline

- **Phase 2A**: Immediate (fix health + core metrics)
- **Phase 2B**: Day 1 (service metrics)
- **Phase 2C**: Day 2 (UI overhaul)
- **Phase 2D**: Future (advanced features)

## Integration Points

- Leverage existing `/v1/queue` endpoints on media nodes
- Use `/v1/system` if available, fallback to psutil
- Query `/v1/telemetry` on nodes that support it
- Registry integration for node metadata
