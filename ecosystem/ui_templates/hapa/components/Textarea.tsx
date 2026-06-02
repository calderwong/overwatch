import React from "react"

import { cx } from "../core/cx"

export type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
  error?: boolean
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { error = false, className, ...rest },
  ref,
) {
  return (
    <textarea
      ref={ref}
      className={cx("hapa-textarea", className)}
      data-error={error ? "1" : "0"}
      {...rest}
    />
  )
})
