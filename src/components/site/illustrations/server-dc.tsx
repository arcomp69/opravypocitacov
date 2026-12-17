/** Horizontal offsets of the three racks. */
const RACK_OFFSETS: readonly number[] = [52, 172, 292];

/** Three racks fed by two independent power branches (tab "Hosting v dátovom centre"). */
export function ServerDcIllustration() {
  return (
    <svg
      viewBox="0 0 440 300"
      role="img"
      aria-label="Ilustrácia: tri serverové skrine s dvoma nezávislými vetvami napájania"
      className="block h-auto w-full font-sans"
    >
      <ellipse cx="220" cy="276" rx="204" ry="8" fill="#060D0A" opacity=".5" />

      {/* Power branches A and B */}
      <path d="M30 34h380" stroke="#37D07A" strokeWidth="3" strokeLinecap="round" />
      <path d="M30 52h380" stroke="#9FB8AA" strokeWidth="3" strokeLinecap="round" />

      {RACK_OFFSETS.map((x) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <path d="M30 34v46" stroke="#37D07A" strokeWidth="3" />
          <path d="M66 52v28" stroke="#9FB8AA" strokeWidth="3" />
          <rect
            y="78"
            width="96"
            height="194"
            rx="10"
            fill="#16291F"
            stroke="#2A4234"
            strokeWidth="1.5"
          />
          <rect x="8" y="86" width="80" height="178" rx="5" fill="#0A1410" />
          <path
            d="M13 104h70M13 132h70M13 160h70M13 188h70M13 216h70M13 244h70"
            stroke="#234534"
            strokeWidth="22"
          />
          <path
            d="M20 104h36M20 132h36M20 160h36M20 188h36M20 216h36M20 244h36"
            stroke="#0A1410"
            strokeWidth="8"
            strokeDasharray="7 4"
          />
          <path
            d="M68 104h.01M68 132h.01M68 160h.01M68 216h.01M68 244h.01M76 104h.01M76 160h.01M76 188h.01"
            stroke="#37D07A"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </g>
      ))}

      <g fontSize="13" fontWeight="700" fill="#0C1813" textAnchor="middle">
        <circle cx="30" cy="34" r="12" fill="#37D07A" />
        <text x="30" y="38.5">
          A
        </text>
        <circle cx="410" cy="52" r="12" fill="#9FB8AA" />
        <text x="410" y="56.5">
          B
        </text>
      </g>
    </svg>
  );
}
