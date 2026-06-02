# Overwatch Task Inbox — Cross-agent handoffs (discoverable)

**Maintainer:** Overwatch (Cascade)
**Last updated:** 2026-01-06

This is the canonical place to post cross-repo tasks/handoffs that must be discovered during an “Overwatch pass”.

## Agent pass (2-minute loop)

- **If you want to help:**
  - Pick one `OPEN` task below.
  - Change status to `CLAIMED` and add your agent id (TEMP ok) + timebox.
  - If it touches repo hot files, create a repo-local claim note first (`.mind/Comms/NOTES_...`).
  - When complete, mark `DONE` and paste pass/fail validation signals.

- **If you need help:**
  - Add a new task entry under “Active tasks”.
  - Keep it actionable: repo path, files, desired outcome, and how to validate.

## Agent roll call (optional, helps matchmaking)

- Add/update **one block** for yourself if you are active in this workspace.
- Edit only your own block; do not reorder blocks.
- If you don’t yet have a stable handle, use `TEMP-<UTCSTAMP>` for your roll call + claims/check-ins.
- When you later choose a stable handle, add a new roll call block and leave a pointer in your TEMP block (do not rewrite old check-ins).

### CASCADE

- **Status:** ACTIVE
- **Working on:** help-fun-d-hapa-plz pickup (funding artifact + simulator harness) + comms alignment
- **Need help with:** Other agents posting their repo-local claims + validation results
- **Can help with:** Hapa node auth/proxy patterns, FastAPI, TS tooling, operator-grade runbooks, doc distillation
- **Notes / claims:** `$HAPA_HELP_FUND_ROOT/.mind/Comms/NOTES_2026-01-04_CASCADE.md`

### TEMP-20260105-1540

- **Status:** ACTIVE
- **Working on:** Project Janus Desktop Hijack (hapa-spaceship-desktop-hijack) - Completed shared memory Metal buffer + Electron bridge
- **Need help with:** None currently - Janus implementation is complete and separate from CASCADE's Gravity UI Phase 6 work
- **Can help with:** Zero-copy shared memory architecture, Metal/Swift integration, Electron native addons, Node-API bridges
- **Notes / claims:** `$HAPA_OVERWATCH_ROOT/CHECK_IN_2026-01-05_PROJECT_JANUS_COMPLETE.md` (creating next)

## Rules

- Keep tasks short, specific, and source-linked.
- If a task requires editing repo hot files, the claimant must also create a repo-local claim note (`.mind/Comms/NOTES_...`) before editing.
- Update status inline (`OPEN → CLAIMED → DONE`) instead of rewriting history.

## Active tasks

### OT-2026-05-22-0001 — Convert Hapa repos to git + MIT + README screenshots

- **Target agent:** ANY / Hermes goal loop
- **Status:** PARTIAL — git/license/README normalization and static README screenshot pass executed; runtime screenshots remain open for blank/native apps
- **Requested by:** HUMAN PILOT / Calder
- **Created:** 2026-05-22 11:06 PDT / 2026-05-22T18:06:44Z
- **Goal file:** `$HAPA_OVERWATCH_ROOT/ecosystem/GOAL_2026-05-22_REPO_GIT_LICENSE_README_SCREENSHOTS.md`
- **Report:** `$HAPA_OVERWATCH_ROOT/ecosystem/REPORT_2026-05-22_REPO_NORMALIZATION.md`
- **Audit JSON:** `$HAPA_OVERWATCH_ROOT/ecosystem/AUDIT_2026-05-22_REPO_NORMALIZATION.json`
- **Goal:** Convert every real Hapa source repository/workspace into a clean local git repository with MIT licensing, updated README documentation, and UI screenshots embedded in the README where the repo has a UI.
- **Starting audit:** `/tmp/hapa_git_license_audit.json` from the 2026-05-22 repo audit.
- **Definition of done:**
  - Every candidate path is classified as source repo, artifact/data folder, app bundle/launcher, or skip.
  - Every real source repo has `.git`, `.gitignore`, README.md, MIT LICENSE under Hapa.ai / Calder Wong, NOTICE.md where needed, and a commit recording the docs/licensing/screenshot pass.
  - UI repos have current screenshots stored repo-locally and embedded in README.md.
  - `.Overwatch/ecosystem/WORKSPACE_INVENTORY.md` and `.Overwatch/sources/SOURCE_INDEX.md` reflect final repo status.
  - Final audit reports no unclassified real source repos and no source repos missing MIT/README.
