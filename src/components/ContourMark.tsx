import React from "react";

/**
 * ContourMark, Syafaat's own identity motif (R-20).
 * A small irregular closed contour, drawn from the lesion-contour shape
 * of his thesis (YOLO + SAM 2 cervical lesion segmentation). It is used
 * sparingly, next to section eyebrows, instead of a generic dot or sparkle.
 * Decorative only: aria-hidden, no text, no meaning carried by the mark.
 */
export const ContourMark: React.FC<{ className?: string }> = ({
  className = "w-5 h-5",
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M12 3.5 C 16.5 4, 20 7.5, 19.5 11.5 C 19 15, 16 20, 12.5 20.5 C 8.5 21, 4.5 17.5, 4.5 13 C 4.5 8, 7.5 3, 12 3.5 Z"
      stroke="#f08a2e"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <circle cx="12" cy="12" r="1.6" fill="#f08a2e" />
  </svg>
);
