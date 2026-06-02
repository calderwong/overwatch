# Saga — MySpace Reborn (Top 8 Panel) — Andrej Recruiting

**Status:** DRAFT (design)

## Premise

Rebuild the *MySpace Top 8* concept as a **loopback-first, open-box-inspectable Hapa kit**.

- **Hook:** a Top 8 panel powered by the target’s GitHub following graph.
- **Substance:** each “Top 8” entry is a real, inspectable node contract (health, capabilities, self-test), not a vibe.
- **Gift:** hand Andrej a prewired kit where his Top 8 panel already works on first run.

## Why this maps to Andrej’s tweet

- **Manual over magic:** the kit is a set of explicit contracts + runbooks.
- **Composable abstraction:** the Top 8 is a capability graph (nodes you can list, inspect, route, and test).
- **Engineering-grade reliability:** end-to-end self-test emits JSON proof, not vibes.
- **Claim the boost:** one command → one panel → one truth path.

## Truth + ethics guardrails (non-negotiable)

- **Public-only inputs:** GitHub public profile/repos/following only.
- **No impersonation:** never output text that claims endorsement or authorship by anyone else.
- **No auto-outreach by default:** automation drafts; humans send.
- **Secrets discipline:** no tokens/keys in `.Overwatch`; artifacts go to `/hapa_artifacts/<owner>/...`.

---

# The Saga (Acts)

## Act 0 — The Contract

- **Outcome:** a `START.md` in the kit with:
  - exact URLs
  - how to verify (`GET /health`, `GET /capabilities`, `self-test`)
  - where tokens are sourced (local `.node_token` files)

## Act I — Summon the Eight

- **Input:** `github_username=<target>` (e.g. `karpathy`).
- **Mechanism:** GitHub API `GET /users/{username}/following`.
- **Output:** `top8_manifest.json` (stored as an artifact).

## Act II — Forge Persona Packs

For each Top-8 entry, generate a short citeable context pack:

- **Inputs:** public repos + bio + pinned readmes.
- **Output:** `persona/<handle>.md` (URLs cited).

## Act III — MySpace Reborn (Panel UI)

- **Outcome:** a single page that shows:
  - Top 8 grid
  - per-tile actions: Open / Inspect / Draft
  - visible Mode selector (browse/inspect/compose/forge/lore)

## Act IV — Expose the Eight to Hapa First

Before Andrej sees the kit:

- **Draft** outreach to each Top-8 person.
- **Offer** an opt-in “guest capsule” they can run locally to contribute an approved message.
- **Track** states in Open Tasks (optional) so the ritual is repeatable.

## Act V — The Gift (Andrej Kit)

Ship a runnable bundle that starts:

- Telemetry Node (operator + launcher)
- Top 8 Panel (the hook)
- Local LLM Node (drafting)
- (Optional) Keys Node (GitHub token / external APIs)
- (Optional) Open Tasks Node (workflow state)

## Act VI — The Ritual (automation)

A repeatable flow:

- refresh Top 8
- regenerate persona packs
- regenerate drafts
- rebuild kit
- self-test + export proof

---

# Technical blueprint (proposed)

## Node roles

- **`github-graph-node` (new):** GitHub API ingestion + caching.
- **`top8-recruiting-node` (new):** orchestrates manifest/personas/drafts/kit export.
- **`top8-panel` (UI surface):** served by recruiting node at `/`.
- **Existing:** Telemetry Node (registry/launcher), LLaDA Node (local drafting), Keys Node (optional), Open Tasks Node (optional).

## Handoff: “Andrej Top8 Kit”

- **Must be effortless:** one command to start; one page to inspect.
- **Must be inspectable:** clear URLs + verify steps; self-test report JSON.
- **Must be loopback-first:** binds `127.0.0.1` by default.

---

# Key invention: Top 8 = specialized node instances

The winky part (“specialized nodes for his Top 8”) becomes real if we treat each Top-8 entry as an **instance** of a single template node type.

- **Node type:** `top8-persona-node`
- **Instances:** `top8-persona-<handle>`
- **Config per instance:** persona pack path + verification evidence + “draft style” rules.

This keeps engineering sane (one codebase) while still producing **eight named, inspectable services** in the Telemetry grid.

## `top8-persona-node` contract (design)

- **Public:** `GET /health`
- **Authed:**
  - `GET /capabilities`
  - `GET /v1/persona`
  - `GET /v1/messages`
  - `POST /v1/draft`
  - `POST /v1/self-test`

### Capability hints (fields worth standardizing)

