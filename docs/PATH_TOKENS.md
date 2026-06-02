# Hapa Overwatch Path Tokens

`.Overwatch` documents many local node relationships. Public-facing source docs should use these tokens instead of private absolute checkout paths.

## Core Tokens

| Token | Meaning |
| --- | --- |
| `$HAPA_HOME` | Operator home root. |
| `$HAPA_DESKTOP_ROOT` | Desktop parent containing most local Hapa repos. |
| `$HAPA_CODEX_ROOT` | Codex workspace parent. |
| `$HAPA_VAULT_ROOT` | Private companion vault for generated media, DB exports, relation snapshots, and large artifacts. |
| `$HAPA_OVERWATCH_ROOT` | This `.Overwatch` knowledgebase checkout. |
| `$HAPA_FRONT_DOOR_ROOT` | Main `hapa` front-door repo. |
| `$HAPA_WIKI_ROOT` | Hapa Worldbuilding Wiki source root. |
| `$HAPA_SECOND_BRAIN_ROOT` | Hapa Second Brain source/runtime root. |
| `$HAPA_OVERWATCH_KANBAN_ROOT` | Append-only Hapa Overwatch Kanban board root. |
| `$HAPA_QUEST_KEEPER_ROOT` | Hapa Quest Keeper board overview root. |

## Common Node Tokens

| Token | Meaning |
| --- | --- |
| `$HAPA_DEV_PROTO_ROOT` | Hapa Dev Proto / Hapa AG working app. |
| `$HAPA_WINDOWS_HAPA_AG_ROOT` | Mounted Windows Hapa AG path, when available. |
| `$HAPA_MLX_STATION_ROOT` | Apple Silicon media generation station. |
| `$HAPA_OPEN_NOTEBOOK_ROOT` | Hapa-cut Open Notebook fork. |
| `$HAPA_TELEMETRY_NODE_ROOT` | Hapa Telemetry Node. |
| `$HAPA_KEYS_NODE_ROOT` | Hapa Keys Node. |
| `$HAPA_LORE_NODE_ROOT` | Hapa Lore Node. |
| `$HAPA_ANVIL_NODE_ROOT` | Hapa Anvil Node. |
| `$HAPA_JANUS_WORLD_NODE_ROOT` | Hapa Janus World Node. |
| `$HAPA_LANCE_NODE_ROOT` | Hapa Lance Node. |
| `$HAPA_LUMINASTEM_STATION_ROOT` | Hapa LuminaStem Station. |
| `$HAPA_CYMATICA_PROJECT_ROOT` | Cymatica project parent. |
| `$HAPA_CYMATICA_ROOT` | Cymatica app/package root. |
| `$HAPA_MTPLX_ROOT` | MTPLX nested repo. |

## Rules

- Use tokens in source docs, check-ins, runbooks, and examples.
- Keep live credentials, database paths, generated media, and large assets behind `$HAPA_VAULT_ROOT` or repo-local ignored runtime paths.
- Historical check-ins may describe local operations, but they should still avoid raw private paths when prepared for publication.
- If a new stable node root appears, add a token here before adding repeated references elsewhere.
