# Protocol — Officer’s Briefing + Test Card Deck (standard)

**Maintainer:** Overwatch (Cascade)
**Last updated:** 2026-01-07

This protocol standardizes how we record **significant progress completions** in a way that is:

- operator-grade (reproducible, source-linked)
- architect-friendly (compressed but truthful)
- pipeline-ready (includes “cards” that map to runnable tests)

Canonical example (style reference):

- `../CHECK_IN_2026-01-03_OFFICERS_BRIEFING.md`

Canonical deck artifacts:

- `./TEST_CARD_DECK.md` (human/operator view)
- `./TEST_CARD_DECK_ITEMS.json` (portable deck items for `hapa-port` export)

---

## When to write an Officer’s Briefing

Write a briefing when any of these occur:

- A node/service moves meaningfully toward **operational truth**:
  - `PROTOTYPE → UNVERIFIED` (it boots + has a contract)
  - `UNVERIFIED → VERIFIED` (it passes a reproducible validation)
- A public contract changes (HTTP API shape, auth model, ports, ID semantics, capability fields).
- A new integration seam becomes real (e.g., AG → Hub routing, export/import pipeline, multi-node topology).
- A major regression is fixed (especially around truth/persistence/paging, auth, or routing).
- A new “operator surface” lands (UI/CLI/API parity milestone).

**Rule of thumb:** if the change would confuse a new research architect *or* could regress silently, it deserves a briefing.

---

## Required outputs (check-in bundle)

For each significant progress completion, produce:

1) **Dated check-in note** (always)

- Location: Overwatch root
- Filename:
  - `CHECK_IN_YYYY-MM-DD_<TOPIC>.md`

2) **Briefing section inside the check-in** (always)

- Use the briefing template below.

3) **Test cards** (strongly recommended)

- Add or update cards in:
  - `./TEST_CARD_DECK.md`
- If the change affects cross-repo testing, also update:
  - `./TEST_CARD_DECK_ITEMS.json`

4) **Validation story** (always)

- At minimum: what you ran, what “pass” looked like.
- Run an Environment Spot Check before build/test commands (see `./ENVIRONMENT_SPOT_CHECK_PROTOCOL.md`).
- If you can’t validate it programmatically, explicitly mark it as such.

5) **Comms ping** (recommended for cross-repo impact)

- Post a short note in the relevant repo comms folder (example: `hapa-dev-proto/docs/.mind/Comms/`).
- Link:
  - the check-in
  - the relevant test card(s)
- Ask other agents to run at least one card and record results.

6) **Task inbox ping** (recommended for cross-agent coordination)

- If the work creates/changes a cross-agent handoff, add/update an entry in:
  - `./TASK_INBOX.md`
- Link to the updated entry from the check-in.

7) **Lore Record** (always)

- Capture the "Nugget of Wisdom" or "Daily Progress" in the **Hapa Lore Node**.
- CLI: `hapa-lore record --type <TYPE> --title <TITLE> --content <CONTENT>`
- Link the lore ID (`LORE-<UTCSTAMP>`) in the check-in.
- Ensure truth and modularity (Montessori-style).

---

## Briefing template (copy/paste)

```md
# Check In — YYYY-MM-DD — <Topic>

## Status
- What moved from PROTOTYPE/UNVERIFIED/VERIFIED → what?

## Executive Summary (3–8 bullets)
- What changed
- Why it matters
- What is now possible
- What is now safer
- What remains unknown

## Current Reality Snapshot
- What exists today (truthful)
- What is still aspirational

## Interfaces / Contracts (authoritative)
- Endpoints / CLI commands / UI surfaces affected
- Auth model
- ID semantics
- Version fields

## Validation Runbook (copy/paste)
- Spot Check (required): `python3 $HAPA_OVERWATCH_ROOT/ecosystem/hapa_env_spot_check.py --project <repo_root>`
- Commands to run
- Expected signals
- Where artifacts/logs live

## New/Updated Test Cards
- TC-XXXX …

## Open Unknowns / Risks
- …

## Next Steps
- …

## Source pointers
- Link to authoritative files (not just Overwatch projections)

## Lore / Wisdom Capture
- Lore ID: LORE-YYYYMMDDTHHMMSSZ
- Category: <DAILY_PROGRESS | WISDOM_NUGGET | CANON_ENTRY>
- Wisdom: <1-2 sentence summary of the "nugget">
```

---

## Test Card standard (the “cards” section)

Every card must map to a runnable test case.

**Card fields (minimum):**

- **ID:** `TC-0001` style (stable)
- **Name:** short and memorable (“Composite Sigil”, “Token of Passage”)
- **Teaches:** 1–3 bullet concepts
- **Invariant:** the truth we are protecting
- **Minimum run:** fastest validating command(s)
- **Stretch run:** deeper test (multi-node/e2e) when available
- **Pass signals:** concrete outputs (exit code, JSON fields, artifacts)
- **References:** links to check-in + authoritative source file(s)

**Important:** if Cascade can’t run it unattended, the operator can’t either. Prefer self-discoverable tokens/runtime files over manual copy/paste.

---

## Standardization references (where to link from)

When you update other docs/protocols, link back here:

- `./BRIEFING_PROTOCOL.md`
- `./TEST_CARD_DECK.md`

Primary places to reference this protocol:

- Overwatch: `./ecosystem/CULTIVATION_CHECKLIST.md`
- Overwatch: `./ecosystem/STATUS_BOARD.md` update protocol
- Repo comms protocol(s): `docs/.mind/Comms/PROTOCOL.md`
