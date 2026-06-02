# Overwatch Publication Boundary

`.Overwatch` is a source-facing operations knowledgebase. It should publish portable documentation, protocols, small scripts, and source indexes while keeping local machine state and companion assets outside Git.

## Git Source Package

Git candidates after preflight:

- Markdown runbooks, check-ins, source indexes, protocol files, node maps, status boards, and agent profiles.
- Small helper scripts under `ecosystem/` that are needed to audit, scaffold, or validate node documentation.
- Tiny JSON fixtures that are source-facing protocol data rather than runtime exports.
- Hapa UI starter-kit templates under `ecosystem/ui_templates/`.

Source docs should use `$HAPA_*` path tokens from `docs/PATH_TOKENS.md` instead of private absolute checkout paths.

## Companion / Vault Material

Keep these out of public Git:

- Local agent scratch state such as `.hermes/` unless promoted into a formal docs folder.
- Workspace/editor files such as `*.code-workspace`.
- PDFs, images, generated media, audio, videos, and other binary artifacts.
- Raw audit JSON, generated reports, logs, caches, dependency folders, DBs, sidecars, model files, and app bundles.
- Live `.env` files, tokens, private keys, credential JSON, and bearer-token examples.

Represent companion material with a pointer manifest, source citation, content hash, or rebuild instructions instead of checking the payload into this repo.

## Publication Position

Current intended route:

- Source package: clean import or private remote after final preflight.
- Companion artifacts: `$HAPA_VAULT_ROOT` with pointer manifests and hashes.
- Old local history: keep private unless a history scan and operator policy explicitly clear it.

Do not create real remotes, push code, rewrite history, copy assets, purge files, or start Hypercore transfers from this repo without the matching operator gate.

## Verification

Fast checks before commit:

```bash
python3 -m py_compile ecosystem/hapa_env_spot_check.py ecosystem/hapa_ui_starter.py
git diff --check
```

Publication checks before a clean import or remote:

```bash
git status --short --ignored
gitleaks protect --staged --redact --exit-code 1
```

Then prove the HEAD archive has no raw private paths, runtime/env/DB/dependency payloads, oversized assets, or secret findings.