- `persona.handle`
- `persona.sources` (URLs + hashes where possible)
- `verification.level` (see below)
- `features`: `draft_outreach`, `guest_capsule`, `import_verified_message`

---

# “Expose them to Hapa first” (verified-message pipeline)

The goal is not to *simulate* people. The goal is to create a path where each Top-8 entry can **opt-in** to contribute a message or artifact that Andrej can verify.

## Verification levels (UI must label these clearly)

- **Level 0 — UNVERIFIED_DRAFT**
  - Produced by your system from public data.
  - Useful for *you* to draft outreach, not for claiming endorsement.

- **Level 1 — HUMAN_EDITED (operator)**
  - You edited the draft.
  - Still not from the person.

- **Level 2 — VERIFIED_URL**
  - The person publishes their message at a URL they control (e.g. a GitHub gist/repo file under their account).
  - The panel stores:
    - message content
    - the URL
    - retrieval timestamp

- **Level 3 — VERIFIED_SIGNATURE (optional)**
  - Same as Level 2, plus a cryptographic signature.
  - Only worth it if it’s easy; do not make this a requirement.

## Guest capsule (opt-in)

Send each Top-8 person a small bundle that:

- explains the project and the non-impersonation rule
- lets them generate a message *locally* (their choice of tool)
- provides a “verification path”
  - easiest: publish to a gist/repo file, then paste the URL

The output is an artifact the recruiting node can ingest and label `VERIFIED_URL`.

---

# The Andrej Kit (packaging)

Treat this as a **capsule-style handoff** (same spirit as the cultivation suite): install, validate, rollback.

## Kit contents (minimum)

- `START.md`
  - exact URLs and how to verify
- `VALIDATE.md`
  - how to run self-test and what “pass” means
- `top8_config.json`
  - target GitHub username
  - selection rule (strict-first-8 vs scored)
- `registry_seed.json` (optional)
  - node registry entries so Telemetry already knows the kit’s node types

## “One command” requirement

The kit should start from a single entrypoint that:

- starts Telemetry (or assumes it’s running)
- launches the Top8 panel + orchestrator
- (optionally) launches the 8 persona node instances

## URLs (the promise)

The `START.md` should include exact URLs (loopback-by-default), for example:

- Telemetry dashboard: `http://127.0.0.1:8730/`
  - verify: `GET http://127.0.0.1:8730/health`
- Top 8 panel: `http://127.0.0.1:<top8_port>/`
  - verify: `GET http://127.0.0.1:<top8_port>/health`
  - verify: `GET http://127.0.0.1:<top8_port>/capabilities` (token)

Tokens must be sourced from local `.node_token` files (do not paste tokens into docs).

---

# Automation runbook (operator)

## Run A — Dry run (no outreach)

- Refresh Top 8 manifest
- Generate persona packs
- Generate drafts
- Build kit
- Run self-test (emit JSON report)

## Run B — Outreach (Top 8 first)

- Generate 8 “guest capsules” (one per Top-8 entry)
- Track each as a task (optional Open Tasks)
- When a person responds with a verified URL:
  - ingest it
  - mark verification level
  - rebuild kit

## Run C — Andrej delivery

- Rebuild kit with:
  - Top 8 manifest
  - persona packs
  - any verified messages
  - self-test proof

---

# Artifact + evidence locations

Use the artifact vault:

- owner: `overwatch`
- suggested root:
  - `/hapa_artifacts/overwatch/recruiting/top8/`

Store:

- `top8_manifest.json`
- `persona/` packs
- draft outputs
- any verified-message ingests
- self-test JSON report

---

# Implementation backlog (next actions)

This is the build plan implied by the Saga.

- **1) `github-graph-node`**
  - caching + rate-limit hygiene
  - test: can fetch `following` for a known user and write a manifest

- **2) `top8-recruiting-node`**
  - endpoints for refresh/generate/kit-build/self-test
  - test: end-to-end generates persona packs + drafts and emits report

- **3) `top8-persona-node` template**
  - runs as 8 instances
  - test: each instance loads its persona pack and can draft

- **4) Top 8 panel UI**
  - shows verification levels + evidence URLs
  - shows per-node inspect view (capabilities + last self-test)

- **5) Telemetry registry integration**
  - register node types so kit appears cleanly in the launcher

---

# Open questions (you decide)

- **Do we want “Top 8” to be strictly `following` (exact), or “Top 8” = curated subset (scored)?**
- **Do we want Open Tasks integration as mandatory workflow truth, or optional convenience?**
- **Do we want external LLMs at all (Keys Node), or keep the recruiting kit fully local (LLaDA only)?**