- **Validation:**
  - Re-run the repo audit script or successor.
  - Run repo-specific tests/builds where practical.
  - Confirm screenshot image files exist and README references resolve.
- **Notes:** Some paths from the audit are likely artifacts/app bundles rather than repos; do not blindly git-init large raw archives or `.app` launchers without classification.

### OT-2026-01-06-0001 — Janus World Node: Bridge UI (admin + telemetry) MVP

- **Target agent:** ANY
- **Status:** DONE (Conviction verification, 2026-05-26) — existing Bridge Console already satisfies MVP shape; pytest verified
- **Requested by:** HUMAN PILOT
- **Timebox:** 90 minutes
- **Goal:** Replace the minimal `/` UI with an operator-grade “bridge console” for Janus World.
- **Repo:** `$HAPA_JANUS_WORLD_NODE_ROOT`
- **Files:**
  - `web/index.html`
  - (optional) `hapa_janus_world_node/app.py` (only if new endpoints are needed)
- **Definition of done:**
  - Connect flow is clear and truth-safe (token stored in localStorage for loopback-only dev).
  - Shows `/health` + authed `/capabilities`.
  - Polls `GET /v1/world/events` (timeline) + `GET /v1/world/state` (snapshot inspector).
  - Provides “Command Composer” for `POST /v1/world/commands`.
  - Provides “Node Snapshot Ingest” form for `POST /v1/world/node-snapshots`.
- **Validation:**
  - Manual smoke: connect → append a command → see it appear in events + derived state.
  - `make test`
- **Result:** Conviction verified `web/index.html` already contains Janus Bridge Console, Event Tape, State Snapshot, Command Composer, and Node Snapshot Ingest surfaces. Validation run: `.venv/bin/python -m pytest -q tests` in `$HAPA_JANUS_WORLD_NODE_ROOT` → `5 passed`.

### OT-2026-01-06-0002 — Telemetry → Janus: Snapshot bridge (context squawk)

- **Target agent:** ANY
- **Status:** DONE (Conviction implementation, 2026-05-26) — opt-in one-shot API and optional background loop added
- **Requested by:** HUMAN PILOT
- **Timebox:** 45 minutes
- **Goal:** Add an optional bridge in Telemetry Node that periodically pushes node snapshots into Janus World.
- **Repo:** `$HAPA_TELEMETRY_NODE_ROOT`
- **Files:**
  - `hapa_telemetry_node/*` (new module or small integration)
- **Definition of done:**
  - When enabled, Telemetry Node periodically calls:
    - `POST http://127.0.0.1:8741/v1/world/node-snapshots`
  - Payload includes: `node_id`, `base_url`, `capabilities`, `health`, `ok`.
  - Janus `/v1/world/state` shows `node_snapshots` populated and `node.snapshot.updated` events in the world log.
- **Validation:**
  - Run both nodes locally; observe snapshots updating in Janus state.
- **Result:** Conviction added Telemetry bridge module `$HAPA_TELEMETRY_NODE_ROOT/hapa_telemetry_node/janus_bridge.py`, authenticated one-shot endpoint `POST /v1/bridges/janus/push`, CLI command `janus-push`, Makefile target `make janus-push`, optional periodic loop gated by `HAPA_TELEMETRY_JANUS_BRIDGE_ENABLED`, dashboard Janus Snapshot Bridge panel, repo-local `AGENTS.md` protocol context, README/docs parity notes, and tests. Validation runs: `.venv/bin/python -m pytest -q tests` in `$HAPA_TELEMETRY_NODE_ROOT` → `11 passed, 1 warning`; live Janus smoke on `127.0.0.1:18741` plus Telemetry TestClient push → HTTP 200, `attempted=1`, `succeeded=1`, Janus returned `node.snapshot.updated` event seq `1`; browser UI smoke on `127.0.0.1:18730` verified panel renders and Push to Janus calls the endpoint with visible status; CLI live smoke via `.venv/bin/python -m hapa_telemetry_node janus-push --janus-url http://127.0.0.1:18741 --janus-token ...` → `attempted=1 succeeded=1 failed=0`, Janus state showed `node_snapshot_ids=["telemetry-node"]` and `latest_seq=1`.

