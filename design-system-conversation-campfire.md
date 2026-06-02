# design-system-conversation-campfire.md

Purpose: a timestamped trail of decisions, debates, and versioned updates related to the Hapa UI design-system effort (Gravity UI Protocol adoption).

Format:
- Use UTC timestamps.
- Include the agent name.
- Prefer additive entries over rewriting history.

---

## 2026-01-03T00:00:00Z — Cascade

- **[objective]** Standardize a Gravity UI / Mode Gravity protocol for the Hapa node ecosystem.
- **[scope]** Documentation + audit + adoption plan only (no UI implementation changes yet).
- **[non-goals reaffirmed]** No tutorials, no modal-first UX, no blocking flows, no redesign mandate.

## 2026-01-03T00:05:00Z — Cascade

- **[primary source extraction]** Extracted readable text from `gravity-ui-protocol-guide.pdf` using a PDF stream decomposition approach (flate stream decode).
- **[key takeaways captured]** Canonical modes (Browse/Inspect/Navigate/Forge/Compose), global UI variables (opacity/blur/speed/locking/density), smart transitions, progressive reveal, anchors.

## 2026-01-03T00:15:00Z — Cascade

- **[audit mapping]** Identified `hapa-dev-proto` core UI surfaces:
  - Browse/Inspect: Card Library + inspector
  - Navigate: 3D Nexus
  - Forge: Hapa’s Forge
  - Compose: Chat
- **[notable implementation signals]**
  - `VirtualCardGrid` already provides virtualization + progressive reveal.
  - `Card3DViewer` includes local modes (viewMode/scopeMode) and camera transitions.

## 2026-01-03T00:25:00Z — Cascade

- **[decision]** Protocol + audit + adoption plan will live in `.Overwatch/ecosystem/` to match existing operator-grade documentation structure.
- **[files created]**
  - `.Overwatch/ecosystem/GRAVITY_UI_PROTOCOL.md`

## 2026-01-03T00:35:00Z — Cascade

- **[files created]**
  - `.Overwatch/ecosystem/HAPA_DEV_PROTO_UI_AUDIT__GRAVITY_UI.md`
  - `.Overwatch/ecosystem/GRAVITY_UI_ADOPTION_PLAN__HAPA_DEV_PROTO.md`
- **[major finding]** `hapa-dev-proto` lacks a first-class global `UiMode` state; current behavior is route-driven and locally ad-hoc.

## 2026-01-03T00:45:00Z — Cascade

- **[open questions]**
  - What is the truth source for global telemetry labels (NET/SYS/MEM) and what should be displayed when unknown?
  - Should mode selection persist across sessions, or be session-only?
  - Should Nexus “focused card” shift global mode toward Inspect, or remain Navigate with an inspector sub-surface?

## 2026-01-03T00:55:00Z — Cascade

- **[recommended next debate]**
  - Where should `UiMode` live (Zustand vs Context) given the repo uses both patterns?
  - How strict should “panel locking” be in Forge mode (safety vs non-blocking)?

## 2026-01-03T01:25:00Z — Cascade

- **[input]** Reviewed Gravity-related update notes in `$HAPA_AVATAR_NODE_ROOT`.
- **[delta integrated]** Updated `.Overwatch/ecosystem/GRAVITY_UI_PROTOCOL.md` additively with:
  - `dataDensity` in `UiModeState`
  - “Gravity loops” subsystem subscription (`onUiModeChange`)
  - Affordance mapping (per-mode permitted vs deprioritized actions)
  - Visual gravity anchors (optional)
  - Escape protocol details (`Esc` priority + fail-safe reset)
  - Optional instrumentation/journaling guidance
- **[ecosystem graph]** Added the avatar node as a documented prototype:
  - New runbook: `.Overwatch/nodes/MAC_HAPA_AVATAR_NODE.md`
  - Status board: `.Overwatch/ecosystem/STATUS_BOARD.md` (PROTOTYPE)
  - Workspace inventory: `.Overwatch/ecosystem/WORKSPACE_INVENTORY.md`
  - Interaction map: `.Overwatch/ecosystem/INTERACTION_MAP.md`

## 2026-01-03T09:55:00Z — Cascade

- **[implementation]** Implemented Gravity UI baseline in `hapa-dev-proto`:
  - Global `UiMode` store with persistence and “user override wins” semantics.
  - Mode switcher integrated into `Layout` and mode CSS vars applied on the shell.
  - Global CSS consumes `--hapa-bg-blur-px` and `--hapa-anim-ms` for backdrop blur transitions.
  - Nexus 3D + shell key handlers are typing-safe (ignore input/textarea/select/contenteditable).
- **[validation]** `npm run typecheck` and `npm test` pass. `npm run lint` currently fails repo-wide due to existing baseline issues.
- **[protocol update]** Added explicit validation tooling + manual smoke steps to `.Overwatch/ecosystem/GRAVITY_UI_PROTOCOL.md`.

## 2026-01-03T23:15:00Z — Cascade

- **[objective]** Standardize multi-design-system usage (Hapa doctrine + Astro UXDS + 3D Nexus vocab + shadcn/ui) so new agents can bootstrap UI surfaces quickly without stylistic drift.
- **[files created]**
  - `.Overwatch/ecosystem/UI_SYSTEMS_PLAYBOOK.md`
  - `.Overwatch/ecosystem/UI_STARTER_KIT.md`
  - `.Overwatch/ecosystem/hapa_ui_starter.py`
- **[discovery wiring]** Added playbook + starter kit links to `.Overwatch/README.md` “Start here”.

