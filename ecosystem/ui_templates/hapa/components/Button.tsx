import React from "react"

import { cx } from "../core/cx"
import { Spinner } from "./Spinner"

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger"
export type ButtonSize = "sm" | "md" | "lg"

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  size?: ButtonSize
  loading?: boolean
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "secondary", size = "md", loading = false, disabled, className, children, ...rest },
  ref,
) {
  const isDisabled = disabled || loading

  return (
    <button
      ref={ref}
      className={cx("hapa-button", className)}
      data-variant={variant}
      data-size={size}
      data-loading={loading ? "1" : "0"}
      disabled={isDisabled}
      {...rest}
    >
      {loading && <Spinner aria-hidden="true" size="xs" />}
      <span className="hapa-button__label">{children}</span>
    </button>
  )
})
