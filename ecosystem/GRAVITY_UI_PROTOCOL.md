# GRAVITY UI PROTOCOL (Hapa Node Ecosystem)

**Status**: Draft v0.1

**Owner**: Cascade

**Scope**: UI behavior + design-system rules for Hapa nodes (Electron + Web). First target implementation is `hapa-dev-proto`.

**Last updated**: 2026-01-03

---

## 0) What this is / isn’t

**This IS**:
- A standardized UI protocol you can apply across nodes.
- A behavior-first “Mode Gravity” system: the UI reorganizes based on user intent.
- A set of invariants (truth, accessibility, performance) and a minimal token system.

**This IS NOT**:
- A redesign mandate.
- A new dependency proposal.
- A tutorial layer.
- A modal-driven workflow.

---

## 1) Overwatch doctrine alignment

- **Integrity > Flow > Form > Decoration**
- **Truth hierarchy** (do not misrepresent partial truth):
  - Network truth (P2P / Hypercore) when applicable
  - Local query truth (SQLite / indexes)
  - UI is an *observer*, not an oracle
- **Additive updates**: prefer new versioned docs / entries over rewriting history.

---

## 2) Core principle: Mode Gravity

**Mode Gravity** is a global, visible UI state that:
- Prioritizes the surface matching the user’s intent.
- De-emphasizes non-essential panels (opacity/blur/density/locking).
- Uses **smooth transitions** to prevent disorientation.

### 2.1 Canonical modes

- **Browse**
  - Intent: scan, filter, and triage large sets.
  - Primary surface: grids/lists/search.
- **Inspect**
  - Intent: understand one entity deeply and take actions.
  - Primary surface: inspector/action hub.
- **Navigate**
  - Intent: move through a graph/space (3D nexus, lineage, systems).
  - Primary surface: spatial navigation + minimap/anchors.
- **Forge**
  - Intent: perform a ritualized creation/transform flow.
  - Primary surface: focused “forward path”, reduced distractions.
- **Compose**
  - Intent: write, edit, summarize, attach, publish.
  - Primary surface: editor + context rail.

### 2.2 Mode control rules

- **The current mode must always be visible** (indicator + label).
- **Route defaults** MAY set an initial mode, but user override must be allowed.
- Mode transitions must be reversible and non-destructive.

### 2.3 Gravity loops (subsystem subscription)

Subsystems should respond to mode changes through a single subscription point.

```ts
onUiModeChange(mode: UiMode, config: UiModeState): void;
```

Examples:

- **Nexus**: render/animate edges only in `navigate`.
- **Forge**: reduce ambient visuals and lock non-essential panels in `forge`.
- **Card Library**: reduce visible label count (data density) in `browse`.

---

## 3) Global UI Variables

Each mode controls a small set of global UI variables.

```ts
interface UiModeState {
  panelOpacity: number
  backgroundBlurPx: number
  animationSpeed: "slow" | "medium" | "sharp"
  panelLocking: "none" | "partial" | "full"
  inputDensity: "low" | "medium" | "high"
  dataDensity: "low" | "medium" | "high" | "ritual"
}

export type UiMode = "browse" | "inspect" | "navigate" | "forge" | "compose" | "lore"
```

### 3.1 Suggested baseline config (tune per node)

| Mode | panelOpacity | backgroundBlurPx | animationSpeed | panelLocking | inputDensity | dataDensity |
|---|---:|---:|---|---|---|---|
| browse | 1.0 | 0 | medium | none | medium | medium |
| inspect | 0.85 | 10 | slow | partial | low | high |
| navigate | 0.70 | 16 | sharp | none | low | low |
| forge | 0.90 | 12 | sharp | full | high | ritual |
| compose | 0.95 | 6 | medium | partial | high | high |
| lore | 0.80 | 20 | slow | partial | low | low |

