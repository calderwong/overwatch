# Artifact Vault Protocol — /hapa_artifacts (owner-namespaced, not in Git)

**Maintainer:** Overwatch (Cascade)
**Last updated:** 2026-01-03

This protocol defines where generated outputs live so repos stay clean and the ecosystem remains reproducible.

## Non-negotiable rules

- Generated outputs are **not** committed to Git.
- The canonical artifact vault root on this machine is: `/hapa_artifacts`
- Artifacts must be stored under an **owner namespace** so they stay “next to what they belong to”:
  - `/hapa_artifacts/<owner>/...`

## Owner naming

Use stable identifiers that match repo/node reality.

Recommended patterns:

- Repo name: `hapa-dev-proto`, `hapa-mlx-station`, `hapa-llada-node`, `open-notebook`
- Node/system name (when a repo name is ambiguous): `hapa_media_node`, `hapa_media_hub`

Only include a machine tag when it is necessary to prevent collisions:

- `<owner>__mac`
- `<owner>__windows-red`

## Standard subfolders (recommended)

- `runs/` — per-run outputs (images, videos, logs)
- `snapshots/` — bundles or manifests for volume-dependent sources
- `exports/` — handoff zips and curated exports
- `logs/` — long-lived service logs (if not already in `/tmp` or OS log locations)

Example:

- `/hapa_artifacts/hapa-mlx-station/runs/2026-01-03/<run_id>/...`

## Repo-local outputs (damage control)

If a tool insists on writing inside a repo, it must write only to these directories (and they must be ignored):

- `artifacts`
- `output`
- `temp`
- `data`

Recommended ignore snippet (add to each repo as needed):

- `artifacts`
- `artifacts/`
- `output/`
- `temp/`
- `tmp/`
- `data/`

## Check-in linking

When a check-in produces artifacts, record:

- artifact owner (`<owner>`)
- absolute artifact path(s)
- command/config used to create them
- any manifest/hash if available
