# GRAVITY UI ADOPTION PLAN — HAPA DEV PROTO (Design Doc + Implementation Plan)

**Status**: Draft v0.1

**Owner**: Cascade

**Primary target**: `$HAPA_DEV_PROTO_ROOT`

**Protocol**: `$HAPA_OVERWATCH_ROOT/ecosystem/GRAVITY_UI_PROTOCOL.md`

**Audit**: `$HAPA_OVERWATCH_ROOT/ecosystem/HAPA_DEV_PROTO_UI_AUDIT__GRAVITY_UI.md`

**Last updated**: 2026-01-05

---

## 0.1 Implementation status (2026-01-05)

- Global `UiMode` store is implemented with persistence and “user override wins” semantics.
- `Layout` applies `data-ui-mode` + mode CSS variables and exposes a mode switcher.
- Global CSS consumes `--hapa-bg-blur-px` and `--hapa-anim-ms` for backdrop blur transitions.
- Nexus 3D keyboard shortcuts are typing-safe.
- Forge now enforces `panelLocking=full` semantics (navigation locked + non-essential surfaces dimmed; escape hatch preserved).

Validation tooling (`hapa-dev-proto`):

- `npm run typecheck`
- `npm test`
- `npm run lint` currently fails repo-wide due to existing baseline issues (not specific to Gravity work).

## 0) Goal statement

Adopt a standardized “Mode Gravity” design-system protocol across the Hapa node ecosystem by implementing it first in `hapa-dev-proto`, then rolling the pattern out to other nodes.

The adoption must be:
- **Incremental**
- **Reversible**
- **Truth-respecting** (never misrepresent partial state)
- **Non-blocking** (no tutorial layers, no modal-driven flows)

---

## 1) Non-goals / constraints

- No layout redesign.
- No new dependencies unless strictly required.
- No modal popups as the primary interaction pattern.
- No tutorial overlays.
- No blocking flows (except necessary “ritual lock” while forging, and even then provide escape hatches).

---

## 2) Current state (brief)

`hapa-dev-proto` already has strong surfaces:
- **Browse**: Card Library + `VirtualCardGrid` virtualization + progressive reveal.
- **Inspect**: Rich inspector panel exists in Card Library.
- **Navigate**: 3D Nexus (`Card3DViewer`) with camera transitions.
- **Forge**: “Hapa’s Forge” already behaves like a ritual flow.
- **Compose**: Chat supports attachments and dense work.

Primary missing element: **a global, standardized `UiMode` state with mode-driven variables**.

---

## 3) Proposed architecture (minimal, compatible with existing stack)

## 3.1 Global UiMode model

Introduce a single global model (see protocol):
- `UiMode`: `browse | inspect | navigate | forge | compose`
- `MODE_CONFIG`: maps mode → `UiModeState` (opacity/blur/speed/locking/density)

Implementation options (choose one, do not mix):
- **Option A (recommended)**: Zustand store (`zustand` is already in deps and used in `viewer3DStore`).
- **Option B**: React context provider.

## 3.2 Layout integration

Add two global UI elements to `Layout`:
- **Mode indicator** (always visible)
- **Mode switcher** (manual override)

Placement guidance:
- Use the existing global status bar region (non-modal) or the bottom dock.

## 3.3 Styling strategy (no new deps)

- Apply mode variables as CSS variables at the app shell level:
  - `--hapa-panel-opacity`
  - `--hapa-bg-blur-px`
  - `--hapa-anim-ms`
  - `--hapa-input-density`
  - `--hapa-panel-locking`

- Use either:
  - a `data-ui-mode="browse"` attribute on the root shell, or
  - a mode class (e.g. `ui-mode-browse`).

This keeps Tailwind usage intact while enabling global re-weighting.

## 3.4 Reduced motion strategy

Centralize reduced motion detection (`prefers-reduced-motion`) and expose:
- a boolean `reducedMotion`
- optional `motionLevel` enum (normal/reduced)

Then gate:
- tier shimmer animations
- large blur overlays
- 3D post-processing intensity

