import * as React from 'react';

const IconMarket: React.FC<{ size?: number }> = ({ size = 26 }) => (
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
    <path d="M5 13v11h18V13M11 24V17h6v7M5.6 3H22.4L26 10Q26 13.5 23 13.5Q20 13.5 20 10Q20 13.5 17 13.5Q14 13.5 14 10Q14 13.5 11 13.5Q8 13.5 8 10Q8 13.5 5 13.5Q2 13.5 2 10ZM10 3L8 10M18 3L20 10" />
  </svg>
);

export default IconMarket;
