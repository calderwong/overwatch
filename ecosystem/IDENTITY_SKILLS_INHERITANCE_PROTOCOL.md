# Identity/Skills Inheritance Protocol — Agent Profiles

**Maintainer:** Overwatch (Cascade)
**Last updated:** 2026-01-04
**Version:** 0.1.0

This protocol standardizes how we define, store, and reuse **agent identities and skillsets** as *portable, inheritable profiles*.

The goal is to make “expert agents” (like a Swift specialist) **discoverable** and **loadable** across Hapa surfaces (UI/CLI/API) without copy/paste or folklore.

## Core concepts

### Profile

A **profile** is a stable, named skill bundle.

- Intended to be re-used across sessions
- Must be truthful about what it can and cannot guarantee
- Must include validation guidance (how to prove a claim)

### Overlay

An **overlay** is a profile fragment that scopes skills to a specific project/repo.

Examples:

- “Swift Expert + Cymatica Vision overlay” (SwiftPM targets + local project conventions)
- “Swift Expert + macOS app notarization overlay”

### Session identity

A **session identity** is a short-lived “who I am right now” note (usually in a repo comms note or Overwatch check-in). It references one or more profiles and declares a scope boundary.

## File locations and naming

### Canonical locations

- Profiles:
  - `/.Overwatch/agents/PROFILE__<NAME>.md`
- Overlays (optional):
  - `/.Overwatch/agents/OVERLAY__<PROJECT>__<NAME>.md`
- Reference bundles (inputs, raw dumps, PDFs):
  - `/.Overwatch/reference/<topic>/...`

### Naming rules

- Filenames are **stable identifiers**; treat them as import paths.
- Prefer `PROFILE__EXPERT_<DOMAIN>_<ROLE>.md`.

## Profile metadata (recommended)

Profiles should include a small machine-readable block at the top (YAML frontmatter is recommended but not required):

```yaml
---
id: profile.expert_hapa_swift_developer
version: 0.1.0
status: draft
platforms:
  - macos
  - ios
inherited_from: []
source_refs:
  - ../reference/hapa-swift-expert-development-primer/hapa-swift-expert-load0067.pdf
---
```

## Inheritance rules (how profiles compose)

A session identity can “inherit” multiple profiles.

**Composition order (recommended):**

1. Overwatch invariants (truth hierarchy, integrity discipline)
   - Source: `/.Overwatch/.overMind`
2. One primary expert profile (e.g. Swift expert)
3. Zero or more overlays (project-specific)
4. Task brief (objective + constraints + definition of done)

**Conflict resolution:**

- **Constraints always win.** If any profile says “do not do X”, don’t do X.
- Overlays can narrow scope or add project-specific commands.
- If two profiles disagree, prefer the one with:
  - explicit validation steps
  - closer domain relevance
  - more recent “last updated”

## Required sections in a profile

Every `PROFILE__*.md` must include:

- **Identity + scope**
  - what this profile optimizes for
  - what is out-of-scope
- **Capabilities**
  - what it can do (as statements)
  - what it cannot promise
- **Operating loop**
  - plan/implement/validate/report discipline
- **Validation**
  - build/test commands
  - pass/fail signals
  - profiling guidance (if performance claims are made)
- **Truth discipline**
  - how it avoids hallucinating about platform/tooling
- **Source pointers**
  - where this knowledge came from (Overwatch references, repo paths)

## Discoverability requirements

When you add a new profile:

- Update `/.Overwatch/ecosystem/TASK_INBOX.md` with a short “new wisdom available” item so other agents see it during the 2-minute pass.
- Add a pointer in `/.Overwatch/README.md` (recommended).
- If the profile is used for a real delivery, reference it from:
  - the repo-local claim note (`docs/.mind/Comms/NOTES_...`), and/or
  - an Overwatch check-in (`/.Overwatch/CHECK_IN_YYYY-MM-DD_*.md`).

## Security constraints

- Never embed tokens, API keys, signing certs, or private provisioning profiles.
- If a workflow depends on secrets, reference only:
  - the env var name, or
  - the file path where the secret is sourced from.

## Hapa system ingestion plan (prototype)

This section is the plan to ingest profiles into Hapa surfaces.

### Phase 0 (now): Overwatch-native storage + search

- Store profiles under `/.Overwatch/agents/`.
- Ensure at least one comms ping exists (Task Inbox item) so agents rediscover it.
- Telemetry Node “Overwatch Search” should find these files by path/content.

**Validation signal:**

- Searching “Swift Developer profile” in Overwatch search returns the profile file.

### Phase 1: Structured profile API (Telemetry Node)

- Add `/v1/overwatch/profiles` endpoints to Telemetry Node:
  - list profiles (id, title, version, tags)
  - get profile content
  - search profiles
- Parse YAML frontmatter when present; otherwise fallback to heuristics.

**Validation signal:**

- Telemetry node self-test includes a step that lists profiles and fetches one by id.

### Phase 2: Runtime consumption (LLaDA + Operator UI)

- Add a way to load a profile by id (no copy/paste) into:
  - LLaDA Node system prompt assembly, and/or
  - Operator UI task composer

Recommended wiring:

- Operator UI calls Telemetry Node `/v1/overwatch/profiles/{id}`
- Operator UI passes the resolved content to the model as the “profile/system” layer

**Validation signal:**

- A reproducible “profile injection” test card that proves the profile text was included in the prompt (via echoed debug mode or logged prompt hash, without leaking secrets).

### Phase 3: Portable export (Cultivation Suite)

- Add a `hapa-port` export format for profiles (JSON) so they can travel as a capsule/handoff artifact.

**Validation signal:**

- `hapa-port export` produces a `profile.*.json` artifact and `hapa-port validate` passes.