**Interpretation**:
- `panelOpacity`: how “present” non-primary panels feel.
- `backgroundBlurPx`: supports focus without hiding context.
- `animationSpeed`: controls transition duration/easing.
- `panelLocking`:
  - `none`: panels free to open/close.
  - `partial`: some panels pinned/limited.
  - `full`: non-essential navigation is constrained.
- `inputDensity`: spacing, control size, and visible affordances.
- `dataDensity`: how much information is revealed (labels, badges, metadata, counts). This should coordinate with progressive reveal (§6).

---

## 4) Mode behaviors (required outcomes)

### 4.1 Browse

- **Primary**: searchable grid/list.
- **Secondary**: inspector is collapsed or low-emphasis.
- **Requirements**:
  - Virtualization for large collections.
  - Progressive tile info (see §6).
  - Fast keyboard focus for search/filter.

### 4.2 Inspect

- **Primary**: inspector becomes the action hub.
- **Secondary**: list/grid still visible for context but de-emphasized.
- **Requirements**:
  - Clear “selected entity” anchor.
  - Actions are context gated (disabled with reason, not hidden silently).
  - Inspector sections are progressive (collapse non-critical by default).

### 4.3 Navigate

- **Primary**: spatial view + navigation anchors.
- **Requirements**:
  - A visible anchor system (breadcrumbs, home target, or minimap).
  - Key navigation shortcuts do not conflict with typing.
  - Camera/transition behavior must be smooth and readable.

### 4.4 Forge

- **Primary**: forward path (inputs → manifest → result).
- **Requirements**:
  - Non-essential panels locked/hidden.
  - Prevent accidental route loss while forging.
  - Micro-feedback (progress, state transitions) without tutorials.

### 4.5 Compose

- **Primary**: editor with contextual rail.
- **Requirements**:
  - High input density support.
  - Predictable formatting + attachments.
  - Autosave / explicit save state is visible.

### 4.6 Lore

- **Primary**: low-density chronicle view.
- **Requirements**:
  - Focus on readability and typography.
  - High background blur to isolate the "story" from system noise.
  - Narrative transitions between timeline entries.

### 4.6 Affordance mapping (optional)

Each mode implies a default affordance policy. Treat this as **UI emphasis and guardrails**, not permissioning.

| Mode | Emphasize | De-emphasize |
|---|---|---|
| browse | Search, preview, pin | Mutate, forge |
| inspect | Drill-down, tag, reveal relations | Fork/clone, forge |
| navigate | Orbit, depth traverse, clustering | Edit/mutate |
| forge | Clone, diff preview, commit | Tag/search |
| compose | Assemble, export, declare | Explore/orbit |
| lore | Read, reflect, search | All inputs, telemetry |

---

## 5) Transitions (Smart Transitions)

- Mode transitions must be:
  - **Smooth** (no hard cuts for core surfaces).
  - **Short** (generally 180–420ms) unless reduced-motion.
  - **Eased** (avoid linear unless required).
- Prefer animating:
  - opacity
  - blur
  - scale (subtle)
  - transform (panel slides)
- Avoid animating:
  - layout thrash that causes jank
  - heavy box-shadows on large surfaces

### 5.1 Reduced motion is mandatory

- If `prefers-reduced-motion: reduce`:
  - disable non-essential keyframe animations
  - reduce blur
  - shorten or remove “cinematic” transitions

---

## 6) Progressive information reveal (Card tiles)

Card tiles should reveal information in layers:

- **Layer 0 (always)**: thumbnail + name/short id + type icon.
- **Layer 1 (on hover / focus)**: tier badge, key affix indicators.
- **Layer 2 (on select)**: lineage badge, status (indexed/partial), primary actions.
- **Layer 3 (inspect mode)**: rich metadata; actions move to inspector.

Rules:
- Never “teleport” layout between layers; reserve space where possible.
- Rarity/tier may control *decorative intensity* but not readability.

---

## 7) Visual typing system (required)

Every entity tile/panel should carry consistent “typing”:

- **Type**: image/video/audio/text/pet/set/extracted.
- **Tier** (rarity/quality): common → mythic.
- **State** (truth-aware): indexed / local-only / remote-only / partial / error.
- **Affixes**: transcript/summary/key-terms/wiki/loop/etc.

**Invariant**: typing must not lie. If the app does not know, it must show “unknown/partial”, not a confident badge.

---

## 8) Cognitive anchors (anti-disorientation)

Required anchors:
- **Mode indicator** (always visible)
- **Where am I?** (page/space title)
- **Back** (history back; must not destroy state)

Recommended anchors:
- Breadcrumbs / lineage trail (especially in Navigate + Inspect)
- “Home target” / reset camera / reset filters

### 8.1 Visual gravity anchors (optional)

For a mode to feel embodied (without becoming “decoration-first”):

- A stable glyph or icon per mode
- Soft tint gradients per mode (subtle)
- A single underline or highlight on the active mode tab
- Optional, opt-in confirmation tones (respect reduced-motion and mute)

---

## 9) Accessibility + power features

- Keyboard shortcuts:
  - Must be discoverable (help panel or doc page).
  - Must not trigger while typing.
  - Must include an escape hatch (`Esc` to close overlays).
- Color:
  - Avoid color-only meaning; pair with icon/text.
  - Provide colorblind-safe tier palette when feasible.
- Typography:
  - Respect OS font scaling.
  - Prefer consistent mono for telemetry and ids.

### 9.1 Escape protocol

- Universal `Esc` → `browse` (mode reset).
- If a render failure occurs: auto-reset to `browse` with a non-blocking toast.
- Agents implementing Gravity UI should include a reset check (log/telemetry) so operators can see mode thrash.

---

## 10) Performance invariants

- **Large lists**: virtualize (windowing) + progressive loading.
- **3D**: use LOD and effect toggles; degrade gracefully.
- **Blur**: avoid full-screen high-radius blur on low-end hardware.

---

## 11) Implementation constraints (Hapa ecosystem)

- Use existing stack:
  - React
  - Tailwind
  - Astro Web Components (where already used)
  - Zustand (already present)
- Prefer CSS variables + Tailwind extensions over ad-hoc hard-coded values.
- Do not introduce new dependencies unless a concrete gap cannot be filled.

---

## 12) Validation checklist (operator-grade)

- **Mode visibility**: can you always tell the mode?
- **Truth**: does UI ever imply completion when data is partial?
- **Reduced motion**: does `prefers-reduced-motion` disable non-essential motion?
- **Keyboard**: do shortcuts avoid inputs and include escape hatches?
- **Performance**: large collections remain responsive.
- **No modal popups / no tutorials / no blocking flows** (except necessary “ritual” forging states).

Tooling (for `hapa-dev-proto`):

- **Typecheck**: `npm run typecheck`
- **Unit tests**: `npm test`
- **Lint (current baseline)**: `npm run lint` currently fails repo-wide due to existing `any` / `@ts-nocheck` usage. Treat as best-effort until baseline is cleaned.

Manual smoke (for `hapa-dev-proto`):

- **Chat (Compose)**: type in inputs; confirm shortcuts don’t hijack typing; confirm mode switcher works.
- **Cards (Browse/Inspect)**: search/filter; open inspector; paging keys don’t trigger while typing.
- **Nexus (Navigate)**: open `Card3DViewer`; use search input; confirm arrows/space do not trigger while typing.
- **Forge (Forge)**: enter forging flow; confirm mode doesn’t thrash on navigation.

---

## 13) Versioning / change process

- Update this file additively when possible.
- Record decisions and debates in:
  - `$HAPA_OVERWATCH_ROOT/design-system-conversation-campfire.md`

---

## 14) Instrumentation / journaling (optional)

If the node benefits from operator-grade traceability, track and persist:

 - Mode transitions per session
 - Time spent per mode
 - Entities created/modified per mode
 - Artifacts/cards created per mode
 - Active density settings at the time of major actions (input density, data density, locking)
