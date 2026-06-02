import React from "react"

import { cx } from "../core/cx"

export type PanelProps = React.HTMLAttributes<HTMLDivElement> & {
  title?: React.ReactNode
  right?: React.ReactNode
  footer?: React.ReactNode
}

export const Panel = React.forwardRef<HTMLDivElement, PanelProps>(function Panel(
  { title, right, footer, className, children, ...rest },
  ref,
) {
  return (
    <div ref={ref} className={cx("hapa-panel", className)} {...rest}>
      {(title || right) && (
        <div className="hapa-panel__header">
          <div className="hapa-panel__title">{title}</div>
          <div className="hapa-panel__right">{right}</div>
        </div>
      )}
      <div className="hapa-panel__body">{children}</div>
      {footer && <div className="hapa-panel__footer">{footer}</div>}
    </div>
  )
})
