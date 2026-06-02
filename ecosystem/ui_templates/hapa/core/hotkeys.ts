export type HotkeySpec = {
  key: string
  alt?: boolean
  ctrl?: boolean
  meta?: boolean
  shift?: boolean
}

export function normalizeKey(key: string): string {
  const k = String(key || "")
  if (k === "Esc") return "Escape"
  return k
}

export function matchesHotkey(event: KeyboardEvent, spec: HotkeySpec): boolean {
  if (spec.alt !== undefined && event.altKey !== spec.alt) return false
  if (spec.ctrl !== undefined && event.ctrlKey !== spec.ctrl) return false
  if (spec.meta !== undefined && event.metaKey !== spec.meta) return false
  if (spec.shift !== undefined && event.shiftKey !== spec.shift) return false

  const want = normalizeKey(spec.key).toLowerCase()
  const got = normalizeKey(event.key).toLowerCase()
  return want === got
}

export function hotkeyToLabel(spec: HotkeySpec): string {
  const parts: string[] = []
  if (spec.ctrl) parts.push("Ctrl")
  if (spec.alt) parts.push("Alt")
  if (spec.shift) parts.push("Shift")
  if (spec.meta) parts.push("Meta")
  parts.push(normalizeKey(spec.key))
  return parts.join("+")
}
