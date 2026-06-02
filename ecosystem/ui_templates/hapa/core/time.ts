export function formatDurationMs(ms: number): string {
  if (!Number.isFinite(ms)) return "—"

  const sign = ms < 0 ? "-" : ""
  const abs = Math.abs(ms)

  if (abs < 1000) return `${Math.round(ms)}ms`

  const s = abs / 1000
  if (abs < 60_000) {
    const v = s < 10 ? s.toFixed(2) : s.toFixed(1)
    return `${sign}${v}s`
  }

  const minutes = Math.floor(abs / 60_000)
  const seconds = Math.round((abs % 60_000) / 1000)
  return `${sign}${minutes}m${String(seconds).padStart(2, "0")}s`
}

export function formatIsoTimestamp(ts: number | Date): string {
  const d = ts instanceof Date ? ts : new Date(ts)
  if (Number.isNaN(d.getTime())) return "—"
  return d.toISOString()
}
