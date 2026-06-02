# UI Templates (Overwatch)

These are **copy/paste** starter templates for bootstrapping new UI surfaces.

Reference docs:

- `$HAPA_OVERWATCH_ROOT/ecosystem/UI_SYSTEMS_PLAYBOOK.md`
- `$HAPA_OVERWATCH_ROOT/ecosystem/UI_STARTER_KIT.md`

## Templates

- `./astro/setupAstro.ts`
  - Minimal Astro UXDS web-component initialization helper.
  - Use for operator/admin surfaces.

- `./shadcn/components.json`
  - `shadcn/ui` CLI config template (Vite-friendly baseline).

- `./shadcn/utils.ts`
  - `cn()` helper (`clsx` + `tailwind-merge`).

- `./hapa_tokens.css`
  - Minimal semantic token skeleton (CSS variables) to bridge aesthetics across systems.

- `./hapa/`
  - Vendored Hapa UI kit (TS + React): core utilities, hooks, baseline components.
  - Intended destination when scaffolding: `src/lib/hapa/` (or `lib/hapa/` if the project has no `src/`).
  - Includes baseline CSS: `hapa/hapa_ui_kit.css` (import once).

## Notes

- Templates are intentionally minimal unless noted.
- Always apply Hapa invariants (truth, escape hatches, reduced motion) regardless of design system.
