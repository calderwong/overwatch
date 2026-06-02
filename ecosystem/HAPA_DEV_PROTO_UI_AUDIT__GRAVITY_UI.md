# HAPA DEV PROTO UI AUDIT — GRAVITY UI PROTOCOL

**Status**: Draft v0.1

**Owner**: Cascade

**Target**: `$HAPA_DEV_PROTO_ROOT`

**Protocol**: `$HAPA_OVERWATCH_ROOT/ecosystem/GRAVITY_UI_PROTOCOL.md`

**Last updated**: 2026-01-03

---

## 0) Executive summary

`hapa-dev-proto` already exhibits several Gravity UI-aligned patterns (virtualized browsing, progressive reveal, rich inspector surfaces, strong micro-feedback), but it **does not yet implement Mode Gravity as a first-class global state**.

- **Strong alignment**
  - Card browsing performance via `VirtualCardGrid` (windowing + progressive reveal).
  - Visual typing for cards (tier/rarity system + affix indicators).
  - Forge is already a “ritual flow” (clear forward path + progress overlay).
  - Multiple cognitive anchors exist (persistent sidebar, Back, route structure).

- **Primary gaps**
  - No global `UiMode` state, no mode indicator, and no standardized mode-driven variables.
  - Inconsistent reduced-motion discipline (animations exist but not systematically gated).
  - Keyboard shortcuts are not consistently “typing-safe” (notably in `Card3DViewer`).
  - Some UI telemetry appears **hard-coded** (risk of violating truth hierarchy).

---

## 0.1 Implementation update (2026-01-03)

- Global Mode Gravity is now implemented in code:
  - `src/gravity/uiModes.ts`
  - `src/gravity/useUiModeStore.ts`
  - `src/gravity/UiModeSwitcher.tsx`
- Route defaults no longer overwrite a user-selected mode, and mode persists via localStorage.
- `Layout` sets `data-ui-mode` and mode-driven CSS variables; `index.css` consumes `--hapa-bg-blur-px` and `--hapa-anim-ms`.
- Global keyboard shortcuts in Nexus 3D + shell are typing-safe (ignore input/textarea/select/contenteditable).

Validation:

- `npm run typecheck`: pass
- `npm test`: pass
- `npm run lint`: currently fails repo-wide due to pre-existing `any` / `@ts-nocheck` baseline.

---

## 1) Evidence map (primary sources)

- **Global shell / anchors**
  - `src/components/Layout.tsx`
  - `src/contexts/NavigationHistoryContext.tsx`

- **Browse + Inspect (Card Library)**
  - `src/pages/CardLibrary.tsx`
  - `src/components/cards/VirtualCardGrid.tsx`
  - `src/utils/cardQuality.ts`

- **Navigate (3D Nexus)**
  - `src/pages/Nexus.tsx`
  - `src/components/Card3DViewer/Card3DViewer.tsx`
  - `src/components/Card3DViewer/viewer3DStore.ts`

- **Forge**
  - `src/pages/Forge.tsx`

- **Compose (Chat)**
  - `src/pages/Chat.tsx`
  - `src/components/ChatInput.tsx`

- **Tokens / motion**
  - `tailwind.config.js`
  - `src/index.css`
  - `src/App.css`

---

## 2) Protocol compliance snapshot

| Protocol section | Status | Notes |
|---|---|---|
| Mode Gravity (global mode state + indicator) | Missing | No `UiMode` / `MODE_CONFIG` found in code. |
| Global UI variables (opacity/blur/speed/locking/density) | Missing | Values exist ad-hoc via Tailwind classes. |
| Browse mode behavior | Partial | Card Library is strong, but not explicitly mode-governed. |
| Inspect mode behavior | Partial | Inspector exists, but no global emphasis/locking rules. |
| Navigate mode behavior | Partial | Strong Nexus surface; missing minimap/anchor system + typing-safe shortcuts. |
| Forge mode behavior | Strong | Already ritualized; could benefit from global locking semantics. |
| Compose mode behavior | Partial | Chat is strong; explicit compose mode + density rules not formalized. |
| Progressive reveal (tiles) | Strong | `VirtualCardGrid` queue + reveal animations. |
| Visual typing system | Partial | Tier/type/affixes exist; “truth state” typing missing. |
| Cognitive anchors | Partial | Back + persistent nav exist; breadcrumbs/home anchor + mode indicator missing. |
| Accessibility & reduced motion | Partial | Some reduced-motion exists; not systematic across animations/3D. |
| Performance invariants | Strong/Partial | Grid is strong; 3D effects may need reduced-motion/perf knobs exposed. |

---

## 3) Findings by protocol section

## 3.1 Mode Gravity (core gap)

**Observation**: There is no global mode state (no `UiMode` / `MODE_CONFIG` / `panelOpacity` etc.).

**What exists instead**:
- Route-driven “implicit modes”:
  - `/cards`: Browse + Inspect
  - `/nexus`: Navigate
  - `/forge`: Forge
  - `/` (Chat): Compose
- Local mode systems:
  - `Card3DViewer` has `viewMode` and `scopeMode`.
  - Overlay has its own formation HUD and docking.

**Impact**:
- The app cannot reliably “re-weight” surfaces based on intent.
- Cross-node standardization is blocked (each surface invents its own semantics).

