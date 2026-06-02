# Hapa Anvil Node — Card Standardization / Forge (UI + API + CLI)

**Maintainer:** Overwatch (Cascade)
**Repository:** `$HAPA_ANVIL_NODE_ROOT`
**Default port:** 8738

The **Hapa Anvil Node** is a loopback-first service for bringing cards **up to standard**:

- Define a **Standard** (requirements template)
- Select a set of cards
- **Evaluate** gaps against the standard
- **Forge** fixes (dry-run preview or apply)
- Emit artifacts (forge results) under the artifact vault

## Port & Auth

- **Host:** `127.0.0.1` (loopback-only by default)
- **Port:** `8738`
- **Auth model:**
  - Public:
    - `GET /` (UI)
    - `GET /health`
  - Bearer token required:
    - `GET /capabilities`
    - all `/v1/*` endpoints

Token workflow:

- **Token file:** `<repo>/.node_token` (auto-generated if missing)
- **Header:** `Authorization: Bearer <token>`
- **Query-token auth:** disabled by default
  - Enable with `HAPA_ANVIL_NODE_ALLOW_QUERY_TOKEN=1` (or `HAPA_ANVIL_ALLOW_QUERY_TOKEN=1`)

## Storage

Default storage is local and gitignored:

- **Storage dir:** `<repo>/data/` (override `HAPA_ANVIL_NODE_STORAGE_DIR`)
- **SQLite DB:** `<storage>/hapa_anvil_node.sqlite3` (override `HAPA_ANVIL_NODE_DB_PATH`)

## HTTP API (v1)

- `GET /health`
- `GET /capabilities` (auth)
- `GET /v1/standards` (auth)
- `GET /v1/standards/{standard_id}` (auth)
- `PUT /v1/standards/{standard_id}` (auth)
- `DELETE /v1/standards/{standard_id}` (auth)
- `GET /v1/cards?limit=<n>` (auth)
- `GET /v1/cards/{card_id}` (auth)
- `POST /v1/cards` (auth)
- `PUT /v1/cards/{card_id}` (auth)
- `DELETE /v1/cards/{card_id}` (auth)
- `POST /v1/evaluations` (auth)
- `POST /v1/forge` (auth)
  - When `apply=true`, the node updates cards and writes `forge_result.json` into the artifact vault.

## Runbook

### Start (foreground)

From repo root:

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python -m hapa_anvil_node start
```

### Start/stop/status (CLI)

From repo root:

```bash
./hapa-anvil start --daemon
./hapa-anvil status
./hapa-anvil stop
```

## Validation

### Self-test

From repo root:

```bash
python -m hapa_anvil_node self-test
# or:
python -m hapa_anvil_node.self_test
# or:
./hapa-anvil self-test
```

## Source index

- App: `$HAPA_ANVIL_NODE_ROOT/hapa_anvil_node/app.py`
- Config: `$HAPA_ANVIL_NODE_ROOT/hapa_anvil_node/config.py`
- Auth: `$HAPA_ANVIL_NODE_ROOT/hapa_anvil_node/auth.py`
- Store: `$HAPA_ANVIL_NODE_ROOT/hapa_anvil_node/store.py`
- Logic: `$HAPA_ANVIL_NODE_ROOT/hapa_anvil_node/logic.py`
- Artifact paths: `$HAPA_ANVIL_NODE_ROOT/hapa_anvil_node/artifact_paths.py`
- CLI: `$HAPA_ANVIL_NODE_ROOT/hapa_anvil_node/cli.py`
- Self-test: `$HAPA_ANVIL_NODE_ROOT/hapa_anvil_node/self_test.py`
- UI: `$HAPA_ANVIL_NODE_ROOT/web/index.html`
