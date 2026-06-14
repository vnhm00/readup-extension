import * as React from "react";

/**
 * Badge — small bordered pill for the detected article language.
 */
export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Optional leading flag emoji or icon node, e.g. "🇫🇷". */
  flag?: React.ReactNode;
  children?: React.ReactNode;
}

export function Badge(props: BadgeProps): JSX.Element;
