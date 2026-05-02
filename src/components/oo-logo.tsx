export function OOLogo({ size = 40 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Lime background */}
      <rect width="100" height="100" rx="22" fill="#D4E94E" />

      {/* Dashed selection box */}
      <rect
        x="16"
        y="16"
        width="68"
        height="68"
        rx="0"
        stroke="#1C1C1E"
        strokeWidth="2"
        strokeDasharray="6 4"
        fill="none"
      />

      {/* Corner handles */}
      <rect x="12" y="12" width="8" height="8" fill="#1C1C1E" />
      <rect x="80" y="12" width="8" height="8" fill="#1C1C1E" />
      <rect x="12" y="80" width="8" height="8" fill="#1C1C1E" />
      <rect x="80" y="80" width="8" height="8" fill="#1C1C1E" />

      {/* Top center handle line */}
      <line x1="20" y1="16" x2="80" y2="16" stroke="#1C1C1E" strokeWidth="2" />

      {/* Crosshair + */}
      <line x1="30" y1="24" x2="30" y2="32" stroke="#1C1C1E" strokeWidth="1.5" />
      <line x1="26" y1="28" x2="34" y2="28" stroke="#1C1C1E" strokeWidth="1.5" />

      {/* OO letters */}
      <circle cx="38" cy="56" r="12" stroke="#1C1C1E" strokeWidth="5" fill="none" />
      <circle cx="62" cy="56" r="12" stroke="#1C1C1E" strokeWidth="5" fill="none" />
    </svg>
  );
}
