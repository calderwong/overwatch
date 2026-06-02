# Overwatch Cultivation Checklist — Fast pass for a fast-moving ecosystem

**Maintainer:** Overwatch (Cascade)
**Last updated:** 2026-01-03

This is a lightweight checklist to keep the node ecosystem docs accurate as things evolve quickly.

## Cadence

- After every significant integration / interface change:
  - update `./STATUS_BOARD.md`
  - scan `./TASK_INBOX.md` (cross-agent handoffs)
  - record a "Nugget of Wisdom" or "Daily Progress" in the **Hapa Lore Node** (see `./LORE_PROTOCOL.md`)
  - add/update at least one dated check-in note at the Overwatch root
  - write an Officer’s Briefing + update test cards (see `./BRIEFING_PROTOCOL.md` and `./TEST_CARD_DECK.md`)
  - ensure generated outputs are stored under `/hapa_artifacts/<owner>/...` and referenced in the check-in (see `./ARTIFACT_VAULT_PROTOCOL.md`)

- Weekly (or whenever the system feels “drifty”):
  - refresh port/auth map
  - refresh source pointers
  - prune obsolete/duplicate docs (prefer “ARCHIVE” status over deletion)
  - close out or re-assign stale items in `./TASK_INBOX.md`

## When a new node/prototype appears

- Add a node doc under `../nodes/` using the same sections:
  - Role
  - Repo / where it lives
  - Interfaces (CLI/API/UI)
  - Auth model
  - Run (dev)
  - Validation checklist
  - Source index

- If the node has a UI surface, record:
  - which UI system it uses (Astro UXDS / shadcn/ui / 3D Nexus vocabulary / single-file debug UI)
  - a link to the canonical guidance:
    - `./UI_SYSTEMS_PLAYBOOK.md`
    - `./UI_STARTER_KIT.md`

- Add it to:
  - `./STATUS_BOARD.md` (status + last validated)
  - `./PORTS_AND_AUTH.md` (port + auth)
  - `./INTERACTION_MAP.md` (if it talks to other nodes)
  - `./WORKSPACE_INVENTORY.md` (where it lives)
  - `../sources/SOURCE_INDEX.md` (authoritative pointers)
  - **Hapa Lore Node** (initial registration/chronicle entry)

- If the node produces artifacts/outputs, establish its artifact owner namespace:
  - `/hapa_artifacts/<owner>/...` (see `./ARTIFACT_VAULT_PROTOCOL.md`)

## When an API contract changes

- Update the authoritative contract in the owning repo.
- Update Overwatch docs that depend on it:
  - node runbook
  - port/auth map
  - interaction map
- If you keep a snapshot in `../reference/`, prefer **new snapshot files** rather than rewriting history.

## Git umbrella doctrine

- The Overwatch folder is the umbrella superproject; pinned repos can be tracked as submodules under `./repos/`.
- See: `./GIT_UMBRELLA_PROTOCOL.md`

## Validation runs to record

When something is actually validated (not assumed), record a reproducible trail:

- Add/update **Last validated** on the Status Board.
- For substantial validations, add a check-in note at the Overwatch root:
  - `CHECK_IN_YYYY-MM-DD_<TOPIC>.md`
- Add/update the relevant validation cards:
  - `./TEST_CARD_DECK.md`
  - `./TEST_CARD_DECK_ITEMS.json` (optional; for `hapa-port` export fixtures)

## Optional: Campfire seeds (portable doc snapshots)

When you need to hand off/backup “docs + runbooks” quickly:

- Use `campfire-seed-zipper` to snapshot doc-like content into a zip:
  - Example:
    - `python3 $HAPA_CAMPFIRE_SEED_ZIPPER_ROOT --root $HAPA_OVERWATCH_ROOT`

The resulting zip is stored under:

- `<root>/campfire-seeds/`
