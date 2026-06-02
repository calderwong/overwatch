# Check-In Protocol — Required tracking metadata (prevent drift)

**Maintainer:** Overwatch (Cascade)
**Last updated:** 2026-01-07

This protocol exists to keep check-ins searchable and reproducible as the ecosystem grows.

## Non-negotiable: required tracking fields

Every check-in at the Overwatch root (`CHECK_IN_YYYY-MM-DD_*.md`) must include:

- **Agent**
  - Agent name (stable handle, or `TEMP-<UTCSTAMP>` if not yet chosen)
  - LLM model (if used)
  - If you later choose a stable handle, record the alias mapping in your next check-in (TEMP → handle); do not rewrite old check-ins.
- **Task**
  - What was attempted
  - Timebox / scope boundary (what is explicitly out-of-scope)
- **Model** (for any ML model invoked)
  - Model IDs/paths (e.g. HF repo id)
  - Key settings that materially affect output (quantize, scheduler, steps, etc)
- **Environment**
  - OS + hardware (at least: macOS/Windows + Apple Silicon vs CUDA)
  - Key runtimes (Python/Node/Electron/Swift/etc)
  - Critical env flags (redact secrets)
- **Location**
  - Workspace paths touched
  - Service base URLs/ports/node IDs involved

**Security rule:** never record bearer tokens or API keys. If needed, record **where** the secret is sourced from (env var name / file path) but not the secret.

**Artifact rule:** do not commit generated outputs. Store artifacts under `/hapa_artifacts/<owner>/...` and record owner + absolute paths in the check-in (see `./ARTIFACT_VAULT_PROTOCOL.md`).

## Optional (recommended): Quotes from Human Pilot (HPQ)

If the Human Pilot gave a high-signal direction that materially changed your approach, capture it as an HPQ entry and link it from the check-in.

- Protocol: `./HUMAN_PILOT_QUOTES_PROTOCOL.md`
- Entries live under: `../pilot_quotes/`

## Required: Lore / Wisdom Capture

Every substantial session should conclude with a Lore entry in the **Hapa Lore Node** to preserve the system's "soul" and collaborative history.

- **Daily Progress**: Summary of what happened (<= 500 words).
- **Wisdom Nugget**: Specific realizations or principles learned.
- **Protocol**: `./LORE_PROTOCOL.md`
- **Command**: `hapa-lore record --type <TYPE> --title <TITLE> --content <CONTENT>`
- **Link**: Include the Lore ID (e.g., `LORE-20260103T170000Z`) in the check-in.

## Repo state must be recorded

For every repo touched in the session, record:

- `repo_root`
- `branch`
- `commit`
- `dirty` (yes/no, or count)
- `remote_origin` (if set)

## Minimal commands (copy/paste)

- `git -C <repo> rev-parse --show-toplevel`
- `git -C <repo> rev-parse --abbrev-ref HEAD`
- `git -C <repo> rev-parse HEAD`
- `git -C <repo> status --porcelain | wc -l`
- `git -C <repo> remote get-url origin` (optional)

## Template (copy into a new check-in)

# Check In — <TOPIC>

**Date (local):** YYYY-MM-DD HH:MM <TZ>
**Date (UTC):** YYYY-MM-DD HH:MM UTC

## Tracking

- **Agent:** <handle or TEMP-<UTCSTAMP>>
- **Agent alias (optional):** <TEMP-...> → <handle>
- **LLM Model:** <e.g. Cascade / none>
- **Task:** <what you set out to do>
- **Environment:** <OS + hardware + key runtimes>
- **Location:** <paths, hosts, ports, node IDs>

## Repo State

- **Repo:** <repo_root>
  - `branch`: <...>
  - `commit`: <...>
  - `dirty_files`: <N>
  - `remote_origin`: <... or n/a>

## Status

- **What works now:**
- **What is broken / unknown:**
- **Next actions:**

## Quotes from Human Pilot (HPQ) (optional)

- HPQ-<UTCSTAMP> — <title> (see `./ecosystem/HUMAN_PILOT_QUOTES_PROTOCOL.md`)

## Lore / Wisdom Capture (Required)

- **Lore ID**: LORE-YYYYMMDDTHHMMSSZ
- **Category**: <DAILY_PROGRESS | WISDOM_NUGGET | CANON_ENTRY>
- **Wisdom**: <1-2 sentence summary of the "nugget">

## Evidence / Validation

- **Commands run:**
  - Spot Check (required): `python3 $HAPA_OVERWATCH_ROOT/ecosystem/hapa_env_spot_check.py --project <repo_root>`
- **Expected signals:**
- **Observed signals:**
- **Artifacts produced:** <owner + absolute path(s) under `/hapa_artifacts`>
