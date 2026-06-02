import React from "react"

import { registerEscape, type EscapeHandler, type RegisterEscapeOptions } from "../core/escape"

export type UseEscapeStackOptions = RegisterEscapeOptions & {
  enabled?: boolean
}

export function useEscapeStack(handler: EscapeHandler, options?: UseEscapeStackOptions): void {
  const enabled = options?.enabled ?? true

  const handlerRef = React.useRef(handler)
  React.useEffect(() => {
    handlerRef.current = handler
  }, [handler])

  React.useEffect(() => {
    if (!enabled) return

    return registerEscape((event) => handlerRef.current(event), {
      priority: options?.priority,
      allowWhenTyping: options?.allowWhenTyping,
    })
  }, [enabled, options?.priority, options?.allowWhenTyping])
}
