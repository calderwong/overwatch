import React from "react"

import { fetchJson, type FetchJsonOptions } from "../core/http"
import { useInterval } from "./useInterval"

export type PollJsonState<T> = {
  data: T | null
  error: unknown
  loading: boolean
  lastOkAt: number | null
  lastErrorAt: number | null
  lastDurationMs: number | null
  refresh: () => Promise<void>
}

export type UsePollJsonOptions = Omit<FetchJsonOptions, "method" | "body" | "signal"> & {
  intervalMs?: number | null
  enabled?: boolean
}

export function usePollJson<T>(url: string | null, options?: UsePollJsonOptions): PollJsonState<T> {
  const intervalMs = options?.intervalMs ?? null
  const enabled = options?.enabled ?? true

  const [data, setData] = React.useState<T | null>(null)
  const [error, setError] = React.useState<unknown>(null)
  const [loading, setLoading] = React.useState(false)
  const [lastOkAt, setLastOkAt] = React.useState<number | null>(null)
  const [lastErrorAt, setLastErrorAt] = React.useState<number | null>(null)
  const [lastDurationMs, setLastDurationMs] = React.useState<number | null>(null)

  const refresh = React.useCallback(async () => {
    if (!enabled) return
    if (!url) return

    const startedAt = Date.now()
    setLoading(true)

    try {
      const payload = await fetchJson<T>(url, {
        token: options?.token,
        headers: options?.headers,
      })

      setData(payload)
      setError(null)
      setLastOkAt(Date.now())
    } catch (err) {
      setError(err)
      setLastErrorAt(Date.now())
    } finally {
      setLastDurationMs(Date.now() - startedAt)
      setLoading(false)
    }
  }, [enabled, url, options?.token, options?.headers])

  React.useEffect(() => {
    void refresh()
  }, [refresh])

  useInterval(
    () => {
      void refresh()
    },
    enabled ? intervalMs : null,
  )

  return {
    data,
    error,
    loading,
    lastOkAt,
    lastErrorAt,
    lastDurationMs,
    refresh,
  }
}
