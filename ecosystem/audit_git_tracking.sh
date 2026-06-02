#!/usr/bin/env bash
set -euo pipefail

paths=(
  "$HAPA_OVERWATCH_ROOT"
  "$HAPA_DEV_PROTO_ROOT"
  "$HAPA_MLX_STATION_ROOT"
  "$HAPA_LLADA_NODE_ROOT"
  "$HAPA_CONSUL_NODE_PROTO_ROOT"
  "$HAPA_PULSE_PROTO_ROOT"
  "$HAPA_LUMINASTEM_STATION_ROOT"
  "$HAPA_AVATAR_NODE_ROOT"
  "$HAPA_CYMATICA_PROJECT_ROOT"
  "$HAPA_OPEN_NOTEBOOK_ROOT"
  "$HAPA_WINDOWS_HAPA_AG_ROOT"
)

for p in "${paths[@]}"; do
  echo "=== $p ==="

  if [ -d "$p" ]; then
    if git -C "$p" rev-parse --is-inside-work-tree >/dev/null 2>&1; then
      top=$(git -C "$p" rev-parse --show-toplevel 2>/dev/null || true)
      branch=$(git -C "$p" rev-parse --abbrev-ref HEAD 2>/dev/null || true)
      commit=$(git -C "$p" rev-parse HEAD 2>/dev/null || true)
      dirty=$(git -C "$p" status --porcelain 2>/dev/null | wc -l | tr -d ' ')
      origin=$(git -C "$p" remote get-url origin 2>/dev/null || echo "n/a")

      echo "git: yes"
      echo "root: $top"
      echo "branch: $branch"
      echo "commit: $commit"
      echo "dirty_files: $dirty"
      echo "remote_origin: $origin"
    else
      echo "git: no"
    fi
  else
    if [ -e "$p" ]; then
      echo "exists (not directory): $(file "$p" 2>/dev/null || true)"
    else
      echo "missing"
    fi
  fi

  echo

done