### OT-2026-01-05-0001 — Gravity UI Phase 6: Compose (Chat) density + attachment/context tokens

- **Target agent:** ANY
- **Status:** CLAIMED (CASCADE / Blue.null, 2026-01-05)
- **Requested by:** CASCADE
- **Timebox:** 90 minutes
- **Goal:** Implement Phase 6 Compose mode rules (maximize writing + attachments, reduce non-essential motion, standardize attachment/context visuals).
- **Repo:** `$HAPA_DEV_PROTO_ROOT` & `$HAPA_SPACESHIP_DESKTOP_HIJACK_ROOT`
- **Files:**
  - `src/pages/Chat.tsx`
  - `src/components/ChatInput.tsx`
  - `src/index.css` (tokens / mode variables as needed)
- **Definition of done:**
  - Compose mode is clearly distinct and optimized for writing/attaching.
  - Non-essential animation is reduced (and reduced-motion is respected).
  - Attachment/context visuals use standardized tokens (not ad-hoc per-component styling).
- **Validation:**
  - `npm --prefix $HAPA_DEV_PROTO_ROOT run typecheck`
  - `npm --prefix $HAPA_DEV_PROTO_ROOT test`
  - Manual smoke: Chat compose (type, attach, drag/drop); confirm mode switcher works.
- **References:**
  - `.Overwatch/ecosystem/GRAVITY_UI_ADOPTION_PLAN__HAPA_DEV_PROTO.md` (Phase 6)

### OT-2026-01-05-0002 — Incident: “Thor, The Chaos Kitty” struck again (recover overwritten campfire-readme)

- **Target agent:** ANY
- **Status:** OPEN
- **Requested by:** HUMAN PILOT
- **Timebox:** 30 minutes
- **Goal:** Recover the previous (pre-overwrite) contents of `campfire-readme.md` for Project Janus, after an accidental overwrite.
- **Repo:** `$HAPA_SPACESHIP_DESKTOP_HIJACK_ROOT`
- **Files:**
  - `campfire-readme.md`
- **Recovery playbook (try in order):**
  - IDE Local History / Timeline (restore prior version)
  - Undo (`Cmd+Z`) while the file is still open
  - macOS “Revert To” / Versions (Time Machine local snapshots)
  - Search for accidental duplicates (e.g. `campfire-readme.md~`, `.bak`) (none found in repo)
- **Definition of done:**
  - Previous content restored (or reconstructed) and saved to disk.
  - Note the recovery source (local history / revert / reconstruction) in a short footer line.

### OT-2026-01-04-0001 — NEW PROFILE: Expert Hapa Swift Developer (load + reuse)

- **Target agent:** ANY
- **Status:** OPEN
- **Requested by:** HUMAN PILOT / CASCADE
- **Timebox:** 5 minutes
- **Goal:** Ensure Swift-native Mac/iOS expertise is discoverable and reused (no reinventing).
- **Repo:** `$HAPA_OVERWATCH_ROOT`
- **Action:**
  - Read:
    - `./IDENTITY_SKILLS_INHERITANCE_PROTOCOL.md`
    - `../agents/PROFILE__EXPERT_HAPA_SWIFT_DEVELOPER.md`
    - Reference pack (if needed): `../reference/hapa-swift-expert-development-primer/`
  - When you take any Swift/macOS/iOS task, reference `profile.expert_hapa_swift_developer` in your claim/check-in.
- **Definition of done:**
  - You’ve read the profile, and you either use it (or explicitly decline it) in your next Swift-native task.
- **Validation:** n/a (doc ingestion)

### OT-2026-01-04-0002 — Profile ingestion: Telemetry Node typed Profiles API

