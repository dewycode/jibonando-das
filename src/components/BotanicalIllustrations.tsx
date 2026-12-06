import React from 'react';

export function QuillIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M26.5 4.5C21 5 15.5 8.5 11.5 14C9.2 17.2 7.8 20.8 7 24.5L5.5 27.5L8.5 26C12.2 25.2 15.8 23.8 19 21.5C24.5 17.5 27 11.5 26.5 4.5Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6 27L19 13"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M15 11.5C16.2 12.2 17.8 12.8 19.5 13"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M11.5 16C13.2 16.5 15 17.2 16.5 17.8"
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
      viewBox="0 0 260 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Stalks */}
      <path
        d="M165 200C160 155 148 110 120 60"
        stroke="#4f483d"
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M195 200C190 148 182 95 168 38"
        stroke="#4f483d"
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity="0.6"
      />
      <path
        d="M225 200C226 152 232 108 244 65"
        stroke="#4f483d"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.5"
      />
      <path
        d="M140 200C132 168 114 138 92 112"
        stroke="#5a5346"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.45"
      />

      {/* Leaves */}
      <path
        d="M160 175C130 158 102 152 72 156"
        stroke="#4f483d"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.4"
      />
      <path
        d="M188 165C214 146 238 140 258 144"
        stroke="#4f483d"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.4"
      />
      <path
        d="M155 145C172 126 196 118 220 120"
        stroke="#4f483d"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.35"
      />

      {/* Plumes / Kashful feathery strokes */}
      <g stroke="#4a4338" strokeLinecap="round" opacity="0.52">
        {/* Main center plume */}
        <path d="M168 38C158 30 146 25 134 26" strokeWidth="1" />
        <path d="M166 48C153 38 140 34 128 36" strokeWidth="1" />
        <path d="M165 58C150 48 136 45 124 48" strokeWidth="0.95" />
        <path d="M164 68C150 60 138 58 126 61" strokeWidth="0.9" />
        <path d="M169 42C180 32 192 26 202 27" strokeWidth="1" />
        <path d="M170 52C182 42 196 38 206 40" strokeWidth="0.95" />
        <path d="M172 62C185 52 198 48 208 51" strokeWidth="0.9" />
        <path d="M174 72C186 64 198 61 206 64" strokeWidth="0.85" />

        {/* Left leaning plume */}
        <path d="M120 60C108 52 94 50 82 54" strokeWidth="0.95" />
        <path d="M124 68C110 61 96 60 84 65" strokeWidth="0.9" />
        <path d="M129 77C115 70 101 70 90 75" strokeWidth="0.85" />
        <path d="M121 58C124 44 121 32 114 22" strokeWidth="0.95" />
        <path d="M125 65C132 52 132 40 128 29" strokeWidth="0.9" />

        {/* Right plume */}
        <path d="M244 65C234 55 224 50 212 52" strokeWidth="0.9" />
        <path d="M241 75C230 66 218 62 208 65" strokeWidth="0.85" />
        <path d="M238 85C228 77 218 74 209 77" strokeWidth="0.8" />
        <path d="M245 64C251 52 254 41 252 30" strokeWidth="0.85" />
      </g>
    </svg>
  );
}
