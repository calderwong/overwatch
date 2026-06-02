import React from "react"

export function useWindowEvent<K extends keyof WindowEventMap>(
  type: K,
  listener: (event: WindowEventMap[K]) => void,
  options?: AddEventListenerOptions | boolean,
): void {
  const listenerRef = React.useRef(listener)

  React.useEffect(() => {
    listenerRef.current = listener
  }, [listener])

  React.useEffect(() => {
    if (typeof window === "undefined") return

    const handler = (event: WindowEventMap[K]) => listenerRef.current(event)

    window.addEventListener(type, handler as any, options)
    return () => window.removeEventListener(type, handler as any, options)
  }, [type, options])
}