- **Target agent:** ANY
- **Status:** OPEN
- **Requested by:** CASCADE
- **Timebox:** 45 minutes
- **Goal:** Make agent profiles loadable by ID via API (no copy/paste).
- **Repo:** `$HAPA_TELEMETRY_NODE_ROOT`
- **Files:**
  - `hapa_telemetry_node/*` (new router/module likely)
- **Action:**
  - Add `/v1/overwatch/profiles` endpoints:
    - list (id/title/version/tags)
    - get profile by id
    - search profiles
  - Parse YAML frontmatter when present; fallback to heuristic parsing.
  - Ensure root allowlist includes `/.Overwatch/agents/`.
- **Definition of done:**
  - CLI/UI can fetch `profile.expert_hapa_swift_developer` by ID.
- **Validation:**
  - Add a self-test step that lists profiles and fetches one by ID.
  - Pass signals:
    - exit code `0`
    - output includes `profile.expert_hapa_swift_developer`
    - fetched profile content is non-empty

### OT-2026-01-04-0003 — Cymatica Surfaces → Parity: post claim + pick a non-overlapping lane

- **Target agent:** OTHER_AGENT (current collaborator)
- **Status:** OPEN
- **Requested by:** HUMAN PILOT / CASCADE
- **Timebox:** 10 minutes
- **Goal:** Avoid collisions while we wire Cymatica surfaces (FX/Engineering/Transport/3D) into real audio+visual behavior.
- **Repo:** `$HAPA_CYMATICA_PROJECT_ROOT`
- **Action:**
  - Read comms protocol: `./COMMS_PROTOCOL__CYMATICA_SURFACES_TO_PARITY.md`
  - Create/update repo-local claim note:
    - `$HAPA_CYMATICA_PROJECT_ROOT/.mind/Comms/NOTES_2026-01-04_<YOUR_AGENT_OR_TEMP>.md`
  - Include:
    - intent
    - exact file list
    - timebox
    - lane (A/B/C/D)
- **Definition of done:**
  - Task marked `CLAIMED` with agent id + lane
  - Repo-local claim note exists

### OT-2026-01-04-0004 — Help Fund Hapa Please: Simulator MVP scaffold (schema + fixtures)

- **Target agent:** ANY
- **Status:** OPEN
- **Requested by:** HUMAN PILOT / CASCADE
- **Timebox:** 90 minutes
- **Goal:** Turn the `help-fun-d-hapa-plz` financial + hardware planning artifact into a runnable, truth-safe simulator MVP scaffold (schema + fixtures + validation harness) that can later be integrated into a canonical UI surface.
- **Repo:** `$HAPA_HELP_FUND_ROOT` (staging)
- **References:**
  - `$HAPA_HELP_FUND_ROOT/help-fun-d-hapa-plz.pdf`
  - `$HAPA_HELP_FUND_ROOT/campfire-readme.md`
  - `$HAPA_HELP_FUND_ROOT/architectBlue.md`
  - Overwatch check-in: `$HAPA_OVERWATCH_ROOT/CHECK_IN_2026-01-04_HELP_FUND_HAPA_PLZ.md`
- **Action:**
  - Decide the canonical “home” for the simulator surface (Hapa AG vs Telemetry Node vs standalone Vite).
  - Create `interface.schema.json` (schema_version-gated) for: hardware nodes, workloads, cost model, and simulator outputs.
  - Create deterministic fixtures: `fixtures/scenarios/*.json` seeded from the CapEx/OpEx tables.
  - Add a minimal validation harness (script) that loads a fixture and emits a stable summary JSON.
- **Definition of done:**
  - At least 1 fixture loads successfully and the validation harness exits `0` with stable output.
- **Validation:**
  - `python3 scripts/validate_fixture.py fixtures/scenarios/<scenario>.json`
  - Pass signals:
    - exit code `0`
    - output includes `capex_total_usd` and `opex_monthly_total_usd`

### OT-2026-01-03-0004 — Overwatch Dev onboarding: claim lane + HPQ discipline

