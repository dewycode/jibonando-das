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
        fillOpacity="0.16"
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
      <defs>
        <linearGradient id="reedFade" x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="#4f483d" stopOpacity="0" />
          <stop offset="35%" stopColor="#4f483d" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#3c372f" stopOpacity="0.78" />
        </linearGradient>
      </defs>

      {/* Main bending stalks */}
      <g stroke="url(#reedFade)" strokeLinecap="round">
        <path d="M168 225C152 175 124 132 76 98" strokeWidth="1.35" />
        <path d="M210 225C194 164 168 106 134 48" strokeWidth="1.5" />
        <path d="M250 225C242 162 226 102 198 32" strokeWidth="1.55" />
        <path d="M286 225C282 168 272 114 256 54" strokeWidth="1.4" />
        <path d="M318 225C316 172 314 126 312 72" strokeWidth="1.35" />
        <path d="M346 225C348 182 350 144 352 104" strokeWidth="1.2" />

        {/* Secondary blades / grass leaves */}
        <path d="M190 225C156 196 116 184 68 188" strokeWidth="1.15" />
        <path d="M225 225C195 186 155 162 112 158" strokeWidth="1.1" />
        <path d="M268 225C245 178 216 146 184 134" strokeWidth="1.05" />
        <path d="M298 225C312 184 332 152 356 138" strokeWidth="1.15" />
        <path d="M240 225C266 192 296 172 332 166" strokeWidth="1.05" />
      </g>

      {/* Plume 1 (far left drooping) */}
      <g stroke="#50493e" strokeLinecap="round" opacity="0.48">
        <path d="M76 98C62 94 48 96 36 104" strokeWidth="0.95" />
        <path d="M84 103C68 100 52 104 40 112" strokeWidth="0.9" />
        <path d="M92 109C76 108 60 112 48 121" strokeWidth="0.85" />
        <path d="M100 116C84 116 70 120 58 128" strokeWidth="0.85" />
        <path d="M80 99C78 84 82 70 90 58" strokeWidth="0.9" />
        <path d="M88 105C90 90 96 78 106 67" strokeWidth="0.85" />
        <path d="M96 112C100 98 108 87 118 78" strokeWidth="0.85" />
      </g>

      {/* Plume 2 (mid-left tall) */}
      <g stroke="#464036" strokeLinecap="round" opacity="0.58">
        <path d="M134 48C118 42 102 42 86 48" strokeWidth="1" />
        <path d="M140 57C122 50 104 51 88 58" strokeWidth="0.95" />
        <path d="M146 66C128 60 110 61 94 69" strokeWidth="0.95" />
        <path d="M152 76C134 70 116 72 102 80" strokeWidth="0.9" />
        <path d="M158 86C142 81 125 84 112 92" strokeWidth="0.85" />
        <path d="M136 47C134 31 138 18 144 6" strokeWidth="0.95" />
        <path d="M142 56C146 40 153 26 164 16" strokeWidth="0.95" />
        <path d="M148 65C155 50 165 38 176 29" strokeWidth="0.9" />
        <path d="M154 75C164 62 175 51 186 44" strokeWidth="0.85" />
        <path d="M160 85C170 73 182 64 194 58" strokeWidth="0.8" />
      </g>

      {/* Plume 3 (dominant center-right) */}
      <g stroke="#3d372f" strokeLinecap="round" opacity="0.68">
        <path d="M198 32C182 22 164 18 146 21" strokeWidth="1.05" />
        <path d="M204 42C186 32 166 29 148 33" strokeWidth="1" />
        <path d="M209 53C190 43 170 41 152 46" strokeWidth="1" />
        <path d="M214 64C194 55 174 54 157 60" strokeWidth="0.95" />
        <path d="M219 75C200 67 180 67 164 73" strokeWidth="0.9" />
        <path d="M224 87C206 80 188 80 172 86" strokeWidth="0.85" />
        <path d="M199 30C202 16 208 6 218 -2" strokeWidth="1" />
        <path d="M205 40C214 26 224 14 238 6" strokeWidth="1" />
        <path d="M210 51C222 37 235 27 248 20" strokeWidth="0.95" />
        <path d="M215 62C228 49 242 40 256 35" strokeWidth="0.9" />
        <path d="M220 74C234 62 248 54 262 50" strokeWidth="0.85" />
        <path d="M225 85C238 74 252 67 266 64" strokeWidth="0.8" />
      </g>

      {/* Plume 4 (right upright) */}
      <g stroke="#3c362e" strokeLinecap="round" opacity="0.64">
        <path d="M256 54C244 42 232 35 218 35" strokeWidth="0.95" />
        <path d="M260 65C246 53 232 47 218 48" strokeWidth="0.9" />
        <path d="M264 76C250 65 236 60 222 62" strokeWidth="0.9" />
        <path d="M268 88C254 78 240 73 226 76" strokeWidth="0.85" />
        <path d="M258 53C265 39 275 28 286 20" strokeWidth="0.95" />
        <path d="M262 64C272 51 284 41 296 35" strokeWidth="0.9" />
        <path d="M266 75C277 63 290 54 302 50" strokeWidth="0.85" />
        <path d="M270 87C281 76 294 68 306 65" strokeWidth="0.8" />
      </g>

      {/* Plume 5 (far right) */}
      <g stroke="#443e35" strokeLinecap="round" opacity="0.56">
        <path d="M312 72C300 60 288 53 274 53" strokeWidth="0.9" />
        <path d="M313 84C300 72 287 67 274 68" strokeWidth="0.85" />
        <path d="M314 96C302 85 288 81 275 83" strokeWidth="0.8" />
        <path d="M313 71C320 57 330 46 342 39" strokeWidth="0.9" />
        <path d="M314 83C324 70 335 61 348 56" strokeWidth="0.85" />
        <path d="M315 95C325 83 337 75 350 71" strokeWidth="0.8" />
      </g>
    </svg>
  );
}
