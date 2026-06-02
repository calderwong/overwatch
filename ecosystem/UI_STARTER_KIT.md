# UI Starter Kit — How to bootstrap a Hapa UI surface fast

**Status**: Draft v0.1
**Owner**: Overwatch (Cascade)
**Last updated**: 2026-01-03

---

## 0) What this is

A minimal, repeatable method for agents to start a new UI surface with the correct:

- system choice (Astro vs shadcn vs 3D)
- token discipline
- Hapa invariants (truth, escape hatches, reduced motion)

This doc is intentionally copy/paste oriented.

Copy/paste templates live here:

- `$HAPA_OVERWATCH_ROOT/ecosystem/ui_templates/` (includes vendorable `hapa/` UI kit)

---

## 1) Choose your surface archetype

- **A) Operator/Admin Console**
  - Choose **Astro UXDS**
  - Default vibe: instrument panel / mission control

- **B) Consumer Surface**
  - Choose **shadcn/ui**
  - Default vibe: modern, friendly, high trust

- **C) Spatial Surface**
  - Choose **R3F/Three** for 3D + a rail/inspector shell
  - Then choose:
    - **Astro** for operator-grade spatial tooling
    - **shadcn** for consumer-grade spatial tooling

---

## 2) Hapa invariants checklist (required)

- **Truth safety**
  - No fake “online/connected” states.
  - Unknown must be explicitly labeled.

- **Escape hatches**
  - `Esc` closes overlays.
  - Global shortcuts must ignore typing targets (input/textarea/select/contenteditable).

- **Reduced motion**
  - Respect `prefers-reduced-motion: reduce`.

- **Performance**
  - Virtualize large lists.
  - 3D: provide quality toggles and degrade gracefully.

### 2.1 Vendored Hapa UI kit (recommended)

- `hapa_ui_starter.py scaffold` vendors `src/lib/hapa/` + `src/hapa_tokens.css`.
- Import these once in your app entry (CSS or TS):
  - `./hapa_tokens.css`
  - `./lib/hapa/hapa_ui_kit.css`

---

## 3) Bootstrap A: Operator/Admin (Astro UXDS)

### 3.1 Reference implementation

Use `hapa-dev-proto` as the canonical example:

- Notes: `$HAPA_DEV_PROTO_ROOT/ASTRO_UXDS_NOTES.md`
- Setup function: `$HAPA_DEV_PROTO_ROOT/src/astro/setupAstro.ts`
- Vite config considerations: `$HAPA_DEV_PROTO_ROOT/vite.config.ts`

### 3.2 Minimum wiring checklist

- Add dependency:
  - `@astrouxds/astro-web-components`
- Import Astro CSS once in your app-level CSS.
- Call `setupAstro()` once at app startup.

### 3.3 Token guidance

- Prefer Astro defaults for layout and controls.
- Use Tailwind only for:
  - spacing glue
  - local composition
  - Hapa-specific overlays

---

## 4) Bootstrap B: Consumer (shadcn/ui)

### 4.1 Primary source

- https://ui.shadcn.com/docs/installation/vite

If your project is already on Tailwind v3, use the legacy docs:

- https://v3.shadcn.com

### 4.2 Quick setup (Vite + React)

- Install Tailwind (per shadcn docs)
- Run:
  - `pnpm dlx shadcn@latest init`
- Add components:
  - `pnpm dlx shadcn@latest add button`

### 4.3 components.json defaults (recommended)

- `style`: `new-york`
- `baseColor`: `neutral`
- `cssVariables`: `true`
- `iconLibrary`: `lucide`

---

## 5) Bootstrap C: Spatial (3D)

### 5.1 Canonical design reference

- `$HAPA_DEV_PROTO_ROOT/docs/3D_NEXUS_REDESIGN.md`

### 5.2 Required layout regions

- Main Surface (3D canvas)
- Left rail (modes/layers/filters)
- Right inspector (truth + actions)
- Bottom scrubber (time/lineage/breadcrumbs)
- Top HUD (mode, counts, FPS, quality toggles)

### 5.3 Required interaction rules

- Keyboard shortcuts typing-safe.
- Quality toggles.
- Reduced-motion gating.

---

## 6) Validation protocol (minimum)

When a new UI surface is created:

- Add a runnable validation card to Overwatch:
  - `./TEST_CARD_DECK.md` (or a new dated check-in)
- Add a self-test harness if the surface talks to a node.

---

## 7) Fast path (recommended)

Print the relevant quick guide:

- Operator/Admin (Astro):

```bash
python3 $HAPA_OVERWATCH_ROOT/ecosystem/hapa_ui_starter.py guide --surface ops
```

- Consumer (shadcn/ui):

```bash
python3 $HAPA_OVERWATCH_ROOT/ecosystem/hapa_ui_starter.py guide --surface consumer
```

- Spatial (3D Nexus):

```bash
python3 $HAPA_OVERWATCH_ROOT/ecosystem/hapa_ui_starter.py guide --surface spatial
```

Audit an existing project to see what it’s already using:

```bash
python3 $HAPA_OVERWATCH_ROOT/ecosystem/hapa_ui_starter.py audit --project /absolute/path/to/project
```

Dry-run scaffold (shows what files would be copied):

```bash
python3 $HAPA_OVERWATCH_ROOT/ecosystem/hapa_ui_starter.py scaffold --project /absolute/path/to/project --surface ops
```

Apply scaffold (actually writes files; use `--overwrite` if you intend to replace existing files):

```bash
python3 $HAPA_OVERWATCH_ROOT/ecosystem/hapa_ui_starter.py scaffold --project /absolute/path/to/project --surface ops --apply
```

Then wire the vendored CSS (import once):

- `src/hapa_tokens.css`
- `src/lib/hapa/hapa_ui_kit.css`

---

## 8) Next step

Optional hardening:

- Extend `scaffold` to optionally patch common setup files (Vite alias, Tailwind globals) while keeping dry-run as the default.
- Add more templates as we standardize (Mode Gravity snippet, 3D HUD/rail shell skeleton).
