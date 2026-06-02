#!/usr/bin/env python3

import argparse
import json
import shutil
from dataclasses import dataclass
from pathlib import Path
from typing import Any, Dict, List, Optional


OVERWATCH_ROOT = Path(__file__).resolve().parent.parent
PLAYBOOK_PATH = OVERWATCH_ROOT / "ecosystem" / "UI_SYSTEMS_PLAYBOOK.md"
STARTER_KIT_PATH = OVERWATCH_ROOT / "ecosystem" / "UI_STARTER_KIT.md"
TEMPLATES_ROOT = OVERWATCH_ROOT / "ecosystem" / "ui_templates"


@dataclass(frozen=True)
class AuditResult:
    project_dir: str
    has_package_json: bool
    detected: List[str]
    hints: List[str]


@dataclass(frozen=True)
class ScaffoldOp:
    template: str
    dest: str
    status: str


def _read_json(path: Path) -> Optional[Dict[str, Any]]:
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except Exception:
        return None


def _detect_from_package_json(package_json: Dict[str, Any]) -> List[str]:
    deps: Dict[str, str] = {}
    for k in ("dependencies", "devDependencies", "peerDependencies"):
        v = package_json.get(k)
        if isinstance(v, dict):
            deps.update({str(name): str(ver) for name, ver in v.items()})

    detected: List[str] = []

    if "@astrouxds/astro-web-components" in deps:
        detected.append("astro_uxds")

    if "@react-three/fiber" in deps or "three" in deps:
        detected.append("spatial_3d")

    if "tailwindcss" in deps:
        detected.append("tailwind")

    # shadcn/ui is file-driven; detect common peer deps
    has_radix = any(name.startswith("@radix-ui/") for name in deps.keys())
    has_clsx = "clsx" in deps
    has_tw_merge = "tailwind-merge" in deps
    if has_radix or (has_clsx and has_tw_merge):
        detected.append("shadcn_like")

    return sorted(set(detected))


def audit_project(project_dir: Path) -> AuditResult:
    project_dir = project_dir.resolve()

    detected: List[str] = []
    hints: List[str] = []

    package_json_path = project_dir / "package.json"
    components_json_path = project_dir / "components.json"

    package_json = _read_json(package_json_path) if package_json_path.exists() else None
    if package_json is not None:
        detected.extend(_detect_from_package_json(package_json))
    else:
        hints.append("No readable package.json found; dependency-based detection skipped.")

    if components_json_path.exists():
        detected.append("shadcn_components_json")

    hapa_kit_dirs = [
        project_dir / "src" / "lib" / "hapa",
        project_dir / "lib" / "hapa",
    ]
    if any((d / "index.ts").exists() for d in hapa_kit_dirs):
        detected.append("hapa_ui_kit")

    detected = sorted(set(detected))

    if "astro_uxds" in detected:
        hints.append("Detected Astro UXDS dependency. Use it for operator/admin surfaces.")

    if "shadcn_components_json" in detected or "shadcn_like" in detected:
        hints.append("Detected shadcn-style setup. Use it for consumer surfaces.")

    if "spatial_3d" in detected:
        hints.append("Detected 3D stack (three/R3F). Apply Nexus layout + performance/escape rules.")

    hints.append(f"Playbook: {PLAYBOOK_PATH}")
    hints.append(f"Starter kit: {STARTER_KIT_PATH}")

    return AuditResult(
        project_dir=str(project_dir),
        has_package_json=package_json is not None,
        detected=detected,
        hints=hints,
    )


def _choose_tokens_dest(project_dir: Path) -> Path:
    src_dir = project_dir / "src"
    if src_dir.exists() and src_dir.is_dir():
        return src_dir / "hapa_tokens.css"
    return project_dir / "hapa_tokens.css"


def _choose_hapa_kit_dest(project_dir: Path) -> Path:
    src_dir = project_dir / "src"
    if src_dir.exists() and src_dir.is_dir():
        return src_dir / "lib" / "hapa"
    return project_dir / "lib" / "hapa"


