# Recruiting — System Notes

## Purpose

This folder is a lightweight “recruiting + partnerships” workspace inside `.Overwatch/`.

It exists to:

- preserve high-signal pitches and framing
- keep outreach context attached to the pitch (what landed, what didn’t, who to route to)
- store supporting artifacts (screenshots, links, transcripts) without mixing them into the main Overwatch protocols

## What goes here

- **Target docs**
  - One file per target, e.g. `KIMIK2.md`, `ANDREJ.md`.
- **Artifacts**
  - Store supporting files under `./artifacts/` (screenshots, PDFs, exported chats).
  - Prefer a per-target subfolder when it grows: `./artifacts/<target>/...`.

## Suggested structure for a target doc

- **One-line ask**
- **TL;DR**
- **The pitch**
  - what Hapa is
  - why this target/company fits
  - the trade (what we ask for / what we offer)
- **Safety + privacy guardrails**
- **Pilot proposal**
- **Next steps**
- **Outreach log + negotiation notes**
  - include “signals” from any initial support/gremlin layer vs decision-makers
  - include copy/paste follow-ups for the partnerships team

## Truth + safety rules

- **No secrets**
  - Don’t paste `.node_token` values, API keys, or any private credentials.
- **Prefer verifiable claims**
  - When possible, frame claims as “open-box inspection” verifiable via `GET /health`, `/capabilities`, self-tests, and artifact/log inspection.
- **Keep negotiation context attached**
  - If a pitch evolves (e.g., NDA stance, pricing realities, routing to partnerships), capture it in the target’s outreach log so future messages stay consistent.
