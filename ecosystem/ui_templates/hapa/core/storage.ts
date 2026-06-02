export function safeLocalStorageGet(key: string): string | null {
  try {
    if (typeof window === "undefined") return null
    return window.localStorage.getItem(key)
  } catch {
    return null
  }
}

export function safeLocalStorageSet(key: string, value: string): void {
  try {
    if (typeof window === "undefined") return
    window.localStorage.setItem(key, value)
  } catch {
  }
}

export function safeLocalStorageRemove(key: string): void {
  try {
    if (typeof window === "undefined") return
    window.localStorage.removeItem(key)
  } catch {
  }
}

export function safeLocalStorageGetJson<T>(key: string): T | null {
  const raw = safeLocalStorageGet(key)
  if (!raw) return null
  try {
    return JSON.parse(raw) as T
  } catch {
    return null
  }
}

export function safeLocalStorageSetJson<T>(key: string, value: T): void {
  try {
    safeLocalStorageSet(key, JSON.stringify(value))
  } catch {
  }
}
