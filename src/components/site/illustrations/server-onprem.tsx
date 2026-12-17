/** Tower server in an office, wired to the company network (tab "Fyzický server u vás"). */
export function ServerOnpremIllustration() {
  return (
    <svg
      viewBox="0 0 440 300"
      role="img"
      aria-label="Ilustrácia: vežový server v kancelárii pripojený do firemnej siete"
      className="block h-auto w-full font-sans"
    >
      <ellipse cx="220" cy="276" rx="204" ry="8" fill="#060D0A" opacity=".5" />

      {/* Wall socket and network cable */}
      <rect x="204" y="118" width="26" height="36" rx="6" fill="#2A4234" />
      <circle cx="217" cy="129" r="3" fill="#37D07A" />
      <rect x="211" y="139" width="12" height="8" rx="2" fill="#0A1410" />
      <path
        d="M217 147v72q0 22 22 22h18"
        fill="none"
        stroke="#37D07A"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Cabinet */}
      <rect x="28" y="198" width="160" height="74" rx="8" fill="#2A4234" />
      <path d="M108 206v58" stroke="#16291F" strokeWidth="2" />
      <rect x="94" y="228" width="6" height="14" rx="3" fill="#5E7B6B" />
      <rect x="116" y="228" width="6" height="14" rx="3" fill="#5E7B6B" />

      {/* Monitor */}
      <rect x="100" y="180" width="12" height="13" fill="#9FAEA5" />
      <rect x="78" y="192" width="56" height="6" rx="3" fill="#CBD5CF" />
      <rect x="48" y="96" width="116" height="86" rx="9" fill="#F3F6F4" />
      <rect x="55" y="103" width="102" height="66" rx="4" fill="#13251D" />
      <rect x="63" y="111" width="40" height="5" rx="2.5" fill="#5E7B6B" />
      <circle cx="147" cy="113.5" r="3" fill="#37D07A" />
      <path
        d="M63 152l14-10 12 6 16-22 14 12 14-16 16 8"
        fill="none"
        stroke="#37D07A"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Tower server */}
      <rect x="264" y="262" width="16" height="10" rx="2" fill="#0A1410" />
      <rect x="348" y="262" width="16" height="10" rx="2" fill="#0A1410" />
      <rect x="252" y="76" width="124" height="190" rx="12" fill="#F3F6F4" />
      <rect x="262" y="88" width="104" height="112" rx="6" fill="#13251D" />
      <rect x="270" y="96" width="88" height="19" rx="4" fill="#234534" />
      <rect x="270" y="121" width="88" height="19" rx="4" fill="#234534" />
      <rect x="270" y="146" width="88" height="19" rx="4" fill="#234534" />
      <rect x="270" y="171" width="88" height="19" rx="4" fill="#234534" />
      <path
        d="M278 105.5h50M278 130.5h50M278 155.5h50M278 180.5h50"
        stroke="#0A1410"
        strokeWidth="9"
        strokeDasharray="8 4"
      />
      <path
        d="M340 105.5h.01M349 105.5h.01M340 130.5h.01M340 155.5h.01M349 155.5h.01M340 180.5h.01"
        stroke="#37D07A"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <circle cx="280" cy="232" r="8" fill="none" stroke="#9FAEA5" strokeWidth="2.4" />
      <path d="M280 227v5" stroke="#9FAEA5" strokeWidth="2.4" strokeLinecap="round" />
      <path
        d="M304 222h58M304 232h58M304 242h58"
        stroke="#B7C4BC"
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray=".1 8"
      />

      {/* Label */}
      <g className="drop-shadow-[0_8px_14px_rgba(0,0,0,0.35)]">
        <rect x="284" y="26" width="142" height="36" rx="18" fill="#FFFFFF" />
        <circle cx="302" cy="44" r="5" fill="#0F9748" />
        <text x="314" y="49" fontSize="14" fontWeight="600" fill="#101C17">
          Dell PowerEdge
        </text>
      </g>
    </svg>
  );
}
