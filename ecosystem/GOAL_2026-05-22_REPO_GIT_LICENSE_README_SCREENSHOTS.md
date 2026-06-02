# Goal — Convert Hapa repositories to git + MIT + README screenshots

**Created:** 2026-05-22 11:06 PDT / 2026-05-22T18:06:44Z
**Requested by:** Calder
**Status:** PARTIAL — git/license/README normalization and static README screenshot pass executed; runtime screenshots remain open for blank/native apps

## /goal text

```text
/goal Convert every real Hapa source repository/workspace into a clean local git repository with MIT licensing, updated README documentation, and UI screenshots embedded in the README where the repo has a UI. Use the 2026-05-22 audit as the starting point. Classify each path as source repo, artifact/data folder, app bundle/launcher, or skip. For every real source repo: add/verify .git, .gitignore, README.md, LICENSE MIT under Hapa.ai / Calder Wong, NOTICE.md if third-party/source material exists, and an initial or follow-up commit. For UI repos/apps, launch or build enough to capture representative screenshots, store them in a repo-local docs/assets or assets/screenshots folder, and reference them from README.md. Update .Overwatch WORKSPACE_INVENTORY.md, SOURCE_INDEX.md, and TASK_INBOX.md with final status. Verify with git status, license/readme checks, and repo-specific tests where practical. Do not treat generated app bundles, large artifact dumps, or private/raw source archives as repos unless explicitly promoted.
```

## Starting audit summary

Already git + MIT + README:

- `$HAPA_OVERWATCH_ROOT`
- `$HAPA_DEV_PROTO_ROOT`
- `$HAPA_MLX_STATION_ROOT`
- `$HAPA_LLADA_NODE_ROOT`
- `$HAPA_LORE_NODE_ROOT`
- `$HAPA_OPEN_TASKS_NODE_ROOT`
- `$HAPA_TELEMETRY_NODE_ROOT`
- `$HAPA_KEYS_NODE_ROOT`
- `$HAPA_AGENT_REGISTRY_NODE_ROOT`
- `$HAPA_CRYPTO_NODE_ROOT`
- `$HAPA_CONSUL_NODE_PROTO_ROOT`
- `$HAPA_ANVIL_NODE_ROOT`
- `$HAPA_LUMINASTEM_STATION_ROOT`
- `$HAPA_AVATAR_NODE_ROOT`
- `$HAPA_OG_ROOT`
- `$HAPA_WIKI_VIEWER_ROOT`
- `$HAPA_WIKI_ROOT`
- `$HAPA_CHAT_APP_ROOT`
- `$HAPA_SONG_REGISTRY_ROOT`
- `$HAPA_SPACESHIP_DESKTOP_HIJACK_ROOT`
- `$HAPA_LANCE_NODE_ROOT`
- `$HAPA_LIVING_COMIC_ROOT`

Git repo but missing MIT license:

- `$HAPA_WIKI_GROWTH_AGENT_ROOT`

Not git repos in the audit, requiring classification before conversion:

- `$HAPA_JANUS_WORLD_NODE_ROOT`
- `$HAPA_PULSE_PROTO_ROOT`
- `$HAPA_CYMATICA_PROJECT_ROOT`
- `$HAPA_CYMATICA_ROOT`
- `$HAPA_CAMPFIRE_SEED_ZIPPER_ROOT`
- `$HAPA_CU_ROOT`
- `$HAPA_MEDIA_SNAPSHOT_ROOT`
- `$HAPA_HELP_FUND_ROOT`
- `$HAPA_FRONT_DOOR_ROOT-artifacts`
- `$HAPA_DESKTOP_ROOT/gemy-hapa-project-dragon`
- `$HAPA_FRONT_DOOR_ROOT-dev-campfire-me-starter.rtfd`
- `$HAPA_DESKTOP_ROOT/Hapa Song Lyrics`
- `$HAPA_NOTEBOOK_MOD_ROOT`
- `$HAPA_SPEC_SCAFFOLD_ROOT`
- `$HAPA_AC_ROOT`
- `$HAPA_DESKTOP_ROOT/Hapa Music.app`
- `$HAPA_FRONT_DOOR_ROOT-proto-dev-alpha-oh-hi-m`
- `$HAPA_DESKTOP_ROOT/Launch Hapa Game Node Desktop.app`
- `$HAPA_DESKTOP_ROOT/Launch Hapa Dev Proto.app`
- `$HAPA_FRONT_DOOR_ROOT-production-runs`

## Acceptance criteria

- Every source repo candidate is classified.
- Every source repo has git initialized at the correct root.
- Every source repo has MIT `LICENSE` unless explicitly excluded with reason.
- Every source repo has README.md updated with purpose, run/test commands, data paths, license note, and screenshots if UI exists.
- Every UI repo has at least one current screenshot referenced from README.md.
- Artifact/app-bundle/private-data folders are marked as non-repo/skipped with reason.
- .Overwatch inventory/source index reflect the final state.
- Final audit script reports no unclassified real source repos and no source repos missing MIT/README.
