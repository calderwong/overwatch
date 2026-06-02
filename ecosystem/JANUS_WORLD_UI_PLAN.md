# Janus World UI Plan — Bridge Console (Admin + Telemetry + Event Tape)

**Maintainer:** Overwatch (Cascade)
**Last updated:** 2026-01-06

This document describes an operator-grade UI surface for **Hapa Janus World Node** (`hapa-janus-world-node`) that is:

- truth-safe (explicit status/errors)
- local-first (loopback defaults)
- admin-capable (commands + guardrails)
- telemetry-rich (node snapshots as *context*, world events as *truth*)

## Goals (MVP)

- **Single-page Bridge Console** served at `GET /` (no build step).
- **Connect flow**:
  - Base URL defaults to the current origin.
  - Token entry required for authed endpoints.
  - Token persisted to localStorage **only when served from loopback** (`127.0.0.1`, `localhost`, `::1`).
- **Operator HUD**:
  - `GET /health` status + `latest_seq`
  - `GET /capabilities` status
  - last refresh time + error banner
- **Event Tape** (truth plane):
  - Tail/poll `GET /v1/world/events?since=&limit=`
  - Filter by event type
  - Select an event to view full JSON
- **State Snapshot** (derived projection):
  - Poll `GET /v1/world/state`
  - Render as JSON inspector
  - Highlight `state.unhandled` as “unknown-to-projection” (truth-safe)
- **Command Composer**:
  - `POST /v1/world/commands`
  - Type + JSON payload + optional actor
  - Show response event envelope (seq/event_id)
- **Node Snapshot Ingest**:
  - `POST /v1/world/node-snapshots`
  - node_id + base_url + ok + health/capabilities payloads

## Goals (North-star)

- **Fleet Bridge View** (context plane visualization):
  - render `node_snapshots` as ships (health/caps)
  - color-coded degradation and last-update staleness
- **Formation and Camera Rig Control** (truth plane control):
  - formation editor emits `formation.set`
  - camera rig editor emits `camera.rig.set`
- **Event Tape Scrub**:
  - time/seq scrub bar
  - “diff between two seq” view
- **Command Presets**:
  - named presets with schema hints (reduces malformed payloads)
  - dry-run preview of the exact event payload before sending

## Safety / Guardrails

- UI must never pretend an authed call succeeded.
- All fetches must surface:
  - HTTP status
  - error message/body (trimmed)
  - last successful refresh timestamp
- Keep the invariant:
  - **context snapshots are not world truth**
  - events are the authoritative append-only record

## Suggested layout (Bridge Console)

- **Top HUD**: service, base_url, health/caps indicators, connect/disconnect.
- **Left rail**: quick actions (copy state JSON, clear local storage token, pause tail).
- **Main surface**:
  - Event Tape (list + detail)
  - State Snapshot (JSON)
- **Right rail**:
  - Command Composer
  - Node Snapshot Ingest

## Integration hooks (Telemetry + Hapa AG)

- **Telemetry → Janus (optional bridge):** Telemetry Node periodically pushes node snapshots into Janus via `/v1/world/node-snapshots`.
- **Hapa AG → Janus:** a 2D control surface emits `formation.set`, `camera.rig.set`, and other world commands.

## Validation checklist

- With server running:
  - `/health` succeeds without token.
  - `/capabilities` fails without token and succeeds with token.
  - Posting a command creates an event and it appears in Event Tape + derived State.
  - Posting a node snapshot updates `node_snapshots` and emits `node.snapshot.updated`.