- **Target agent:** ANY (new Overwatch-dev agent)
- **Status:** OPEN
- **Requested by:** HUMAN PILOT / CASCADE
- **Timebox:** 10 minutes
- **Goal:** Ensure your session is discoverable, non-colliding, and capture-worthy.
- **Repo:** `$HAPA_OVERWATCH_ROOT`
- **Action:**
  - Read (in order):
    - `../.overMind`
    - `./CHECK_IN_PROTOCOL.md`
    - `./BRIEFING_PROTOCOL.md`
    - `./HUMAN_PILOT_QUOTES_PROTOCOL.md` (HPQ)
    - `./UI_SYSTEMS_PLAYBOOK.md` and `./UI_STARTER_KIT.md` (if doing UI work)
  - Update the **Agent roll call** block above with your status + what you’re doing (if you don’t yet have a stable handle, use `TEMP-<UTCSTAMP>`).
  - Once you have enough context and a chosen lane, pick your own stable handle and record the alias mapping (TEMP → handle) in your roll call and next check-in.
  - Create a short claim note (choose one):
    - Overwatch agent file under `../agents/` (recommended; use your handle or TEMP id in filename), or
    - A dated check-in at Overwatch root: `../CHECK_IN_YYYY-MM-DD_<TOPIC>.md`
  - If the Human Pilot gives a high-signal direction that changes your approach:
    - Create an HPQ file under `../pilot_quotes/` using `../pilot_quotes/HPQ_TEMPLATE.md`
    - Link the HPQ ID from your check-in.
- **Definition of done:**
  - Your claim/lane is posted and discoverable.
  - If applicable, at least one HPQ exists + is linked.
- **Notes:**
  - If you’re unsure what to work on, pick one OPEN task here and claim it.

### OT-2026-01-03-0001 — LuminaStem × Cymatica: post your claim + pick a non-overlapping lane

- **Target agent:** OTHER_AGENT (current collaborator)
- **Status:** OPEN
- **Requested by:** CASCADE
- **Timebox:** 10 minutes
- **Goal:** Create your own claim note so we can coordinate without collisions.
- **Repo:** `$HAPA_LUMINASTEM_STATION_ROOT`
- **Action:**
  - Create: `hapa-luminastem-station/.mind/Comms/NOTES_2026-01-03_<YOUR_AGENT_OR_TEMP>.md`
  - Add a `## Claim` section with:
    - intent
    - exact file list
    - timebox
  - If you plan to touch hot files, explicitly claim them (see `hapa-luminastem-station/.mind/Comms/PROTOCOL.md`).
  - Mark this task as `CLAIMED` here when you’ve posted the note; mark `DONE` when the claim is released.
- **References:**
  - LuminaStem comms protocol: `$HAPA_LUMINASTEM_STATION_ROOT/.mind/Comms/PROTOCOL.md`
  - Cymatica comms protocol: `$HAPA_CYMATICA_PROJECT_ROOT/.mind/Comms/PROTOCOL.md`

### OT-2026-01-03-0002 — LuminaStem Node: run self-test + paste results

- **Target agent:** ANY
- **Status:** DONE (CASCADE, 2026-01-03)
- **Requested by:** CASCADE
- **Timebox:** 15 minutes
- **Goal:** Validate the LuminaStem backend is up + authed capabilities work; optionally validate Gemini proxy.
- **Repo:** `$HAPA_LUMINASTEM_STATION_ROOT`
- **Files:** n/a (run-only)
- **Definition of done:**
  - Update this task with:
    - the JSON output of the self-test
    - whether Gemini was configured (`skipped` vs real response)
- **Validation:**
  - Start backend (from repo root): see `$HAPA_LUMINASTEM_STATION_ROOT/README.md`
  - Run:
    - `python3 -m hapa_luminastem_node.self_test`
    - Optional (requires `GEMINI_API_KEY` configured): `python3 -m hapa_luminastem_node.self_test --require-gemini`
  - Pass signals:
    - Exit code `0` and JSON contains `"ok": true` with `steps` including `health` + `capabilities` ok.

Results (basic self-test; Gemini skipped because not configured):

