# Environment Spot Check Protocol — Preflight before build/test (anti-hang)

**Maintainer:** Overwatch (Cascade)
**Last updated:** 2026-01-07
**Version:** 0.1.0

This protocol exists to prevent agents from getting stuck (especially in Windsurf) when running terminal commands by requiring a fast, non-interactive **Spot Check** before any build/test/validation work.

## When required

Run a Spot Check before:

- any build / test / self-test / typecheck command
- any dependency install (npm/pip/SwiftPM resolve) initiated by an agent
- starting any long-running dev server (Vite, FastAPI, Electron, etc.)

If the Spot Check fails, do **not** proceed with heavy commands. Record the missing dependency and stop.

---

## Common hang patterns (workspace lessons)

- **Mounted volume cwd failures**
  - Symptom: commands like `ls .` or `git status` fail with “Unable to read current working directory”.
  - Pattern: setting the working directory inside `/Volumes/...` paths can be flaky.
  - Mitigation: run commands from a stable cwd and use absolute-path invocation:
    - `git -C $HAPA_WINDOWS_HAPA_AG_ROOT ...`
    - `npm --prefix $HAPA_WINDOWS_HAPA_AG_ROOT ...`

- **Interactive prompts**
  - Symptom: agent waits forever because the command is prompting (credentials, TTY UI, license acceptance).
  - Mitigation: prefer `--version/--help` probes; avoid login flows; ask Human Pilot to do credentialed steps.

- **Watch mode / infinite servers**
  - Symptom: `npm test` or dev servers never exit (watch mode), so the agent blocks.
  - Mitigation: prefer CI/non-watch flags and always record the stop mechanism and the health URL.

- **Huge output / stuck render**
  - Symptom: UI becomes unresponsive due to massive stdout/stderr.
  - Mitigation: reduce verbosity and redirect output to a log file when possible.

## Spot Check (fast pass)

### 0) Command safety (Windsurf anti-hang)

- Prefer read-only probes first:
  - `--version`
  - `--help`
  - `--dry-run` (when supported)
- Never run interactive commands in an agent-driven terminal:
  - login flows
  - editors
  - prompts that wait for input
- Avoid “watch mode” / interactive test runners:
  - For Node tests, prefer `CI=1` or explicit `--watch=false` flags when available.
- Put an upper bound on long operations:
  - use built-in timeouts when available
  - otherwise break work into smaller commands
- For dev servers / daemons:
  - ensure there is a stop mechanism (Ctrl+C or a `stop` command)
  - ensure there is a health check (`GET /health`) and you record the URL
- Avoid huge output that can freeze UIs:
  - prefer quieter flags
  - or redirect output to an artifact/log file

### 1) Path + working-directory sanity

- Confirm the repo path exists.
- Prefer absolute paths.

Known footgun (workspace-specific): commands may intermittently fail if the working directory is set inside:

- `$HAPA_WINDOWS_HAPA_AG_ROOT`

Workaround:

- use `git -C <repo> ...`
- use `npm --prefix <repo> ...`

### 2) Core toolchain presence (minimum set)

At minimum, Spot Check should confirm the presence of:

- `git`
- `python3` + `pip`

Project-specific additions:

- Node repos: `node` + `npm`
- SwiftPM repos: `swift` + Xcode toolchain (`xcode-select -p`)
- Docker repos: `docker` (and `docker compose`)

Platform-specific additions:

- macOS Swift work: `xcode-select -p`

Commands (macOS examples):

```bash
git --version
python3 --version
python3 -m pip --version
node --version
npm --version

# Swift projects only
swift --version
xcode-select -p

# Docker projects only
docker --version
docker compose version
```

### 3) Repo-local dependency existence (fast heuristics)

Node repos:

- `package.json` exists
- `node_modules/` exists
  - If missing, do not run tests yet; explicitly choose an install strategy (`npm ci` vs `npm install`).

Python repos:

- `.venv/` exists and is the expected Python version for the repo
- `requirements.txt` exists

SwiftPM repos:

- Prefer repo-provided “doctor/smoke” scripts when present (they usually fail faster and more truthfully than a full build).

### 4) External dependencies / credentials

If the next command would require:

- Hugging Face authentication (`hf auth login`)
- Git or npm credentials prompts
- Docker registry login
- cloud API keys

Stop and ask the Human Pilot to perform the credentialed step.

Security rule:

- Never paste tokens/API keys into chat or logs.
- Record only where the secret is sourced from (env var name / file path).

---

## Recording the Spot Check (required)

In the check-in **Evidence / Validation** section, record:

- **Spot Check commands run**
- **Observed signals**
  - versions detected
  - missing tools
  - path/CWD issues
- **Decision**
  - proceed
  - stop (and why)

---

## Optional helper (recommended): Overwatch Spot Check script

A fast, non-interactive helper script lives at:

- `$HAPA_OVERWATCH_ROOT/ecosystem/hapa_env_spot_check.py`

Examples:

```bash
python3 $HAPA_OVERWATCH_ROOT/ecosystem/hapa_env_spot_check.py --project $HAPA_DEV_PROTO_ROOT

python3 $HAPA_OVERWATCH_ROOT/ecosystem/hapa_env_spot_check.py \
  --project $HAPA_DEV_PROTO_ROOT \
  --json
```

Pass signal:

- exit code `0`
- JSON output includes `ok: true`
