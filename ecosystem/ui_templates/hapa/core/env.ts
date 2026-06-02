export function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof document !== "undefined"
}

export function isLocalhostHost(hostname: string | null | undefined): boolean {
  const h = String(hostname || "").toLowerCase().trim()
  if (!h) return false
  return h === "localhost" || h === "127.0.0.1" || h === "::1"
}

export function shouldPersistDevToken(): boolean {
  if (!isBrowser()) return false
  return isLocalhostHost(window.location?.hostname)
}