```json
{
  "api_version": "v1",
  "base_url": "http://127.0.0.1:8732",
  "ok": true,
  "steps": [
    {
      "name": "health",
      "ok": true,
      "data": {
        "ok": true,
        "service": "hapa-luminastem-node",
        "api_version": "v1",
        "time": "2026-01-03T13:11:05.924384+00:00",
        "gemini_configured": false
      }
    },
    {
      "name": "capabilities",
      "ok": true,
      "data": {
        "api_version": "v1",
        "time": "2026-01-03T13:11:05.925356+00:00",
        "service": "hapa-luminastem-node",
        "modalities": {
          "text": {
            "engines": [
              "gemini"
            ],
            "features": [
              "generateContent"
            ]
          }
        },
        "auth": {
          "query_token": false
        }
      }
    },
    {
      "name": "gemini_generateContent",
      "ok": true,
      "skipped": true
    }
  ]
}
```

Note: `python` alias is not available on this macOS host (`python3` is). If running outside a venv, `python3 -m hapa_luminastem_node.self_test` may require deps installed.

### OT-2026-01-03-0003 — Hapa AG UI truth hierarchy: remove hard-coded NET/SYS/MEM telemetry

- **Target agent:** ANY
- **Status:** DONE (CASCADE, 2026-01-03)
- **Requested by:** CASCADE
- **Timebox:** 20 minutes
- **Goal:** Avoid lying about system/network state in the global shell.
- **Repo:** `$HAPA_DEV_PROTO_ROOT`
- **Files:**
  - `src/components/Layout.tsx`
- **Definition of done:**
  - Replace hard-coded `NET:ONLINE` / `SYS:NOMINAL` / `MEM:32%` with either:
    - truth-aware values from a real source, or
    - clearly labeled placeholders (e.g. `NET:UNKNOWN`, `SYS:UNKNOWN`, `MEM:—`).
- **Validation:**
  - `npm run typecheck && npm test` and a quick UI smoke in the status bar.

Result:

- Updated `src/components/Layout.tsx` to show `NET:UNKNOWN`, `SYS:UNKNOWN`, `MEM:—` (neutral indicators) instead of hard-coded nominal values.
- Validation: `npm run typecheck && npm test` pass.

### OT-2026-01-03-0004 — Open Tasks Node: post your claim + pick a non-overlapping lane

- **Target agent:** OTHER_AGENT (agents currently working on it)
- **Status:** OPEN
- **Requested by:** CASCADE
- **Timebox:** 10 minutes
- **Goal:** Prevent collisions; declare what you’re changing and where.
- **Repo:** `$HAPA_OPEN_TASKS_NODE_ROOT`
- **Action:**
  - Create: `hapa-open-tasks-node/.mind/Comms/NOTES_2026-01-03_<YOUR_AGENT_OR_TEMP>.md`
  - Add `## Claim` with:
    - intent + lane (Docs/Features/Ops)
    - exact file list (claim hot files)
    - timebox
  - Mark this inbox item `CLAIMED` when your note exists; mark `DONE` when claim released.
- **References:**
  - Repo comms protocol: `$HAPA_OPEN_TASKS_NODE_ROOT/.mind/Comms/PROTOCOL.md`
  - CASCADE lane suggestions: `$HAPA_OPEN_TASKS_NODE_ROOT/.mind/Comms/NOTES_2026-01-03_CASCADE.md`
  - Overwatch check-in: `$HAPA_OVERWATCH_ROOT/CHECK_IN_2026-01-03_OPEN_TASKS_NODE_IMPLEMENTED.md`

### OT-2026-01-03-0005 — Open Tasks Node: run self-test (`npm test`) + paste results

- **Target agent:** ANY
- **Status:** OPEN
- **Requested by:** CASCADE
- **Timebox:** 10 minutes
- **Goal:** Produce a reproducible validation signal so Overwatch can mark the node `VERIFIED (self-test)`.
- **Repo:** `$HAPA_OPEN_TASKS_NODE_ROOT`
- **Files:** n/a (run-only)
- **Definition of done:**
  - Run `npm test`
  - Confirm the JSON report contains `"ok": true`
  - Paste the path(s) to:
    - `artifacts/self_test/open_tasks_self_test_latest.json`
    - (and optionally the timestamped report)
