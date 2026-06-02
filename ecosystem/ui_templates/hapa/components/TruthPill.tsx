import React from "react"

import { cx } from "../core/cx"
import { TRUTH_META, type TruthState } from "../core/truth"

export type TruthPillProps = React.HTMLAttributes<HTMLSpanElement> & {
  state: TruthState
  label?: React.ReactNode
}

export const TruthPill: React.FC<TruthPillProps> = ({ state, label, className, ...rest }) => {
  const meta = TRUTH_META[state]

  return (
    <span
      className={cx("hapa-truth-pill", className)}
      data-truth={state}
      title={String(rest.title || meta.label)}
      {...rest}
    >
      {label ?? meta.label}
    </span>
  )
}
