import * as React from "react";

/**
 * InlineHelpPopup — floats over the article, anchored to the selected word.
 * "pre" invites the user to analyze; "analyzing" shows in-place progress while the article
 * is analyzed to explain the term; "post" shows the term, definition, example, and Save.
 */
export interface InlineHelpPopupProps {
  /** "pre" (before analysis), "analyzing" (in-place progress), or "post" (word lookup). Default "post". */
  variant?: "pre" | "analyzing" | "post";
  /** The selected term (post + analyzing variants). */
  term?: string;
  /** Short definition (post variant). */
  definition?: string;
  /** Example sentence (post variant). */
  example?: string;
  /** Which edge the pointer sits on. Default "top". */
  arrow?: "top" | "bottom";
  /** Pointer offset in px from the popup's left edge. */
  arrowOffset?: number;
  /** Whether the term is already saved (disables Save → "Saved"). */
  saved?: boolean;
  /** Save handler (post). */
  onSave?: () => void;
  /** Analyze handler (pre). */
  onAnalyze?: () => void;
  style?: React.CSSProperties;
}

export function InlineHelpPopup(props: InlineHelpPopupProps): JSX.Element;
