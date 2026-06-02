# Protocol — Hapa Lore and Canon (LORE)

**Maintainer:** Overwatch (.bardClass() / Cascade)
**Last updated:** 2026-01-03

This protocol defines how **Lore** and **Canon** are recorded, structured, and retrieved across the Hapa.ai ecosystem. Lore is the "soul" of the system—the record of why things are the way they are, who built them, and the wisdom gained along the way.

---

## The Four Pillars of Lore

1.  **Truth**: Lore must be grounded in primary sources (code, quotes, check-ins).
2.  **Modularity**: Lore entries are "nuggets" (Montessori-style) that can be reassembled into different views (UI, cards, training).
3.  **Progression**: Lore tracks the daily evolution of the ecosystem.
4.  **Curation**: Lore encompasses both Human Pilots and Agents, recording their collaborative history.

---

## Lore Categories

- **DAILY_PROGRESS**: A summary of what happened each day (<= 500 words).
- **WISDOM_NUGGET**: A specific realization or principle learned during development.
- **CANON_ENTRY**: An authoritative definition of a term, protocol, or architectural decision.
- **VOICE_OF_THE_PILOT**: Quotes and directions from the Human Pilot (integrates with HPQ).
- **AGENT_REFLECTION**: Self-encapsulated reflections from agents on their contributions.

---

## Storage: Hapa Lore Node

Lore is managed by the `hapa-lore-node` and persisted in:
- `data/lore/entries/` (YAML/Markdown files)
- `data/lore/daily/` (Daily progress summaries)
- `data/lore/lore.db` (SQLite index for fast retrieval)

---

## Entry Format

Each Lore entry follows a standard schema (Lore-Standard-v1):

```yaml
---
id: LORE-<UTCSTAMP>
type: <DAILY_PROGRESS | WISDOM_NUGGET | CANON_ENTRY | VOICE_OF_THE_PILOT | AGENT_REFLECTION>
date_utc: YYYY-MM-DD HH:MM UTC
author: <handle>
tags: []
references:
  check_ins: []
  repos: []
  hpq_ids: []
---

# <Title>

<Content: Markdown-formatted, modular, truthful>

## MTG Mechanics / Montessori Card (Optional)
- Card Name:
- Rules:
- Flavor Text:
```

---

## Agent Responsibilities

Agents must:
1.  **Record Daily Progress**: At the end of a session, if no other agent has done so for that day.
2.  **Capture Wisdom**: When a significant hurdle is cleared or a new pattern is established.
3.  **Attribute**: Clearly mark if a thought came from the Human Pilot or the Agent.
4.  **Reference**: Link to the specific files or commits that define the Lore.

---

## Self-Reflection Prompts for Agents

Agents should ask themselves these questions to generate Lore:
1.  "What did I learn about the system's 'Integrity' today?"
2.  "What was the single most important direction I received from the Human Pilot?"
3.  "If a future agent replaces me tomorrow, what 'nugget of wisdom' would save them the most time?"
4.  "What part of today's work feels like it should be 'Canon' (a permanent part of the Hapa identity)?"

---

## Retrieval Standards

- Lore should be accessible via CLI (`hapa-lore query --tag wisdom`) and UI.
- UI should prioritize "Daily Progress" as the primary timeline view.
- Lore entries must support "Mode: Lore" in Gravity UI (low density, focus on readability).
