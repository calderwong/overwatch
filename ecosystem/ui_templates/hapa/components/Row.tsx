import React from "react"

import { cx } from "../core/cx"

export type RowProps = React.HTMLAttributes<HTMLDivElement> & {
  gap?: number
  align?: "start" | "center" | "end"
  justify?: "start" | "center" | "end" | "between"
}

const ALIGN_CLASS: Record<NonNullable<RowProps["align"]>, string> = {
  start: "hapa-row--align-start",
  center: "hapa-row--align-center",
  end: "hapa-row--align-end",
}

const JUSTIFY_CLASS: Record<NonNullable<RowProps["justify"]>, string> = {
  start: "hapa-row--justify-start",
  center: "hapa-row--justify-center",
  end: "hapa-row--justify-end",
  between: "hapa-row--justify-between",
}

export const Row: React.FC<RowProps> = ({
  gap = 8,
  align = "center",
  justify = "start",
  className,
  style,
  children,
  ...rest
}) => {
  return (
    <div
      className={cx("hapa-row", ALIGN_CLASS[align], JUSTIFY_CLASS[justify], className)}
      style={{ ...(style || {}), gap }}
      {...rest}
    >
      {children}
    </div>
  )
}
