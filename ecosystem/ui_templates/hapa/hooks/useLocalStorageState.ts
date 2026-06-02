import React from "react"

import { safeLocalStorageGetJson, safeLocalStorageSetJson } from "../core/storage"

export function useLocalStorageState<T>(key: string, initial: T): [T, React.Dispatch<React.SetStateAction<T>>] {
  const [value, setValue] = React.useState<T>(() => {
    const stored = safeLocalStorageGetJson<T>(key)
    return stored === null ? initial : stored
  })

  React.useEffect(() => {
    safeLocalStorageSetJson(key, value)
  }, [key, value])

  return [value, setValue]
}
