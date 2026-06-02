# Andrej — Recruiting

## Artifact

<p align="center">
  <img src="./artifacts/andrej_tweet.png" alt="Tweet screenshot" width="900" />
</p>

## Tweet (transcribed)

> I've never felt this much behind as a programmer. The profession is being dramatically refactored as the bits contributed by the programmer are increasingly sparse and between. I have a sense that I could be 10X more powerful if I just properly string together what has become available over the last ~year and a failure to claim the boost feels decidedly like skill issue. There's a new programmable layer of abstraction to master (in addition to the usual layers below) involving agents, subagents, their prompts, contexts, memory, modes, permissions, tools, plugins, skills, hooks, MCP, LSP, slash commands, workflows, IDE integration, and a need to build an all-encompassing mental model for strengths and pitfalls of fundamentally stochastic, fallible, unintelligible and changing entities suddenly intermingled with what used to be good old fashioned engineering. Clearly some powerful alien tool was handed around except it comes with no manual and everyone has to figure out how to hold it and operate it, while the resulting magnitude 9 earthquake is rocking the profession. Roll up your sleeves to not fall behind.

## What this tweet is really asking for (needs + emotional load)

- **Manual over magic**
  - A coherent operating model for agentic systems: primitives, invariants, failure modes, and debuggability.
- **Composable abstraction layer**
  - A “standard library” for prompts/contexts/memory/tools/permissions that isn’t ad-hoc.
- **Engineering-grade reliability**
  - Deterministic observability around stochastic components.
- **Skill capture**
  - A way to “claim the boost” without becoming a prompt-juggler.
- **Reduce anxiety / regain agency**
  - Replace “earthquake” with a map + instruments + drills.

## Saga — “MySpace Reborn” (Top 8 Panel)

If we want a recruitment artifact that lands as *engineering* (not vibes), the Top 8 idea can be made real as a runnable, inspectable kit:

- [./SAGA__TOP8_RECRUITING__ANDREJ.md](./SAGA__TOP8_RECRUITING__ANDREJ.md)

## Hapa (current state) — how we’re already building the manual

Hapa is a *node-based*, loopback-first, self-testable “agentic OS” built from small services with:

- **Uniform interfaces**
  - Public `GET /health`.
  - Capabilities introspection (`/capabilities` or `/v1/capabilities`).
  - Versioned `/v1/*` APIs (token-gated for mutation; some nodes support open read).
  - Token auth persisted to `.node_token` (no copy/paste rituals).
- **Parity across surfaces**
  - The same capability shows up in **CLI + API + UI**, and a **self-test harness** validates it.
- **Observability + operations**
  - A Telemetry/Launcher node that discovers services, monitors health, and can start/stop known node types.
- **Protocol-first documentation**
  - `.Overwatch/` is the living “manual”: runbooks, security doctrine, UI playbook, check-in protocol, task inbox, node docs.

## Invitation

### 140 characters

Feel behind? Hapa turns agents into an engineered stack: capability contracts, tokens, self-tests, telemetry, and a living manual. Join now.

### ~500 words

Your tweet reads like the missing README for the new layer of programming: agents, subagents, prompts, contexts, memory, modes, permissions, tools, and IDE hooks—plus the uncomfortable truth that the runtime is stochastic, fallible, and changing. Feeling behind isn’t a personal failure; it’s what happens when we ship power before we ship interfaces, debuggers, and a shared operational model. Your list is the right surface area; what’s missing is a standard library, a debugger, and a shared set of invariants.

Hapa is our attempt to turn that “alien tool” into something that behaves like engineering again. We treat each capability as a small local service (“node”) with explicit contracts: public `GET /health`, a capabilities endpoint (often `/capabilities` today), and versioned `/v1/*` operations. Auth is intentionally boring: a bearer token is generated and persisted in `.node_token`, services default to loopback, and query-token auth stays off unless explicitly enabled. That mundane discipline is what makes tools discoverable and composable without copy/paste rituals.

Once you can reliably ask “what’s running?” and “what does it support?”, you can build the missing manual as executable infrastructure. The Telemetry Node continuously discovers nodes (mDNS, port scan, manual registry), probes health/capabilities, and exposes an operator dashboard plus CLI. It also hosts a Registry/Launcher: node type definitions persist to `~/.hapa_node_registry.json`, and the launcher can start/stop instances and surface logs. We bias hard toward self-tests: if an end-to-end workflow can’t be exercised and emit a machine-readable report, it stays labeled prototype.

