# Test Card Deck — Operator-grade validation cards (v0.1)

**Maintainer:** Overwatch (Cascade)
**Last updated:** 2026-01-03

This deck converts the “teaching cards” from the Officer’s Briefing into **runnable test cases**.

Goals:

- Preserve the ecosystem invariants (**Integrity > Flow > Form > Decoration**).
- Provide concrete, copy/paste validation hooks per node/repo.
- Provide a portable “deck artifact” that can be exported via `hapa-port` (Forge export zip) for downstream import testing.

Related:

- Officer’s Briefing (archived): `../CHECK_IN_2026-01-03_OFFICERS_BRIEFING.md`
- Portable deck fixture (optional): `./TEST_CARD_DECK_ITEMS.json`

---

## How to use this deck

Pick the card that matches what you changed, then run the **minimum** commands. If you touched a hot file / integration boundary, also run the “stretch” command.

Each card lists:

- **Minimum run**: fast sanity signal
- **Stretch run**: deeper confidence / multi-node / end-to-end
- **Pass signals**: what to look for in stdout/exit code/artifacts

---

## TC-0001 — The Two Planes

- **Teaches**
  - HTTP control plane vs Hypercore/log truth plane.
- **Primary invariant**
  - Control-plane endpoints must be truthful and observable (`/health`, `/capabilities`, explicit `status/stage/progress/error`).
  - UI/automation must not require manual token copy/paste when self-discovery is possible.

### Minimum run (Hapa AG: Debug API truth surface)

From `$HAPA_DEV_PROTO_ROOT`:

```bash
HAPA_DEBUG_API=1 npm run dev
```

In a second terminal:

```bash
node scripts/test-operator-reality-panel.mjs
```

- **Pass signals**
  - Script prints:
    - `[PASS] Operator Reality Panel smoke test completed`
  - Script does not require you to paste a token (it auto-discovers `hapa-debug-api.json`).

### Stretch run (Hapa Media Hub: contract truth)

From `$HAPA_MLX_STATION_ROOT`:

```bash
python -m hapa_media_node capabilities --base-url http://127.0.0.1:8723 --token <TOKEN>
```

- **Pass signals**
  - JSON includes `api_version`, `time`, `service`.
  - For hub: JSON includes `nodes.{node_id}.ok`.

---

## TC-0002 — The Composite Sigil

- **Teaches**
  - Composite IDs (`node_id:uuid`) enable a single stable hub endpoint.
- **Primary invariant**
  - When routed through the hub, `task_id` and `asset_id` must be composite, and download URLs must route back through the hub.

### Minimum run

From `$HAPA_MLX_STATION_ROOT`:

```bash
python -m hapa_media_node self-test --base-url http://127.0.0.1:8723 --token <TOKEN> --copies 2 --spawn-nodes 1
```

- **Pass signals**
  - Exit code `0`.
  - JSON report `ok == true`.
  - With `--copies 2`: at least 2 unique `node_id` values appear in the report.
  - Download probes return non-empty bytes.

### Stretch run (local multi-node stack)

```bash
python -m hapa_media_node stack --host 127.0.0.1 --hub-port 8723 --node-base-port 8724 --num-nodes 2 --token devtoken
```

Then in another terminal:

```bash
python -m hapa_media_node self-test --base-url http://127.0.0.1:8723 --token devtoken --copies 2 --spawn-nodes 0
```

---

## TC-0003 — The Token of Passage

- **Teaches**
  - Bearer token auth, loopback-by-default, and why query-token auth is disabled by default.
- **Primary invariant**
  - `/health` is public.
  - Protected endpoints reject missing/invalid auth.

### Minimum run (LLaDA)

From `$HAPA_LLADA_NODE_ROOT`:

```bash
./hapa-llada-node health --base-url http://127.0.0.1:8085
```

Then (authed):

```bash
./hapa-llada-node capabilities --base-url http://127.0.0.1:8085 --token <TOKEN>
```

- **Pass signals**
  - `/health` succeeds without token.
  - `/capabilities` fails without token and succeeds with token.
  - If `HAPA_LLADA_NODE_TOKEN` is unset, server token persists to `.node_token` and CLI can resolve it.

### Stretch run (Media Hub/Node auth gating)

```bash
python -m hapa_media_node capabilities --base-url http://127.0.0.1:8723 --token <TOKEN>
```

- **Pass signals**
  - `GET /capabilities` rejects missing auth.
  - Query-token auth remains disabled unless explicitly enabled via env vars.

---

## TC-0004 — The Warden

- **Teaches**
  - Policy gates + schema validation + denylist scanning.
- **Primary invariant**
  - The system must be able to say “NO” deterministically (and explain why).

### Minimum run

From `$HAPA_CONSUL_NODE_PROTO_ROOT`:

```bash
make test
```

