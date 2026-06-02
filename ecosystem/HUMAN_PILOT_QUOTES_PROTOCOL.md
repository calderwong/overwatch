# Protocol — Quotes from the Human Pilot (HPQ)

**Maintainer:** Overwatch (Cascade)
**Last updated:** 2026-01-04

This protocol captures high-signal directions from the **Human Pilot** (you) in a way that stays:

- searchable
- reproducible
- linkable to check-ins, code, and validation
- convertible into Montessori teaching cards and MTG-style “mechanic cards” later

---

## When to record an HPQ

Record an HPQ when the Human Pilot says something that meaningfully affects trajectory, for example:

- It changes priorities or scope boundaries.
- It introduces a new invariant (“never do X”).
- It makes a durable product/design call (naming, UX rule, policy).
- It introduces a metaphor/mechanic that should persist (cards, rarity, gravity, lighthouse).

**Rule of thumb:** if you would quote it to another builder to explain *why the system looks like this*, it deserves an HPQ.

---

## Where HPQs live (storage)

- **One file per quote** under:
  - `../pilot_quotes/`

- **Filename format (unique, sortable):**
  - `HPQ_<UTCSTAMP>__<slug>.md`
  - Example:
    - `HPQ_2026-01-03T230101Z__self_discoverable_tooling.md`

- **ID format (must match UTCSTAMP):**
  - `HPQ-20260103T230101Z`

---

## Security + truth rules

- **Never** record bearer tokens, API keys, raw secrets, or personal data you don’t want archived.
- If the Human Pilot quote contains a secret, replace it with `[REDACTED]` and note it in `redactions`.
- Prefer **verbatim** copy/paste for the highlight quote.
- If you cannot quote verbatim, set `paraphrase: true` and put the paraphrase in **Context**, not in **Direct quote**.

---

## Required capture fields (minimum viable)

Each HPQ entry must include:

- **Context (last significant directions):** 2–5 bullets that establish what led up to the highlighted quote.
- **Direct quote (verbatim):** the single quote you want to preserve.
- **How it directed the course:** what you did differently because of it.
- **Lore (tweet-size):** <= 280 characters, meant to be “teachably shareable.”
- **MTG mechanics (draft):** an MTG-style mechanical encoding of the directive.
- **References:** links to the work it affected (check-ins, repo paths, test cards).

---

## MTG mechanics guidance (how to translate the quote)

This is a *metaphorical encoding*, not an attempt at balanced MTG design.

Principles:

- The “card” should encode the **function** the directive served.
- Rules text should read like a system constraint or capability.
- Prefer short, crisp rules over walls of text.
- Use existing keyword metaphors when they fit:
  - **Ward** → auth / protection
  - **Scry** → discovery / quick context scan
  - **Tutor** → retrieval / search
  - **Persist** → durability / restart-safe state
  - **Convoke** → parallel agents / shared load

---

## Template (copy/paste)

```md
---
id: HPQ-<UTCSTAMP>
date_local: YYYY-MM-DD HH:MM <TZ>
date_utc: YYYY-MM-DD HH:MM UTC
pilot: <name/handle>
agent: <handle or TEMP-<UTCSTAMP>>
llm_model: <Cascade / none / etc>
paraphrase: false
redactions: []
tags:
  - <tag>
references:
  check_ins:
    - ../CHECK_IN_YYYY-MM-DD_<TOPIC>.md
  test_cards: []
  repos: []
---

# HPQ — <Short title>

## Context (last significant pilot directions)
- <direction 1>
- <direction 2>
- <direction 3>

## Direct quote (verbatim)
> <paste the quote exactly>

## How it directed the course
- <what changed in decisions/actions>

## Lore (tweet-size)
<<=280 chars>

## MTG mechanics (draft)
- **Card name:**
- **Type line:**
- **Mana cost:**
- **Color identity:**
- **Rarity:**
- **Rules text:**
- **Flavor text:** (optional)
- **Design notes:** (optional)

## Montessori extraction (optional)
- **Teaches:**
- **Exercise:**
- **Mastery check:**
- **Common failure modes:**
```

---

## Integration points (so it actually gets used)

- In any Overwatch check-in that was influenced by a high-signal pilot directive, add:

```md
## Quotes from Human Pilot (HPQ)
- HPQ-<UTCSTAMP> — <title>
```

- In repo comms notes (`docs/.mind/Comms/NOTES_...`), optionally include:
  - `HPQ-<UTCSTAMP>` plus a link to the Overwatch entry file.

---

## Retrieval + future Montessori card generation

Because every HPQ is:

- a dedicated file
- machine-indexable via YAML frontmatter
- linked to check-ins / test cards

…it can later be batch-parsed into:

- a “Quotes deck”
- Montessori lesson cards (Teaches / Exercise / Mastery check)
- MTG-style lore/mechanic cards

**Important:** keep HPQ entries small and truthful. Avoid rewriting old ones; if the understanding changes, write a new HPQ entry that references the old ID.
