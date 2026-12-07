import React from 'react';

export function QuillIcon({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M29.5 4.5C22.5 5.4 16.4 9.5 12 16C9.4 19.8 7.8 24 7 28.5L5 31.5L8.2 29.8C12.6 28.8 16.8 27 20.6 24.4C27 19.8 30.2 12.8 29.5 4.5Z"
        fill="currentColor"
        fillOpacity="0.2"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5.5 31L21 14"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M17.5 11.8C19 12.6 20.6 13.4 22.4 13.7"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      <path
        d="M14 16.5C15.6 17.2 17.4 18 19.2 18.4"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      <path
        d="M11 21.2C12.5 21.8 14.1 22.4 15.8 22.8"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function KashfulArtwork({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 360 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g stroke="#4f483d" strokeLinecap="round" opacity="0.35">
        <path d="M210 225C194 164 168 106 134 48" strokeWidth="1.2" />
        <path d="M250 225C242 162 226 102 198 32" strokeWidth="1.3" />
        <path d="M286 225C282 168 272 114 256 54" strokeWidth="1.2" />
      </g>
    </svg>
  );
}