---

## 3.2 Global UI variables & tokens

**Tokens present**:
- Tailwind has an `astro.*` color palette in `tailwind.config.js`.

**Tokens missing**:
- No central “design tokens” layer governing:
  - panel opacity
  - blur
  - animation speed
  - input density
  - panel locking

**Observation**:
- Many blur/opacity and motion decisions are embedded per component using Tailwind classes (e.g., `backdrop-blur`, `bg-.../..`, `duration-*`).

---

## 3.3 Browse (Card Library)

**Strengths**:
- `VirtualCardGrid` provides:
  - virtual scrolling/windowing
  - progressive loading queue
  - one-at-a-time reveal to avoid perf spikes
  - scroll-paused reveals (resumes after idle)
- `CardLibrary` supports paging modes (pagination vs legacy) and has page controls.

**Gaps vs protocol**:
- The UI does not formalize “Browse mode” vs “Inspect mode” emphasis (e.g., dimming the inspector or locking it closed).

---

## 3.4 Inspect (Card Library inspector)

**Strengths**:
- The Card Library inspector is already an action hub candidate (media generation, extraction, lineage).
- Actions are often gated via disabled states (observed in inspector snippet).

**Gaps**:
- Inspector emphasis is not driven by a global `inspect` mode.
- The grid/inspector relationship is not standardized (opacity, locking, density).

---

## 3.5 Navigate (3D Nexus)

**Strengths**:
- `Card3DViewer` includes multiple navigation anchors:
  - reset view
  - focus camera presets
  - scope switching (local/global)
  - lineage navigation (parent/child/sibling)
- Smooth camera transitions exist (`CameraRig`).

**Key gap (keyboard discipline)**:
- `Card3DViewer` attaches global `keydown` handlers (arrow keys, Esc, etc.) without consistently checking whether the user is typing in an input.
- The Nexus UI includes an input field (search), so arrow keys can conflict.

**Missing vs protocol**:
- No minimap/home-anchor equivalent.
- No standardized breadcrumbs.

---

## 3.6 Forge

**Strengths**:
- The Forge experience already matches “Forge Mode” goals:
  - clear forward path (pillars → forge → result)
  - a forging overlay that focuses attention
  - rich micro-feedback (progress + ritual language)

**Gaps**:
- “Panel locking” is not a global semantic; sidebar/dock remain available.

---

## 3.7 Compose (Chat)

**Strengths**:
- `ChatInput` supports high-density work:
  - attachments
  - drag/drop
  - context references
  - keyboard send

**Gaps**:
- No explicit compose mode (density rules, panel emphasis, standard anchors).

---

## 3.8 Progressive reveal & visual typing

**Strengths**:
- Tier system (`calculateCardQuality`) yields consistent:
  - tier labels
  - border/glow/badge styling
- Card tiles show type/affix signals (icons for media kind and content presence).
- `VirtualCardGrid` reveal animations are tier-aware.

**Missing**:
- A truth-aware “state typing” dimension (indexed vs partial vs error).

---

## 3.9 Cognitive anchors

**Strengths**:
- Persistent sidebar navigation.
- Back behavior via `NavigationHistoryContext` with `Alt+←`.
- `Layout` includes a visible back button with keyboard hint.

**Gaps**:
- No mode indicator.
- No breadcrumb or “home star” anchor.

---

## 3.10 Accessibility & reduced motion

**Partial compliance**:
- `App.css` includes a `prefers-reduced-motion` query (logo spin).
- `index.css` contains many keyframe-based animations (rarity glows, selected pulses, etc.).

**Gap**:
- Reduced-motion handling is not systematically applied across all animations and the 3D experience.

---

## 3.11 Truth hierarchy risks

**Risk**:
- Some system metrics appear static (e.g., `NET:ONLINE`, `SYS:NOMINAL`, `MEM:32%` in the global status area).

**Protocol requirement**:
- If metrics are placeholders, they must be labeled or removed to avoid misrepresenting truth.

---

## 4) Recommendations (prioritized, non-implementation)

## P0 — Foundational

- **Introduce global `UiMode` state + mode indicator**
  - Visible at all times.
  - Route defaults (cards=browse, nexus=navigate, forge=forge, chat=compose).
- **Unify keyboard shortcut discipline**
  - Ensure shortcuts never hijack typing (inputs/textarea/contentEditable).
  - Provide consistent escape hatches.
- **Remove or label placeholder telemetry**
  - Avoid violations of truth hierarchy.

## P1 — Mode variables + styling

- **Centralize mode variables** via CSS variables or a mode config mapping.
- **Apply panelOpacity/backgroundBlur/locking/density** to Layout + page shells.
- **Reduced motion**
  - Gate non-essential animations.
  - Provide a minimal 3D “low motion” preset.

## P2 — Anchors + refinement

- Add breadcrumb/home-anchor equivalents.
- Add truth-aware typing for cards and network state.
- Extend progressive reveal layering (always/hover/select/inspect).

---

## 5) Open questions

- Where should `UiMode` live (Zustand store vs React context), given the app already mixes both patterns?
- What is the intended truth source for “NET/SYS/MEM” indicators (Electron main process, P2P status, OS telemetry), and what’s acceptable to display when unknown?
- Should mode be user-persisted (localStorage) or session-only?
