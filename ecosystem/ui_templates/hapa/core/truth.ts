export type TruthState = "unknown" | "ok" | "warn" | "error"

export const TRUTH_META: Record<TruthState, { label: string; colorVar: string }> = {
  unknown: { label: "UNKNOWN", colorVar: "--hapa-border" },
  ok: { label: "OK", colorVar: "--hapa-success" },
  warn: { label: "WARN", colorVar: "--hapa-warning" },
  error: { label: "ERROR", colorVar: "--hapa-danger" },
}

export function truthLabel(state: TruthState): string {
  return TRUTH_META[state].label
}

export function normalizeTruthState(input: unknown): TruthState {
  const s = String(input || "").toLowerCase()
  if (s === "ok" || s === "good" || s === "nominal") return "ok"
  if (s === "warn" || s === "warning" || s === "partial") return "warn"
  if (s === "err" || s === "error" || s === "fail" || s === "failed") return "error"
  return "unknown"
}
