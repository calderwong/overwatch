import React from "react"

import { cx } from "../core/cx"
import { toErrorDetail, toErrorMessage } from "../core/errors"

export type ErrorCalloutProps = React.HTMLAttributes<HTMLDivElement> & {
  error: unknown
  title?: React.ReactNode
}

export const ErrorCallout: React.FC<ErrorCalloutProps> = ({ error, title, className, ...rest }) => {
  const message = toErrorMessage(error)
  const detail = toErrorDetail(error)

  return (
    <div className={cx("hapa-callout", className)} data-variant="error" {...rest}>
      <div className="hapa-callout__title">{title ?? "ERROR"}</div>
      <div className="hapa-callout__message">{message}</div>
      {detail && <pre className="hapa-codeblock">{detail}</pre>}
    </div>
  )
}
