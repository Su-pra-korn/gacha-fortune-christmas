import type { CSSProperties } from 'react';

interface SnowflakeSpec {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  color: string;
}

const SNOWFLAKES: readonly SnowflakeSpec[] = [
  { id: 1, left: '7%', size: 6, duration: '15s', delay: '-2s', color: '#FFFFFF' },
  { id: 2, left: '16%', size: 5, duration: '18s', delay: '-9s', color: '#F9ECC8' },
  { id: 3, left: '28%', size: 7, duration: '14s', delay: '-5s', color: '#FFFFFF' },
  { id: 4, left: '41%', size: 4, duration: '19s', delay: '-11s', color: '#DFECE1' },
  { id: 5, left: '57%', size: 6, duration: '16s', delay: '-3s', color: '#FFFFFF' },
  { id: 6, left: '69%', size: 5, duration: '17s', delay: '-7s', color: '#F9ECC8' },
  { id: 7, left: '82%', size: 7, duration: '13s', delay: '-1s', color: '#FFFFFF' },
  { id: 8, left: '92%', size: 5, duration: '20s', delay: '-13s', color: '#DFECE1' },
];

export function FestiveBackdrop() {
  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Subtle warm radial glow behind center stage */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 44%, rgba(255, 255, 255, 0.85) 0%, rgba(252, 248, 241, 0.4) 55%, rgba(245, 237, 224, 0.55) 100%)',
        }}
      />

      {/* Top-left minimalist pastel pine branch & berries */}
      <svg
        viewBox="0 0 260 210"
        fill="none"
        className="absolute -top-6 -left-8 w-32 opacity-50 sm:opacity-85 sm:-top-3 sm:-left-4 sm:w-52 md:w-64"
      >
        {/* Main pine stem */}
        <path
          d="M-8 24 C 48 36, 102 68, 168 118"
          stroke="#6F9579"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Pine needles */}
        <g stroke="#8FB798" strokeWidth="2.2" strokeLinecap="round">
          <path d="M24 32 L 52 14" />
          <path d="M26 34 L 18 68" />
          <path d="M52 43 L 86 24" />
          <path d="M54 45 L 44 82" />
          <path d="M84 58 L 122 42" />
          <path d="M86 60 L 72 98" />
          <path d="M114 78 L 154 66" />
          <path d="M116 80 L 104 118" />
          <path d="M142 98 L 180 90" />
          <path d="M144 100 L 136 134" />
        </g>
        {/* Secondary light sage twig */}
        <path
          d="M4 72 C 36 86, 62 110, 88 144"
          stroke="#A8C7AF"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <g stroke="#B8D2BE" strokeWidth="1.8" strokeLinecap="round">
          <path d="M28 84 L 46 68" />
          <path d="M30 86 L 20 112" />
          <path d="M54 104 L 74 92" />
          <path d="M56 106 L 44 132" />
        </g>
        {/* Pastel red holly berries */}
        <circle cx="62" cy="48" r="5" fill="#DF6E6E" />
        <circle cx="72" cy="54" r="4.5" fill="#C84B4B" />
        <circle cx="64" cy="59" r="4" fill="#E89191" />
        <circle cx="128" cy="86" r="4.2" fill="#DF6E6E" />
        <circle cx="136" cy="92" r="3.5" fill="#C84B4B" />
        {/* Delicate pastel yellow 4-point star hanging gently */}
        <line x1="158" y1="112" x2="158" y2="150" stroke="#DFC384" strokeWidth="1.2" />
        <path
          d="M158 148 L161.2 156.8 L170 160 L161.2 163.2 L158 172 L154.8 163.2 L146 160 L154.8 156.8 Z"
          fill="#EAC56A"
        />
      </svg>

      {/* Top-right minimalist pastel pine branch & ornament */}
      <svg
        viewBox="0 0 260 210"
        fill="none"
        className="absolute -top-6 -right-8 w-32 opacity-50 sm:opacity-85 sm:-top-3 sm:-right-4 sm:w-52 md:w-64"
      >
        <path
          d="M268 20 C 214 34, 158 64, 96 112"
          stroke="#6F9579"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <g stroke="#8FB798" strokeWidth="2.2" strokeLinecap="round">
          <path d="M234 30 L 204 12" />
          <path d="M232 32 L 240 66" />
          <path d="M204 42 L 168 24" />
          <path d="M202 44 L 212 80" />
          <path d="M174 58 L 136 42" />
          <path d="M172 60 L 184 96" />
          <path d="M144 76 L 106 64" />
          <path d="M142 78 L 154 114" />
          <path d="M116 96 L 80 88" />
        </g>
        {/* Tiny pastel red berries */}
        <circle cx="192" cy="50" r="4.8" fill="#DF6E6E" />
        <circle cx="183" cy="57" r="4.2" fill="#C84B4B" />
        <circle cx="132" cy="84" r="3.8" fill="#E89191" />
        {/* Delicate hanging pastel yellow & red ornament dots */}
        <line x1="112" y1="98" x2="112" y2="140" stroke="#D5C7B2" strokeWidth="1.2" />
        <circle cx="112" cy="148" r="9" fill="#F7DFDC" stroke="#DF6E6E" strokeWidth="1.4" />
        <circle cx="112" cy="148" r="2.5" fill="#EAC56A" />
        <path
          d="M214 106 L216.2 112.2 L222.5 114.5 L216.2 116.8 L214 123 L211.8 116.8 L205.5 114.5 L211.8 112.2 Z"
          fill="#EAC56A"
          opacity="0.85"
        />
      </svg>

      {/* Soft snowy pastel horizon curves along bottom edge */}
      <svg
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 w-full h-20 sm:h-28 opacity-85"
      >
        <path
          d="M0 95 C 260 40, 520 135, 840 82 C 1100 38, 1290 95, 1440 72 L 1440 160 L 0 160 Z"
          fill="#DFECE1"
          opacity="0.55"
        />
        <path
          d="M0 116 C 320 74, 660 148, 1020 96 C 1220 68, 1360 105, 1440 94 L 1440 160 L 0 160 Z"
          fill="#F5EDE0"
          opacity="0.85"
        />
      </svg>

      {/* Gentle slow-drifting snow dots */}
      {SNOWFLAKES.map((flake) => (
        <span
          key={flake.id}
          className="animate-snow-drift absolute top-0 rounded-full"
          style={
            {
              left: flake.left,
              width: `${flake.size}px`,
              height: `${flake.size}px`,
              backgroundColor: flake.color,
              boxShadow: '0 0 6px rgba(255, 255, 255, 0.8)',
              '--snow-duration': flake.duration,
              '--snow-delay': flake.delay,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
