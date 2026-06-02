# Kimik2 — Partnership Pitch

## One-line ask

Let us use Kimik2 *free during pre-release + early beta* in exchange for making Kimik2 the **default “Support Agent”** inside Hapa (our operator-grade agentic system) before launch.

## TL;DR

Hapa is a **local-first, node-based agentic OS**: small services ("nodes") with uniform contracts, self-tests, and an operator console, all governed by a living protocol/knowledgebase (`.Overwatch/`).

We’re willing to make Kimik2 the **first-class, default support brain** for:

- onboarding
- troubleshooting (health/capabilities/auth/ports)
- runbooks + docs Q&A
- “what do I do next?” guidance

In return, we’re asking Kimik2’s company to treat Hapa as a **distribution + evaluation channel**: free usage now, in exchange for default placement and high-signal product feedback.

---

## What is Hapa (the system)

Hapa is being built as an *engineered* alternative to “prompt magic”: it’s meant to be debuggable, composable, and operationally boring.

### Core principles

- **Manual over magic**
  - Protocols and runbooks are first-class. The “how” lives in `.Overwatch/`.
- **Loopback-by-default security**
  - Services bind to `127.0.0.1` unless explicitly allowed.
  - Tokens are treated like passwords.
- **Uniform service contracts**
  - Public `GET /health`.
  - Introspection via `/capabilities`.
  - Versioned `/v1/*` APIs, bearer-token gated for mutation.
  - Tokens persist to `.node_token` to avoid copy/paste rituals.
- **Parity across surfaces**
  - Every real capability should exist as **API + CLI + UI**, with an automated **self-test**.
- **Truth-safe operations**
  - Prefer machine-verifiable signals (health checks, capability diffs, self-test JSON reports) over vibes.

### The shape of the ecosystem

In practice, “Hapa” is a constellation of small local nodes (FastAPI/Node/Electron apps) that:

- expose capabilities
- accept authenticated requests
- produce artifacts (files) + persistent state (often SQLite)
- can be discovered/managed by an operator console

---

## What exists in this workspace right now

This workspace is effectively the *pre-release Hapa lab*. The authoritative “manual” is:

- `${HAPA_DESKTOP_ROOT}/.Overwatch/`

And the active node ecosystem includes (representative, not exhaustive):

### Overwatch (umbrella knowledgebase)

- **Docs + runbooks + security doctrine**
  - ports/auth conventions
  - check-in protocol (environment + validation discipline)
  - UI systems playbook + Gravity UI doctrine
- **Task tracking + activity history**
  - status board, task inbox, check-ins
- **Protocols that the code is expected to follow**

### Telemetry / Launcher node

- Discovers nodes, probes health/capabilities, and provides:
  - operator dashboard UI
  - CLI tooling
  - registry/launcher to start/stop known node types

### Media generation node + hub

- Async queue for image tasks, artifact storage, downloadable assets.
- Hub/router behavior to present multiple backend nodes as one endpoint.

### Keys / secret management

- Loopback-first key vault and/or proxy patterns.
- The design goal: **frontend never holds third-party API keys**.

### Task / planning node(s)

- A dedicated Open Tasks node exists as a truth store for work state.

### LLM node(s)

- Local LLM access exists as a node (so templates/defaults/auth are centralized).

### Prototypes + supporting projects

- Operator UI experiments (Electron/React)
- 3D / UI stations (e.g., LuminaStem)
- Swift-native exploration (e.g., Cymatica)
- Additional nodes/prototypes (avatar lineage, agent registry, consul proto)

The important part: **Hapa already behaves like a system**, not a single app.

---

## Why Kimik2 fits

We need a “default support agent” that can succeed at:

- **Explaining the system** (nodes, ports, tokens, why loopback, what’s safe)
- **Debugging with receipts** (ask for `/health`, `/capabilities`, logs; produce step-by-step triage)
- **Reducing operator friction** (no dead ends; always a next action)
- **Living in an ops context** (real users, real failures, real environments)

If Kimik2 is strong at *support-style reasoning* (triage, clarity, procedures), then Hapa is a natural distribution path.

---

## The trade: Free usage ↔ Default placement

### What we’re asking Kimik2’s company for

- **Free usage** of Kimik2 for:
  - our pre-release development
  - closed beta
  - early launch window

This can be structured as:

- a credit grant (preferred)
- a usage waiver up to an agreed ceiling
- a timeboxed “pilot” with renewal gates

### What you get in return

- **Default support placement** inside Hapa (pre-release, not “later”):
  - Kimik2 appears as the default “Support” brain for the operator.
  - When users ask for help (docs, setup, troubleshooting), Kimik2 is the first suggestion.
- **A high-signal evaluation channel**
  - Hapa’s workflows naturally generate structured telemetry:
    - what question was asked
    - what tools were invoked
    - whether the steps resolved the issue
    - what failed and why