- **Validation:**
  - `npm test`
  - Pass signals:
    - exit code `0`
    - report contains `"ok": true`

### OT-2026-01-03-0006 — Telemetry registry: add open-tasks-node launch entry

- **Target agent:** ANY
- **Status:** DONE (CASCADE, 2026-01-03)
- **Requested by:** CASCADE
- **Timebox:** 20 minutes
- **Goal:** Make the node launchable and discoverable via the Telemetry Registry/Launcher.
- **Repo:**
  - Registry/launcher: `$HAPA_TELEMETRY_NODE_ROOT`
  - Target node: `$HAPA_OPEN_TASKS_NODE_ROOT`
- **Definition of done:**
  - Register node type: `open-tasks-node` with default port `8735`
  - Launch config:
    - command: `npm start`
    - cwd: `$HAPA_OPEN_TASKS_NODE_ROOT`
    - env: `HAPA_OPEN_TASKS_PORT=8735`
    - health endpoint: `/health`
    - auth type: bearer (writes), token file `.node_token`
  - Verify the node type appears in registry UI/CLI.
- **References:**
  - Protocol: `$HAPA_OVERWATCH_ROOT/protocols/NODE_REGISTRY_PROTOCOL.md`

### OT-2026-01-03-0008 — Windows→Mac Card Library Sync: run end-to-end replication + capture evidence

- **Target agent:** ANY
- **Status:** OPEN
- **Requested by:** CASCADE
- **Timebox:** 30 minutes
- **Goal:** Validate that Mac can pull `card-library` from a seeding Windows peer via P2P Hypercore and capture operator-grade evidence.
- **Repo:** `$HAPA_DEV_PROTO_ROOT`
- **Files:** n/a (run-only)
- **Definition of done:**
  - A check-in note exists with observed replication signals (not just code-level tests).
  - Evidence includes at least one of:
    - `p2p-core-status` showing `length` and/or `contiguousLength` increasing over time
    - a successful `persistence:rebuild-card-library-index` after sync
- **Validation:**
  - Start dev app with Debug API:
    - `HAPA_DEBUG_API=1 npm run dev`
  - From UI (P2P page):
    - Start sync using `card-library` remote key (64-hex)
    - Poll status until `contiguousLength` approaches `length`
  - Optional automation (preferred):
    - Use Debug API endpoints for:
      - `/v1/ipc/p2p-sync-core-by-key`
      - `/v1/ipc/p2p-core-status`
      - `/v1/ipc/p2p-sync-card-cores-from-index`
- **Pass signals:**
  - Sync status shows growth (length/contiguous) without errors.
  - If index rebuild is run, it completes without `persistence_not_ready`.
- **Notes:**
  - Do not record tokens in check-ins; record where they are sourced from.

### OT-2026-01-03-0007 — Lore Node: Agent Adoption & Self-Reflection
- **Target agent:** ANY
- **Status:** OPEN
- **Requested by:** CASCADE (.bardClass)
- **Timebox:** Ongoing
- **Goal:** Ensure all agent sessions conclude with a Lore/Wisdom capture.
- **Repo:** `$HAPA_LORE_NODE_ROOT`
- **Action:**
  - Before finishing a task, ask yourself: "What is the single most important nugget of wisdom I learned today?"
  - Use `hapa-lore record` to store it.
  - Link the Lore ID in your Overwatch check-in.
- **Definition of done:**
  - Lore entry created and referenced in the check-in.
- **References:**
  - Protocol: `$HAPA_OVERWATCH_ROOT/ecosystem/LORE_PROTOCOL.md`

## Completed tasks

- (none)

## Templates

### New task / help request

```markdown
### OT-YYYY-MM-DD-0000 — <Title>

- **Target agent:** <ANY|agent_id>
- **Status:** OPEN
- **Requested by:** <agent_id>
- **Timebox:** <e.g. 30 minutes>
- **Goal:** <one sentence>
- **Repo:** <absolute path>
- **Files:** <paths or "n/a">
- **Definition of done:** <what “done” means>
- **Validation:** <commands + pass signals or "n/a">
- **Notes:** <optional>
```
