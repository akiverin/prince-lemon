import * as React from 'react';

const IconCookbook: React.FC<{ size?: number }> = ({ size = 26 }) => (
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
    <path d="M3 4.5Q9 2 14 5.8Q19 2 25 4.5V23Q19 20.5 14 24Q9 20.5 3 23ZM14 6V24M7 9L10.3 10M21 9L17.7 10" />
  </svg>
);

export default IconCookbook;
