# AGENTS.md

## Repo Role

`.Overwatch` is the operations spine for the Hapa ecosystem. It is a documentation-first control plane for inventories, source indexes, status boards, protocols, node runbooks, check-ins, and cross-agent handoffs.

## Source Of Truth

- `README.md` is the human and agent entrypoint.
- `ecosystem/WORKSPACE_INVENTORY.md` records what exists.
- `ecosystem/STATUS_BOARD.md` records operational status and freshness.
- `ecosystem/PORTS_AND_AUTH.md` records service ports and auth expectations.
- `ecosystem/GIT_UMBRELLA_PROTOCOL.md` defines the umbrella/submodule publication model.
- `ecosystem/ARTIFACT_VAULT_PROTOCOL.md` defines the artifact boundary.
- `docs/PUBLICATION_BOUNDARY.md` defines what is safe source versus vault/local companion state.
- `docs/PATH_TOKENS.md` defines portable `$HAPA_*` root tokens used instead of private absolute paths.
- `nodes/` contains node-specific runbooks.
- `sources/SOURCE_INDEX.md` points to authoritative upstream files.

## Safe Edit Boundaries

- Prefer additive updates. Do not erase check-in history or handoff evidence.
- Label verified facts separately from inferred roadmap or stale status.
- Do not write raw secrets, API keys, bearer tokens, private keys, or credential JSON into docs.
- Do not add private absolute local paths; use the `$HAPA_*` path tokens from `docs/PATH_TOKENS.md`.
- Do not claim runtime health from old docs; use fresh node health, capabilities, smoke tests, or status-board timestamps.
- Large generated assets, DBs, model weights, app bundles, and runtime outputs belong outside Git and should be referenced through artifact/vault protocols.

## Verification

Cheap local checks:

```bash
python3 -m py_compile ecosystem/hapa_env_spot_check.py ecosystem/hapa_ui_starter.py
git status --short --branch
```

When checking a sibling node, use that node's README and runbook first, then reflect the result back into `ecosystem/STATUS_BOARD.md` or a check-in file.

## Related Hapa Nodes

- `$HAPA_FRONT_DOOR_ROOT` is the front door and node map.
- `$HAPA_WIKI_ROOT` mirrors durable operations/canon pages.
- `$HAPA_QUEST_KEEPER_ROOT` summarizes board coverage and work state.
- `$HAPA_OVERWATCH_KANBAN_ROOT` owns append-only per-project board events.
