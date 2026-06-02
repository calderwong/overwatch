# Git Umbrella Protocol — .Overwatch as umbrella superproject (submodules)

**Maintainer:** Overwatch (Cascade)
**Last updated:** 2026-01-03

This protocol defines how the workspace ecosystem is tracked under a single Git umbrella while keeping each node as an independent repo.

## Goals

- Keep the ecosystem discoverable “in one place”.
- Allow each node/project to remain its own Git repo.
- Pin exact versions across repos for reproducible check-ins.

## Layout

- The umbrella repo is: `$HAPA_OVERWATCH_ROOT`
- Pinned repos live under:
  - `./repos/<name>` (git submodules)

## Common commands

- Hydrate submodules after clone:
  - `git submodule update --init --recursive`

- Check status across submodules:
  - `git submodule foreach --recursive 'git status -sb'`

## Adding a repo under the umbrella

From the umbrella repo root:

- `git submodule add <remote_url> repos/<name>`
- `git commit -m "Add submodule repos/<name>"`

## Local-only repos (no remote yet)

If a repo does not have a remote origin yet, you have two acceptable options:

- Register it only in Overwatch docs (see `./ecosystem/WORKSPACE_INVENTORY.md` and `./sources/SOURCE_INDEX.md`).
- Add it as a submodule using a local-path URL (machine-specific; not portable until a remote exists).

## Artifact rule

Artifacts do not belong in Git. Store outputs under the artifact vault:

- `./ecosystem/ARTIFACT_VAULT_PROTOCOL.md`
