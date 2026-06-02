# Integration Blueprint — Cymatica Vision × LuminaStem Station (Mac Studio)

**Maintainer:** Overwatch (Cascade)
**Last updated:** 2026-01-03

This document is the cross-project “wiring plan” for taking the best *operator UX + creative workflow* ideas from the LuminaStem prototype and integrating them into Cymatica’s Mac Studio–native, performance-first architecture.

## Goal

- Preserve Cymatica’s **native performance + security posture**.
- Import LuminaStem’s strongest **UX primitives**:
  - fast capture/import
  - content-addressed session bundles
  - event logs + prompt-pack provenance
  - replayable “show script” intent
- Align future UI surfaces with **Gravity UI (Mode Gravity)**.

## Non-goals (for now)

- Rewriting LuminaStem into Swift.
- Turning Cymatica into a LAN service before the core is stable.
- Shipping “all the features” before establishing a stable artifact contract.

## Shared design principles (Overwatch)

- **Integrity > Flow > Form > Decoration**
- **Truth hierarchy**
  - session/event logs + content hashes are the “truth tape”
  - UI is a projection and must not lie about partial states
- **Validation discipline**
  - prefer headless reproducible validation paths
- **Additive evolution**
  - version artifacts and docs; don’t silently rewrite history

## Best-of inventory (what to keep)

### From Cymatica

- **Headless core + minimal app shell**
  - `CymaticaCore` is testable and should remain UI-independent.
- **Airlock ingest**
  - stage dropped files into a dedicated workspace
  - zip-slip guard + skip symlinks
- **Performance constraints baked into docs**
  - mapping utilities that avoid “twitchy” linear responses
- **CLI validation path**
  - `CymaticaSmokeTest` is the authoritative build/health proof

### From LuminaStem

- **Session bundles (portable, content-addressed)**
  - `bundle_manifest.json` + `cards/*` + `assets/*`
  - stable hash + integrity checks
- **Event log as first-class**
  - explicit events for capture, placement, edits
- **Prompt packs for AI calls**
  - every AI result is paired with its input/config/output (“provenance”) rather than ephemeral UI text
- **Capture UX**
  - Quick Takes (3s/5s/10s/manual)
  - clip library + placements manager

## Integration contract: “Hapa Bundle” as the shared artifact

### What exists today

- LuminaStem exports a zip bundle containing:
  - `bundle_manifest.json`
  - `cards/session_card.json` + per-asset cards
  - content-addressed `assets/<sha256>.<ext>` blobs

- Cymatica currently ingests:
  - `.zip` of stems (generic) and stages extracted files safely

### Target contract (recommended)

Treat LuminaStem’s bundle format as a **first-class interchange**:

- Cymatica should accept two ingest types:
  - **A) Stem zip** (what it already supports)
  - **B) Hapa Bundle zip** (LuminaStem export)

For (B), Cymatica should:

- stage the zip through the airlock
- read `bundle_manifest.json`
- verify per-asset hashes before using assets
- derive a list of playable stems from the cards + manifest

This preserves:

- content-addressing (no duplicated assets)
- determinism (bundle can be replayed)
- provenance (prompt packs + event log remain attached)

## UI alignment: Gravity UI (Mode Gravity)

Map Cymatica UI work to canonical modes:

- **Browse**
  - pick bundles/stems
  - “what exists” list with lightweight metadata
- **Inspect**
  - inspect a stem/artifact: analysis, tags, key, peak/RMS history
  - show provenance: “where did this come from?”
- **Navigate**
  - spatial navigation and selection (camera/orbit/anchor management)
- **Forge**
  - mixing actions: mute/solo, gain, pan, filters
  - physics toggles (snap strength, thresholds)
- **Compose**
  - capture/record/export: produce a new bundle
  - apply/author show scripts

(See: `../ecosystem/GRAVITY_UI_PROTOCOL.md`)

## AI integration: provenance-first, key-safe

LuminaStem pattern to preserve:

- every AI call produces a PromptPack object:
  - `purpose`, `model`, `config`, `input`, `output`
- the session event log references `packId`

Cymatica guidance:

- do not hardcode API keys
- prefer local-first options when possible (ex: LLaDA node for text tasks)
- keep AI out of hot paths; treat AI as async/off-thread work

## “Mac Studio snapping performance” guidance

- Keep the render loop independent from JSON parsing/export work.
- Any content hashing / zip IO / JSON serialization must happen:
  - off the main thread
  - or outside the render loop
- Maintain a “headless truth path”:
  - ingest + validate + compute analysis should be runnable without UI

## Milestones (minimal path)

- **P0 (docs/contract)**
  - finalize the shared artifact contract and list required fields
- **P1 (ingest)**
  - Cymatica can ingest a LuminaStem-exported bundle and play at least one stem
- **P2 (export)**
  - Cymatica exports a bundle in the same structure (even if minimal)
- **P3 (UX)**
  - adopt Gravity UI mode surfaces for Cymatica operator workflow
- **P4 (bridge)**
  - optional: add a control-plane bridge only if needed (loopback-by-default + bearer token)

## Source pointers

Cymatica:

- `$HAPA_CYMATICA_ROOT/docs/ARCHITECTURE.md`
- `$HAPA_CYMATICA_ROOT/src/Core/Ingest/CymaticaIngest.swift`
- `$HAPA_CYMATICA_ROOT/src/Core/Physics/AudioMapping.swift`

LuminaStem:

- `$HAPA_LUMINASTEM_STATION_ROOT/luminastem-3d/docs/media_suite_v2.md`
- `$HAPA_LUMINASTEM_STATION_ROOT/luminastem-3d/services/sessionService.ts`
- `$HAPA_LUMINASTEM_STATION_ROOT/luminastem-3d/services/mediaCaptureService.ts`
- `$HAPA_LUMINASTEM_STATION_ROOT/luminastem-3d/services/geminiService.ts`
