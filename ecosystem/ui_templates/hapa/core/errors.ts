import { HttpError } from "./http"

export function toErrorMessage(error: unknown): string {
  if (error instanceof HttpError) {
    const parts = ["HTTP", String(error.status)]
    if (error.message) parts.push(error.message)
    return parts.join(" ")
  }

  if (error instanceof Error) {
    return error.message || error.name || "Error"
  }

  const s = String(error || "")
  return s || "Error"
}

export function toErrorDetail(error: unknown): string | null {
  if (error instanceof HttpError) {
    if (error.payload === null || error.payload === undefined) return null
    try {
      return JSON.stringify(error.payload, null, 2)
    } catch {
      return String(error.payload)
    }
  }

  if (error instanceof Error) {
    return error.stack || null
  }

  return null
}
