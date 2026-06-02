# Node — Mac “Hapa Avatar Node” (Avatar Lineage Expansion via Z-Image)

**Maintainer:** Overwatch (Cascade)

**Last updated:** 2026-01-03

## Role

Prototype/spec for a node that generates **phamiliar/avatar lineage trees** from a single base image using **Z-Image img2img expansion**.

Primary outcomes:
- 7 style variants × 9 poses (63 images)
- lineage index (`lineage.json`)
- optional card bundle (`index.card.yaml`) + lore files
- bridge/export into Forge / Familiar attachment flows

## Repo / location

- `$HAPA_AVATAR_NODE_ROOT`

**Current maturity:** `PROTOTYPE` (spec/docs + node manifest; implementation/runtime not yet verified).

## UI surface (spec)

From `avatar_lineage_node_surface_spec.md`:

- Avatar upload panel (image + identity metadata)
- Style variant config panel (presets + custom prompt)
- Pose generator panel (pose toggles + seed control)
- Preview + lineage tree (grid rendering + annotations)
- Metadata + export surface (yaml/json/zip + send/attach/mint actions)

## Control plane (proposed HTTP API)

From `node.avatar.zimage.lineage.json`:

- `POST /expand/avatar`
- `GET /status/:jobId`
- `GET /preview/:avatarName`
- `POST /export/:avatarName`
- `POST /send/:targetNode`

**Auth:** unspecified in prototype docs (must follow ecosystem rule: loopback by default; bearer token when exposed).

## Dependencies / integrations

- **Z-Image API** (img2img capability)
- **Hapa Media Node / Hub**
  - Proposed ingest endpoint: `/api/media/ingest/zimage-avatar-expansion` (see `zimage_lineage_pipeline.md`)
- **Forge bridge targets (conceptual)**
  - `node.forge.compose`
  - `node.familiar.attach`

## Storage model (spec)

- `media/avatars/{name}/...`
- `lineage.json`
- `index.card.yaml`
- `lore/` subdir

## Validation checklist (to move from PROTOTYPE → UNVERIFIED/VERIFIED)

- Confirm runtime exists (server + entrypoint) and can boot.
- Confirm auth model (token persistence + loopback bind by default).
- Validate that a base avatar upload produces:
  - at least one variant
  - a lineage JSON index
- Validate integration with Media Node ingest (or define an alternate truth path).

## Source index

Primary docs in repo:
- `$HAPA_AVATAR_NODE_ROOT/GRAVITY_PROTOCOL_README.md`
- `$HAPA_AVATAR_NODE_ROOT/avatar_lineage_node_surface_spec.md`
- `$HAPA_AVATAR_NODE_ROOT/zimage_lineage_pipeline.md`
- `$HAPA_AVATAR_NODE_ROOT/node.avatar.zimage.lineage.json`
