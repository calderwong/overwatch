export function isTypingTarget(target: EventTarget | null): boolean {
  const el = target as HTMLElement | null
  if (!el) return false

  const tag = el.tagName ? String(el.tagName).toLowerCase() : ""
  if (tag === "input" || tag === "textarea" || tag === "select") return true

  if ((el as any).isContentEditable) return true
  const role = el.getAttribute ? String(el.getAttribute("role") || "").toLowerCase() : ""
  if (role === "textbox") return true

  return false
}
