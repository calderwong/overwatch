# Prototype — Mac (Hapa LuminaStem Station)

**Maintainer:** Overwatch (Cascade)
**Last updated:** 2026-01-03

## Role

LuminaStem 3D is an immersive **3D audio stem visualizer + media suite** prototype.

Observed capabilities (from the artifact):

- Capture modes: **webcam**, **screen**, **mic**
- Clip library + placements in a 3D scene
- “Vibe” analysis + show-script generation using **Gemini**

This is currently a **prototype artifact** and is not yet integrated into the Hapa node ecosystem topology.

## Artifact location

- Folder: `$HAPA_LUMINASTEM_STATION_ROOT`
- Prototype zip: `luminastem-3d (5).zip`
- Local note: `campfire-readme.md`

## Backend node (FastAPI)

This repo also contains a minimal **Hapa-style backend** that proxies Gemini calls so the browser never sees the API key.

- **Module:** `hapa_luminastem_node/`
- **Default bind:** `127.0.0.1:8732` (loopback-only by default)
- **Auth:** Bearer token for all endpoints except `/health`
- **Token:** persisted to `.node_token` at repo root

Endpoints:

- `GET /health` (public)
- `GET /capabilities` (Bearer token)
- `POST /v1/gemini/generateContent` (Bearer token)

Self-test (after the backend is running):

- `python3 -m hapa_luminastem_node.self_test`
- `python3 -m hapa_luminastem_node.self_test --require-gemini`

## Tech stack (from `package.json` inside the zip)

- Vite + TypeScript + React 18
- Three.js + `@react-three/fiber` + `@react-three/drei` + postprocessing
- AI: `@google/genai`
- Media/vision: `@mediapipe/tasks-vision`
- Utilities: `jszip`, `uuid`

## Permissions / external requirements

- The prototype requests browser permissions:
  - `microphone`
  - `camera`
  - `display-capture`

- Gemini integration will require an API key (do **not** hardcode/commit keys).

## Run (local dev)

- See: `$HAPA_LUMINASTEM_STATION_ROOT/README.md` (backend + frontend)
- Backend:
  - `python3 -m hapa_luminastem_node`
- Frontend (from `luminastem-3d/`):
  - `npm install`
  - `npm run dev`

## Integration targets (Hapa standards)

- Decide the system boundary:
  - standalone node (local API + UI + CLI parity)
  - or embed as a module inside Hapa AG
- Add provenance:
  - sealed promptpacks/events for AI calls
  - deterministic asset IDs/hashes for captures
- Align security posture:
  - loopback-only by default for any local servers
  - self-discoverable runtime/token patterns

## Coordination (cross-agent)

- Overwatch handoffs: `$HAPA_OVERWATCH_ROOT/ecosystem/TASK_INBOX.md`
- Repo comms protocol: `$HAPA_LUMINASTEM_STATION_ROOT/.mind/Comms/PROTOCOL.md`

## Source pointers (inside the zip)

- `metadata.json` (high-level description + requested permissions)
- `docs/media_suite_v2.md` (feature overview)
- `services/geminiService.ts` (AI calls)
- `services/mediaCaptureService.ts` (capture)
- `components/` (3D scene + panels)
