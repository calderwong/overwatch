import React from "react"

import { cx } from "../core/cx"

export type StackProps = React.HTMLAttributes<HTMLDivElement> & {
  gap?: number
}

export const Stack: React.FC<StackProps> = ({ gap = 10, className, style, children, ...rest }) => {
  return (
    <div className={cx("hapa-stack", className)} style={{ ...(style || {}), gap }} {...rest}>
      {children}
    </div>
  )
}
