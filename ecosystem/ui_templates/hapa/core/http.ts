import { bearerAuthHeader, normalizeBearerToken } from "./auth"

export class HttpError extends Error {
  status: number
  url: string
  payload: unknown

  constructor(status: number, url: string, message: string, payload: unknown) {
    super(message)
    this.status = status
    this.url = url
    this.payload = payload
  }
}

export type FetchJsonOptions = {
  method?: string
  token?: string | null
  headers?: Record<string, string>
  body?: unknown
  signal?: AbortSignal
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === "object" && !Array.isArray(value)
}

export async function fetchJson<T>(url: string, options?: FetchJsonOptions): Promise<T> {
  const method = options?.method || (options?.body ? "POST" : "GET")
  const token = normalizeBearerToken(options?.token)

  const headers: Record<string, string> = {
    Accept: "application/json",
    ...(options?.headers || {}),
    ...(token ? bearerAuthHeader(token) : {}),
  }

  let body: BodyInit | undefined
  if (options?.body !== undefined) {
    if (typeof options.body === "string") {
      body = options.body
    } else if (options.body instanceof FormData) {
      body = options.body
    } else {
      headers["Content-Type"] = headers["Content-Type"] || "application/json"
      body = JSON.stringify(options.body)
    }
  }

  const res = await fetch(url, {
    method,
    headers,
    body,
    signal: options?.signal,
  })

  const rawText = await res.text()
  const payload = (() => {
    if (!rawText) return null
    try {
      return JSON.parse(rawText)
    } catch {
      return rawText
    }
  })()

  if (!res.ok) {
    const msg = isRecord(payload) && typeof payload["detail"] === "string" ? String(payload["detail"]) : res.statusText
    throw new HttpError(res.status, url, msg || `HTTP ${res.status}`, payload)
  }

  return payload as T
}
