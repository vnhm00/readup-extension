import * as React from "react";

/**
 * ErrorBlock — a contained error state inside the panel. Icon + message + one action.
 */
export interface ErrorBlockProps extends React.HTMLAttributes<HTMLDivElement> {
  /** The error message. */
  message: React.ReactNode;
  /** Action button label — "Retry" for recoverable, "Dismiss" otherwise. */
  actionLabel?: string;
  /** Action handler. Omit to render message-only. */
  onAction?: () => void;
}

export function ErrorBlock(props: ErrorBlockProps): JSX.Element;
