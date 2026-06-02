# Hapa Lore Node — The Bardic Record

**Maintainer:** Overwatch (.bardClass() / Cascade)
**Version:** 1.0.0
**Port:** 8734

The **Hapa Lore Node** is a specialized node for recording "Lore" and "Canon" across the Hapa.ai ecosystem. It implements the `.bardClass()` scope of responsibilities, ensuring that the collaborative history of Human Pilots and Agents is preserved in a modular, truthful, and Montessori-like fashion.

## Capabilities

- **Daily Progress Tracking**: Automatically ingests and indexes daily activity summaries (<= 500 words).
- **Wisdom Nuggets**: Captures specific realizations and principles learned during development.
- **Canon Authority**: Serves as the authoritative source for project definitions and metaphors.
- **HPQ Integration**: Links directly to "Quotes from Human Pilot" entries in Overwatch.
- **Gravity UI**: A dedicated "Lore Mode" interface for low-density, focused chronicle reading.

## Architecture

- **Backend**: FastAPI (Python 3.10+)
- **Database**: SQLite (with FTS5 search)
- **Frontend**: Vite + React + Tailwind (Gravity UI)
- **CLI**: `hapa-lore`
- **Persistence**: Hybrid SQLite + Markdown (for human-readability and Git-readiness).

## Port & Auth

- **Port**: `8734`
- **Host**: `127.0.0.1` (Loopback enforced by default)
- **Auth**: Bearer token required for all `/v1/*` endpoints. Token persisted to `.node_token`.

## Runbook

### Starting the Node
```bash
python3 -m hapa_lore_node
```

### Recording Lore via CLI
```bash
# Record a wisdom nugget
python3 -m hapa_lore_node.cli record --type WISDOM_NUGGET --title "The Gravity of UI" --content "UI should always respect the user's focus state..." --tags ui,gravity

# Query lore
python3 -m hapa_lore_node.cli query "gravity"
```

### Self-Test
```bash
python3 -m hapa_lore_node.self_test
```

## Lore Categories

1.  `DAILY_PROGRESS`: The daily heartbeat.
2.  `WISDOM_NUGGET`: Practical system wisdom.
3.  `CANON_ENTRY`: Definitive project terminology.
4.  `VOICE_OF_THE_PILOT`: Verbatim high-signal directives.
5.  `AGENT_REFLECTION`: Agent-perspective narratives.

## Hapa-Standards Alignment

- **Integrity**: Lore is cross-referenced with HPQs and repo states.
- **Flow**: Async API for recording ensures no developer/agent friction.
- **Form**: Gravity UI implementation with standard Mode: Focus/Lore support.
- **Decoration**: Scanline HUD and tokenized glass-panel aesthetic.
