import * as React from 'react';

const IconKitchen: React.FC<{ size?: number }> = ({ size = 26 }) => (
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
    <path d="M3 13h22c-1 6-4.7 9-11 9S4 19 3 13ZM2 9.8Q14 -1 26 9.8M14 5V2.5" />
  </svg>
);

export default IconKitchen;
