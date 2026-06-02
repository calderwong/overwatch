import { isTypingTarget } from "./dom"

export type EscapeHandler = (event: KeyboardEvent) => void | boolean

export type RegisterEscapeOptions = {
  priority?: number
  allowWhenTyping?: boolean
}

type EscapeEntry = {
  id: number
  createdAt: number
  priority: number
  allowWhenTyping: boolean
  handler: EscapeHandler
}

let _nextId = 1
let _entries: EscapeEntry[] = []
let _listening = false

function _compareEscapeEntries(a: EscapeEntry, b: EscapeEntry): number {
  if (a.priority !== b.priority) return b.priority - a.priority
  return b.createdAt - a.createdAt
}

function _onKeyDown(event: KeyboardEvent) {
  if (event.key !== "Escape") return
  if (event.defaultPrevented) return

  const ordered = _entries.slice().sort(_compareEscapeEntries)
  if (ordered.length === 0) return

  for (const entry of ordered) {
    if (!entry.allowWhenTyping && isTypingTarget(event.target)) {
      continue
    }

    const handled = entry.handler(event)
    if (handled === false) {
      continue
    }

    event.preventDefault()
    event.stopPropagation()
    return
  }
}

function _ensureListener(): void {
  if (_listening) return
  if (typeof window === "undefined") return

  window.addEventListener("keydown", _onKeyDown)
  _listening = true
}

function _maybeRemoveListener(): void {
  if (!_listening) return
  if (_entries.length > 0) return
  if (typeof window === "undefined") return

  window.removeEventListener("keydown", _onKeyDown)
  _listening = false
}

export function registerEscape(handler: EscapeHandler, options?: RegisterEscapeOptions): () => void {
  const entry: EscapeEntry = {
    id: _nextId++,
    createdAt: Date.now(),
    priority: options?.priority ?? 0,
    allowWhenTyping: options?.allowWhenTyping ?? false,
    handler,
  }

  _entries = [..._entries, entry]
  _ensureListener()

  return () => {
    _entries = _entries.filter((x) => x.id !== entry.id)
    _maybeRemoveListener()
  }
}
