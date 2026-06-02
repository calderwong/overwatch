import React from "react"

import { isTypingTarget } from "../core/dom"
import { type HotkeySpec, matchesHotkey } from "../core/hotkeys"
import { useWindowEvent } from "./useWindowEvent"

export type UseHotkeyOptions = {
  enabled?: boolean
  allowWhenTyping?: boolean
  preventDefault?: boolean
}

export function useHotkey(
  spec: HotkeySpec,
  onHotkey: (event: KeyboardEvent) => void,
  options?: UseHotkeyOptions,
): void {
  const enabled = options?.enabled ?? true
  const allowWhenTyping = options?.allowWhenTyping ?? false
  const preventDefault = options?.preventDefault ?? true

  const specRef = React.useRef(spec)
  const onHotkeyRef = React.useRef(onHotkey)

  React.useEffect(() => {
    specRef.current = spec
  }, [spec])

  React.useEffect(() => {
    onHotkeyRef.current = onHotkey
  }, [onHotkey])

  useWindowEvent("keydown", (event) => {
    if (!enabled) return
    if (!allowWhenTyping && isTypingTarget(event.target)) return

    if (!matchesHotkey(event, specRef.current)) return

    if (preventDefault) {
      event.preventDefault()
    }

    onHotkeyRef.current(event)
  })
}
