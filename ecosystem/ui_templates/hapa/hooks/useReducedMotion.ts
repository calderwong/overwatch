import React from "react"

export function useReducedMotion(): boolean {
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return
    }

    const mql = window.matchMedia("(prefers-reduced-motion: reduce)")

    const sync = () => setReduced(!!mql.matches)
    sync()

    if (typeof mql.addEventListener === "function") {
      mql.addEventListener("change", sync)
      return () => mql.removeEventListener("change", sync)
    }

    ;(mql as any).addListener?.(sync)
    return () => (mql as any).removeListener?.(sync)
  }, [])

  return reduced
}