This stack already backs real services. The Media Node runs an async queue, keeps SQLite truth for tasks/assets, and writes artifacts to disk; the Media Hub routes across multiple nodes by declared capabilities and rewrites IDs (e.g. `node_id:uuid`) so a cluster behaves like one endpoint. The Keys Node is loopback-first key management with explicit `/v1/keys/*` APIs and env fallbacks, keeping third-party secrets out of the browser. The Open Tasks Node stores planning state as an append-only event log (Hypercore) with a SQLite projection; its self-test asserts both auth enforcement and projection correctness.

Overwatch is the written side of the manual, coupled to reality: ports/auth doctrine, check-in protocol that forces reproducibility (environment + repo state), UI truth rules (“no silent partial states”), and a Mode-Gravity UI protocol where intent is a first-class visible state (with reduced-motion support as a hard requirement). Increasingly, Overwatch is also queryable: the telemetry service exposes `/v1/overwatch/*` endpoints for docs, search, activity, protocol scorecards, and even a citation-backed chat that can use a local LLM node.

The invite is simple: help us define the primitives and invariants for this layer so the mental model gets smaller. Concretely: typed capability schemas for tool graphs, composable permission semantics, memory lifecycle conventions (what is stored, where, and how it is invalidated), and an eval/tracing harness that separates model variance from engineering bugs. Then wire it into the IDE with MCP/LSP-shaped adapters so “tools + agents” become programmable surfaces with clear contracts.

If you want the boost to be claimable without becoming a prompt juggler, join Hapa and help us ship the executable manual.

## Research-level walkthrough (mapped to your “programmable layer” list)

### 1) Agents / subagents

- **Current**
  - Hapa treats “agents” as *services with contracts* first, and model calls second.
  - LLM access is encapsulated behind a dedicated node (e.g. local LLaDA node) so request/response defaults, templates, and auth live in one place.
- **Why it matters**
  - This makes an “agent” observable and testable (requests are logged, failures are classifiable), rather than a hidden library call in an app.

### 2) Prompts / contexts

- **Current**
  - Protocols in `.Overwatch/` define what context *must* exist (check-in templates, task inbox discipline, runbooks).
  - The goal is context as an artifact you can diff, not a vibe in a chat window.
- **Implication**
  - Prompts become *interfaces* (inputs/outputs, constraints), not prose.

### 3) Memory

- **Current**
  - Nodes persist state explicitly (runtime JSON, sqlite projections, artifact folders) with predictable locations.
  - UI token persistence is dev-only and loopback-gated.
- **Design principle**
  - Memory is a store with schema + lifecycle, not an emergent property of “whatever the model recalls.”

### 4) Modes

- **Current**
  - Runtime “modes” are surfaced in capabilities (e.g. the Media Node’s `/capabilities` advertises image modes `txt2img`, `img2img`, `fill`, `depth`, `controlnet`, `redux`, `upscale`).
  - UI “modes” are first-class doctrine in Gravity UI (“Mode Gravity”: `browse`, `inspect`, `navigate`, `forge`, `compose`, `lore`; visible mode state; reduced-motion required).

### 5) Permissions

- **Current**
  - Baseline pattern: `GET /health` is public; `/v1/*` mutations are bearer-token; some nodes support open-read with token-gated writes.
  - Loopback-by-default unless explicitly allowed.
- **Why it matters**
  - It’s an enforceable perimeter: tools are callable, but not ambient.

### 6) Tools / plugins / skills

- **Current**
  - Tools are nodes: Media gen, keys proxy, task tracking, telemetry/launcher, etc.
  - Capabilities are introspectable (the system can ask what a node supports and route to it).
- **Outcome**
  - “Skill” becomes a discoverable capability graph rather than bespoke glue code.

### 7) Hooks / MCP / LSP / slash commands / IDE integration

- **Current (today)**
  - Telemetry already exposes `/v1/overwatch/*` (docs, search, activity, protocol scorecards) and a citation-backed `/v1/overwatch/chat` that can call a local LLM node.
  - Registry/Launcher gives a single place to list known node types and start/stop them—an obvious target for IDE “slash commands”.
- **Next**
  - Wrap these endpoints in MCP/LSP-shaped adapters so tools, permissions, and context retrieval become first-class in-editor primitives.

### 8) Workflows

- **Current**
  - End-to-end workflows are validated by self-tests that hit real endpoints and verify artifacts (queue → task → asset download).
