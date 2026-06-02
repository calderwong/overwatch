# Check In — Hapa AG (`hapa-dev-proto`) running on Mac Studio (Silicon Nexus)

**Date:** 2026-01-02 (local)

## Status

- **Dev app (`npm run dev`)**: Running on macOS (Apple Silicon) ✅
- **Debug API (`HAPA_DEBUG_API=1`)**: Running on loopback ✅
- **Operator Reality Panel**: Automated smoke test passes ✅
- **SQLite persistence (better-sqlite3)**: Working after native rebuild ✅

## Key Findings (Root Causes + Fixes)

### 1) Native module ABI mismatch caused `ERR_DLOPEN_FAILED` (persistence never became ready)

- **Symptom**
  - Electron main process logged a native load failure and persistence stayed `not_ready`.
  - `persistence:get-stats` returned zeros and `persistence:rebuild-card-library-index` returned `persistence_not_ready`.

- **Cause**
  - `better-sqlite3` was compiled for **system Node** (ABI `141`, Node v25.x), but Electron 39 embeds **Node 22** (ABI `140`).

- **Fix**
  - Rebuild native deps for Electron using `electron-builder install-app-deps` (invokes `@electron/rebuild`).
  - Added scripts:
    - `npm run rebuild:native` → `electron-builder install-app-deps`
    - `postinstall` → `electron-builder install-app-deps` (keeps native deps aligned automatically)

### 2) Debug API token/port are now self-discoverable (no manual copy/paste)

- **Principle enforced:** if the agent can’t discover/use it, the operator can’t either.

- **Fix**
  - On Debug API startup, Electron writes a small auth file:
    - **Path (macOS):** `~/Library/Application Support/hapa-ag/hapa-debug-api.json`
    - **Contents:** `{ baseUrl, token, pid, time }`
    - **Permissions:** mode `600`

- **Result**
  - Scripts can read `baseUrl/token` without asking you to paste secrets.

## Validation Runbook (Operator-grade)

### A) Install + native rebuild

- `npm install`
  - Runs `postinstall` which rebuilds native deps for Electron.

If you ever see `ERR_DLOPEN_FAILED` mentioning `NODE_MODULE_VERSION`:

- `npm run rebuild:native`

### B) Start dev app (with Debug API)

- `HAPA_DEBUG_API=1 npm run dev`

Expected signals:

- `[Persistence] Initialized...`
- Auth file exists:
  - `~/Library/Application Support/hapa-ag/hapa-debug-api.json`
- Persistence DB exists:
  - `~/Library/Application Support/hapa-ag/persistence.db`

### C) Smoke test the Operator Console surfaces (no env vars needed)

- `node scripts/test-operator-reality-panel.mjs`

This performs:

- `/health` (no auth)
- `/v1/info`
- Navigate renderer → `#/operator`
- Wait for snapshot
- Exercise UI buttons (`Copy JSON`, `Download JSON`, `Refresh`)
- Call `persistence:rebuild-card-library-index` (IPC)

## Notes / Follow-ups

- **Recommended next hardening:** update other debug scripts (e.g. `test-card-library-paging.mjs`) to also auto-discover `hapa-debug-api.json`, to fully enforce the same “no manual token handling” rule everywhere.
