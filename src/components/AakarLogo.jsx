/**
 * AakarLogo — SVG logo mark for AAKAR 2027.
 * A geometric, angular "A" inside a hexagonal ring with
 * neon-red accent lines — matches the dark futuristic identity.
 */
export default function AakarLogo({ size = 44, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="AAKAR logo mark"
      role="img"
    >
      {/* outer hexagon ring */}
      <polygon
        points="22,2 39,11.5 39,32.5 22,42 5,32.5 5,11.5"
        stroke="#FF174F"
        strokeWidth="1.4"
        fill="none"
        opacity="0.9"
      />
      {/* inner hexagon */}
      <polygon
        points="22,7 34,14 34,30 22,37 10,30 10,14"
        stroke="#FF2E70"
        strokeWidth="0.6"
        fill="rgba(255,23,79,0.06)"
        opacity="0.7"
      />
      {/* angular A — two legs */}
      <path
        d="M15 32 L22 12 L29 32"
        stroke="white"
        strokeWidth="2.4"
        strokeLinecap="square"
        strokeLinejoin="miter"
        fill="none"
      />
      {/* crossbar */}
      <line
        x1="17.8"
        y1="25"
        x2="26.2"
        y2="25"
        stroke="#FF174F"
        strokeWidth="2.2"
        strokeLinecap="square"
      />
      {/* top neon dot */}
      <circle cx="22" cy="12" r="1.4" fill="#FF2E70" opacity="0.9" />
      {/* corner accent ticks — bottom left */}
      <line x1="5" y1="24" x2="2" y2="24" stroke="#FF174F" strokeWidth="0.8" opacity="0.6" />
      <line x1="5" y1="20" x2="2" y2="20" stroke="#FF174F" strokeWidth="0.8" opacity="0.4" />
      {/* corner accent ticks — bottom right */}
      <line x1="39" y1="24" x2="42" y2="24" stroke="#FF174F" strokeWidth="0.8" opacity="0.6" />
      <line x1="39" y1="20" x2="42" y2="20" stroke="#FF174F" strokeWidth="0.8" opacity="0.4" />
    </svg>
  );
}
