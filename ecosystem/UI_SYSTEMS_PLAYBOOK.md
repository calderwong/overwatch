# UI Systems Playbook — Hapa × Astro UXDS × 3D Nexus × shadcn/ui

**Status**: Draft v0.1
**Owner**: Overwatch (Cascade)
**Scope**: Standardize how Hapa agents design and implement UI across:

- Hapa doctrine (Integrity > Flow > Form > Decoration)
- Astro UXDS (operator/admin surfaces)
- 3D Nexus vocabulary (spatial surfaces)
- shadcn/ui (consumer-facing surfaces)

**Last updated**: 2026-01-03

---

## 0) Why this exists

Hapa is building a multi-node ecosystem with multiple UI surface types:

- Operator/admin consoles (dense, observable, instrument-grade)
- Consumer-facing products (friendly, modern, conversion-oriented)
- 3D/spatial workspaces (presence, navigation, narrative)

This playbook makes the “right choice” easy and repeatable, even for new agents joining mid-flight.

Copy/paste templates:

- `$HAPA_OVERWATCH_ROOT/ecosystem/ui_templates/`

---

## 1) Non-negotiable Hapa principles (apply to every UI)

- **Integrity > Flow > Form > Decoration**
- **Truth hierarchy** (UI must not lie):
  - Network truth (Hypercore/P2P) when applicable
  - Local truth (SQLite / durable ledgers)
  - UI is an observer, not an oracle
- **No silent partial states**
  - If unknown: display `UNKNOWN` / `PARTIAL` explicitly
- **Operator-grade escape hatches**
  - `Esc` closes overlays and provides a safe reset path
  - Keyboard shortcuts must be typing-safe
- **Reduced motion is mandatory**
  - Support `prefers-reduced-motion: reduce`
- **Performance is UX**
  - If it stutters, it is not “cool”
  - Large lists: virtualize
  - 3D: quality toggles, degrade gracefully

Reference:

- Gravity UI (Mode Gravity) protocol: `./GRAVITY_UI_PROTOCOL.md`

---

## 2) The Hapa UI “Layer Cake” (how systems coexist)

Use this mental model to avoid “design system fights”:

- **Layer A — Hapa behavior + truth**
  - Mode Gravity, progressive reveal, anchors, escape protocol, truth-safe status, Lore
- **Layer B — Component system (choose per surface)**
  - **Astro UXDS** for admin/operator surfaces
  - **shadcn/ui** for consumer-facing surfaces
- **Layer C — Spatial layer (optional)**
  - 3D Nexus vocabulary implemented with `three` + `@react-three/fiber`

Rule:

- Hapa doctrine decides **behavior and honesty**.
- Component systems decide **controls and layout primitives**.
- 3D decides **presence and navigation**.

---

## 3) Decision tree (choose the right system quickly)

Start here:

1. Is this an **operator/admin** surface where density + observability matter?
- Use **Astro UXDS** (primary)

2. Is this a **consumer-facing** surface where clarity, trust, and modern UI patterns matter?
- Use **shadcn/ui** (primary)

3. Is this a **spatial** surface (graph, scene, navigator, constellation)?
- Use **3D Nexus vocabulary** for the main surface
- Then choose **Astro** rails/inspector if it’s operator-grade
- Or choose **shadcn** rails/inspector if it’s consumer-facing

4. Is this a “tiny node UI” (single-file HTML) for local debug?
- Keep it minimal
- Still apply Hapa truth + auth ergonomics (token persistence on localhost)

---

## 4) Token strategy (how we keep a unified aesthetic)

Goal: shared semantics across UI systems without forcing identical visuals.

### 4.1 Hapa semantic tokens (recommended)

Maintain a small semantic set as CSS variables.

- Surfaces:
  - `--hapa-bg`
  - `--hapa-surface`
  - `--hapa-surface-2`
  - `--hapa-border`
- Text:
  - `--hapa-text`
  - `--hapa-text-muted`
- Accents:
  - `--hapa-primary`
  - `--hapa-success`
  - `--hapa-warning`
  - `--hapa-danger`

### 4.2 Mode Gravity tokens (already standardized)

Mode variables live at the shell level:

- `--hapa-panel-opacity`
- `--hapa-bg-blur-px`
- `--hapa-anim-ms`

Reference:

- `./GRAVITY_UI_PROTOCOL.md`

### 4.3 Bridging Astro + shadcn

- **Astro UXDS**: prefer Astro’s defaults; bridge via Tailwind semantic colors (example exists in `hapa-dev-proto/tailwind.config.js`).
- **shadcn/ui**: theme via CSS variables (`--background`, `--foreground`, etc.). Map them to `--hapa-*` tokens for consistency.

Do not:

- Override Astro shadow-DOM internals heavily.
- Fork large sets of shadcn components without documenting intent.

---

## 5) Astro UXDS (operator/admin surfaces)

### 5.1 When to use Astro

Use Astro when the UI is:

- A monitoring/command console
- An admin interface
- A dense workflow tool (Wormhole, pipelines, system settings)

### 5.2 Integration: known-good local reference

`hapa-dev-proto` already demonstrates Astro wiring:

- Notes: `$HAPA_DEV_PROTO_ROOT/ASTRO_UXDS_NOTES.md`
- Setup: `$HAPA_DEV_PROTO_ROOT/src/astro/setupAstro.ts`
- Vite config (Stencil considerations): `$HAPA_DEV_PROTO_ROOT/vite.config.ts`
- CSS import: `$HAPA_DEV_PROTO_ROOT/src/index.css`

### 5.3 Astro + Hapa design rules

- Treat Astro components as **instrument panels**:
  - crisp hierarchy
  - dense but readable
  - observable state
- Always pair status colors with **text labels and icons**.
- Use **monospace** for ids, timings, telemetry.

---

## 6) shadcn/ui (consumer-facing surfaces)

### 6.1 When to use shadcn

Use shadcn when the UI is:

- Public/consumer-facing
- Product onboarding
- Content consumption
- Purchases/subscriptions

### 6.2 Installation reference (Vite)

Primary source:

- https://ui.shadcn.com/docs/installation/vite

Legacy docs (Tailwind v3 projects):

- https://v3.shadcn.com

Project-local references:

- Example `components.json` exists at:
  - `$HAPA_OPEN_NOTEBOOK_ROOT/frontend/components.json`

### 6.3 shadcn + Hapa design rules

- Consumer surfaces must still respect truth hierarchy:
  - do not show “connected” unless verified
  - show partial/unknown states explicitly, but with friendly language
- Keep motion subtle; prefer micro-interactions over spectacle.
- Avoid admin-density patterns in consumer surfaces.

---

## 7) 3D Nexus vocabulary (spatial surfaces)

3D in Hapa is not decoration. It’s a control surface.

### 7.1 Core premise

- **3D is for presence and focus**
- **2D is for scale and precision**
- **The inspector is for truth**

### 7.2 Canonical layout regions

Adopt stable regions (works for both admin and consumer shells):

- **Main Surface**: 3D (or 2D atlas) canvas
- **Left Tool Rail**: modes/layers/filters
- **Right Inspector**: selected entity truth + actions
- **Bottom Scrubber**: time/lineage/breadcrumbs
- **Top HUD**: mode, counts, FPS, quality toggles

Reference:

- `$HAPA_DEV_PROTO_ROOT/docs/3D_NEXUS_REDESIGN.md`

### 7.3 Interaction + performance rules

- Keyboard shortcuts must be typing-safe.
- Provide a quality tier toggle (particles/bloom/labels).
- Respect reduced motion:
  - reduce camera easing
  - disable heavy bloom/blur animations

### 7.4 Visual semantics (recommended defaults)

- `lineage` edges: cyan “flow”
- `derived_from` edges: purple “alchemy”
- `references` edges: blue “data cable”

---

## 8) Governance (how we keep this consistent)

### 8.1 Where decisions live

- Debate/decision trail:
  - `$HAPA_OVERWATCH_ROOT/design-system-conversation-campfire.md`

### 8.2 New UI start checklist

- Choose surface type:
  - admin/operator (Astro)
  - consumer (shadcn)
  - spatial (3D + rails/inspector system)
- Implement Hapa invariants:
  - truth-safe status
  - reduced motion
  - escape hatches
  - performance budgets
- Add a runnable validation story (at least one of):
  - self-test harness
  - smoke test script
  - deterministic UI state verification

---

## 9) Next execution step

Follow the operational bootstrap doc:

- `./UI_STARTER_KIT.md`
