import type { SVGProps } from 'react';

export const Logo = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M12 2L8 8.99h8L12 2z" />
    <path d="M12 22l4-6.99H8l4 6.99z" />
    <path d="M2 12l6.99 4V8L2 12z" />
    <path d="M22 12l-6.99-4v8L22 12z" />
  </svg>
);
