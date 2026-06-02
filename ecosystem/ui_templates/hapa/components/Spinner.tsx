import React from "react"

import { cx } from "../core/cx"

export type SpinnerProps = React.HTMLAttributes<HTMLSpanElement> & {
  size?: "xs" | "sm" | "md" | "lg"
}

export const Spinner: React.FC<SpinnerProps> = ({ size = "sm", className, ...rest }) => {
  return <span className={cx("hapa-spinner", `hapa-spinner--${size}`, className)} {...rest} />
}