def _scaffold_plan(project_dir: Path, surface: str) -> List[Dict[str, Any]]:
    surface = surface.strip().lower()
    ops: List[Dict[str, Any]] = []

    def add(template_rel: str, dest: Path) -> None:
        src = (TEMPLATES_ROOT / template_rel).resolve()
        ops.append(
            {
                "template": str(src),
                "dest": str(dest),
            }
        )

    def add_tree(template_dir_rel: str, dest_root: Path) -> None:
        src_root = (TEMPLATES_ROOT / template_dir_rel).resolve()
        if not src_root.exists() or not src_root.is_dir():
            add(template_dir_rel, dest_root)
            return

        for src in sorted(src_root.rglob("*")):
            if not src.is_file():
                continue
            rel = src.relative_to(src_root)
            add(str(Path(template_dir_rel) / rel), dest_root / rel)

    tokens_dest = _choose_tokens_dest(project_dir)
    hapa_kit_dest = _choose_hapa_kit_dest(project_dir)

    if surface in ("ops", "operator", "admin", "astro"):
        add("hapa_tokens.css", tokens_dest)
        add_tree("hapa", hapa_kit_dest)
        add("astro/setupAstro.ts", project_dir / "src" / "astro" / "setupAstro.ts")
        return ops

    if surface in ("consumer", "shadcn", "ui"):
        add("hapa_tokens.css", tokens_dest)
        add_tree("hapa", hapa_kit_dest)
        add("shadcn/components.json", project_dir / "components.json")
        add("shadcn/utils.ts", project_dir / "src" / "lib" / "utils.ts")
        return ops

    if surface in ("spatial", "3d", "nexus"):
        add("hapa_tokens.css", tokens_dest)
        add_tree("hapa", hapa_kit_dest)
        return ops

    raise SystemExit(
        "Unknown surface type. Use one of: ops | consumer | spatial (or run --help)."
    )


def scaffold_project(
    project_dir: Path,
    surface: str,
    *,
    apply: bool,
    overwrite: bool,
) -> Dict[str, Any]:
    project_dir = project_dir.resolve()

    plan = _scaffold_plan(project_dir, surface)
    ops: List[ScaffoldOp] = []

    ok = True
    for item in plan:
        src = Path(item["template"]).resolve()
        dest = Path(item["dest"]).resolve()

        if not src.exists():
            ok = False
            ops.append(ScaffoldOp(template=str(src), dest=str(dest), status="missing_template"))
            continue

        if dest.exists() and not overwrite:
            ops.append(ScaffoldOp(template=str(src), dest=str(dest), status="skipped_exists"))
            continue

        if apply:
            dest.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(src, dest)
            ops.append(ScaffoldOp(template=str(src), dest=str(dest), status="copied"))
            continue

        ops.append(
            ScaffoldOp(
                template=str(src),
                dest=str(dest),
                status="would_overwrite" if dest.exists() else "would_create",
            )
        )

    return {
        "ok": ok,
        "project_dir": str(project_dir),
        "surface": surface,
        "apply": apply,
        "overwrite": overwrite,
        "operations": [
            {
                "template": op.template,
                "dest": op.dest,
                "status": op.status,
            }
            for op in ops
        ],
        "references": {
            "playbook": str(PLAYBOOK_PATH),
            "starter_kit": str(STARTER_KIT_PATH),
            "templates_root": str(TEMPLATES_ROOT),
        },
    }


def _print_guide(surface: str) -> None:
    surface = surface.strip().lower()

    if surface in ("ops", "operator", "admin", "astro"):
        print("# Hapa UI Guide — Operator/Admin (Astro UXDS)\n")
        print("Use Astro UXDS when density + observability + command/control matter.")
        print("\nCanonical local reference:")
        print("- $HAPA_DEV_PROTO_ROOT/ASTRO_UXDS_NOTES.md")
        print("- $HAPA_DEV_PROTO_ROOT/src/astro/setupAstro.ts")
        print("\nRequired Hapa invariants:")
        print("- Truth-safe status (no fake ONLINE/NOMINAL)")
        print("- Reduced-motion support")
        print("- Escape hatch (Esc) + typing-safe shortcuts")
        print("\nNext: read the playbook:")
        print(f"- {PLAYBOOK_PATH}")
        return

    if surface in ("consumer", "shadcn", "ui"):
        print("# Hapa UI Guide — Consumer (shadcn/ui)\n")
        print("Use shadcn/ui when clarity, trust, and modern product UX matter.")
        print("\nPrimary source:")
        print("- https://ui.shadcn.com/docs/installation/vite")
        print("\nLegacy docs (Tailwind v3 projects):")
        print("- https://v3.shadcn.com")
        print("\nRecommended defaults:")
        print("- style: new-york")
        print("- baseColor: neutral")
        print("- cssVariables: true")
        print("- iconLibrary: lucide")
        print("\nRequired Hapa invariants:")
        print("- Truth-safe loading/connection states")
        print("- Reduced-motion support")
        print("- Escape hatch behavior")
        print("\nNext: read the playbook:")
        print(f"- {PLAYBOOK_PATH}")
        return

    if surface in ("spatial", "3d", "nexus"):
        print("# Hapa UI Guide — Spatial (3D Nexus vocabulary)\n")
        print("3D is a control surface, not decoration.")
        print("\nCanonical local reference:")
        print("- $HAPA_DEV_PROTO_ROOT/docs/3D_NEXUS_REDESIGN.md")
        print("\nRequired layout regions:")
        print("- Main Surface (3D canvas)")
        print("- Left rail (modes/layers/filters)")
        print("- Right inspector (truth + actions)")
        print("- Bottom scrubber (time/lineage/breadcrumbs)")
        print("- Top HUD (mode, counts, FPS, quality toggles)")
        print("\nRequired constraints:")
        print("- Performance-first (quality toggles)")
        print("- Reduced-motion gating")
        print("- Typing-safe shortcuts")
        print("\nNext: read the playbook:")
        print(f"- {PLAYBOOK_PATH}")
        return

    raise SystemExit(
        "Unknown surface type. Use one of: ops | consumer | spatial (or run --help)."
    )