- **Pass signals**
  - Exit code `0`.
  - `artifacts/self_test/self_test_report.json.status == "PASS"`.

### Stretch run (full API+UI+CLI parity)

```bash
make smoke
```

---

## TC-0005 — The River

- **Teaches**
  - Append-only logs (“roll the tapes”) and idempotent task/event emission.
- **Primary invariant**
  - Long-running work must leave durable traces; no silent overwrites.

### Minimum run

From `$HAPA_CONSUL_NODE_PROTO_ROOT`:

```bash
make smoke
```

- **Pass signals**
  - Smoke test exercises `add-task` + `river-tick` and exits `0`.

---

## TC-0006 — The Lighthouse

- **Teaches**
  - Mac Studio as compute lighthouse + stable contract for remote controllers.
- **Primary invariant**
  - Capability discovery is explicit and versioned.

### Minimum run (Media Hub)

From `$HAPA_MLX_STATION_ROOT`:

```bash
python -m hapa_media_node capabilities --base-url http://127.0.0.1:8723 --token <TOKEN>
```

### Minimum run (LLaDA)

From `$HAPA_LLADA_NODE_ROOT`:

```bash
./hapa-llada-node smoke-test --base-url http://127.0.0.1:8085 --token <TOKEN>
```

- **Pass signals**
  - Both services report stable `api_version`/contract.
  - Smoke test exits `0`.

---

## TC-0007 — The Metronome (Pulse)

- **Teaches**
  - Daily/event-sourced cadence: spines + exports as portable artifacts.
- **Primary invariant**
  - Offline-first determinism. Parity across CLI/library/API (tests as contract).

### Minimum run

From `$HAPA_CULTIVATION_SUITE_ROOT`:

```bash
npm test
```

### Stretch run (capsules)

```bash
npm run build:zip
npm run validate:capsules
```

- **Pass signals**
  - `npm test` passes across workspaces.
  - Capsule zips are produced under `capsules/` and validation passes.

---

## TC-0008 — The Palette Pact (UI Systems)

- **Teaches**
  - How to choose the correct UI system (Astro vs shadcn vs 3D) for a surface.
  - How to bootstrap a new UI surface with Hapa invariants intact.
- **Primary invariant**
  - Multi-design-system work must remain coherent and truth-safe.
  - Agents must be able to discover the playbook and starter instructions from `.Overwatch` without external context.

### Minimum run (read + guide)

From `$HAPA_OVERWATCH_ROOT`:

```bash
python3 ecosystem/hapa_ui_starter.py guide --surface ops
python3 ecosystem/hapa_ui_starter.py guide --surface consumer
python3 ecosystem/hapa_ui_starter.py guide --surface spatial
```

- **Pass signals**
  - Each command prints a short guide and points to:
    - `ecosystem/UI_SYSTEMS_PLAYBOOK.md`
    - `ecosystem/UI_STARTER_KIT.md`

### Stretch run (project audit)

```bash
python3 ecosystem/hapa_ui_starter.py audit --project $HAPA_DEV_PROTO_ROOT
```

- **Pass signals**
  - Output includes `astro_uxds` and `tailwind`.
  - If `three`/R3F is detected, output includes `spatial_3d`.
  - If the project already contains the vendored kit (`src/lib/hapa/index.ts`), output includes `hapa_ui_kit`.

### Stretch run (dry-run scaffold)

From `$HAPA_OVERWATCH_ROOT`:

```bash
python3 ecosystem/hapa_ui_starter.py scaffold --project $HAPA_DEV_PROTO_ROOT --surface ops
```

- **Pass signals**
  - Output lists `would_create` / `skipped_exists` operations (no writes).
  - Output includes vendored kit paths under `src/lib/hapa/`.

---

## Optional: Queue this deck into the Forge export/handoff pipeline

This lets other agents test **import/preview** flows (Option Tree) using a stable deck artifact.

1) Ensure the `hapa-port` CLI is built.

From `$HAPA_CULTIVATION_SUITE_ROOT`:

```bash
npm --workspace @hapa/hapa-port-schema run build
```

2) Export a Forge zip from the canonical test deck items:

```bash
node packages/hapa-port-schema/dist/cli.js export \
  --items $HAPA_OVERWATCH_ROOT/ecosystem/TEST_CARD_DECK_ITEMS.json \
  --out /tmp/test_card_deck__forge.zip
```

3) Validate the export:

```bash
node packages/hapa-port-schema/dist/cli.js validate-forge --in /tmp/test_card_deck__forge.zip
```

4) Convert to a handoff zip:

```bash
node packages/hapa-port-schema/dist/cli.js forge-to-handoff \
  --in /tmp/test_card_deck__forge.zip \
  --out /tmp/test_card_deck__handoff.zip \
  --computeSha256
```

- **Pass signals**
  - CLI outputs JSON with `ok: true`.
  - Handoff manifest is produced.
