import React from "react"

import { cx } from "../core/cx"

export type MonoProps = React.HTMLAttributes<HTMLSpanElement>

export const Mono: React.FC<MonoProps> = ({ className, children, ...rest }) => {
  return (
    <span className={cx("hapa-mono", className)} {...rest}>
      {children}
    </span>
  )
}
