import React from "react"

import { cx } from "../core/cx"

export type KbdProps = {
  children?: React.ReactNode
  className?: string
}

export const Kbd: React.FC<KbdProps> = ({ children, className }) => {
  return <kbd className={cx("hapa-kbd", className)}>{children}</kbd>
}