- **Early influence on an emerging standard**
  - We’re actively defining capability schemas, protocol surfaces, and tool semantics.
  - Kimik2 can shape the default “support agent” contract for agentic systems.

---

## What “Default Support Agent” means concretely

We’re not proposing vague “branding.” We mean:

- **UI placement**
  - A dedicated Support panel/route/button labeled Kimik2.
  - “Need help?” calls route to Kimik2 first.
- **CLI placement**
  - A `support` command that can:
    - summarize system state
    - run safe diagnostics (`/health`, capability checks)
    - explain next steps
- **Ops/tool placement**
  - Kimik2 is allowed to call *read-only* diagnostics tooling by default.
  - Write operations remain gated (explicit user intent + token).

---

## Safety + privacy guardrails (non-negotiable)

To make this viable for both sides:

- **No raw secrets in prompts**
  - Tokens/keys are stored in `.node_token` / Keys Node and never pasted into chat.
- **Loopback-first by default**
  - Local services aren’t exposed to the LAN unless intentionally configured.
- **Clear consent boundaries**
  - If any support transcripts are shared back as feedback, it must be opt-in and scrubbed.
- **Fallback behavior**
  - If Kimik2 is unavailable, the system can fall back to a local model for basic guidance.

---

## What we can provide to Kimik2 (beyond distribution)

- **Structured eval harnesses**
  - “Support agent self-tests” that validate:
    - correctness on known runbooks
    - refusal behavior when asked for secrets
    - tool-use discipline (don’t hallucinate endpoints)
- **Product feedback that is unusually concrete**
  - We bias toward:
    - repro steps
    - logs
    - capability diffs
    - validation signals
- **A long-term default lane**
  - If the partnership works, Kimik2 becomes *the* known-good support layer when Hapa is installed.

---

## Proposed pilot structure (simple + fair)

### Phase 0 — 1 week (integration)

- We wire Kimik2 behind our existing “keys/proxy” pattern (no browser keys).
- We implement a minimal “Support Agent” surface in UI/CLI.

### Phase 1 — 2–4 weeks (closed beta)

- Ship Kimik2 as default support agent for a small cohort.
- Measure:
  - resolution rate
  - time-to-resolution
  - escalation rate

### Phase 2 — launch window

- Expand to all users.
- Publish attribution (“Support powered by Kimik2”) and a short case study.

---

## Next steps

- **You**: confirm whether “free usage” is feasible as a pilot credit grant and what ceiling/timebox is acceptable.
- **Us**: share the intended support-agent surface area (UI/CLI/API), and implement a minimal integration quickly.
- **Both**: agree on:
  - branding/attribution language
  - privacy/telemetry boundaries
  - success criteria + renewal gate

If Kimik2 wants a credible path to becoming the *default support brain* inside an operator-grade agentic system, this is that path.

---

## Outreach log + negotiation notes

- **Meta**
  - Cultivated at the pilot’s request (“do this because it’s useful lololol”) so the negotiation context and framing improvements stay attached to the pitch.

### Signals from initial Kimi Membership chat (“Kimmmmy” support)

- **Coupon != partnership**
  - Support can offer a *first-month* membership coupon, but clarified it’s not an ongoing dev grant.
  - Partnership credits and default-placement deals require routing to the partnerships team.
- **Tone read**
  - The pitch structure (architecture + guardrails + phased pilot) landed as “engineer + spreadsheet friendly.”

### NDA stance + alternative (open-box inspection)

- **We can’t sign paperwork on behalf of a decentralized network**
  - We don’t require an NDA from them.
- **Instead, offer a guided, read-only crawl**
  - Kimik2 agents can verify claims in a live environment via:
    - `GET /health`
    - authed `/capabilities`
    - node self-tests (where available)
    - logs/artifacts inspection
  - The goal is “robots talking to robots while humans watch dashboards.”

### Additional ask (low-cost, high-signal)

- **Designated PM point-of-contact**
  - A single PM/owner we can ping to sanity-check edge cases while we architect the integration.

### Suggested follow-up message to partnerships (copy/paste)

We’d like to explore a partnership pilot: **free Kimik2 usage during pre-release/early beta** in exchange for making Kimik2 the **default Support Agent** inside Hapa before launch.

We don’t need an NDA and can’t sign paperwork on behalf of a decentralized network. Instead, we can offer an “open-box inspection” in a live environment: Kimik2 agents get **read-only** access to crawl the running mesh, hit each node’s `GET /health` and `/capabilities`, run self-tests, and inspect logs/artifacts to verify claims in real time.

Bonus ask: a designated PM point-of-contact for fast architecture feedback (Slack/Discord/email) so the integration stays honest and the feedback loop stays tight.
