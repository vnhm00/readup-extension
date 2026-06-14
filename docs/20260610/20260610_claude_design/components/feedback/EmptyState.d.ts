import * as React from "react";

/**
 * EmptyState — quiet centered placeholder (e.g. the word list before any term is saved).
 */
export interface EmptyStateProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Optional icon node. Defaults to a faint open-book glyph. */
  icon?: React.ReactNode;
  /** The guidance copy. */
  children?: React.ReactNode;
}

export function EmptyState(props: EmptyStateProps): JSX.Element;
