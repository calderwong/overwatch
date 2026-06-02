import React from "react"

import { useEscapeStack } from "./useEscapeStack"

export type EscapeHatchOptions = {
  enabled?: boolean
  priority?: number
}

export function useEscapeHatch(onEscape: () => void, options?: EscapeHatchOptions): void {
  const onEscapeRef = React.useRef(onEscape)

  React.useEffect(() => {
    onEscapeRef.current = onEscape
  }, [onEscape])

  useEscapeStack(
    () => {
      onEscapeRef.current()
    },
    {
      enabled: options?.enabled ?? true,
      priority: options?.priority ?? 0,
      allowWhenTyping: false,
    },
  )
}
