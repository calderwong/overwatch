import React from "react"

export function useInterval(callback: () => void, delayMs: number | null): void {
  const callbackRef = React.useRef(callback)

  React.useEffect(() => {
    callbackRef.current = callback
  }, [callback])

  React.useEffect(() => {
    if (delayMs === null) return
    const id = window.setInterval(() => callbackRef.current(), delayMs)
    return () => window.clearInterval(id)
  }, [delayMs])
}
