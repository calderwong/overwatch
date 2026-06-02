import argparse
import json
import os
import platform
import subprocess
import sys
import time
from pathlib import Path


def _run(cmd, timeout_seconds):
    started = time.time()
    try:
        proc = subprocess.run(
            cmd,
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            text=True,
            timeout=timeout_seconds,
            check=False,
        )
        out = (proc.stdout or "").strip()
        err = (proc.stderr or "").strip()
        text_out = out if out else err
        return {
            "cmd": " ".join(cmd),
            "ok": proc.returncode == 0,
            "returncode": proc.returncode,
            "output": text_out[:500],
            "duration_ms": int((time.time() - started) * 1000),
        }
    except FileNotFoundError:
        return {
            "cmd": " ".join(cmd),
            "ok": False,
            "error": "not_found",
            "duration_ms": int((time.time() - started) * 1000),
        }
    except subprocess.TimeoutExpired:
        return {
            "cmd": " ".join(cmd),
            "ok": False,
            "error": "timeout",
            "duration_ms": int((time.time() - started) * 1000),
        }


def _detect_project_kinds(project: Path):
    return {
        "node": (project / "package.json").exists(),
        "python": (project / "requirements.txt").exists()
        or (project / "pyproject.toml").exists()
        or (project / "setup.py").exists(),
        "swift": (project / "Package.swift").exists(),
        "docker": (project / "Dockerfile").exists()
        or (project / "docker-compose.yml").exists()
        or (project / "compose.yml").exists(),
    }


def _env_spot_check(project: Path, timeout_seconds: float):
    kinds = _detect_project_kinds(project)

    checks = []
    warnings = []

    if str(project).startswith("$HAPA_WINDOWS_HAPA_AG_ROOT"):
        warnings.append(
            "Known footgun: avoid setting working directory to $HAPA_WINDOWS_HAPA_AG_ROOT; prefer git -C and npm --prefix absolute-path invocation."
        )

    if not project.exists():
        return {
            "ok": False,
            "error": "project_not_found",
            "project": str(project),
            "kinds": kinds,
            "checks": [],
            "warnings": warnings,
        }

    checks.append({"name": "git", "result": _run(["git", "--version"], timeout_seconds)})

    if kinds["python"] or True:
        checks.append(
            {"name": "python3", "result": _run(["python3", "--version"], timeout_seconds)}
        )
        checks.append(
            {
                "name": "pip",
                "result": _run(["python3", "-m", "pip", "--version"], timeout_seconds),
            }
        )

    if kinds["node"]:
        checks.append({"name": "node", "result": _run(["node", "--version"], timeout_seconds)})
        checks.append({"name": "npm", "result": _run(["npm", "--version"], timeout_seconds)})

        node_modules = project / "node_modules"
        checks.append(
            {
                "name": "node_modules",
                "result": {
                    "ok": node_modules.exists(),
                    "path": str(node_modules),
                    "error": None if node_modules.exists() else "missing",
                },
            }
        )
        if not node_modules.exists():
            warnings.append(
                "node_modules/ is missing. Avoid running npm tests/builds until dependencies are installed (choose npm ci vs npm install)."
            )

    if kinds["python"]:
        venv_dir = project / ".venv"
        venv_python = venv_dir / "bin" / "python"
        checks.append(
            {
                "name": "venv",
                "result": {
                    "ok": venv_python.exists(),
                    "path": str(venv_python),
                    "error": None if venv_python.exists() else "missing",
                },
            }
        )
        if not venv_python.exists():
            warnings.append(
                ".venv is missing (or incomplete). Prefer creating/activating a venv before running Python tests or installing requirements."
            )

    if kinds["swift"]:
        checks.append({"name": "swift", "result": _run(["swift", "--version"], timeout_seconds)})
        if platform.system() == "Darwin":
            checks.append(
                {"name": "xcode-select", "result": _run(["xcode-select", "-p"], timeout_seconds)}
            )

    if kinds["docker"]:
        checks.append({"name": "docker", "result": _run(["docker", "--version"], timeout_seconds)})
        checks.append(
            {"name": "docker_compose", "result": _run(["docker", "compose", "version"], timeout_seconds)}
        )

    required = set()

    required.add("git")
    required.add("python3")
    required.add("pip")

    if kinds["node"]:
        required.update(["node", "npm", "node_modules"])

    if kinds["python"]:
        required.update(["venv"])

    if kinds["swift"]:
        required.add("swift")
        if platform.system() == "Darwin":
            required.add("xcode-select")

    if kinds["docker"]:
        required.update(["docker", "docker_compose"])

    results_by_name = {}
    for c in checks:
        name = c["name"]
        res = c["result"]
        ok = bool(res.get("ok"))
        results_by_name[name] = ok

    missing_required = sorted([name for name in required if not results_by_name.get(name, False)])

    return {
        "ok": len(missing_required) == 0,
        "project": str(project),
        "kinds": kinds,
        "platform": {
            "system": platform.system(),
            "release": platform.release(),
            "machine": platform.machine(),
        },
        "checks": checks,
        "required": sorted(required),
        "missing_required": missing_required,
        "warnings": warnings,
    }


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--project", required=True)
    parser.add_argument("--timeout-seconds", type=float, default=3.0)
    parser.add_argument("--json", action="store_true")
    args = parser.parse_args()

    project = Path(args.project).expanduser().resolve()

    report = _env_spot_check(project, timeout_seconds=args.timeout_seconds)

    if args.json:
        sys.stdout.write(json.dumps(report, indent=2, sort_keys=True) + "\n")
    else:
        ok = report.get("ok")
        sys.stdout.write(f"ok: {str(ok).lower()}\n")
        sys.stdout.write(f"project: {report.get('project')}\n")
        kinds = report.get("kinds") or {}
        sys.stdout.write("kinds:\n")
        for k, v in kinds.items():
            sys.stdout.write(f"  - {k}: {str(bool(v)).lower()}\n")

        missing = report.get("missing_required") or []
        if missing:
            sys.stdout.write("missing_required:\n")
            for name in missing:
                sys.stdout.write(f"  - {name}\n")

        warnings = report.get("warnings") or []
        if warnings:
            sys.stdout.write("warnings:\n")
            for w in warnings:
                sys.stdout.write(f"  - {w}\n")

    raise SystemExit(0 if report.get("ok") else 1)


if __name__ == "__main__":
    main()
