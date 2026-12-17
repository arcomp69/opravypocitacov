export interface ContactMapProps {
  className?: string;
}

/** Drawn (not real) map with the shop pin, used in the address card. */
export function ContactMap({ className }: ContactMapProps) {
  return (
    <svg
      viewBox="0 0 420 300"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Ilustračná mapka s vyznačenou predajňou AR COMP v OC Južanka"
      className={className}
    >
      <rect width="420" height="300" fill="#EDF0EE" />
      {/* river */}
      <path
        d="M-10 250C80 215 120 150 110 60 106 30 112 10 120-10H40C30 30 40 90 20 140-0 180-10 200-10 210z"
        fill="#DCE9F2"
      />
      {/* parks */}
      <path d="M250 -10h90v70q-40 26-90 6z" fill="#D5EEDD" />
      <path d="M300 210q60-20 130 0v100H280z" fill="#D5EEDD" />
      {/* roads */}
      <path
        d="M-10 120L430 50M-10 236L430 166M150 -10L210 310M300 -10L352 310"
        stroke="#FFFFFF"
        strokeWidth="15"
        strokeLinecap="round"
      />
      <path
        d="M60 310L128 180 250 150 430 250M196 80L420 20"
        stroke="#FFFFFF"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* buildings */}
      <rect x="226" y="104" width="52" height="30" rx="5" fill="#D3DBD6" transform="rotate(-9 252 119)" />
      <rect x="226" y="166" width="74" height="26" rx="5" fill="#D3DBD6" transform="rotate(-9 263 179)" />
      <rect x="166" y="206" width="34" height="48" rx="5" fill="#D3DBD6" transform="rotate(-9 183 230)" />
      <rect x="330" y="92" width="50" height="40" rx="5" fill="#D3DBD6" transform="rotate(-9 355 112)" />
      {/* pin */}
      <ellipse cx="212" cy="172" rx="15" ry="5" fill="#10201A" opacity=".2" />
      <path d="M212 170s24-24 24-45a24 24 0 0 0-48 0c0 21 24 45 24 45z" fill="#0F9748" />
      <circle cx="212" cy="125" r="9.5" fill="#FFFFFF" />
      {/* label */}
      <g className="[filter:drop-shadow(0_6px_10px_rgba(16,28,23,.18))]">
        <rect x="158" y="52" width="108" height="34" rx="10" fill="#FFFFFF" />
        <text x="172" y="74" fontSize="13.5" fontWeight="600" fill="#101C17">
          OC Južanka
        </text>
      </g>
    </svg>
  );
}
