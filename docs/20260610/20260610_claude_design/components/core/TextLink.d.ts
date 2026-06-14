import * as React from "react";

/**
 * TextLink — low-emphasis inline text action (e.g. "Restore original", "Clear list").
 */
export interface TextLinkProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** "accent" (sage, default) or "danger" (brick — destructive like Clear list). */
  tone?: "accent" | "danger";
  children?: React.ReactNode;
}

export function TextLink(props: TextLinkProps): JSX.Element;
