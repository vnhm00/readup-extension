import * as React from "react";

/**
 * Button — primary CTA ("Analyze Article") and secondary/ghost actions ("Retry", "Copy all").
 * @startingPoint section="Core" subtitle="Primary & secondary/ghost button" viewport="320x120"
 */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual emphasis. Default "primary". */
  variant?: "primary" | "secondary";
  /** Control size. Default "md". */
  size?: "sm" | "md";
  /** Disabled (non-interactive) state. */
  disabled?: boolean;
  /** Stretch to fill the container width. */
  fullWidth?: boolean;
  /** Optional leading icon node. */
  iconLeft?: React.ReactNode;
  /** Optional trailing icon node (e.g. ↗ on "Save term"). */
  iconRight?: React.ReactNode;
  children?: React.ReactNode;
}

export function Button(props: ButtonProps): JSX.Element;
