# Hapa Node App Standards

**Status:** Active standard
**Last updated:** 2026-05-26
**Maintainer:** Overwatch / Hapa protocol agents

This standard applies to every Hapa node app, station, registry, viewer, and local-first service unless a repo documents a deliberate exception.

Core doctrine remains:

1. Integrity — do not lie about capability, data, auth, provenance, or status.
2. Flow — every working path should be discoverable and runnable without hidden tribal knowledge.
3. Form — keep contracts, docs, CLI, API, and UI coherent.
4. Decoration — Hapa/Astro/Gravity polish comes after truth and parity.

## 1. Required documentation contract

Every Hapa node app must carry human and AI-agent context in the repo itself.

Minimum repo docs:

- `README.md`
  - Purpose: what the node/app does and why it exists in Hapa.
  - Current status: working, partial, scaffold, archived, or experimental; do not overclaim.
  - Inputs: files, folders, local services, env vars, APIs, databases, media, wiki sources.
  - Outputs: generated files, DB rows, API responses, UI artifacts, wiki pages, reports, media.
  - Interfaces: CLI commands, API endpoints, UI workflows, launchers, ports, tokens.
  - Quickstart: install, start, smoke-test, stop/restart.
  - Verification: exact commands and expected pass signals.
  - Related Hapa nodes: upstream/downstream repos, wiki pages, registry records, telemetry nodes.
  - Operating contract: what future agents must preserve.
- `AGENTS.md` or an equivalent clearly labeled AI-agent section in `README.md`
  - Source-of-truth files and data flows.
  - Safe edit boundaries.
  - Known pitfalls and caveats.
  - Verification gates before claiming success.
- Optional but encouraged docs:
  - `docs/API.md`
  - `docs/CLI.md`
  - `docs/UI.md`
  - `docs/ARCHITECTURE.md`
  - `docs/PROTOCOL.md`
  - `docs/FEATURE_PARITY.md`

## 2. UI / CLI / API parity contract

A Hapa node app is not up to protocol standard unless its core capabilities are exposed through all applicable surfaces:

- API: loopback-first service endpoints, normally public `/health`, protected `/capabilities` and `/v1/*` unless explicitly documented otherwise.
- CLI: scriptable commands that exercise the same canonical feature spine as the API/UI.
- UI: Hapa/Astro/Gravity operator surface for human discovery, control, status, and verification.

Parity rule:

- One canonical feature spine defines schemas, validation, storage, and deterministic behavior.
- API, CLI, and UI are adapters over that spine.
- A feature listed as complete must have a parity row showing API command/endpoint, CLI command, UI workflow, auth requirements, and verification evidence.
- If a surface is intentionally missing, the repo must mark the feature as partial and explain why.

Minimum parity matrix columns:

| Capability | API | CLI | UI | Data source | Auth | Verification | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |

Statuses must use truth-safe language:

- `verified`
- `partial`
- `scaffold`
- `blocked`
- `unknown`
- `deprecated`

## 3. README / Markdown viewer in every UI

New active standard: every Hapa node app UI must include a built-in Markdown documentation reader so first-time users and future agents can understand the app from inside the app.

Required behavior:

- UI must expose a clearly labeled entry point such as `Docs`, `README`, `Protocol`, or `Help` from the primary shell/navigation.
- The docs view must render the repo `README.md` at minimum.
- The docs view should also list local docs such as `docs/API.md`, `docs/CLI.md`, `docs/UI.md`, `docs/FEATURE_PARITY.md`, and relevant protocol files when present.
- The UI must show source/provenance for each rendered document: repo path or relative path, last loaded timestamp, and whether the file is bundled, served from API, or live-read from disk.
- Raw Markdown access must remain available through a copy/open/raw link when safe.
- The renderer must not execute arbitrary HTML/scripts from Markdown. Sanitize or render a safe Markdown subset.
- If docs are not available, the UI must show `DOCS UNKNOWN` / `DOCS MISSING`, not a blank panel.

Recommended implementation patterns:

- Web/Electron/React: expose an API route or IPC method such as `GET /v1/docs` and `GET /v1/docs/{id}` that returns sanitized/escaped Markdown metadata and body; render with `react-markdown`, `markdown-it` in safe mode, or a project-local Markdown viewer component.
- Static/capsule apps: bundle a generated `public/docs-index.json` plus the Markdown files, or generate a static HTML docs panel at build time.
- Python/FastAPI nodes: serve docs from a constrained allowlist, never arbitrary path input.
- SwiftUI/native shells: show README through a local Markdown/WebView reader backed by allowlisted files.

## 4. Required verification gates

Before reporting a Hapa node app as protocol-compliant, run or document:

1. README/doc coverage check.
2. API health/capabilities check.
3. CLI smoke check.
4. UI smoke check.
5. Docs/Markdown viewer smoke check:
   - docs entry point visible in the app shell;
   - README renders non-empty content;
   - raw/source path is visible;
   - missing-doc state is truth-labeled;
   - browser/Electron console has no docs-viewer errors when feasible.
6. Feature parity matrix has no unmarked missing surfaces.

## 5. Exceptions

Exceptions are allowed only when truthful and explicit:

- Archive/raw wiki folders do not need API/CLI/UI parity, but should still document how they are consumed.
- Libraries/packages may replace UI with examples/storybook/docs site, but must say they are libraries rather than node apps.
- Production run folders may be records rather than live apps, but must say so.
- External upstream forks may be marked as adapted/not-yet-Hapaized.

Any exception should appear in the README and in the current audit/report.
