import * as React from "react";

/**
 * Toast — small auto-dismissing confirmation pill (inverse surface).
 */
export interface ToastProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Leading message, e.g. "Saved". */
  children?: React.ReactNode;
  /** Optional emphasized term appended after an em-dash, e.g. "ubiquitous". */
  term?: React.ReactNode;
}

export function Toast(props: ToastProps): JSX.Element;
