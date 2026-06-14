import * as React from "react";

/**
 * DifficultyScale — the core reading control. A horizontal track with 4 positions:
 * Easier 3 · Easier 2 · Easier 1 · Original (left → right). Original (value 0) is the
 * rightmost ceiling; Easier 3 (value 3) is the leftmost floor. Moving left simplifies;
 * the learner clicks a stop directly — there is no arrow button.
 * @startingPoint section="Reader" subtitle="The 4-position difficulty track" viewport="320x160"
 */
export interface DifficultyScaleProps {
  /** Current position. 0 = Original (right), 3 = Easier 3 (left). */
  value?: 0 | 1 | 2 | 3;
  /** Called with the new value when a dot (or its label) is clicked. */
  onChange?: (value: number) => void;
  /** Rewriting in progress — disables controls and shows a progress bar. */
  loading?: boolean;
  /** Render the one-line level description under the track. Default true. */
  showDescription?: boolean;
  style?: React.CSSProperties;
}

export function DifficultyScale(props: DifficultyScaleProps): JSX.Element;
