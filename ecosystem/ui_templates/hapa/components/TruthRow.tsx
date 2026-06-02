import React from "react"

import { cx } from "../core/cx"
import { type TruthState } from "../core/truth"
import { Mono } from "./Mono"
import { TruthPill } from "./TruthPill"

export type TruthRowProps = React.HTMLAttributes<HTMLDivElement> & {
  label: React.ReactNode
  state: TruthState
  value?: React.ReactNode
  monoValue?: boolean
}

export const TruthRow: React.FC<TruthRowProps> = ({
  label,
  state,
  value,
  monoValue = false,
  className,
  ...rest
}) => {
  const displayValue = value === undefined || value === null ? "—" : value

  return (
    <div className={cx("hapa-truth-row", className)} {...rest}>
      <div className="hapa-truth-row__left">
        <TruthPill state={state} />
        <span className="hapa-truth-row__label">{label}</span>
      </div>
      <div className="hapa-truth-row__value">
        {monoValue ? <Mono>{displayValue}</Mono> : displayValue}
      </div>
    </div>
  )
}
