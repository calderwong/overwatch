import React from "react"

import { normalizeBearerToken } from "../core/auth"
import { shouldPersistDevToken } from "../core/env"
import { safeLocalStorageGet, safeLocalStorageSet } from "../core/storage"

export type DevTokenState = {
  token: string
  setToken: (next: string) => void
  normalizedToken: string | null
  persistenceEnabled: boolean
}

export function useDevToken(storageKey: string, initial: string = ""): DevTokenState {
  const persistenceEnabled = shouldPersistDevToken()

  const [token, setTokenState] = React.useState<string>(() => {
    if (!persistenceEnabled) return initial
    return safeLocalStorageGet(storageKey) || initial
  })

  React.useEffect(() => {
    if (!persistenceEnabled) return
    safeLocalStorageSet(storageKey, token)
  }, [persistenceEnabled, storageKey, token])

  const setToken = React.useCallback((next: string) => {
    setTokenState(next)
  }, [])

  const normalizedToken = React.useMemo(() => normalizeBearerToken(token), [token])

  return {
    token,
    setToken,
    normalizedToken,
    persistenceEnabled,
  }
}
