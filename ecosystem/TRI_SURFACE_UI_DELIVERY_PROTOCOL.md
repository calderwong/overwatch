# Tri-Surface UI Delivery Protocol — Capsule + Telemetry Command Center + Hapa AG

**Maintainer:** Overwatch (Cascade)
**Last updated:** 2026-01-05
**Status:** Draft v0.1

This protocol defines how we deliver the *same feature* across **three UI surfaces** without drifting into three separate products.

The core idea:

- **One feature spine (truth + determinism) → many surfaces (views)**

---

## 0) Why this exists

Hapa already has multiple UI surface types that are each useful:

- **Hapa AG (Electron)**: primary operator surface (dense workflows + daily driving).
- **Telemetry Node dashboard (“Command Center”)**: operator/admin console for monitoring + Overwatch bridge.
- **Capsules (Vite zip)**: portable, file:// compatible UI artifacts for handoffs, demos, and offline usage.

Without a protocol, a “3-surface option” becomes:

- 3 divergent implementations
- 3 incompatible fixtures
- 3 separate truth models

This doc standardizes the “do it once” approach.

---

## 1) Non‑negotiables (Overwatch doctrine)

- **Integrity > Flow > Form > Decoration**
- **Truth hierarchy**
  - Network truth (Hypercore/P2P) when applicable
  - Local durable truth (SQLite / append-only logs)
  - UI is an observer, not an oracle
- **No silent partial states**
  - If unknown: show `UNKNOWN` / `PARTIAL` explicitly
- **Reduced motion is mandatory**
  - Respect `prefers-reduced-motion: reduce`
- **Security posture**
  - Loopback-by-default for services
  - Tokens treated as passwords
  - No secrets in repos/docs

References:

- `./UI_SYSTEMS_PLAYBOOK.md`
- `./UI_STARTER_KIT.md`
- `./GRAVITY_UI_PROTOCOL.md`
- `./BRIEFING_PROTOCOL.md`
- `./TEST_CARD_DECK.md`
- `./ARTIFACT_VAULT_PROTOCOL.md`
- `./PORTS_AND_AUTH.md`

---

## 2) Definitions

### 2.1 Feature spine

The **feature spine** is the *only* place allowed to define:

- the canonical **contract** (schemas / types)
- deterministic **fixtures**
- a runnable **validation harness** that produces stable output

Surfaces must **consume** the spine, not reinvent it.

### 2.2 Surface adapters

A **surface adapter** is a UI implementation that:

- renders the feature
- optionally calls node APIs
- must remain compatible with the spine contract + fixtures

### 2.3 “Three surfaces”

- **Surface A — Capsule**
  - Portable Vite app zip (`file://` compatible)
  - Best for demos/handoffs and offline-first verification
- **Surface B — Telemetry Command Center**
  - Web dashboard served by Telemetry Node
  - Best for operator-grade monitoring, discovery, and Overwatch bridge workflows
- **Surface C — Hapa AG**
  - Primary operator surface (Electron)
  - Best for daily driving workflows and deep integration with Card Library truth

---

## 3) Where the spine lives

**Rule:** each tri-surface feature chooses a canonical “spine repo” (or package) that stores:

- contract(s)
- fixture(s)
- harness

Recommended locations:

- For early-stage prototyping: a staging repo (example: `help-fun-d-hapa-plz`).
- For long-lived reuse: a shared package in the Cultivation Suite monorepo (`pulse-node-proto-dev/hapa-cultivation-suite/packages/*`).

The spine must be:

- runnable without network access (fixtures + harness)
- versioned (semantic versioning)
- referenced by each surface adapter via:
  - vendoring (temporary), or
  - package import / git submodule (preferred)

---

## 4) Contract + fixtures: minimum standard

### 4.1 Contract versioning

Every spine contract must declare:

- `contract_version` (semver string)
- a stable `feature_id` (string)

If the contract is a JSON Schema, it should include:

- `$schema`
- `$id`

### 4.2 Fixtures

Fixtures are inputs to the harness and UI. Every fixture must declare:

- `fixture_id`
- `contract_version` (the contract it conforms to)
- `generated_at` (UTC ISO timestamp)

### 4.3 Harness

The harness must:

- load a fixture
- emit a deterministic summary JSON
- exit `0` on success
- exit non-zero on validation failure

The harness output becomes the **golden reference** for surface parity.

---

## 5) Surface parity rules

### 5.0 Node-app documentation and README viewer gate

Every active Hapa node app surface is also a teaching surface. In addition to feature parity, the primary UI must include a `Docs`, `README`, `Protocol`, or `Help` view that renders the repo `README.md` and, where present, local docs such as `docs/API.md`, `docs/CLI.md`, `docs/UI.md`, and `docs/FEATURE_PARITY.md`.