---

## 4) Mode defaults + mapping (initial policy)

Route defaults (non-destructive):
- `/cards` → `browse`
- `/nexus` → `navigate`
- `/forge` → `forge`
- `/` (Chat) → `compose`

Heuristic nudges (optional, after baseline is stable):
- Card Library:
  - when a card is selected and inspector is open → `inspect`
  - when selection cleared → back to `browse`
- Nexus:
  - when focused card is set → optionally shift toward `inspect` *within* navigate (or keep navigate and let inspector be a sub-surface)

**Invariant**: user override must win.

---

## 5) Phased implementation plan (hapa-dev-proto)

## Phase 0 — Baseline + safety rails

- Add doc references in repo (link to Overwatch protocol + audit).
- Identify hot files for the change (claiming discipline if multiple agents).

Exit criteria:
- No code changes yet; plan accepted.

## Phase 1 — Introduce global mode state + indicator

- Implement `UiMode` store/provider.
- Add a visible mode indicator to `Layout`.
- Add manual mode switcher (non-modal).
- Persist mode (optional) via localStorage.

Exit criteria:
- Mode is always visible and user-switchable.

## Phase 2 — Apply mode variables to Layout shell

- Apply `panelOpacity/backgroundBlurPx/animationSpeed/inputDensity/panelLocking` to:
  - sidebar
  - global status bar
  - page container surfaces
- Ensure transitions are smooth and respect reduced-motion.

Exit criteria:
- Switching modes visibly re-weights the shell without breaking navigation.

## Phase 3 — Card Library (Browse/Inspect)

- Bind Card Library behaviors to modes:
  - Browse: grid primary, inspector minimized
  - Inspect: inspector primary, grid de-emphasized
- Tie `VirtualCardGrid` reveal speed to `animationSpeed`.
- Introduce truth-aware tile state (if data supports it) without lying.

Exit criteria:
- Mode switching changes emphasis predictably; grid remains performant.

## Phase 4 — Nexus (Navigate)

- Make keyboard shortcuts typing-safe.
- Tie camera transition speed / UI opacity to `animationSpeed/panelOpacity`.
- Add a minimal anchor system:
  - reset/home target
  - breadcrumb or lineage hint

Exit criteria:
- Navigate mode feels “calm” and predictable, and does not hijack typing.

## Phase 5 — Forge (Forge)

- Apply `panelLocking=full` semantics:
  - reduce accidental route loss
  - dim non-essential surfaces
- Preserve escape hatches.

Exit criteria:
- Forge feels focused and safe from accidental navigation.

## Phase 6 — Compose (Chat)

- Apply compose density rules:
  - maximize text/attachment affordances
  - reduce non-essential animation
- Standardize attachment/context visuals using tokens.

Exit criteria:
- Compose mode is clearly distinct and optimized for writing/attaching.

---

## 6) Rollout to other nodes

After `hapa-dev-proto` stabilizes:

- **Other Electron/React nodes**
  - Port the same `UiMode` store/provider and token variables.
  - Reuse the mode indicator/switcher component.

- **Non-React web UIs**
  - Implement a small “mode state” via:
    - `data-ui-mode` attribute + CSS variables
    - a minimal JS mode toggle

- **Overwatch documentation**
  - Add node-specific adoption notes under `.Overwatch/nodes/` when a node is updated.

---

## 7) Risks + mitigations

- **Risk: global mode conflicts with local state**
  - Mitigation: treat mode as *presentation re-weighting*, not business logic.

- **Risk: performance regressions (blur/animation)**
  - Mitigation: reduced-motion gating + low-motion presets.

- **Risk: truth misrepresentation**
  - Mitigation: never show “online/nominal” without a real signal source.

---

## 8) Acceptance criteria

- Mode is always visible.
- Mode switching is smooth and reversible.
- Reduced-motion is respected.
- Keyboard shortcuts do not hijack typing.
- Large-card browsing remains responsive.
- No tutorial overlays or modal-driven navigation patterns are introduced.
