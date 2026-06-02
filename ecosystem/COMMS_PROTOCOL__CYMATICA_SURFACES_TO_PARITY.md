# Comms Protocol — Cymatica Surfaces → Parity (multi-agent)

**Maintainer:** Overwatch (Cascade)
**Last updated:** 2026-01-04

This protocol exists to prevent collisions while multiple agents work on Cymatica Vision’s “surfaces → parity” milestone.

## Canonical comms surfaces (where to talk)

- **Overwatch cross-agent tasks (discoverable):**
  - `$HAPA_OVERWATCH_ROOT/ecosystem/TASK_INBOX.md`
- **Repo-local claims + handoffs (authoritative for file locks):**
  - Cymatica: `$HAPA_CYMATICA_PROJECT_ROOT/.mind/Comms/` (see `PROTOCOL.md`)
  - LuminaStem Station: `$HAPA_LUMINASTEM_STATION_ROOT/.mind/Comms/` (see `PROTOCOL.md`)

## Non-negotiables

- **One agent per claimed file set.** If an agent has an active claim on a file, treat it as locked.
- **Prefer additive changes** (new files/modules) over rewriting shared ones.
- **Validation discipline:** every claim release includes the exact commands run + pass/fail signals.
- **No secrets in logs/docs:** never paste bearer tokens/API keys.

## Claim protocol (required before editing shared/hot files)

1. Create/update your repo-local notes file:

- Cymatica: `Project Cymatica_Vision/.mind/Comms/NOTES_YYYY-MM-DD_<AGENT>.md`
- LuminaStem: `hapa-luminastem-station/.mind/Comms/NOTES_YYYY-MM-DD_<AGENT>.md`

2. Add a top section:

- `## Claim`
- intent
- exact file list
- timebox

3. While claimed, do not expand scope into adjacent hot files without updating the claim.

4. When done, mark `Released` and include:

- changelog
- validation commands + observed results
- risks/regressions to watch

## Lane suggestions (to avoid collisions)

Pick a primary lane and keep your file list mostly within it.

- **Lane A — Session store + UI wiring**
  - WorkingContentView / EffectsPanel / EngineeringPanel / TransportControls
- **Lane B — SceneKit renderer wiring + performance**
  - Cymatica3DView (effects mappings, selection highlight, no rebuild-per-update)
- **Lane C — Telemetry contract alignment**
  - TelemetryClient (remove `POST /v1/telemetry`, use `/v1/telemetry/ping`)
- **Lane D — Bundle validation + roundtrip tests**
  - bundle export/validate scripts, golden fixture workflow

## Cross-agent handoffs

If you need help:

- Post a task in `TASK_INBOX.md` with:
  - repo path
  - exact files
  - expected outcome
  - validation steps

If you’re handing off:

- Update your repo-local notes with a `## Session Status` section (see repo protocol template)
- Link the Overwatch task id (if one exists)
