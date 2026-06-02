export function normalizeBearerToken(token: string | null | undefined): string | null {
  if (!token) return null
  let t = String(token).trim()
  if (!t) return null

  const lower = t.toLowerCase()
  if (lower.startsWith("bearer ")) {
    t = t.slice("bearer ".length).trim()
  }

  return t || null
}

export function bearerAuthHeader(token: string | null | undefined): Record<string, string> {
  const t = normalizeBearerToken(token)
  if (!t) return {}
  return { Authorization: `Bearer ${t}` }
}