Requirements:

- README/Markdown viewer is reachable from the primary shell/navigation.
- Rendered docs show source/provenance and last-loaded state.
- Raw Markdown access is available where safe.
- Markdown is sanitized; arbitrary scripts/HTML must not execute.
- Missing docs are labeled `DOCS MISSING` or `DOCS UNKNOWN`, never hidden as a blank panel.
- A node app is not protocol-complete until API, CLI, UI, and README viewer smoke checks are recorded.

See `./HAPA_NODE_APP_STANDARDS.md` for the full active standard.

### 5.1 Surface must report its spine

Each surface adapter must display (and ideally export):

- `feature_id`
- `contract_version`
- `fixture_id` (when running in fixture mode)

### 5.2 UI behavior invariants

Each surface must:

- avoid lying status labels (show `UNKNOWN` when unknown)
- provide an escape hatch (`Esc` closes overlays / cancels interactions)
- respect reduced motion

### 5.3 Surface‑specific allowed differences

Differences are allowed in **Form**, not in **Function**:

- Capsule can simplify navigation and skip deep integrations.
- Telemetry CC can bias toward observability and node discovery.
- Hapa AG can add deep workflow integration (Card Library / forging).

But the core outputs for the same fixture must match the harness-derived truth.

---

## 6) Validation gates (how we know it’s real)

### Gate 0 — Spine integrity (required)

- Run the harness on at least one fixture.
- Record pass signals in a check-in or test card.

### Gate 1 — Capsule parity (when a capsule surface exists)

- Capsule builds to a zip.
- Zip runs offline (file://) and can load the same fixture.
- Capsule produces the same summary output (or a provable subset).

### Gate 2 — Telemetry CC parity (when Telemetry surface exists)

- Telemetry Node serves the UI.
- The Telemetry UI can load the fixture and report the contract versions.
- If Telemetry calls live nodes, it must remain truth-safe and observable.

### Gate 3 — Hapa AG parity (when AG surface exists)

- AG integration compiles/tests.
- AG UI can load fixture mode and/or live mode.
- AG reports contract versions and does not misrepresent truth.

### How to record

When any gate is passed:

- Add/update a test card in `./TEST_CARD_DECK.md`
- For significant milestones: write a dated check-in (see `./BRIEFING_PROTOCOL.md`)
- Store generated outputs under `/hapa_artifacts/<owner>/...` (see `./ARTIFACT_VAULT_PROTOCOL.md`)

---

## 7) Collaboration protocol (multi-agent)

- Use Overwatch cross-agent coordination:
  - `./TASK_INBOX.md`
- Use repo-local claims and avoid collisions:
  - `.mind/Comms/PROTOCOL.md` + `NOTES_YYYY-MM-DD_<AGENT>.md`

Lane suggestions (recommended):

- **Lane A — Spine** (contract/fixtures/harness)
- **Lane B — Capsule adapter**
- **Lane C — Telemetry CC adapter**
- **Lane D — Hapa AG adapter**

---

## 8) Blaze-the-trail: pilot candidate

Recommended first pilot:

- `help-fun-d-hapa-plz` simulator spine

Why:

- already has a canonical fixture payload (`interface.schema.json`)
- already has a runnable harness (`tools/sim_fixture_summary.py`)

Trail plan:

1) Promote the simulator spine into “Gate 0” quality:
   - split *contract* vs *fixture payload* (optional but recommended)
   - add 1–3 deterministic fixtures
   - commit a stable golden output JSON for at least one fixture

2) Create a capsule adapter (Gate 1) that:
   - loads a fixture
   - renders nodes/workloads/queue/economy
   - displays contract/fixture ids

3) Create a Telemetry CC adapter (Gate 2) that:
   - renders the simulator as an operator module
   - optionally links to Overwatch tasks/check-ins

4) Create a Hapa AG adapter (Gate 3) that:
   - exposes the simulator as a page/tool
   - keeps the same truth + tokens + reduced-motion discipline

---

## 9) References

- UI selection:
  - `./UI_SYSTEMS_PLAYBOOK.md`
  - `./UI_STARTER_KIT.md`
- UI behavior protocol:
  - `./GRAVITY_UI_PROTOCOL.md`
- Validation + reporting:
  - `./BRIEFING_PROTOCOL.md`
  - `./TEST_CARD_DECK.md`
- Artifacts:
  - `./ARTIFACT_VAULT_PROTOCOL.md`
- Ports/auth:
  - `./PORTS_AND_AUTH.md`
