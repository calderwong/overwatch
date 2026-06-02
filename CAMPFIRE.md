# CAMPFIRE — Overwatch operations knowledgebase

Purpose: additive decision trail for the Overwatch repository as the Hapa.ai node ecosystem operations knowledgebase.

Format:

- Use UTC timestamps.
- Distinguish verified repository facts from inferred ecosystem role.
- Include validation commands when a change claims runtime/build status.
- Preserve third-party license notices and clarify project-level license separately.

---

## 2026-05-21T22:24:21Z — Truth

- **[objective]** Documentation/licensing sweep for `$HAPA_OVERWATCH_ROOT`.
- **[verified facts]** The repository is an existing git repo on branch `main`; it contains a root `README.md`, `.overMind`, `ecosystem/` operations protocols, `nodes/` node runbooks, `sources/SOURCE_INDEX.md`, and helper scripts including `ecosystem/hapa_env_spot_check.py` and `ecosystem/hapa_ui_starter.py`.
- **[verified missing runtime manifests]** No root `package.json`, `pyproject.toml`, or `Package.swift` was found during this pass, so the repository should be described as a documentation/operations knowledgebase rather than a standalone runtime service.
- **[inferred role]** Overwatch functions as a watchtower/control-plane memory layer for sibling Hapa nodes: it maps status, ports/auth, topology, source pointers, test cards, check-ins, and agent handoffs.
- **[license decision]** Added project-level MIT license under Hapa.ai / Calder Wong and documented optional Bananas contribution-attribution tracking. This is additive and does not remove any third-party notices.
- **[wiki linkage]** Updated the global wiki node profile at `Hapa_Worldbuilding_Wiki/Nodes/Existing/Overwatch-Knowledgebase.md` with repository provenance, docs/licensing status, and verification scope.
- **[verification command]** `python3 ecosystem/hapa_env_spot_check.py --project $HAPA_OVERWATCH_ROOT --timeout-seconds 5 --json`
