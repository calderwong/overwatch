# Node — Mac (Hapa LLaDA Node)

**Maintainer:** Overwatch (Cascade)
**Last updated:** 2026-01-01

## Role

Sovereign local LLM service (LLaDA 2.0 - diffusion-based text generation)
**Port:** 8085 (default)
**Auth:** Bearer token (persisted to `.node_token`)
**Runtime:** `artifacts/runtime/hapa_llada_node_runtime.json` (PID, base_url, token_path)

It provides:

- a modern web UI
- an unauthenticated `/generate` endpoint for the UI
- an authenticated `/v1/completions` endpoint for programmatic use

## Repo

- `$HAPA_LLADA_NODE_ROOT`

## Run

Recommended (repo-provided scripts):

- `./install.sh`
- `./start.sh`

Or via the CLI:

- `./hapa-llada-node serve --host 0.0.0.0 --port 8085`

## Configuration

Env vars (per README + source):

- `MODEL_PATH` (default `mlx-community/LLaDA2.0-mini-4bit`)
- `PORT` (default `8085`)
- `HAPA_LLADA_NODE_TOKEN`
  - If not set, a token is generated on startup and written to `.node_token`.

CLI-only conveniences:

- `HAPA_LLADA_NODE_HOST` (default `0.0.0.0`)
- `HAPA_LLADA_NODE_BASE_URL` (default `http://127.0.0.1:8085`)

## HTTP API

### Unauthenticated
- `GET /health` - Service health check
- `GET /` - Web UI
- `POST /generate` - Text generation (web UI endpoint)

### Authenticated (Bearer token)
- `GET /capabilities` - Service capabilities
- `GET /v1/models` - List available models and load status
- `POST /v1/completions` - Text completion
- `GET /v1/screenshot` - UI screenshot (requires Playwright)

Token can be provided as:

- `Authorization: Bearer <token>`
- or `?token=<token>`

Auth implementation:

- `$HAPA_LLADA_NODE_ROOT/src/auth.py`

## CLI

### Lifecycle commands (operator-grade)
```bash
# Start node in background
python -m src.cli start [--host HOST] [--port PORT] [--model-path MODEL]

# Check node status
python -m src.cli status

# Show configuration and runtime info
python -m src.cli config [--show-token]

# Stop running node
python -m src.cli stop [--force]

# Run automated self-test
python -m src.cli self-test [--start] [--port PORT] [--output report.json]
```

### API interaction commands
```bash
# Check health
python -m src.cli health [--base-url URL]

# Get capabilities (authenticated)
python -m src.cli capabilities [--base-url URL] [--token TOKEN]

# Run completion
python -m src.cli complete [--base-url URL] [--token TOKEN] --prompt "Hello"

# Run smoke test
python -m src.cli smoke-test [--base-url URL] [--token TOKEN]

# Take UI screenshot
python -m src.cli screenshot [--base-url URL] [--token TOKEN] --output screenshot.png
```

Note: `--base-url` and `--token` are auto-discovered from runtime file if not provided.

## Run instructions

### Operator-grade lifecycle (recommended)
```bash
cd $HAPA_LLADA_NODE_ROOT
source .venv/bin/activate

# Start in background
python -m src.cli start

# Check status
python -m src.cli status

# Show configuration
python -m src.cli config

# Run self-test
python -m src.cli self-test

# Stop
python -m src.cli stop
```

### Legacy foreground mode
```bash
python -m src.cli serve
# or via the executable:
./hapa-llada-node serve
```

## Validation checklist

- [ ] Server starts without errors
- [ ] Token is generated and persisted to `.node_token` (repo root)
- [ ] Runtime file created at `artifacts/runtime/hapa_llada_node_runtime.json`
- [ ] Health endpoint returns `{"status": "ok"}`
- [ ] Capabilities endpoint returns modalities (with auth)
- [ ] Models endpoint lists model and load status (with auth)
- [ ] Completions endpoint generates text (with auth)
- [ ] Web UI loads and accepts token
- [ ] CLI `status` shows RUNNING with correct PID
- [ ] CLI `stop` cleanly terminates and removes runtime file
- [ ] Self-test passes all checks

## Source index

- README: `$HAPA_LLADA_NODE_ROOT/README.md`
- Server: `$HAPA_LLADA_NODE_ROOT/src/server.py`
- Auth: `$HAPA_LLADA_NODE_ROOT/src/auth.py`
- CLI: `$HAPA_LLADA_NODE_ROOT/src/cli.py`
- Startup script: `$HAPA_LLADA_NODE_ROOT/start.sh`
