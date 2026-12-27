import * as React from 'react';

const IconLines: React.FC<{ size?: number }> = ({ size = 26 }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 28 28"
    width={size}
    height={size}
    fill="none"
    stroke="currentColor"
    strokeWidth="2.15"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M4 7H24M4 14H24M4 21H17" />
  </svg>
);

export default IconLines;
