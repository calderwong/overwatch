import React from "react"

import { cx } from "../core/cx"

export type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  error?: boolean
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(function Input(
  { error = false, className, ...rest },
  ref,
) {
  return <input ref={ref} className={cx("hapa-input", className)} data-error={error ? "1" : "0"} {...rest} />
})
