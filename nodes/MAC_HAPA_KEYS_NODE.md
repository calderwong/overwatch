# Hapa Keys Node — Local Key Vault (UI + API + CLI)

**Maintainer:** Overwatch (Cascade)
**Repository:** `$HAPA_KEYS_NODE_ROOT`
**Default port:** 8733

The **Hapa Keys Node** is a loopback-first key management service for storing and retrieving API keys used by other local nodes/tools.

## Port & Auth

- **Host:** `127.0.0.1` (loopback-only by default)
- **Port:** `8733`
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
  - enable with `HAPA_KEYS_NODE_ALLOW_QUERY_TOKEN=1`

## Storage

Default storage is local and gitignored:

- **Storage dir:** `<repo>/data/` (override `HAPA_KEYS_NODE_STORAGE_DIR`)
- **SQLite DB:** `<storage>/hapa_keys_node.sqlite3` (override `HAPA_KEYS_NODE_DB_PATH`)

## HTTP API (v1)

- `GET /health`
- `GET /capabilities` (auth)
- `GET /v1/keys` (auth)
- `GET /v1/keys/{service}` (auth)
- `GET /v1/keys/{service}/value` (auth)
- `PUT /v1/keys/{service}` (auth)
- `DELETE /v1/keys/{service}` (auth)

Notes:

- Supports env-var fallbacks for common services (Gemini/OpenAI/etc) when a key is not stored.

## Runbook

### Start (foreground)

From repo root:

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python -m hapa_keys_node start
```

### Start/stop/status (CLI)

From repo root:

```bash
./hapa-keys start
./hapa-keys start --daemon
./hapa-keys status
./hapa-keys stop
```

## Validation

### Self-test

From repo root:

```bash
python -m hapa_keys_node self-test
# or:
python -m hapa_keys_node.self_test
# or:
./hapa-keys self-test
```

## Source index

- App: `$HAPA_KEYS_NODE_ROOT/hapa_keys_node/app.py`
- Config: `$HAPA_KEYS_NODE_ROOT/hapa_keys_node/config.py`
- Auth: `$HAPA_KEYS_NODE_ROOT/hapa_keys_node/auth.py`
- Store: `$HAPA_KEYS_NODE_ROOT/hapa_keys_node/store.py`
- CLI: `$HAPA_KEYS_NODE_ROOT/hapa_keys_node/cli.py`
- Self-test: `$HAPA_KEYS_NODE_ROOT/hapa_keys_node/self_test.py`
- UI: `$HAPA_KEYS_NODE_ROOT/web/index.html`