def main() -> int:
    parser = argparse.ArgumentParser(
        prog="hapa_ui_starter",
        description=(
            "Hapa UI Starter: quick guidance + lightweight detection for UI system choices "
            "(Astro UXDS vs shadcn/ui vs 3D Nexus)."
        ),
    )

    sub = parser.add_subparsers(dest="cmd", required=True)

    p_guide = sub.add_parser("guide", help="Print a quick guide for a surface archetype")
    p_guide.add_argument(
        "--surface",
        required=True,
        help="One of: ops | consumer | spatial",
    )

    p_audit = sub.add_parser("audit", help="Audit a project dir and print detected UI stacks")
    p_audit.add_argument(
        "--project",
        required=True,
        help="Absolute or relative path to the project directory",
    )
    p_audit.add_argument(
        "--json",
        action="store_true",
        help="Emit machine-readable JSON",
    )

    p_scaffold = sub.add_parser(
        "scaffold",
        help="Copy minimal ui_templates into a project (dry-run by default)",
    )
    p_scaffold.add_argument(
        "--project",
        required=True,
        help="Absolute or relative path to the project directory",
    )
    p_scaffold.add_argument(
        "--surface",
        required=True,
        help="One of: ops | consumer | spatial",
    )
    p_scaffold.add_argument(
        "--apply",
        action="store_true",
        help="Actually write files (default: dry-run)",
    )
    p_scaffold.add_argument(
        "--overwrite",
        action="store_true",
        help="Overwrite existing files when applying",
    )
    p_scaffold.add_argument(
        "--json",
        action="store_true",
        help="Emit machine-readable JSON",
    )

    args = parser.parse_args()

    if args.cmd == "guide":
        _print_guide(args.surface)
        return 0

    if args.cmd == "audit":
        result = audit_project(Path(args.project))
        payload = {
            "project_dir": result.project_dir,
            "has_package_json": result.has_package_json,
            "detected": result.detected,
            "hints": result.hints,
        }

        if args.json:
            print(json.dumps(payload, indent=2))
        else:
            print(f"Project: {payload['project_dir']}")
            print(f"Detected: {', '.join(payload['detected']) if payload['detected'] else '(none)'}")
            for h in payload["hints"]:
                print(f"- {h}")
        return 0

    if args.cmd == "scaffold":
        report = scaffold_project(
            Path(args.project),
            args.surface,
            apply=bool(args.apply),
            overwrite=bool(args.overwrite),
        )

        if args.json:
            print(json.dumps(report, indent=2))
        else:
            mode = "APPLY" if report["apply"] else "DRY_RUN"
            print(f"Scaffold ({mode}): {report['project_dir']}")
            print(f"Surface: {report['surface']}")
            for op in report["operations"]:
                print(f"- {op['status']}: {op['dest']}  (from {op['template']})")
            print("\nReferences:")
            print(f"- Playbook: {report['references']['playbook']}")
            print(f"- Starter kit: {report['references']['starter_kit']}")
            print(f"- Templates: {report['references']['templates_root']}")

        return 0 if report.get("ok") else 1

    raise SystemExit("unreachable")


if __name__ == "__main__":
    raise SystemExit(main())