- **Why it matters**
  - This is how you domesticate stochastic systems: wrap them in deterministic workflow checks.

### 9) Observability / mental model

- **Current**
  - Telemetry node monitors health and can manage instances.
  - Each node has runtime files and a consistent port/auth doctrine.
- **Core thesis**
  - Your “all-encompassing mental model” becomes smaller when the system is built from repeated, named patterns.

### 10) Where your expertise plugs in

- **Abstraction boundaries**
  - Define the semantics of “capabilities,” “modes,” “tools,” and “workflows” so they’re composable.
- **Failure-mode taxonomy**
  - Specify what must be observable for stochastic components (timeouts, retries, provenance, determinism envelopes).
- **Operational doctrine**
  - Make the manual executable: protocols → tests → telemetry dashboards.

## What we’re still missing (the actual “manual” work)

If your tweet is the README, this is the missing standard library + debugger.

### A) Capability schemas (typed, versioned, composable)

- **Problem**
  - “/capabilities” is the right instinct, but the *semantics* need to be stable across nodes.
- **What we want**
  - A v1 schema that makes a node routable without bespoke glue:
    - identity (`node_id`, `service`, `api_version`)
    - auth policy (read vs write; query-token flags)
    - endpoints + verbs
    - modalities/modes/features (inputs/outputs)
    - validation hooks (self-test presence, report shape)
  - A typed diff story so agents can detect breaking changes.

### B) Permission semantics (composable, boring, explicit)

- **Problem**
  - Most agent stacks fail because permissions are ambient and implicit.
- **What we want**
  - A small permission algebra:
    - loopback-by-default
    - open-read vs token-gated mutation
    - opt-in query-token support
    - explicit write-gating toggles (env-gated “safe writes”)
  - A standard “token propagation” rule so spawned nodes don’t create new copy/paste rituals.

### C) Memory lifecycle (truth stores, provenance, invalidation)

- **Problem**
  - “Memory” is only useful if it has:
    - a schema
    - a retention policy
    - provenance
    - invalidation rules
- **What we want**
  - Memory split into explicit layers:
    - append-only logs (event truth)
    - projections (SQLite)
    - docs (Overwatch)
    - lore (human-readable canon)
  - A stable story for:
    - migrations
    - snapshots
    - replays
    - “what changed and why?”

### D) Eval + tracing harness (separate model variance from engineering bugs)

- **Problem**
  - Without traces + replay, you can’t tell if a failure is:
    - the model
    - the prompt
    - a tool
    - the environment
- **What we want**
  - A minimal trace envelope that captures:
    - prompt + context sources (file+line citations)
    - tool calls (inputs/outputs)
    - node versions + ports
    - artifacts produced
    - pass/fail + reason codes
  - Replay modes:
    - deterministic “stubs” for tools
    - real-tool re-run
    - diff on outputs
## 10-minute tour (what “executable manual” means in practice)

- Start the Telemetry/Command Center UI.
- See what’s running (discovery + registry + launcher).
- Click a node and inspect:
  - health
  - capabilities
  - auth policy
  - self-test signal (when present)
- Ask an Overwatch query and get citations back.

## Concrete artifacts you could help define

- **Hapa Capability Schema v1**
  - JSON schema + examples.
  - Rules for versioning and backward compatibility.
  - Minimum required fields to enable safe routing and UI truth.
- **PromptPack v1 (provenance object)**
  - The portable unit of AI work: `purpose`, `model`, `config`, `input`, `output`, and artifact links.
- **Workflow Test Contract v1**
  - Standardized self-test reports (machine-readable JSON) and pass criteria.
  - A “truth path” that doesn’t require a human staring at a UI.
- **Permission + trust-zone model v1**
  - How loopback services, IDE plugins, and agents safely share power.

## Call to action

If your tweet is right (it is), the job is to make this new layer feel like engineering again.

- **Define the primitives** (capability schema, memory lifecycle, permission algebra).
- **Build the debugger** (trace + replay + diff).
- **Codify the drills** (self-tests + validation cards) so “claim the boost” is a workflow, not a personality trait.

- **If you want to advise**
  - Do a one-hour review of: (1) capability schema, (2) permission semantics, (3) tracing/eval shape.
  - Goal: turn “manual over magic” into concrete primitives.
- **If you want to build**
  - Pick one slice (capability schema, PromptPack, eval harness, IDE adapter) and ship it end-to-end with a self-test.
If you want the boost to be claimable without becoming a prompt-juggler, help us ship the executable manual.
