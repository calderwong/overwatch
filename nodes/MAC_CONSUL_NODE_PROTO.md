# Node — Mac (Consul Node Proto)

**Maintainer:** Overwatch (Cascade)
**Last updated:** 2026-01-03

## Role

Consul Node Proto is a minimal, runnable **local node scaffold** (“Environment Up v0.1”) that proves:

- **Local API + UI + CLI** with feature parity
- **Self-discoverable runtime + auth** (no manual token copy/paste)
- **Warden gate** (policy + schema validation + denylist scan)
- **Heap proof harness** (Swift + Metal)
- **River loop stub** (append-only task/event logs)

It is currently an **incubator / pattern library** rather than a production Hapa node.

## Repo

- `$HAPA_CONSUL_NODE_PROTO_ROOT`

## Interfaces

- **API + UI:** loopback server (default `http://127.0.0.1:8731/`)
- **CLI:** `python3 tools/consul_node_cli.py ...`

## Auth model

- `GET /health` is public.
- `/v1/*` requires:
  - `Authorization: Bearer <token>`

Self-discovery:

- Token persisted to: `.node_token`
- Runtime persisted to: `artifacts/runtime/consul_node_runtime.json`

## Run (dev)

From the repo root:

- `make bootstrap`
- `make start`
  - UI at `http://127.0.0.1:8731/`

## Validation checklist

- `make test` (protocol proofs)
- `make smoke` (end-to-end API + UI + CLI parity)

## Source index

- Overview + operator workflow: `README.md`
- API contract: `API_CONTRACT.md`
- Self-test protocol: `SELF_TEST_PROTOCOL.md`
- Taskboard: `TASKBOARD.md`
- Warden gate: `warden/gate.py`
- Server: `tools/consul_node_server.py`
- CLI: `tools/consul_node_cli.py`
- UI: `ui/index.html`
